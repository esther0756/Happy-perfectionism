"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Compass } from "lucide-react";
import { values } from "@/lib/content";
import { useApp, type AppData } from "@/lib/state";

type Picker = NonNullable<AppData["valuePicker"]>;

function pickerFor(data: AppData): Picker {
  return data.valuePicker ?? { stage: "choose", shortlist: data.values, finalists: data.values };
}

export function ValuePicker() {
  const { data, ready, update } = useApp();
  const picker = pickerFor(data);
  const { stage, shortlist, finalists } = picker;
  const choosing = stage === "choose";
  const choices = choosing ? [...new Set([...values, ...data.values, ...shortlist])] : shortlist;
  const selected = choosing ? shortlist : finalists;
  const limit = choosing ? 10 : 5;
  const [custom, setCustom] = useState("");
  const [feedback, setFeedback] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const previousStage = useRef(stage);
  const interacted = useRef(false);

  useEffect(() => {
    if (previousStage.current !== stage && interacted.current) {
      heading.current?.focus();
      interacted.current = false;
    }
    previousStage.current = stage;
  }, [stage]);

  function edit(change: (current: Picker) => Picker) {
    interacted.current = true;
    update(d => {
      const current = pickerFor(d);
      if (current.stage !== stage) return d;
      const next = change(current);
      return { ...d, valuePicker: next, values: next.stage === "done" ? next.finalists : d.values };
    });
    setFeedback("");
  }

  function toggle(value: string) {
    edit(current => {
      const list = choosing ? current.shortlist : current.finalists;
      if (!list.includes(value) && list.length >= limit) return current;
      if (!choosing && !current.shortlist.includes(value)) return current;
      const next = list.includes(value) ? list.filter(v => v !== value) : [...list, value];
      return choosing
        ? { shortlist: next, finalists: current.finalists.filter(v => next.includes(v)), stage: next.length === 10 ? "narrow" : "choose" }
        : { ...current, finalists: next };
    });
  }

  return (
    <section className="panel value-picker">
      <div className="panel-heading">
        <h2 ref={heading} tabIndex={-1}><Compass size={20} /> 나에게 중요한 가치</h2>
        <span className="badge" aria-live="polite">{stage === "done" ? "선택 완료" : `${selected.length} / ${limit} 선택`}</span>
      </div>
      {stage === "done" ? (
        <>
          <p className="value-summary">{data.values.join(" · ")}</p>
          <button className="button secondary small" onClick={() => edit(c => ({ ...c, stage: "narrow" }))}>다시 고르기</button>
        </>
      ) : (
        <>
          <p className="panel-description" aria-live="polite">
            {choosing ? "먼저 나에게 중요한 가치 10개를 골라보세요. 열 번째 가치를 고르면 다음 단계로 넘어가요."
              : "고른 10개 중 지금 나에게 가장 중요한 가치 3~5개를 남겨보세요."}
          </p>
          {choosing && <form className="value-entry" onSubmit={event => {
            event.preventDefault();
            const value = custom.trim();
            if (!value || shortlist.includes(value)) {
              setFeedback(value ? "이미 고른 가치예요." : "추가할 가치를 입력해 주세요.");
              return;
            }
            toggle(value);
            setCustom("");
          }}>
            <label className="field"><span>나만의 가치 추가</span>
              <input className="input" value={custom} maxLength={60} onChange={e => { setCustom(e.target.value); setFeedback(""); }} />
            </label>
            <button className="button secondary small" disabled={!ready || shortlist.length >= 10}>추가</button>
          </form>}
          {feedback && <p role="status" className="fine-print">{feedback}</p>}
          <div className="value-grid">
            {choices.map(value => <button key={value} className="value-card"
              aria-pressed={selected.includes(value)}
              disabled={!ready || (selected.length >= limit && !selected.includes(value))}
              onClick={() => toggle(value)}>
              {selected.includes(value) && <Check size={14} />} {value}
            </button>)}
          </div>
          <div className="button-row mt-6">
            {choosing && shortlist.length === 10 && <button className="button primary small"
              onClick={() => edit(c => c.shortlist.length === 10 ? { ...c, stage: "narrow" } : c)}>다음 단계</button>}
            {!choosing && <>
              <button className="button secondary small" onClick={() => edit(c => ({ ...c, stage: "choose" }))}>후보 다시 고르기</button>
              <button className="button primary small" disabled={finalists.length < 3}
                onClick={() => edit(c => c.finalists.length >= 3 ? { ...c, stage: "done" } : c)}>선택 완료</button>
            </>}
          </div>
        </>
      )}
    </section>
  );
}
