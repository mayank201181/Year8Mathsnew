// Corrections for a finished video, shown under the player (see lib/videoNotes.ts).
import { videoNotesFor } from "@/lib/videoNotes";

export function VideoNotes({ topicId, className = "" }: { topicId: string; className?: string }) {
  const notes = videoNotesFor(topicId);
  if (!notes.length) return null;
  return (
    <aside aria-label="Corrections to this video" className={`rounded-xl bg-warn-soft px-3 py-2 text-sm ${className}`}>
      <p className="font-extrabold">📌 Put right</p>
      <p className="text-ink-2">{notes.length === 1 ? "One line in this video isn't quite right. Learn it this way:" : "A few lines in this video aren't quite right. Learn them this way:"}</p>
      <ul className="mt-1 list-disc space-y-1 pl-5">
        {notes.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
    </aside>
  );
}
