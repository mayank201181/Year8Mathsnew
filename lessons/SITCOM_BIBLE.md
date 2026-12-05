# ZERO TO HERO — Sitcom Bible (Year 8 Maths · Claude-inspired Sitcom)

Read `PLAYBOOK.md` first for the animation, audio and quality bar. This bible defines the recurring world, cast, comedy rules and visual language for the **Year 8 Maths** *Claude-inspired Sitcom* series (badge: `🎬 Claude-inspired`).

## 1. The Show
- **Series name:** *Zero to Hero* (billed in-app as **Claude-inspired Sitcom**)
- **Format:** Mockumentary comedy (like *The Office* / *Parks & Rec* for 12–13 year olds): talking-head confessionals, quick whip-pan reactions, visual proofs on the Room 8M whiteboard, and a 5-question quick-fire quiz at the end.
- **Setting:** **Room 8M at Bukit Timah International School, Singapore** — plus everyday Singapore settings (an MRT / mall basement lift showing B3, B2, B1, L1; the canteen; hawker-centre mental maths).
- **Curriculum anchor:** Every definition, derivation, worked example, misconception and exam trap comes strictly from this app's own `lib/topics/<topic>/guide.ts` and `practice.ts` (Cambridge Stage 8 / White Rose Maths). Never invent theorems or facts outside the guide.
- **Tone & Comedy Rules:**
  - Age-appropriate (12–13), **kind humour** — characters laugh at *slips and stubborn rules*, never at being "bad at maths".
  - Discovery-first (AoPS spirit): rules aren't arbitrary commandments — characters *derive* why `5 − (−2) = 7`, why `(−3) × (−4) = 12`, why `5⁰ = 1`, and why `2⁻³ = 1/8` from patterns.
  - Running gags:
    - **Minus** insists on being respected and gets dramatically faint whenever brackets are omitted around `(−3)²`.
    - **Indi the Index** hovers on a tiny cushion yelling that an index *counts factors*, never multiplies the base (`3⁴ ≠ 12`).
    - **Cal the Calculator** is painfully literal (*"I obeyed BIDMAS on what you typed, not what you meant"*).
    - **Mrs Tan** points with her golden wooden metre ruler and says *"Estimate first — check the pattern."*

## 2. Recurring Cast & Kokoro Voices

| `who` key | Character | Role / Lower-Third | Visual silhouette | Kokoro Voice & Speed |
|---|---|---|---|---|
| `nadia` | **Nadia Lim, 12** | Year 8 · Bukit Timah International School | Navy school polo with yellow collar stripe, dark ponytail + teal scrunchie, blue rectangular glasses. | `bf_emma`, `0.98` |
| `mrs_tan` | **Mrs Tan** | Head of Year 8 Maths · 18 years · 1 golden ruler | Sage cardigan over white blouse, neat bun with pencil, half-moon glasses, wooden metre ruler. | `bf_alice`, `0.94` |
| `minus` | **Minus** | Directed-number sign · Sensitive · Often forgotten | Giant floating crimson minus bar (`−`) with expressive eyes, stick arms, and a small blue bow tie. | `bm_fable`, `0.96` |
| `indi` | **Indi** | Superscript index · Counts factors · Never multiplies the base | Floating golden superscript digit (`³` / `ⁿ`) on a cushion with purple aviator goggles. | `am_puck`, `1.02` |
| `cal` | **Cal** | Scientific calculator · Literal · Obeys BIDMAS strictly | Retro slate calculator body with live glowing green LCD display and coloured keys. | `bm_george`, `0.92` |
| `narr` | **Narrator** | Documentary voiceover | Off-screen (confessional tint `#14243A`) | `bm_daniel`, `0.95` |

## 3. Shared Kit (`lessons/engine/maths.js`)
Every episode includes `"kit": ["sitcom", "maths"]` in `META`:
- Cast: `mthCast(parent, kind, o)` (supports `nadia`, `mrs_tan`, `minus`, `indi`, `cal`)
- Sets: `mthClassroom`, `mthLift`, `mthLab`
- Maths on screen: `mthEq`, `mthCard`, `mthNumLine`, `mthTiles`, `mthBidmas`, `mthVenn`, `mthStamp`, `mthTitle`
- Scene plumbing: `mthDirector(S)` (auto lip-sync via `scTalk`, auto listener eye-line, shots, confessionals, lower-thirds, pop-ins, camera shakes) and `mthQuizScene(S, o)`.

## 4. Episode Blueprint (9–13 min, 8–10 scenes)
1. **Scene 0 (`cold`, `card: False`)**: Cold open hook with an immediate real-life maths mistake (e.g. a lift/temperature mix-up or calculator fight) → title card.
2. **Scenes 1–N**: One scene per guide section (or logical pair), following `guide.ts` in order, including the AoPS discovery pattern, worked example, and visual proof on screen.
3. **Second-to-last (`recap`, `short: "★"`)**: Memory hooks (BIDMAS pairs, MAD-SPM, "flip, not minus") + rapid-fire confessional Exam Trap cards straight from `learn.misconceptions` & `learn.examMistakes`.
4. **Last (`quiz`, `short: "?"`)**: 5 quick-fire questions (`q1..q5` with `pause: 4.0`, `a1..a5`) + comic stinger payoff.
