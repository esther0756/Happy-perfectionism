"use client";

import { useRef, type CSSProperties, type PointerEvent } from "react";
import { useApp } from "@/lib/state";

const stages = [
  ["거의 방전된 상태", "충분히 쉬어도 피곤하고, 일상적인 일조차 버겁게 느껴져요.", "#da8b79"],
  ["버티고 있는 상태", "해야 할 일은 해내지만, 에너지가 많이 부족하다고 느껴요.", "#e6a06b"],
  ["조금 지친 상태", "일상은 이어가고 있지만, 평소보다 쉽게 피로해져요.", "#ebba86"],
  ["그럭저럭 괜찮은 상태", "특별히 지치지도, 활력이 넘치지도 않는 보통의 상태예요.", "#e7d079"],
  ["조금 여유로운 상태", "일상을 무리 없이 보내고, 하고 싶은 일에도 에너지를 쓸 수 있어요.", "#c2d289"],
  ["활력이 있는 상태", "몸과 마음에 에너지가 있고, 여러 일을 해낼 힘이 느껴져요.", "#a5c583"],
  ["에너지가 충만한 상태", "일상에 충분한 활력이 있고, 새로운 일에도 적극적으로 나설 수 있어요.", "#86b280"],
];

export function EnergyBattery() {
  const { data, update, ready } = useApp();
  return <EnergyMeter level={data.energy.twoWeekLevel} ready={ready}
    onSelect={value => update(d => ({ ...d, energy: { ...d.energy, twoWeekLevel: value } }))} />;
}

export function EnergyMeter({ level, ready, daily = false, onSelect }: {
  level: number | null;
  ready: boolean;
  daily?: boolean;
  onSelect: (value: number) => void;
}) {
  const active = useRef<number | null>(null);
  const select = (value: number) => {
    if (ready && value !== level) onSelect(value);
  };
  const selectAt = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const index = Math.floor((event.clientX - box.left) / box.width * stages.length);
    select(1 + Math.max(0, Math.min(stages.length - 1, index)));
  };
  return (
    <div className="energy-meter">
      <div className="energy-cells" role="radiogroup" aria-label={daily ? "오늘 나의 에너지" : "최근 2주간 가장 자주 느꼈던 에너지 상태"}
        onPointerDown={event => {
          if (!ready || !event.isPrimary || event.button !== 0) return;
          active.current = event.pointerId;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={event => {
          if (active.current === event.pointerId) selectAt(event);
        }}
        onPointerUp={event => {
          if (active.current === event.pointerId) selectAt(event);
          active.current = null;
        }}
        onLostPointerCapture={() => { active.current = null; }}
      >
        {stages.map(([name, , color], index) => {
          const value = index + 1;
          const filled = level === null || value <= level;
          return (
            <label key={name} style={{ "--fill": filled ? color : "#e7e7e2",
              "--delay": level === null ? "0ms" : (filled ? index : 6 - index) * 18 + "ms" } as CSSProperties}>
              <input type="radio" name={daily ? "daily-energy" : "energy-two-weeks"} aria-label={value + "단계 — " + name}
                checked={level === value} disabled={!ready} onChange={() => select(value)} />
              <span>{value}</span>
            </label>
          );
        })}
      </div>
      <div className="energy-ends"><span>거의 방전</span><span>full 충전</span></div>
      {!daily && <div className="energy-reading" aria-live="polite" aria-atomic="true">
        {level === null ? "배터리를 눌러 나의 에너지 상태를 선택해 보세요." : (
          <div key={level}>
            <strong>{level}단계 — {stages[level - 1][0]}</strong>
            <p>{stages[level - 1][1]}</p>
          </div>
        )}
      </div>}
    </div>
  );
}
