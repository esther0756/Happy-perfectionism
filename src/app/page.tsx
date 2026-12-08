import { ArrowRight, Sprout } from "lucide-react";
import { ScrollToTopLink } from "@/components/scroll-to-top-link";
import styles from "./entrance.module.css";

export default function HomePage() {
  return (
    <div className={styles.entrance}>
      <Sprout className={styles.sprout} strokeWidth={2.4} aria-hidden="true" />
      <h1>행복한 완벽주의</h1>
      <p>나를 이해하는 작은 시작</p>
      <ScrollToTopLink className={`button ${styles.enter}`} href="/intro">
        입장하기 <ArrowRight size={21} aria-hidden="true" />
      </ScrollToTopLink>
    </div>
  );
}
