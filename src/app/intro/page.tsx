import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, BookOpen, ClipboardList, Sprout } from "lucide-react";
import { ScrollToTopLink } from "@/components/scroll-to-top-link";
import styles from "./intro.module.css";

export const metadata: Metadata = {
  title: "프로젝트 소개 및 이용 안내",
};

const steps = [
  {
    number: "01",
    title: "나의 유형 알아보기",
    description: "간단한 문항을 통해 나의 완벽주의 유형을 알아봐요.",
    icon: ClipboardList,
  },
  {
    number: "02",
    title: "나를 이해하기",
    description: "나의 완벽주의 유형이 가진 특징과 강점, 어려움을 살펴봐요.",
    icon: BookOpen,
  },
  {
    number: "03",
    title: "일상 속 작은 실천",
    description: "나에게 맞는 실천 방법을 일상에서 시도해 봐요.",
    icon: Sprout,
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
          <div className={styles.trail} aria-hidden="true">
            <span className={styles.trailBend} />
            <Sprout strokeWidth={1.6} />
            <Sprout strokeWidth={1.6} />
            <Sprout strokeWidth={1.6} />
            <Sprout strokeWidth={1.6} />
            <Sprout strokeWidth={1.6} />
          </div>
          <p className={styles.slogan}>
            <strong className={styles.marker}>{"'행복한 완벽주의를 향하여, 함께 걸어요'"}</strong>
          </p>
          <p className={styles.reference}>
            참고 도서: 윤닥, 『오늘도 시작하지 못하는 당신을 위해』
          </p>
        </div>
      </section>

      <section className={styles.guide} aria-labelledby="guide-title">
        <header className={styles.guideHeading}>
          <p className={styles.sectionLabel} lang="en">How to use</p>
          <h2 id="guide-title">이렇게 시작해 보세요</h2>
        </header>
        <ol className={styles.steps} role="list">
          {steps.map(({ number, title, description, icon: Icon }) => (
            <li className={styles.step} key={number}>
              <span className={styles.icon} aria-hidden="true">
                <Icon strokeWidth={1.6} />
              </span>
              <div className={styles.stepCopy}>
                <h3>
                  <span className={styles.stepNumber}>STEP {number}.</span>{" "}
                  {title}
                </h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ol>
        <ScrollToTopLink
          className={`button primary ${styles.start}`}
          href="/test"
        >
          시작하기 <ArrowRight size={18} aria-hidden="true" />
        </ScrollToTopLink>
        <ScrollToTopLink className={`text-link ${styles.homeLink}`} href="/">
          <ArrowLeft size={16} aria-hidden="true" /> 첫 화면으로 돌아가기
        </ScrollToTopLink>
      </section>
    </div>
  );
}
