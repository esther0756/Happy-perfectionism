"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock3,
  Info,
  LockKeyhole,
  RotateCcw,
} from "lucide-react";
import {
  assessmentConfig,
  getAssessmentOutcome,
  rankAssessmentTotals,
  questions,
  shuffledQuestionIds,
  type Answer,
} from "@/config/assessment";
import { useApp } from "@/lib/state";
import { AssessmentResult } from "@/components/assessment-result";
import { Modal, PageIntro } from "@/components/ui";

const answerLabels = { 1: "매우 그렇지 않다", 2: "그렇지 않다", 3: "그렇다", 4: "매우 그렇다" } as const;

export default function TestPage() {
  const { quiz, setQuiz, data } = useApp();
  const [confirmRestart, setConfirmRestart] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const advanceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancelAdvance = () => {
    if (advanceTimer.current !== null) clearTimeout(advanceTimer.current);
    advanceTimer.current = null;
  };
  useEffect(() => () => {
    if (advanceTimer.current !== null) clearTimeout(advanceTimer.current);
  }, []);
  const answered = Object.keys(quiz.answers).length;
  const question = questions.find((q) => q.id === quiz.order[quiz.index]);
  const outcome = getAssessmentOutcome(quiz.answers);
  const savedTotals = data.savedResultTotals;
  const result = quiz.completed && outcome.status === "complete" ? outcome
    : !quiz.order.length && savedTotals ? rankAssessmentTotals(type => savedTotals[type]) : null;
  const showResult = !!result;
  const start = () => {
    cancelAdvance();
    setQuiz({
      order: shuffledQuestionIds(),
      answers: {},
      index: 0,
      completed: false,
    });
    setConfirmRestart(false);
  };
  const move = (direction: number) => {
    cancelAdvance();
    setQuiz((q) => ({ ...q, index: Math.max(0, Math.min(q.order.length - 1, q.index + direction)) }));
    requestAnimationFrame(() => heading.current?.focus());
  };
  const chooseAnswer = (questionId: number, value: Answer) => {
    cancelAdvance();
    setQuiz((q) => ({ ...q, answers: { ...q.answers, [questionId]: value } }));
    if (quiz.index === quiz.order.length - 1) return;
    // Briefly show the selected answer, then advance only the question answered.
    advanceTimer.current = setTimeout(() => {
      advanceTimer.current = null;
      setQuiz((q) => q.order[q.index] === questionId && !q.completed
        ? { ...q, index: Math.min(q.index + 1, q.order.length - 1) }
        : q);
      requestAnimationFrame(() => heading.current?.focus());
    }, 300);
  };
  const finish = () => {
    cancelAdvance();
    if (outcome.status === "complete") {
      setQuiz((q) => ({ ...q, completed: true }));
      window.scrollTo({ top: 0, behavior: "smooth" });
      requestAnimationFrame(() =>
        document
          .getElementById("result-heading")
          ?.focus({ preventScroll: true }),
      );
    }
  };
  return (
    <div className="narrow-page">
      <PageIntro
        eyebrow={
          showResult ? "나의 완벽주의 유형" : "나를 이해하는 첫 번째 걸음"
        }
        title={
          showResult
            ? "지금 나의 마음은 이런 모습이에요."
            : "나의 완벽주의를 만나볼까요?"
        }
      >
        <p>
          {showResult
            ? "잘하고 싶은 마음을 이해하는 것부터, 조금 더 편안한 나로 나아가요."
            : "정답은 없어요. 요즘 나의 모습과 가장 가까운 쪽을 골라주세요."}
        </p>
      </PageIntro>
      {!quiz.order.length && !result ? (
        <>
          <section className="panel test-intro-card">
            <Image
              className="test-leaves"
              src="/assessment-leaves.webp"
              alt=""
              width={640}
              height={353}
              unoptimized
            />
            <h2>
              잘하고 싶은 마음에도
              <br />
              여러 모습이 있어요.
            </h2>
            <div className="test-facts">
              <span>
                <Check size={17} />
                {questions.length}문항 · 1~4점 중 선택
              </span>
              <span>
                <Clock3 size={17} />
                나를 돌아보는 약 5분의 시간
              </span>
              <span>
                <LockKeyhole size={17} />
                사이트를 닫으면 응답이 사라져요
              </span>
            </div>
            <div className="gentle-note">
              <Info size={17} />
              <span>
                모든 질문에 답하면 유형별 점수를 합산해 나의 완벽주의 유형을
                보여드려요. 나를 이해하는 가벼운 실마리로 만나보세요.
              </span>
            </div>
            <button className="button primary full" onClick={start}>
              질문 시작하기 <ArrowRight size={17} />
            </button>
          </section>
          <p className="source-note">
            1~20번 출처: {assessmentConfig.source} 21~25번은 프로젝트에서 추가한 충분형 문항입니다.
            <br />
            전문적인 심리 진단은 아니지만, 나를 돌아보는 데 도움이 될 수 있어요.
          </p>
        </>
      ) : result ? (
        <>
          <AssessmentResult outcome={result} />
          {quiz.completed && <details className="response-list">
            <summary>내가 선택한 응답 다시 살펴보기</summary>
            {questions.map((q) => (
              <div className="response-item" key={q.id}>
                <span>{q.text}</span>
                <strong>{quiz.answers[q.id]} / 4</strong>
              </div>
            ))}
          </details>}
          <div className="button-row">
            {quiz.completed && <button
              className="button ghost small"
              onClick={() => {
                setQuiz((q) => ({ ...q, completed: false, index: 0 }));
              }}
            >
              <ArrowLeft size={14} />
              응답 수정하기
            </button>}
            <button
              className="button ghost small"
              onClick={() => setConfirmRestart(true)}
            >
              <RotateCcw size={14} />
              처음부터 다시
            </button>
          </div>
        </>
      ) : (
        question && (
          <>
            <div className="quiz-top">
              <span>
                <strong>{answered}</strong> / {questions.length}개 응답
              </span>
              <span>나의 속도로, 천천히</span>
            </div>
            <div
              className="progress-track"
              role="progressbar"
              aria-label="검사 응답 진행률"
              aria-valuemin={0}
              aria-valuemax={questions.length}
              aria-valuenow={answered}
            >
              <div
                className="progress-fill"
                style={{ width: `${(answered / questions.length) * 100}%` }}
              />
            </div>
            <section className="panel question-panel">
              <div className="question-number">
                질문 {String(quiz.index + 1).padStart(2, "0")}{" "}
                <span className="fine-print">/ {questions.length}</span>
              </div>
              <h2
                className="question-title"
                ref={heading}
                tabIndex={-1}
                id="question-text"
              >
                {question.text}
              </h2>
              <fieldset
                className="answer-options"
                aria-labelledby="question-text"
              >
                <legend className="sr-only">1점에서 4점 사이의 응답</legend>
                {([1, 2, 3, 4] as Answer[]).map((value) => (
                  <label
                    key={value}
                    className={`answer-option ${quiz.answers[question.id] === value ? "selected" : ""}`}
                  >
                    <input
                      type="radio"
                      name={`question-${question.id}`}
                      value={value}
                      checked={quiz.answers[question.id] === value}
                      onChange={() => chooseAnswer(question.id, value)}
                      onClick={() => {
                        if (quiz.answers[question.id] === value) chooseAnswer(question.id, value);
                      }}
                      aria-label={`${value}점, ${answerLabels[value]}`}
                    />
                    <span className="answer-number">{value}</span>
                    <small>
                      {answerLabels[value]}
                    </small>
                  </label>
                ))}
              </fieldset>
              <p className="fine-print">
                답을 선택하면 다음 질문으로 자동 이동해요. 마지막 질문에서는 결과 확인 버튼을 눌러주세요.
                <br />
                1점에 가까울수록 ‘매우 그렇지 않다’, 4점에 가까울수록 ‘매우
                그렇다’예요.
              </p>
              <div className="quiz-controls">
                <button
                  className="button ghost"
                  disabled={quiz.index === 0}
                  onClick={() => move(-1)}
                >
                  <ArrowLeft size={16} />
                  이전 질문
                </button>
                {quiz.index < questions.length - 1 ? (
                  <button
                    className="button primary"
                    disabled={!quiz.answers[question.id]}
                    onClick={() => move(1)}
                  >
                    다음 질문 <ArrowRight size={16} />
                  </button>
                ) : (
                  <button
                    className="button primary"
                    disabled={answered !== questions.length}
                    onClick={finish}
                  >
                    응답 마치고 확인하기 <Check size={16} />
                  </button>
                )}
              </div>
            </section>
            <p className="quiz-bottom">
              이전 답변도 수정할 수 있어요.
              <br />
              새로고침하거나 사이트를 닫으면 응답이 사라져요.
            </p>
            <button
              className="button ghost small"
              onClick={() => { cancelAdvance(); setConfirmRestart(true); }}
            >
              <RotateCcw size={14} />
              처음부터 다시
            </button>
          </>
        )
      )}
      <Modal
        open={confirmRestart}
        onClose={() => setConfirmRestart(false)}
        title="새로운 마음으로 시작할까요?"
      >
        <p>지금까지 고른 응답을 지우고, 질문을 다시 섞어요.</p>
        <div className="button-row">
          <button
            className="button secondary"
            onClick={() => setConfirmRestart(false)}
          >
            계속 이어가기
          </button>
          <button className="button primary" onClick={start}>
            새로 시작하기
          </button>
        </div>
      </Modal>
    </div>
  );
}
