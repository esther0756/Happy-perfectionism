"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BatteryMedium,
  Heart,
  Compass,
  GraduationCap,
  ScanFace,
} from "lucide-react";
import { ValuePicker } from "@/components/value-picker";
import { useApp } from "@/lib/state";
import { PageIntro, StorageNotice } from "@/components/ui";

const levels = [
  "쉴 시간이 많이 필요한 편이에요",
  "에너지가 조금 부족해요",
  "일상을 꾸려갈 만큼 있어요",
  "여유가 있는 편이에요",
  "에너지가 넉넉해요",
];

const resources = [
  {
    title: "커리어넷",
    icon: Compass,
    description: "진로심리검사로 나의 흥미와 적성을 살펴보세요.",
    href: "https://www.career.go.kr/cloud/w/main/home",
    linkLabel: "커리어넷 둘러보기",
  },
  {
    title: "MBTI",
    icon: ScanFace,
    description: "16Personalities의 무료 성격 유형 검사로 나의 성향을 돌아보세요.",
    href: "https://www.16personalities.com/ko/%EB%AC%B4%EB%A3%8C-%EC%84%B1%EA%B2%A9-%EC%9C%A0%ED%98%95-%EA%B2%80%EC%82%AC",
    linkLabel: "성격 유형 검사하기",
  },
  {
    title: "국립정신건강센터",
    icon: Heart,
    description: "마음 건강에 관한 정보와 지원 서비스를 살펴보세요.",
    href: "https://www.ncmh.go.kr/ncmh/main.do",
    linkLabel: "국립정신건강센터 둘러보기",
  },
  {
    title: "학교에서 제공하는 심리 검사",
    icon: GraduationCap,
    description: "우리 학교 상담실이나 학생상담센터에 어떤 심리 검사가 있는지, 어떻게 신청하는지 문의해 보세요.",
  },
];

export default function AboutMePage() {
  const { data, update, ready } = useApp();
  const setEnergy = (key: "easy" | "demanding" | "restoring", value: string) =>
    update((d) => ({ ...d, energy: { ...d.energy, [key]: value } }));
  return (
    <>
      <PageIntro
        eyebrow="먼저 나에 대해 잘 알아야 해요"
        title="나는 무엇으로 채워지는 사람일까요?"
      >
        <p>
          다른 사람의 기준을 잠시 내려놓고, 나의 기준을 찾아봐요.
          <br />
          좋아하는 것과 지치는 것을 알아가는 일부터 시작해요.
        </p>
      </PageIntro>
      <ValuePicker />
      <section className="panel energy-panel">
        <div className="panel-heading">
          <h2>
            <BatteryMedium size={21} />
            요즘 나의 평균 에너지 돌아보기
          </h2>
        </div>
        <p className="panel-description">
          요즘의 일상을 떠올려 보세요. 평소에 쓸 수 있는 에너지가 어느 정도인지 골라보세요.
        </p>
        <div className="energy-range">
          <label htmlFor="energy-level">
            <span>요즘 나는 대체로 에너지가 얼마나 있나요?</span>
            <strong>{data.energy.level} / 5</strong>
          </label>
          <input
            id="energy-level"
            type="range"
            min={1}
            max={5}
            value={data.energy.level}
            disabled={!ready}
            aria-valuetext={levels[data.energy.level - 1]}
            onChange={(e) =>
              update((d) => ({
                ...d,
                energy: { ...d.energy, level: Number(e.target.value) },
              }))
            }
          />
          <div className="range-labels">
            <span>{levels[0]}</span>
            <span>에너지가 넉넉해요</span>
          </div>
          <p className="fine-print mt-3" aria-live="polite">
            {levels[data.energy.level - 1]}
          </p>
        </div>
        <div className="energy-grid">
          {(
            [
              {
                key: "easy",
                title: "비교적 편하게 하는 일",
                placeholder: "예: 혼자 자료 읽기, 산책하며 생각하기",
              },
              {
                key: "demanding",
                title: "에너지가 많이 드는 일",
                placeholder: "예: 긴 팀 회의, 여러 사람 앞에서 발표하기",
              },
              {
                key: "restoring",
                title: "나를 다시 채워주는 일",
                placeholder: "예: 따뜻한 밥 먹기, 친구와 이야기하기",
              },
            ] as const
          ).map((field) => (
            <label key={field.key} className="field">
              <span>{field.title}</span>
              <textarea
                className="input"
                maxLength={2000}
                disabled={!ready}
                placeholder={field.placeholder}
                value={data.energy[field.key]}
                onChange={(e) => setEnergy(field.key, e.target.value)}
              />
            </label>
          ))}
        </div>
        <div className="button-row mt-6">
          <Link className="button secondary" href="/journal">
            내 가치와 에너지에 맞는 하루 계획하기 <ArrowRight size={16} />
          </Link>
        </div>
      </section>
      <section className="spaced-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">조금 더 깊이 알아가고 싶다면</span>
            <h2>다양한 도움을 받을 수 있어요</h2>
          </div>
        </div>
        <div className="resource-grid">
          {resources.map(({ title, icon: Icon, description, href, linkLabel }) => (
            <article className="resource-card" key={title}>
              <Icon size={25} strokeWidth={1.5} aria-hidden="true" />
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
                {href && (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    referrerPolicy="no-referrer"
                    className="text-link"
                  >
                    {linkLabel} <ArrowUpRight size={15} />
                    <span className="sr-only">(새 탭)</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
      <StorageNotice />
    </>
  );
}
