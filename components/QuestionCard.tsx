"use client";
// One question of any kind (MCQ / short auto-marked / written self-marked),
// AoPS style: try first, laddered hints, worked solutions after an attempt.
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { MCQ, Question, ShortQ, WrittenQ } from "@/lib/types";
import { checkAnswer, checkWithTraps, displayAnswer, type CheckStatus } from "@/lib/answerCheck";
import { suggestMarks } from "@/lib/writtenCheck";
import { optionOrder } from "@/lib/optionOrder";
import { Diagram, Rich, RichInline } from "./Rich";
import { AnswerInput } from "./AnswerInput";
import { AskAI } from "./AskAI";
import { useStore } from "@/lib/store";
import { MAX_STUDENT_ANSWER_CHARS, requestAiMark, type AiMarkResult } from "@/lib/aiMark";
import { shouldHideVoiceAnswer } from "@/lib/useSpeechToText";
import { VoiceAnswerButton } from "./VoiceAnswerButton";
import { PhotoAnswerButton } from "./PhotoAnswerButton";

function FlagButton({ qid }: { qid: string }) {
  const { data, flagQuestion } = useStore();
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  if (data.flags[qid]) return <span className="text-xs text-ink-2">🚩 Reported — thanks!</span>;
  if (!open)
    return (
      <button type="button" className="btn btn-ghost btn-sm text-xs" onClick={() => setOpen(true)}>
        🚩 Something wrong?
      </button>
    );
  return (
    <form
      className="flex w-full basis-full flex-wrap items-center gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        flagQuestion(qid, note.trim() || "(no note)");
        setOpen(false);
      }}
    >
      <input className="input max-w-sm flex-1 text-sm" value={note} onChange={(e) => setNote(e.target.value)} placeholder="What looks wrong? (optional)" maxLength={300} aria-label="What looks wrong?" autoFocus />
      <button type="submit" className="btn btn-secondary btn-sm">
        Report
      </button>
      <button type="button" className="btn btn-ghost btn-sm" onClick={() => setOpen(false)}>
        Cancel
      </button>
    </form>
  );
}

export interface QuestionOutcome {
  /** 0..1 */
  score: number;
  correct: boolean;
  hints: number;
  tries: number;
  solutionShown: boolean;
  answer: string | number;
  slip?: string;
  aiResult?: AiMarkResult;
  kwMarks?: boolean[];
  fallbackNote?: string;
}

export interface QuestionCardProps {
  q: Question;
  topicId?: string;
  /** practice: instant feedback · exam: collect answers only · review: like practice */
  mode?: "practice" | "exam" | "review";
  /** Restore a finished question (from an autosaved attempt). */
  restored?: { answer?: string | number; outcome?: QuestionOutcome };
  onDone?: (o: QuestionOutcome) => void;
  /** Exam mode: answer changed. */
  onAnswer?: (answer: string | number) => void;
  number?: number;
  total?: number;
  /** Show the "Next" call-to-action inside the feedback panel. */
  onNext?: () => void;
  nextLabel?: string;
}

const HINT_DELAY_MS = 12000;
const MAX_TRIES = 2;

const DIFF_STYLE: Record<string, string> = {
  warmup: "bg-good-soft text-good",
  core: "bg-info-soft text-info",
  challenge: "bg-accent-soft text-warn",
};
const DIFF_LABEL: Record<string, string> = { warmup: "Warm-up", core: "Core", challenge: "Challenge" };

export function guideHref(topicId: string | undefined, guideRef: string | undefined): string | null {
  if (!topicId || !guideRef) return null;
  return `/topic/${topicId}?tab=learn#sec-${guideRef}`;
}

/** Shows its children once she has stopped typing: half an answer, such as "3.", is always unreadable. */
function AfterPause({ children }: { children: ReactNode }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setOn(true), 1200);
    return () => clearTimeout(t);
  }, []);
  return on ? children : null;
}

export function QuestionCard(props: QuestionCardProps) {
  const { q, mode = "practice" } = props;
  return (
    <article className="card p-4 sm:p-6" aria-label={props.number ? `Question ${props.number}` : "Question"}>
      <header className="mb-3 flex flex-wrap items-center gap-2 text-xs">
        {props.number ? (
          <span className="font-extrabold text-ink-2">
            Question {props.number}
            {props.total ? ` of ${props.total}` : ""}
          </span>
        ) : null}
        <span className={`chip border-0 ${DIFF_STYLE[q.difficulty]}`}>{DIFF_LABEL[q.difficulty]}</span>
        {q.kind === "written" ? <span className="chip">{q.marks} mark{q.marks === 1 ? "" : "s"}</span> : null}
      </header>
      <Rich text={q.question} className="text-[1.05rem]" />
      {q.diagram ? <Diagram svg={q.diagram} /> : null}
      <div className="mt-4">
        {q.kind === "mcq" ? <McqBody {...props} q={q} mode={mode} /> : q.kind === "short" ? <ShortBody {...props} q={q} mode={mode} /> : <WrittenBody {...props} q={q} mode={mode} />}
      </div>
    </article>
  );
}

// ---------------------------------------------------------------- hints
/** Seconds until hints unlock, counted from when the question first appeared (0 after a wrong try). */
function useHintGate(wrongTries: number) {
  const [left, setLeft] = useState(Math.ceil(HINT_DELAY_MS / 1000));
  const started = useRef<number | null>(null);
  useEffect(() => {
    if (wrongTries > 0) return;
    started.current ??= Date.now();
    const t0 = started.current;
    const t = setInterval(() => {
      const l = Math.max(0, Math.ceil((t0 + HINT_DELAY_MS - Date.now()) / 1000));
      setLeft(l);
      if (l === 0) clearInterval(t);
    }, 1000);
    return () => clearInterval(t);
  }, [wrongTries]);
  return wrongTries > 0 ? 0 : left;
}

function HintLadder({ hints, shown, onReveal, waitSeconds, disabled }: { hints: string[]; shown: number; onReveal: () => void; waitSeconds: number; disabled?: boolean }) {
  if (!hints.length) return null;
  return (
    <div className="mt-4 space-y-2">
      {hints.slice(0, shown).map((h, i) => (
        <div key={i} className="animate-pop rounded-xl border border-line bg-warn-soft px-3 py-2 text-sm">
          <span className="font-extrabold">Hint {i + 1}: </span>
          <RichInline text={h} />
        </div>
      ))}
      {shown < hints.length && !disabled ? (
        <button type="button" className="btn btn-ghost btn-sm" onClick={onReveal} disabled={waitSeconds > 0}>
          💡 {shown === 0 ? "I'm stuck — give me a hint" : "Another hint"}
          {waitSeconds > 0 ? ` (have a go first · ${waitSeconds}s)` : ` (${shown + 1}/${hints.length})`}
        </button>
      ) : null}
    </div>
  );
}

function Verdict({ status, children }: { status: "correct" | "incorrect" | "partial" | "close"; children?: React.ReactNode }) {
  const style =
    status === "correct" ? "border-good bg-good-soft" : status === "partial" || status === "close" ? "border-warn bg-warn-soft" : "border-bad bg-bad-soft";
  const title = status === "correct" ? "✅ Correct" : status === "partial" ? "🟡 Partly there" : status === "close" ? "🟡 Almost" : "Not this time";
  return (
    <div className={`animate-pop mt-4 rounded-xl border-l-4 p-4 ${style}`} role="status" aria-live="polite">
      <div className="font-extrabold">{title}</div>
      {children ? <div className="mt-2 space-y-3 text-[0.98rem]">{children}</div> : null}
    </div>
  );
}

function AfterPanel({ q, topicId, onNext, nextLabel, answerText }: { q: Question; topicId?: string; onNext?: () => void; nextLabel?: string; answerText?: string }) {
  const href = guideHref(topicId ?? q.topicId, q.guideRef);
  const solutions = q.kind !== "mcq" ? q.solutions : undefined;
  return (
    <>
      {solutions?.length ? (
        <details className="rounded-xl border border-line bg-surface p-3">
          <summary className="cursor-pointer font-bold">🔀 Another way to see it</summary>
          <div className="mt-2 space-y-3">
            {solutions.map((m, i) => (
              <div key={i}>
                <div className="font-bold">{m.label}</div>
                <ol className="rich-ol mt-1">
                  {m.steps.map((s, j) => (
                    <li key={j}>
                      <RichInline text={s} />
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </details>
      ) : null}
      {q.kind !== "mcq" && q.commonError ? (
        <p className="text-sm">
          <span className="font-bold">⚠️ Common slip: </span>
          <RichInline text={q.commonError} />
        </p>
      ) : null}
      <div className="flex flex-wrap items-center gap-2">
        {q.strategy ? <span className="chip">🧠 Strategy: {q.strategy}</span> : null}
        {href ? (
          <Link href={href} className="btn btn-ghost btn-sm">
            📖 Back to the lesson
          </Link>
        ) : null}
        <AskAI
          compact
          context={`Question: ${q.question}\n${answerText ? `My answer: ${answerText}\n` : ""}${q.kind === "mcq" ? `Correct answer: ${q.options[q.answerIndex]}\nExplanation: ${q.explanation}` : q.kind === "short" ? `Correct answer: ${displayAnswer(q.answer)}\nSolution: ${q.solution.join(" ")}` : `Model answer: ${q.modelAnswer}`}`}
        />
        <FlagButton qid={q.id} />
        {onNext ? (
          <button type="button" className="btn btn-primary ml-auto" onClick={onNext} autoFocus>
            {nextLabel ?? "Next →"}
          </button>
        ) : null}
      </div>
    </>
  );
}

// ------------------------------------------------------------------ MCQ
function McqBody({ q, mode, restored, onDone, onAnswer, topicId, onNext, nextLabel }: QuestionCardProps & { q: MCQ }) {
  const order = useMemo(() => optionOrder(q.id, q.options), [q.id, q.options]);
  const [picked, setPicked] = useState<number | null>(typeof restored?.answer === "number" ? restored.answer : null);
  const [done, setDone] = useState<QuestionOutcome | null>(restored?.outcome ?? null);
  const [hints, setHints] = useState(restored?.outcome?.hints ?? 0);
  const wait = useHintGate(0);
  const exam = mode === "exam";
  const groupRef = useRef<HTMLDivElement>(null);

  function check() {
    if (picked === null || done) return;
    const correct = picked === q.answerIndex;
    const o: QuestionOutcome = { score: correct ? 1 : 0, correct, hints, tries: 1, solutionShown: false, answer: picked };
    setDone(o);
    onDone?.(o);
  }

  // Keys 1–4 pick an option (and focus it); Enter checks the pick.
  useEffect(() => {
    if (done || exam) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      const el = e.target instanceof Element ? e.target : null;
      if (el && (el.closest("input, textarea, select") || (el as HTMLElement).isContentEditable)) return;
      const n = Number(e.key);
      if (Number.isInteger(n) && n >= 1 && n <= order.length) {
        setPicked(order[n - 1]);
        groupRef.current?.querySelectorAll<HTMLElement>('[role="radio"]')[n - 1]?.focus();
        return;
      }
      if (e.key !== "Enter" || picked === null) return;
      // A focused button or link (Check, a hint, another option, page navigation) handles its own Enter;
      // only the picked option itself, or no control at all, means "check my pick".
      const control = el?.closest("button, a, summary");
      if (control && !(groupRef.current?.contains(control) && control.getAttribute("aria-checked") === "true")) return;
      // Cancel the key: otherwise its keypress clicks the Next button that check() reveals and focuses.
      e.preventDefault();
      check();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div>
      <div ref={groupRef} className="grid gap-2" role="radiogroup" aria-label="Options">
        {order.map((oi, pos) => {
          const isPicked = picked === oi;
          const isAnswer = oi === q.answerIndex;
          let style = "border-line bg-surface hover:border-brand";
          if (done && !exam) {
            if (isAnswer) style = "border-good bg-good-soft";
            else if (isPicked) style = "border-bad bg-bad-soft";
            else style = "border-line bg-surface opacity-70";
          } else if (isPicked) style = "border-brand bg-brand-soft";
          return (
            <button
              key={oi}
              type="button"
              role="radio"
              aria-checked={isPicked}
              disabled={!!done && !exam}
              onClick={() => {
                setPicked(oi);
                if (exam) onAnswer?.(oi);
              }}
              className={`flex min-h-12 items-center gap-3 rounded-xl border-2 px-3 py-2 text-left transition ${style}`}
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface-2 text-sm font-extrabold text-ink-2">{pos + 1}</span>
              <RichInline text={q.options[oi]} />
              {done && !exam && isAnswer ? <span className="ml-auto" aria-label="correct answer">✓</span> : null}
            </button>
          );
        })}
      </div>
      {!exam && !done ? (
        <>
          <HintLadder hints={q.hints} shown={hints} onReveal={() => setHints((h) => h + 1)} waitSeconds={wait} />
          <div className="mt-4 flex gap-2">
            <button type="button" className="btn btn-primary" onClick={check} disabled={picked === null}>
              Check answer
            </button>
          </div>
        </>
      ) : null}
      {!exam && done ? (
        <Verdict status={done.correct ? "correct" : "incorrect"}>
          <Rich text={q.explanation} />
          <AfterPanel q={q} topicId={topicId} onNext={onNext} nextLabel={nextLabel} answerText={picked !== null ? q.options[picked] : undefined} />
        </Verdict>
      ) : null}
    </div>
  );
}

// ---------------------------------------------------------------- Short
function ShortBody({ q, mode, restored, onDone, onAnswer, topicId, onNext, nextLabel }: QuestionCardProps & { q: ShortQ }) {
  const [value, setValue] = useState(typeof restored?.answer === "string" ? restored.answer : "");
  const [done, setDone] = useState<QuestionOutcome | null>(restored?.outcome ?? null);
  const [hints, setHints] = useState(restored?.outcome?.hints ?? 0);
  const [tries, setTries] = useState(restored?.outcome?.tries ?? 0);
  const [msg, setMsg] = useState<{ status: CheckStatus; text?: string } | null>(null);
  const [slip, setSlip] = useState<string | undefined>(undefined);
  const wait = useHintGate(tries);
  const exam = mode === "exam";

  function finish(o: QuestionOutcome) {
    setDone(o);
    onDone?.(o);
  }

  function check() {
    if (done || !value.trim()) return;
    const r = checkWithTraps(q.answer, value, q.traps);
    if (r.status === "invalid" || r.status === "close") {
      setMsg({ status: r.status, text: r.feedback });
      return;
    }
    const nTries = tries + 1;
    setTries(nTries);
    if (r.status === "correct") {
      finish({ score: 1, correct: true, hints, tries: nTries, solutionShown: false, answer: value, slip });
      setMsg(null);
      return;
    }
    const thisSlip = r.feedback && q.traps?.some((t) => t.feedback === r.feedback) ? r.feedback : slip;
    setSlip(thisSlip);
    if (nTries >= MAX_TRIES) {
      finish({ score: 0, correct: false, hints, tries: nTries, solutionShown: true, answer: value, slip: thisSlip });
      setMsg({ status: "incorrect", text: r.feedback });
    } else {
      setMsg({ status: "incorrect", text: r.feedback });
    }
  }

  function giveUp() {
    finish({ score: 0, correct: false, hints, tries: Math.max(tries, 1), solutionShown: true, answer: value, slip });
  }

  // Exam mode collects answers without marking them, so warn while she can still retype an unreadable one.
  const typed = exam && value.trim() ? checkAnswer(q.answer, value) : null;
  const unreadable = typed?.status === "invalid" ? (typed.feedback ?? "Try writing it another way.") : null;
  // Looking back at a finished exam: say what went wrong, as practice does.
  const reviewNote = done && !done.correct && !msg && restored?.outcome && value.trim() ? checkWithTraps(q.answer, value, q.traps).feedback : undefined;

  return (
    <div>
      <AnswerInput
        value={value}
        onChange={(v) => {
          setValue(v);
          setMsg(null);
          if (exam) onAnswer?.(v);
        }}
        onSubmit={exam ? undefined : check}
        type={q.answer.type}
        question={q.question}
        disabled={!!done && !exam}
      />
      {unreadable ? (
        <AfterPause key={value}>
          <p className="mt-3 rounded-xl bg-info-soft px-3 py-2 text-sm" role="status" aria-live="polite">
            <strong>I can’t read this yet, so it would score 0. </strong>
            {unreadable}
          </p>
        </AfterPause>
      ) : null}
      {!exam && !done ? (
        <>
          {msg ? (
            <div
              className={`animate-pop mt-3 rounded-xl px-3 py-2 text-sm ${msg.status === "incorrect" ? "animate-shake bg-bad-soft" : msg.status === "close" ? "bg-warn-soft" : "bg-info-soft"}`}
              role="status"
              aria-live="polite"
            >
              {msg.status === "incorrect" ? <strong>Not quite. </strong> : msg.status === "close" ? <strong>Almost! </strong> : null}
              {msg.text ? <RichInline text={msg.text} /> : msg.status === "incorrect" ? "Check your working and have another go — or take a hint." : null}
              {msg.status === "incorrect" && tries < MAX_TRIES ? <span className="block text-ink-2">You have one more try.</span> : null}
            </div>
          ) : null}
          <HintLadder hints={q.hints} shown={hints} onReveal={() => setHints((h) => h + 1)} waitSeconds={wait} />
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" className="btn btn-primary" onClick={check} disabled={!value.trim()}>
              Check answer
            </button>
            {tries > 0 || hints >= q.hints.length ? (
              <button type="button" className="btn btn-ghost" onClick={giveUp}>
                Show me the solution
              </button>
            ) : null}
          </div>
        </>
      ) : null}
      {!exam && done ? (
        <Verdict status={done.correct ? "correct" : "incorrect"}>
          {/* Only specific feedback on the last wrong answer (a trap or checker hint) — never a "try again" prompt. */}
          {!done.correct && msg?.status === "incorrect" && msg.text ? <p className="font-semibold"><RichInline text={msg.text} /></p> : null}
          {reviewNote ? <p className="font-semibold"><RichInline text={reviewNote} /></p> : null}
          <p>
            <span className="font-bold">Answer: </span>
            <RichInline text={displayAnswer(q.answer)} />
          </p>
          <div>
            <div className="font-bold">Worked solution</div>
            <ol className="rich-ol mt-1">
              {q.solution.map((s, i) => (
                <li key={i}>
                  <RichInline text={s} />
                </li>
              ))}
            </ol>
          </div>
          <AfterPanel q={q} topicId={topicId} onNext={onNext} nextLabel={nextLabel} answerText={value} />
        </Verdict>
      ) : null}
    </div>
  );
}

// -------------------------------------------------------------- Written
function WrittenBody({ q, mode, restored, onDone, onAnswer, topicId, onNext, nextLabel }: QuestionCardProps & { q: WrittenQ }) {
  const [value, setValue] = useState(typeof restored?.answer === "string" ? restored.answer : "");
  const [phase, setPhase] = useState<"answer" | "done">(restored?.outcome ? "done" : "answer");
  const [marking, setMarking] = useState(false);
  const [aiResult, setAiResult] = useState<AiMarkResult | null>(restored?.outcome?.aiResult ?? null);
  const [kwMarks, setKwMarks] = useState<boolean[] | null>(restored?.outcome?.kwMarks ?? null);
  const [fallbackNote, setFallbackNote] = useState<string | null>(restored?.outcome?.fallbackNote ?? null);
  const [hints, setHints] = useState(restored?.outcome?.hints ?? 0);
  const [result, setResult] = useState<QuestionOutcome | null>(restored?.outcome ?? null);
  const reqRef = useRef(0);
  const wait = useHintGate(0);
  const exam = mode === "exam";
  const enough = value.trim().length >= 3;
  const charCount = value.length;
  const nearLimit = charCount >= Math.floor(MAX_STUDENT_ANSWER_CHARS * 0.8);
  const overLimit = charCount > MAX_STUDENT_ANSWER_CHARS;

  const charCounter =
    charCount > 0 ? (
      <p
        role={overLimit ? "alert" : undefined}
        aria-live={nearLimit ? "polite" : undefined}
        className={`mt-1 text-right text-xs ${
          overLimit ? "font-bold text-bad" : nearLimit ? "font-semibold text-warn" : "text-ink-2"
        }`}
      >
        {overLimit
          ? `${charCount.toLocaleString()} / ${MAX_STUDENT_ANSWER_CHARS.toLocaleString()} characters — ${
              (charCount - MAX_STUDENT_ANSWER_CHARS).toLocaleString()
            } over the limit (shorten before submitting)`
          : nearLimit
            ? `${charCount.toLocaleString()} / ${MAX_STUDENT_ANSWER_CHARS.toLocaleString()} characters (approaching limit)`
            : `${charCount.toLocaleString()} / ${MAX_STUDENT_ANSWER_CHARS.toLocaleString()} characters`}
      </p>
    ) : null;

  if (exam) {
    return (
      <div>
        <textarea
          className="input min-h-32"
          value={value}
          placeholder="Write your answer and working here…"
          onChange={(e) => {
            setValue(e.target.value);
            onAnswer?.(e.target.value);
          }}
        />
        <PhotoAnswerButton
          value={value}
          onText={(next) => {
            setValue(next);
            onAnswer?.(next);
          }}
          question={q.question}
          resetKey={q.id}
        >
          <VoiceAnswerButton
            value={value}
            onText={(next) => {
              setValue(next);
              onAnswer?.(next);
            }}
            hidden={shouldHideVoiceAnswer(q, "maths")}
            resetKey={q.id}
          />
        </PhotoAnswerButton>
        {charCounter}
      </div>
    );
  }

  async function submitWritten() {
    if (phase !== "answer" || marking || !enough || overLimit) return;
    const trimmed = value.trim();
    const reqId = ++reqRef.current;
    setMarking(true);
    const qLevel = 'Year 8 Maths';

    const res = await requestAiMark({
      questionId: q.id,
      question: q.question,
      marks: q.marks,
      markScheme: q.markScheme,
      modelAnswer: q.modelAnswer,
      studentAnswer: trimmed,
      level: qLevel,
    });

    if (reqRef.current !== reqId) return;
    setMarking(false);

    if (res.ok) {
      const mr = res.result;
      const score = mr.marks > 0 ? Math.max(0, Math.min(1, mr.awarded / mr.marks)) : 0;
      const o: QuestionOutcome = {
        score,
        correct: mr.verdict === "full" || score >= 1,
        hints,
        tries: 1,
        solutionShown: false,
        answer: trimmed,
        aiResult: mr,
      };
      setAiResult(mr);
      setKwMarks(null);
      setFallbackNote(null);
      setResult(o);
      setPhase("done");
      onDone?.(o);
      return;
    }

    // Fallback when AI marking is unavailable or rate-limited: existing keyword matcher.
    const matched = suggestMarks(q, trimmed);
    const awarded = Math.min(q.marks, matched.filter(Boolean).length);
    const score = q.marks ? awarded / q.marks : 0;
    const note =
      res.code === "rate_limited"
        ? "Marked automatically by keywords (daily AI marking limit reached)."
        : "Marked automatically by keywords.";
    const o: QuestionOutcome = {
      score,
      correct: score >= 1,
      hints,
      tries: 1,
      solutionShown: false,
      answer: trimmed,
      kwMarks: matched,
      fallbackNote: note,
    };
    setAiResult(null);
    setKwMarks(matched);
    setFallbackNote(note);
    setResult(o);
    setPhase("done");
    onDone?.(o);
  }

  const awardedCount = aiResult
    ? aiResult.awarded
    : result
      ? Math.round(result.score * q.marks)
      : 0;
  const verdictStatus: "correct" | "partial" | "incorrect" = aiResult
    ? aiResult.verdict === "full"
      ? "correct"
      : aiResult.verdict === "partial"
        ? "partial"
        : "incorrect"
    : result?.correct
      ? "correct"
      : (result?.score ?? 0) > 0
        ? "partial"
        : "incorrect";

  return (
    <div>
      <textarea
        className="input min-h-32"
        value={value}
        disabled={phase !== "answer" || marking}
        placeholder="Write your answer and reasoning here…"
        onChange={(e) => setValue(e.target.value)}
        aria-label="Your written answer"
      />
      {phase === "answer" ? (
        <PhotoAnswerButton
          value={value}
          onText={setValue}
          question={q.question}
          disabled={marking}
          resetKey={q.id}
        >
          <VoiceAnswerButton
            value={value}
            onText={setValue}
            disabled={marking}
            hidden={shouldHideVoiceAnswer(q, "maths")}
            resetKey={q.id}
          />
        </PhotoAnswerButton>
      ) : null}
      {phase === "answer" ? charCounter : null}
      {phase === "answer" ? (
        <>
          <HintLadder hints={q.hints} shown={hints} onReveal={() => setHints((h) => h + 1)} waitSeconds={wait} disabled={marking} />
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="btn btn-primary"
              disabled={!enough || overLimit || marking}
              onClick={submitWritten}
            >
              {marking ? "Marking…" : "Mark my answer"}
            </button>
            {!enough && !marking ? <span className="text-sm text-ink-2">Write your answer first.</span> : null}
          </div>
          {marking ? (
            <div role="status" aria-live="polite" className="mt-3 flex items-center gap-2 rounded-xl border border-line bg-surface-2 px-3.5 py-2.5 text-sm font-semibold text-ink-2">
              <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-line border-t-brand" />
              <span>Marking…</span>
            </div>
          ) : null}
        </>
      ) : null}
      {phase === "done" && result ? (
        <Verdict status={verdictStatus}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-bold">
              Score: <strong>{awardedCount} / {q.marks}</strong> {q.marks === 1 ? "mark" : "marks"}
            </p>
            <span className="chip text-xs">
              {aiResult ? "AI marked" : fallbackNote ? "Keyword fallback" : "Saved score"}
            </span>
          </div>
          {fallbackNote ? <p className="text-xs font-semibold text-ink-2">{fallbackNote}</p> : null}
          {aiResult ? (
            <>
              <div className="rounded-xl border border-line bg-surface p-3.5">
                <div className="mb-2 text-sm font-bold">Mark scheme</div>
                <ul className="space-y-2 text-sm">
                  {aiResult.points.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span
                        aria-label={pt.awarded ? "Awarded" : "Not awarded"}
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                          pt.awarded ? "bg-good-soft text-good" : "bg-surface-2 text-ink-2"
                        }`}
                      >
                        {pt.awarded ? "✓" : "✕"}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className={pt.awarded ? "font-semibold" : "text-ink-2"}>
                          <RichInline text={pt.point} />
                        </div>
                        <p className="mt-0.5 text-xs text-ink-2">{pt.reason}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-line bg-surface p-3.5 text-sm">
                <div className="mb-1 text-xs font-extrabold uppercase tracking-wide text-brand">Feedback</div>
                <p>{aiResult.feedback}</p>
              </div>
            </>
          ) : kwMarks ? (
            <div className="rounded-xl border border-line bg-surface p-3.5">
              <div className="mb-2 text-sm font-bold">Mark scheme</div>
              <ul className="space-y-2 text-sm">
                {q.markScheme.map((p, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span
                      aria-label={kwMarks[i] ? "Matched" : "Not matched"}
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        kwMarks[i] ? "bg-good-soft text-good" : "bg-surface-2 text-ink-2"
                      }`}
                    >
                      {kwMarks[i] ? "✓" : "✕"}
                    </span>
                    <span className={kwMarks[i] ? "font-semibold" : "text-ink-2"}>
                      <RichInline text={p.point} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="rounded-xl border border-line bg-surface p-3.5">
              <div className="mb-1 text-sm font-bold">Mark scheme</div>
              <ul className="rich-ul text-sm">
                {q.markScheme.map((p, i) => (
                  <li key={i}>
                    <RichInline text={p.point} />
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="rounded-xl border border-line bg-surface p-3.5">
            <div className="mb-1 text-sm font-bold">Model answer</div>
            <Rich text={q.modelAnswer} />
          </div>
          <AfterPanel q={q} topicId={topicId} onNext={onNext} nextLabel={nextLabel} answerText={value} />
        </Verdict>
      ) : null}
    </div>
  );
}
