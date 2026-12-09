import { ArrowRight, Sprout } from "lucide-react";
import { EntranceLink } from "@/components/intro-navigation";
import styles from "./entrance.module.css";

export default function HomePage() {
  return (
    <div className={styles.entrance}>
      <Sprout className={styles.sprout} strokeWidth={2.4} aria-hidden="true" />
      <h1>행복한 완벽주의</h1>
      <p>나를 이해하는 작은 시작</p>
      <EntranceLink className={`button ${styles.enter}`}>
        입장하기 <ArrowRight size={21} aria-hidden="true" />
      </EntranceLink>
    </div>
  );
}
