"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Topic } from "@/lib/types";
import { SITCOMS } from "@/lib/sitcoms";
import { useStore } from "@/lib/store";

/** Stars for finishing each chapter of a Claude-inspired Sitcom, and for finishing the whole episode. */
const CHAPTER_STARS = 1;
const LESSON_STARS = 5;

type LessonMessage =
  | { source: "y8-lesson"; topic: string; type: "hello"; chapters: unknown }
  | { source: "y8-lesson"; topic: string; type: "height"; value: unknown }
  | { source: "y8-lesson"; topic: string; type: "chapter-done"; chapter: unknown }
  | { source: "y8-lesson"; topic: string; type: "complete" }
  | { source: "y8-lesson"; topic: string; type: "theater"; on: unknown };

export const claudeSitcomChapterKey = (topicId: string, chapterId: string) => `lesson:claude-sitcom-${topicId}:${chapterId}`;

export function ClaudeSitcomCard({ topic }: { topic: Topic }) {
  const episode = SITCOMS[topic.id];
  const searchParams = useSearchParams();
  const autoOpen = searchParams.get("mode") === "claude-sitcom";
  const [open, setOpen] = useState(autoOpen);
  const [height, setHeight] = useState(860);
  const [theater, setTheater] = useState(false);
  const [chapters, setChapters] = useState<string[]>([]);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const { data, award } = useStore();
  const awardedRef = useRef(data.awarded);
  useLayoutEffect(() => {
    awardedRef.current = data.awarded;
  });

  useEffect(() => {
    if (!open || !episode) return;
    function onMessage(e: MessageEvent) {
      if (e.origin !== window.location.origin || !frameRef.current || e.source !== frameRef.current.contentWindow) return;
      const m = e.data as LessonMessage;
      if (!m || m.source !== "y8-lesson" || m.topic !== topic.id) return;
      if (m.type === "hello") {
        const ids = Array.isArray(m.chapters) ? m.chapters.filter((x): x is string => typeof x === "string") : [];
        setChapters(ids);
        const watched = ids.filter((id) => Boolean(awardedRef.current[claudeSitcomChapterKey(topic.id, id)]));
        frameRef.current.contentWindow?.postMessage({ source: "y8-app", type: "watched", ids: watched }, window.location.origin);
      } else if (m.type === "height") {
        if (typeof m.value === "number" && m.value > 240 && m.value < 20000) setHeight(Math.ceil(m.value));
      } else if (m.type === "chapter-done") {
        if (typeof m.chapter === "string") award(claudeSitcomChapterKey(topic.id, m.chapter), CHAPTER_STARS);
      } else if (m.type === "complete") {
        award(`lesson:claude-sitcom-${topic.id}`, LESSON_STARS);
      } else if (m.type === "theater") {
        setTheater(m.on === true);
      }
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [open, episode, topic.id, award]);

  useEffect(() => {
    if (!theater) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [theater]);

  if (!episode) return null;

  const totalChapters = chapters.length || episode.chapters;
  const watchedCount = chapters.length
    ? chapters.filter((id) => Boolean(data.awarded[claudeSitcomChapterKey(topic.id, id)])).length
    : Object.keys(data.awarded).filter((k) => k.startsWith(`lesson:claude-sitcom-${topic.id}:`)).length;
  const allDone = Boolean(data.awarded[`lesson:claude-sitcom-${topic.id}`]) || (totalChapters > 0 && watchedCount >= totalChapters);
  const embedHref = `${episode.href}?embed=1`;

  return (
    <section
      aria-labelledby="claude-sitcom-heading"
      className="card border-2 border-good/40 bg-gradient-to-b from-good-soft/35 to-surface p-4 sm:p-5"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 id="claude-sitcom-heading" className="text-lg font-extrabold leading-tight">
              Claude-inspired Sitcom
            </h2>
            <span className="chip border-0 bg-good-soft font-bold text-good">🎬 Claude-inspired</span>
            {allDone ? (
              <span className="chip border-0 bg-good text-white">✓ Watched</span>
            ) : watchedCount > 0 ? (
              <span className="chip border-0 bg-surface-2 text-ink-2">
                {watchedCount}/{totalChapters} scenes watched
              </span>
            ) : null}
          </div>
          <p className="mt-1.5 text-base font-bold text-ink">
            Ep {episode.episode}: &ldquo;{episode.title}&rdquo;{" "}
            <span className="text-sm font-semibold text-ink-2">
              · {episode.minutes} min · {totalChapters} scenes
            </span>
          </p>
          <p className="mt-1 text-sm leading-relaxed text-ink-2">
            {episode.dek} Earn a star for every scene you finish, plus 5 bonus stars for completing the episode.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={`claude-sitcom-player-${topic.id}`}
            className="btn btn-primary min-h-11"
          >
            {open ? "Hide episode" : "▶ Watch Claude-inspired Sitcom"}
          </button>
          <a
            href={episode.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-sm min-h-11"
          >
            Open in a new tab ↗
          </a>
          {episode.youtubeId ? (
            <a
              href={`https://www.youtube.com/watch?v=${episode.youtubeId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm min-h-11"
            >
              ▶ Watch on YouTube ↗
            </a>
          ) : null}
        </div>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-ink-2">
        <a href="/lessons/claude-sitcom.html" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-ink">
          All Claude-inspired episodes ↗
        </a>
        <span aria-hidden>·</span>
        <span>Narrated animated scenes · Chapters · Full script</span>
      </div>

      {open ? (
        <div
          id={`claude-sitcom-player-${topic.id}`}
          className={theater ? "fixed inset-0 z-[100] bg-[#05101A]" : "mt-4"}
        >
          <iframe
            ref={frameRef}
            src={embedHref}
            title={`${topic.title} — Claude-inspired Sitcom`}
            className="block w-full border-0"
            style={theater ? { height: "100%" } : { height }}
            allow="fullscreen; autoplay; screen-wake-lock"
            allowFullScreen
          />
        </div>
      ) : null}
    </section>
  );
}
