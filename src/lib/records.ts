import { z } from "zod";

const taskSchema = z.object({
  id: z.string().min(1).max(100),
  title: z.string().max(200),
  priority: z.enum(["high", "medium", "low"]),
  minutes: z.number().int().min(1).max(720),
  energy: z.enum(["low", "medium", "high"]).nullable().default(null),
  delegate: z.string().max(100),
  time: z.string().regex(/^$|^([01]\d|2[0-3]):[0-5]\d$/),
  done: z.boolean(),
});
const daySchema = z.object({
  energyLevel: z.number().int().min(1).max(7).optional(),
  tasks: z
    .array(taskSchema)
    .max(100)
    .refine(
      (tasks) => new Set(tasks.map((task) => task.id)).size === tasks.length,
    ),
  mood: z.string().max(30),
  reflection: z.string().max(3000),
});
const typeTotal = z.number().int().min(5).max(20);
const resultTotalsSchema = z.object({
  avoidant: typeTotal, controlling: typeTotal, "self-critical": typeTotal, balanced: typeTotal, sufficient: typeTotal.optional(),
});
const valueName = z.string().trim().min(1).max(60);
const valueList = (limit: number) => z.array(valueName).max(limit)
  .refine(list => new Set(list).size === list.length);

const valuePickerSchema = z.object({
  stage: z.enum(["choose", "narrow", "done"]),
  shortlist: valueList(10),
  finalists: valueList(5),
}).refine(picker =>
  (picker.stage === "choose" || picker.shortlist.length === 10) &&
  picker.finalists.every(value => picker.shortlist.includes(value)) &&
  (picker.stage !== "done" || picker.finalists.length >= 3)
);

export const dataSchema = z.object({
  version: z.literal(1),
  // Optional on older saved records and backups: existing data remains readable.
  selectedProfile: z.enum(["avoidant", "controlling", "self-critical", "balanced", "sufficient"]).nullable().default(null),
  savedResultTotals: resultTotalsSchema.optional(),
  profileFromAssessment: z.boolean().optional(),
  values: valueList(5),
  valuePicker: valuePickerSchema.optional(),
  energy: z.object({
    easy: z.string().max(2000),
    demanding: z.string().max(2000),
    restoring: z.string().max(2000),
    level: z.number().int().min(1).max(5).optional(), // Earlier five-point scale
    twoWeekLevel: z.number().int().min(1).max(7).nullable().default(null),
  }),
  practice: z.record(z.string().max(100), z.string().max(3000)),
  days: z.record(
    z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/)
      .refine((value) => {
        const date = new Date(`${value}T00:00:00Z`);
        return (
          Number.isFinite(date.getTime()) &&
          date.toISOString().slice(0, 10) === value &&
          value >= "2000-01-01" &&
          value <= "2100-12-31"
        );
      }),
    daySchema,
  ),
});

export type Task = z.infer<typeof taskSchema>;
export type Day = z.infer<typeof daySchema>;
export type AppData = z.infer<typeof dataSchema>;
export const emptyDay: Day = { tasks: [], mood: "", reflection: "" };
export function emptyData(): AppData {
  return {
    version: 1,
    selectedProfile: null,
    values: [],
    energy: { easy: "", demanding: "", restoring: "", twoWeekLevel: null },
    practice: {},
    days: {},
  };
}

// Keep the original key so previously opted-in records can be migrated in place.
export const STORAGE_KEY = "happy-perfectionism:v1";
const storedSchema = z.discriminatedUnion("enabled", [
  z.object({
    storageVersion: z.literal(2),
    enabled: z.literal(true),
    savedAt: z.string().datetime(),
    data: dataSchema,
  }),
  z.object({ storageVersion: z.literal(2), enabled: z.literal(false) }),
]);
export function disabledRecords() {
  return JSON.stringify({
    storageVersion: 2,
    enabled: false,
    revision: crypto.randomUUID(),
  });
}
export function readStoredRecords(raw: string | null) {
  if (raw === null) return { data: emptyData(), persist: true, savedAt: null };
  const value: unknown = JSON.parse(raw);
  const stored = storedSchema.safeParse(value);
  if (stored.success) {
    return stored.data.enabled
      ? { data: stored.data.data, persist: true, savedAt: stored.data.savedAt }
      : { data: emptyData(), persist: false, savedAt: null };
  }
  if (typeof value === "object" && value !== null && "storageVersion" in value)
    throw new Error("지원하지 않는 보관 형식입니다.");
  return { data: dataSchema.parse(value), persist: true, savedAt: null };
}
export function serializeRecords(data: AppData, savedAt: string) {
  return JSON.stringify({ storageVersion: 2, enabled: true, savedAt, data });
}

export const MAX_BACKUP_BYTES = 10 * 1024 * 1024;
const backupSchema = z.object({
  format: z.literal("happy-perfectionism-records"),
  version: z.literal(1),
  exportedAt: z.string().datetime(),
  data: dataSchema,
});
export type RecordBackup = z.infer<typeof backupSchema>;
export function createBackup(data: AppData) {
  return JSON.stringify(
    {
      format: "happy-perfectionism-records",
      version: 1,
      exportedAt: new Date().toISOString(),
      data: dataSchema.parse(data),
    },
    null,
    2,
  );
}
export function readBackup(text: string): RecordBackup {
  try {
    return backupSchema.parse(JSON.parse(text));
  } catch {
    throw new Error(
      "이 사이트에서 만든 올바른 백업 파일인지 확인해주세요. 현재 기록은 바뀌지 않았어요.",
    );
  }
}
