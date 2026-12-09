import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Heart, Leaf, NotebookPen } from "lucide-react";
import { WalkingTrail } from "@/components/illustrations";
import { ScrollToTopLink } from "@/components/scroll-to-top-link";
import { IntroStartLink } from "@/components/intro-navigation";
import styles from "./intro.module.css";

export const metadata: Metadata = {
  title: "프로젝트 소개 및 이용 안내",
};

const activities = [
  {
    number: "01",
    title: "나의 유형 알아보기",
    description: ["완벽주의 유형 테스트로 나의 강점과 어려움을 알아봐요."],
    href: "/test",
    action: "완벽주의 유형 테스트 시작하기",
    icon: Heart,
    tone: "sage",
  },
  {
    number: "02",
    title: "안정형으로 한 걸음",
    description: ["내 유형에 따라 나의 사고 습관을 돌아봐요."],
    href: "/practice",
    action: "나에게 맞는 마음 연습",
    icon: Leaf,
    tone: "peach",
  },
  {
    badge: "매일 조금씩",
    title: "일상 속 작은 실천.",
    description: [
      "매일 매일을 나의 속도로.",
      "할 일 리스트를 정리하고 우선순위, 예상시간을 돌아보며 조정해요.",
    ],
    href: "/journal",
    action: "오늘의 기록 시작하기",
    icon: NotebookPen,
    tone: "cream",
  },
];

export default function IntroPage() {
  return (
    <div className={styles.page}>
      <section className={styles.introduction} aria-labelledby="intro-title">
        <header className={styles.storyHeading}>
          <p className={styles.sectionLabel} lang="en">Our story</p>
          <h1 id="intro-title">
            <span className={styles.marker}>“잘하고 싶은 마음은 누구에게나 있다”</span>
          </h1>
        </header>
        <p className={styles.paragraph}>
          우리는 모두, 자신의 잠재력을 잘 발휘하고 싶은 마음이 있습니다.
          어쩌면 우리는 대부분 완벽주의자 입니다. 스스로 인식하지 못하거나,
          그 모습과 정도가 다를 뿐. 누군가는 부담감에 시작을 미루고, 누군가는
          타인의 부족함에 답답함을 느끼고, 누군가는 자신을 자책하며, 또 누군가는
          건강하게 목표를 이루어 갑니다.
        </p>
        <p className={styles.paragraph}>
          당신도 혹시, 모두 잘 해내고 싶은데 왠지 모르게 지치고, 벅차게
          느껴졌던 순간이 있지는 않았나요?
        </p>
        <p className={styles.emphasis}>
          <strong>
            우리는 잘하고 싶은 나의 마음을 그대로 인정하면서도 행복하게
            살 수 있습니다.
          </strong>
        </p>
        <p className={styles.paragraph}>
          우선순위를 정하고, 꼭 내가 해야 하는 일이 아니라면 다른 사람에게
          부탁해보기도 하고, 나를 향한 격려의 말을 기억하면서요.
        </p>
        <p className={styles.paragraph}>
          우리 사이트는 당신이 스스로를 이해하고, 일상 속 작은 실천을 통해
          행복한 완벽주의로 나아가는 여정에 함께하고 싶습니다.
        </p>
        <div className={styles.storyClosing}>
          <WalkingTrail className={styles.trail} />
          <p className={styles.slogan}>
            <strong className={styles.marker}>{"'행복한 완벽주의를 향하여, 함께 걸어요'"}</strong>
          </p>
          <p className={styles.reference}>
            참고 도서: 윤닥, 『오늘도 시작하지 못하는 당신을 위해』
          </p>
        </div>
      </section>

      <section className={styles.guide} aria-labelledby="guide-title">
        <header className="section-heading">
          <h2 id="guide-title">나를 돌보는 세 가지 시간</h2>
          <p>지금 마음이 가는 곳부터 시작해도 괜찮아요.</p>
        </header>
        <div className={`journey-grid ${styles.cards}`}>
          {activities.map(({ number, badge, title, description, href, action, icon: Icon, tone }) => (
            <ScrollToTopLink
              key={href}
              className={badge ? "journey-card featured" : "journey-card"}
              href={href}
            >
              <div className="journey-card-top">
                <span className={`round-icon ${tone}`} aria-hidden="true">
                  <Icon size={23} strokeWidth={1.5} />
                </span>
                {badge ? (
                  <span className="tiny-badge">{badge}</span>
                ) : (
                  <span className="card-step" aria-hidden="true">{number}</span>
                )}
              </div>
              <h3>{title}</h3>
              {description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <span className="card-link">
                {action} <ArrowUpRight size={18} aria-hidden="true" />
              </span>
            </ScrollToTopLink>
          ))}
        </div>
        <IntroStartLink className={`button primary ${styles.start}`}>
          시작하기 <ArrowRight size={18} aria-hidden="true" />
        </IntroStartLink>
      </section>
    </div>
  );
}
