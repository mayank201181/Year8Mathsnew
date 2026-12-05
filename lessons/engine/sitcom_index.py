#!/usr/bin/env python3
"""Build public/lessons/claude-sitcom.html: the Claude-inspired Sitcom episode guide for Year 8 Maths.

usage: python3 lessons/engine/sitcom_index.py
"""
import glob
import html
import json
import os
import re
import sys

ENGINE = os.path.dirname(os.path.abspath(__file__))
LESSONS = os.path.dirname(ENGINE)
REPO = os.path.dirname(LESSONS)
sys.path.insert(0, ENGINE)
from build import load_script  # noqa: E402

STRAND = {
    "integers-powers": "Number",
    "factors-multiples": "Number",
    "standard-form": "Number",
    "fractions": "Number",
    "decimals-rounding": "Number",
    "percentages": "Number",
    "ratio-proportion": "Ratio",
    "rates-units": "Ratio",
    "expressions": "Algebra",
    "equations": "Algebra",
    "sequences-graphs": "Algebra",
    "linear-graphs": "Algebra",
    "angles-polygons": "Geometry",
    "constructions-bearings": "Geometry",
    "perimeter-area-volume": "Geometry",
    "circles": "Geometry",
    "transformations-pythagoras": "Geometry",
    "statistics": "Stats",
    "averages-spread": "Stats",
    "probability": "Stats",
}


def main():
    eps = []
    for d in sorted(glob.glob(os.path.join(LESSONS, "sitcom-*"))):
        topic = os.path.basename(d)
        if not os.path.exists(os.path.join(REPO, "public", "lessons", f"{topic}.html")):
            continue
        meta = load_script(topic).META
        tl = json.load(open(os.path.join(d, "timeline.json")))
        m = re.search(r"Ep (\d+) · (.+)$", meta["kicker"])
        ep, subject_name = (int(m.group(1)), m.group(2)) if m else (len(eps) + 1, meta["name"])
        lab = meta.get("lab", topic[7:])
        words = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"]
        n_ch = len(tl["chapters"])
        ch_word = words[n_ch] if n_ch < len(words) else str(n_ch)
        eps.append(dict(
            ep=ep, topic=topic, lab=lab, show=meta["name"], subject=subject_name,
            dek=meta["dek"].replace("{chapters}", ch_word),
            minutes=max(1, round(tl["total"] / 60)), area=STRAND.get(lab, "Number"),
        ))
    eps.sort(key=lambda e: e["ep"])
    esc = lambda s: html.escape(s, quote=True)
    cards = "\n".join(f'''<a class="ep {e['area'].lower()}" href="/lessons/{e['topic']}.html">
  <span class="num">Ep {e['ep']} · 🎬 Claude-inspired</span>
  <span class="show">{esc(e['show'])}</span>
  <span class="topic">{esc(e['subject'])} · {e['area']}</span>
  <span class="dek">{esc(e['dek'])}</span>
  <span class="len">▶ {e['minutes']} min</span>
</a>''' for e in eps)
    doc = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Claude-inspired Sitcom · Year 8 Maths episode guide</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=Atkinson+Hyperlegible+Next:wght@400;700&display=swap" rel="stylesheet">
<style>
:root {{ --bg:#0A1B27; --card:#12293A; --line:#24435A; --ink:#F2F7FA; --muted:#A9C0CF; --accent:#56D69B; }}
* {{ box-sizing:border-box; }}
body {{ margin:0; background:var(--bg); color:var(--ink); font-family:"Atkinson Hyperlegible Next",system-ui,sans-serif; }}
main {{ max-width:1100px; margin:0 auto; padding:32px 16px 64px; }}
.kicker {{ color:var(--accent); font-weight:700; letter-spacing:.08em; text-transform:uppercase; font-size:14px; }}
h1 {{ font-family:Fredoka,system-ui,sans-serif; font-size:clamp(34px,6vw,56px); margin:6px 0 8px; }}
p.lede {{ color:var(--muted); max-width:740px; font-size:18px; line-height:1.5; margin:0 0 28px; }}
.grid {{ display:grid; gap:14px; grid-template-columns:repeat(auto-fill,minmax(250px,1fr)); }}
.ep {{ display:flex; flex-direction:column; gap:6px; padding:18px; border-radius:18px; background:var(--card); border:1px solid var(--line); color:inherit; text-decoration:none; border-top:5px solid #56D69B; transition:transform .15s; }}
.ep.number {{ border-top-color:#5AB4E0; }} .ep.ratio {{ border-top-color:#FFB547; }} .ep.algebra {{ border-top-color:#B58CFF; }} .ep.geometry {{ border-top-color:#F06A8A; }} .ep.stats {{ border-top-color:#56D69B; }}
.ep:hover, .ep:focus-visible {{ transform:translateY(-3px); outline:2px solid var(--accent); outline-offset:2px; }}
.num {{ font-size:13px; font-weight:700; color:var(--muted); text-transform:uppercase; letter-spacing:.06em; }}
.show {{ font-family:Fredoka,system-ui,sans-serif; font-size:24px; font-weight:700; line-height:1.15; }}
.topic {{ font-weight:700; color:#FFC247; font-size:15px; }}
.dek {{ color:var(--muted); font-size:15px; line-height:1.45; flex:1; }}
.len {{ font-weight:700; font-size:14px; }}
a.back {{ color:var(--muted); font-size:15px; }}
</style>
</head>
<body>
<main>
<a class="back" href="/">← Year 8 Maths</a>
<p class="kicker">🎬 Claude-inspired Sitcom · {len(eps)} episode{"s" if len(eps) != 1 else ""}</p>
<h1>Claude-inspired Sitcom</h1>
<p class="lede">Mockumentary comedies built in the Year 8 Claude Sitcom format for Year 8 Maths. About ten to twelve minutes each, following Room 8M at Bukit Timah International School in Singapore, with every key idea, worked example and exam trap straight from the study guide.</p>
<div class="grid">
{cards}
</div>
</main>
</body>
</html>
'''
    out = os.path.join(REPO, "public", "lessons", "claude-sitcom.html")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    open(out, "w").write(doc)
    print(f"wrote {out}: {len(eps)} episodes")


if __name__ == "__main__":
    main()
