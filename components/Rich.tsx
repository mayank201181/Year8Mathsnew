// Markdown-lite + {{maths}} renderer used for every piece of content text.
// See the format notes at the top of lib/types.ts.
import { Fragment, type ReactNode } from "react";
import { toMathML } from "@/lib/mathml";
import { splitScripts, svgScripts, type Piece } from "@/lib/scripts";

/**
 * Recurring decimals are typed with a combining dot (0.27 with U+0307 after the 7). The app's font has no such mark, so
 * browsers put it beside the digit or on the next one: draw it centred above its digit instead (.rdot in globals.css).
 */
function dotted(text: string): ReactNode {
  if (!text.includes("\u0307")) return text;
  return text.split(/((?:[\d.]*[\da-z]\u0307)+\d*)/g).map((part, i) =>
    i % 2 === 0 ? (
      part
    ) : (
      <span key={i} className="whitespace-nowrap">
        {part.split(/([\da-z]\u0307)/g).map((s, j) =>
          j % 2 === 0 ? (
            s
          ) : (
            <span key={j} className="rdot">
              {s[0]}
              <span className="sr-only">{"\u0307"}</span>
            </span>
          ),
        )}
      </span>
    ),
  );
}

// Keys are positions within one render call, so re-rendering the same text keeps
// the same DOM (no remounts: text selection and aria-live regions survive).

/** Ordinary words, with E_k and 10^(−3) set as small lowered and raised letters (lib/scripts.ts). */
function words(text: string, code = false, joined = false): ReactNode {
  const pieces = splitScripts(text, code, joined);
  return pieces.length === 1 ? dotted(text) : pieces.map(piece);
}

function piece(p: Piece, i: number): ReactNode {
  if (typeof p === "string") return <Fragment key={i}>{dotted(p)}</Fragment>;
  return p.kind === "sub" ? <sub key={i}>{p.body.map(piece)}</sub> : <sup key={i}>{p.body.map(piece)}</sup>;
}

/** What stands between two backticks. Maths in it is typeset; the rest keeps its asterisks. */
function codeText(text: string): ReactNode {
  if (!text.includes("{{")) return words(text, true);
  return text.split(/(\{\{[\s\S]+?\}\}(?!\}))/g).map((part, i) =>
    part.startsWith("{{") && part.endsWith("}}") ? (
      <span key={i} className="math" dangerouslySetInnerHTML={{ __html: toMathML(part.slice(2, -2)) }} />
    ) : (
      <Fragment key={i}>{words(part, true)}</Fragment>
    ),
  );
}

/** Inline: {{maths}}, **bold**, *italic*, `code`. Newlines become <br/>. */
export function renderInline(text: string): ReactNode[] {
  // Each piece of maths becomes one private-use character, so bold and italic can wrap round it: **{{3/4}} of the class**.
  const maths: string[] = [];
  const flat = String(text ?? "").replace(/\{\{([\s\S]+?)\}\}(?!\})/g, (_m, inner: string) => {
    maths.push(inner);
    return String.fromCharCode(0xe000 + maths.length - 1);
  });
  return renderStyled(flat, maths);
}

/** Code keeps its asterisks: `10*hits` is not italic. */
function plainCode(text: string, maths: string[]): string {
  return text.replace(/[\uE000-\uF8FF]/g, (c) => c.charCodeAt(0) - 0xe000 < maths.length ? `{{${maths[c.charCodeAt(0) - 0xe000]}}}` : c);
}

function renderStyled(text: string, maths: string[]): ReactNode[] {
  const out: ReactNode[] = [];
  const k = () => out.length;
  // ***both***, **bold (may hold *italic*)**, `code`, *italic (may hold **bold**)*, line break, maths
  const tokens = text.split(
    /(\*\*\*[^*]+\*\*\*|\*\*(?:[^*]|\*(?![*\s])(?:\{\{[\s\S]+?\}\}(?!\})|[^*{]|\{(?!\{))+\*)+?\*\*|`[^`]+`|\*(?!\*)(?:[^*\s]|\*\*[^*]+\*\*)(?:[^*]|\*\*[^*]+\*\*)*\*|\n|[\uE000-\uF8FF])/g,
  );
  let styled = false; // the token before was bold or italic, with nothing in between
  for (const t of tokens) {
    if (!t) continue;
    const m = t.length === 1 ? maths[t.charCodeAt(0) - 0xe000] : undefined;
    if (m !== undefined) out.push(<span key={k()} className="math" dangerouslySetInnerHTML={{ __html: toMathML(m) }} />);
    else if (t === "\n") out.push(<br key={k()} />);
    else if (/^\*\*\*[^*]+\*\*\*$/.test(t)) out.push(<strong key={k()}><em>{renderStyled(t.slice(3, -3), maths)}</em></strong>);
    else if (t.startsWith("**") && t.endsWith("**") && t.length > 4) out.push(<strong key={k()}>{renderStyled(t.slice(2, -2), maths)}</strong>);
    else if (t.startsWith("`") && t.endsWith("`") && t.length > 2) out.push(<code key={k()}>{codeText(plainCode(t.slice(1, -1), maths))}</code>);
    else if (t.startsWith("*") && t.endsWith("*") && t.length > 2) out.push(<em key={k()}>{renderStyled(t.slice(1, -1), maths)}</em>);
    else out.push(<Fragment key={k()}>{words(t, false, styled)}</Fragment>);
    styled = /^\*/.test(t) && t.endsWith("*") && t.length > 2;
  }
  return out;
}

/** Cells of one table row. A | inside {{maths}}, as in {{|v|}} or {{P(A | B)}}, is not a cell wall, and neither is one inside `code`. (splitRowKeepMaths) */
function splitRow(l: string): string[] {
  const bars: string[] = [];
  const kept = l.replace(/\{\{[\s\S]*?\}\}(?!\})|`[^`\n]*`/g, (m) => (bars.push(m), `\u0001${bars.length - 1}\u0001`));
  return kept
    .trim()
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((c) => c.replace(/\u0001(\d+)\u0001/g, (_m, i: string) => bars[Number(i)]).trim());
}

function renderTable(lines: string[], key: number): ReactNode {
  const rows = lines.filter((l) => !/^\s*\|?\s*:?-{2,}/.test(l));
  const [head, ...body] = rows.map(splitRow);
  return (
    <div key={key} className="rich-table-wrap">
      <table className="rich-table">
        <thead>
          <tr>{head.map((c, i) => <th key={i}>{renderInline(c)}</th>)}</tr>
        </thead>
        <tbody>
          {body.map((r, i) => (
            <tr key={i}>{r.map((c, j) => <td key={j}>{renderInline(c)}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Block-level renderer: paragraphs, bullets, numbered lists, tables, callouts, calc lines. */
export function renderBlocks(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const k = () => out.length;
  const blocks = String(text ?? "").replace(/\r\n/g, "\n").split(/\n\s*\n/);
  for (const block of blocks) {
    if (!block.trim()) continue;
    const lines = block.split("\n");
    // Group consecutive lines of the same kind inside a block.
    let i = 0;
    while (i < lines.length) {
      const line = lines[i];
      if (/^ {0,3}#{2,4}\s+/.test(line)) {
        out.push(<h4 key={k()} className="mt-4 mb-1.5 text-base font-extrabold text-ink">{renderInline(line.replace(/^ {0,3}#{2,4}\s+/, ""))}</h4>);
        i++;
      } else if (/^\s*\|/.test(line)) {
        const tbl: string[] = [];
        while (i < lines.length && /^\s*\|/.test(lines[i])) tbl.push(lines[i++]);
        out.push(renderTable(tbl, k()));
      } else if (/^\s*[-•]\s+/.test(line)) {
        const items: string[] = [];
        while (i < lines.length && /^\s*[-•]\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*[-•]\s+/, ""));
        out.push(<ul key={k()} className="rich-ul">{items.map((it, j) => <li key={j}>{renderInline(it)}</li>)}</ul>);
      } else if (/^\s*\d+[.)]\s+/.test(line)) {
        const items: string[] = [];
        while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*\d+[.)]\s+/, ""));
        out.push(<ol key={k()} className="rich-ol" start={parseInt(line, 10)}>{items.map((it, j) => <li key={j}>{renderInline(it)}</li>)}</ol>);
      } else if (/^>\s?/.test(line)) {
        const q: string[] = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) q.push(lines[i++].replace(/^>\s?/, ""));
        out.push(<blockquote key={k()} className="rich-callout">{renderInline(q.join("\n"))}</blockquote>);
      } else if (/^( {4}|\t)/.test(line)) {
        const c: string[] = [];
        while (i < lines.length && /^( {4}|\t)/.test(lines[i])) c.push(lines[i++].replace(/^( {4}|\t)/, ""));
        out.push(<div key={k()} className="rich-calc">{c.map((l, j) => <div key={j}>{renderInline(l)}</div>)}</div>);
      } else {
        const p: string[] = [];
        while (
          i < lines.length &&
          !/^ {0,3}#{2,4}\s+/.test(lines[i]) &&
          !/^\s*\|/.test(lines[i]) &&
          !/^\s*[-•]\s+/.test(lines[i]) &&
          !/^\s*\d+[.)]\s+/.test(lines[i]) &&
          !/^>\s?/.test(lines[i]) &&
          !/^( {4}|\t)/.test(lines[i])
        )
          p.push(lines[i++]);
        out.push(<p key={k()}>{renderInline(p.join("\n"))}</p>);
      }
    }
  }
  return out;
}

/** Rich block text. */
export function Rich({ text, className }: { text: string; className?: string }) {
  return <div className={`rich ${className ?? ""}`}>{renderBlocks(text)}</div>;
}

/** Rich inline text (for options, hints, short labels). */
export function RichInline({ text, className }: { text: string; className?: string }) {
  return <span className={className}>{renderInline(text)}</span>;
}

/** Inline SVG diagram from trusted content. */
export function Diagram({ svg, caption }: { svg: string; caption?: string }) {
  return (
    <figure className="diagram">
      <div className="diagram-svg" dangerouslySetInnerHTML={{ __html: svgScripts(svg) }} />
      {caption ? <figcaption>{renderInline(caption)}</figcaption> : null}
    </figure>
  );
}
