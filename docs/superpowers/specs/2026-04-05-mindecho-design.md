# MindEcho — Design Spec

**Date:** 2026-04-05  
**Slogan:** Not just dreams — echoes of who you are.  
**Stack:** React + Vite + React Router v6  
**Scope:** Frontend UI only. LLM API and text-to-video API are called from the frontend with realistic mock fallbacks.

---

## Overview

MindEcho is a dream journaling and analysis web app. Users input a dream (plus optional Apple Watch sleep data and personal thoughts), receive a cinematic multi-part report, and can share a permanent link to their dream report. Past dreams are stored and displayed in a glass-box physics archive.

---

## Visual System

Applied globally across all pages.

- **Background:** `#080806` (warm near-black)
- **Accent:** Amber gold — `rgba(200, 150, 50, α)`, used sparingly
- **Typography:** System font (`-apple-system, "Helvetica Neue"`), weights 200–300. Italic for all dream-content text.
- **Film grain:** A semi-transparent CSS SVG noise overlay (`position: fixed`, `pointer-events: none`, `z-index: 9999`) sits on every page at ~4–6% opacity.
- **Light leak:** Radial amber gradient at top or bottom of key sections, at 8–15% opacity.
- **Borders:** `1px solid rgba(200, 150, 50, 0.1–0.18)` — barely visible, not harsh.
- **Buttons:** Rounded pill shape, `rgba(200,150,50,0.1)` background, amber border, amber text.

---

## Routes

```
/              InputPage     — Dream input (Cinematic Gate)
/report/:id    ReportPage    — Three-frame cinematic report
/archive       ArchivePage   — Glass box dream collection
```

`:id` is a UUID generated client-side at submission time, used to key localStorage entries and form the shareable URL.

---

## Page 1 — Input Page (`/`)

### Layout

Full-viewport dark background with a soft radial amber glow at top-center. All content is vertically and horizontally centered.

1. **Logo** — `MINDECHO` in 11px uppercase, letter-spacing 0.3em, amber at 40% opacity
2. **Prompt** — Large italic heading: *"Tell me your dream"* (~28px, weight 200, amber-tinted white)
3. **Timestamp** — Current date + time, 11px, amber 30% opacity
4. **Textarea** — Full-width (max ~640px), min-height 160px. Dark fill, amber border at 15% opacity. Italic placeholder: *"描述你的梦境……每一个细节都值得记录"*
5. **Input tab dots** — Three dots below textarea. Active dot is wider (pill shape). Clicking switches the textarea between three modes:
   - **梦境内容** (dream narrative)
   - **Apple Watch 数据** (paste CSV text)
   - **我的感想** (personal reflection)
6. **Submit button** — `Echo →` pill button, bottom-right of textarea area
7. **Archive link** — Top-right corner: small `Archive` link → `/archive`

### State

- Three separate string states for each input mode
- On submit: validate at least dream narrative is non-empty, then call LLM API
- Loading state: button becomes a pulsing amber dot, textarea dims

### Data Flow

```
[User inputs] → POST /api/analyze (LLM)
  body: { dream, watchData, thoughts }
  response: { id, continuation, analysis, shareText, videoPrompt }

→ POST /api/video (text-to-video)
  body: { prompt: videoPrompt }
  response: { videoUrl }

→ Store in localStorage keyed by id
→ navigate('/report/' + id)
```

The `id` UUID is generated client-side before the API call. Both API calls happen in parallel after submit. The report page renders as data arrives (streaming-friendly).

---

## Page 2 — Report Page (`/report/:id`)

### Layout

Three full-viewport frames using `scroll-snap-type: y mandatory`. Each frame is `100vh`. Vertical scroll (or swipe) advances between frames. A thin amber progress indicator on the right edge shows current frame (3 ticks, active one highlighted).

---

### Frame I — 续写梦境 (Dream Continuation)

**Component: `PretextCanvas` + `EyeCursor`**

- Canvas fills the full frame. Background: `#09080a` with subtle warm paper noise texture.
- The LLM-continued dream text is rendered via `@chenglou/pretext` (`prepareWithSegments` + `layoutNextLine`).
- Text color: `rgba(235, 215, 170, 0.82)`, weight 300, slightly larger than body (16–18px equivalent).
- The system cursor is hidden (`cursor: none`). A custom `EyeCursor` SVG floats at mouse position.

**EyeCursor SVG** — the All-Seeing Eye:
- Outer eye outline, iris, pupil with reflection dot, radiating lash lines, teardrop below
- All strokes in `rgba(220, 185, 100, 0.55–0.7)`, semi-transparent fill
- Size: ~90×60px
- Follows mouse with `translate()`, no lag (direct position, not eased)
- The pretext layout reacts to cursor position: text bends and flows around the eye shape

**Top-left overlay (small):** Chapter label — `I · 续写梦境` in 10px uppercase amber

---

### Frame II — 梦的解析 (Dream Analysis)

Three cards, stacked vertically within the frame, scrollable if content overflows. Each card has:
- Film-grain card background: `rgba(20, 15, 5, 0.9)`
- Amber top-edge highlight: `1px linear-gradient` line
- Small uppercase category label + italic section title
- Body text from LLM response

**Card 1 — 潜意识层面**
- Extracted people/events causing anxiety, joy, sadness
- Displayed as short labeled items (e.g., `焦虑 · work deadline · ...`)

**Card 2 — 第二大脑**
- How the dream processed or completed unfinished daytime cognitive work
- Paragraph format, italic

**Card 3 — 健康层面**
- Sleep quality parsed from Apple Watch CSV data
- Metrics: Deep Sleep duration, REM duration, avg heart rate, sleep score
- Simple horizontal bar indicators (amber fill, 2px height)

**Top-left overlay:** `II · 梦的解析`

---

### Frame III — 梦的视频 (Dream Video)

- Video player centered in frame, `aspect-ratio: 2.35 / 1` (cinematic widescreen)
- Max width: 900px
- `<video>` element with `src={videoUrl}`, autoplay muted, loop
- Film grain overlay on top of video (semi-transparent `position: absolute` div)
- Controls: minimal — single play/pause button centered below, amber icon only
- If videoUrl is not yet ready: show an amber pulsing placeholder with `生成中…` text

**Bottom of frame — Share section:**
- Generated share URL: `mindecho.app/report/:id` displayed in a pill input (read-only, click to copy)
- Below it: the LLM-generated share text (1–2 sentences), italic, amber 50%
- `复制链接` button

**Top-left overlay:** `III · 梦的视频`

---

## Page 3 — Archive Page (`/archive`)

### Glass Box

A large rounded container (`border-radius: 20px`) with glass styling:
- Background: `rgba(14, 11, 5, 0.92)`
- Border: `1px solid rgba(200, 155, 60, 0.12)`
- Inset box-shadow for glass edge shimmer
- Subtle top-to-bottom linear gradient for glass sheen

**Physics — Matter.js:**
- On page mount, all dream balls are created as Matter.js circle bodies at the top of the container
- Gravity pulls them down; they collide with each other and the container walls
- Container walls are invisible static bodies matching the glass box boundaries
- Ball count = number of dreams in localStorage (max display: ~40, paginated if more)

### Dream Balls

Each ball:
- Radius: 18–23px (randomized slightly per ball for organic feel)
- Color: mapped from the primary emotion tag in the dream analysis, using muted translucent film-toned palette:
  - 好奇/wonder → amber `rgba(220,175,90,0.52)`
  - 焦虑/anxiety → dusty rose `rgba(200,150,140,0.5)`
  - 平静/calm → smoke grey `rgba(160,150,135,0.45)`
  - 开心/joy → sage `rgba(130,165,140,0.48)`
  - 恐惧/fear → clay `rgba(195,140,100,0.5)`
  - 思念/longing → lilac `rgba(170,145,185,0.48)`
  - 其他 → gold `rgba(210,185,80,0.52)`
- All balls use radial-gradient for the glass sphere look (highlight at top-left, dark at bottom-right)
- `box-shadow: inset` for depth

**Click interaction:**
- Click a ball → it glows (pulsing amber ring) and a card expands below or as an overlay
- Card shows: date, dream title, emotion label, 2-line preview excerpt, `查看完整报告 →` link to `/report/:id`
- Click elsewhere to dismiss

### Page Header
- `DREAM ARCHIVE` label + total count
- `记录新梦境 →` button in top-right → `/`

---

## Component Map

```
src/
  pages/
    InputPage.tsx
    ReportPage.tsx
    ArchivePage.tsx
  components/
    FilmGrain.tsx          global fixed noise overlay
    ScrollFrames.tsx       scroll-snap 3-frame container + right-edge progress indicator
    PretextCanvas.tsx      @chenglou/pretext wrapper, accepts text + mousePos
    EyeCursor.tsx          all-seeing eye SVG, follows mouse position
    AnalysisCards.tsx      three analysis cards for Frame II
    VideoPlayer.tsx        minimal cinematic video player + share section
    GlassBox.tsx           Matter.js container + wall bodies
    DreamBall.tsx          individual ball component (rendered over canvas)
    DreamCard.tsx          expanded dream info card (click-triggered)
    InputTabs.tsx          three-dot tab switcher for input modes
  api/
    dreamApi.ts            analyzeDream(), generateVideo() — real + mock implementations
  hooks/
    useMouse.ts            tracks mouse position for EyeCursor + PretextCanvas
    usePhysics.ts          Matter.js engine init, returns ball positions
  lib/
    storage.ts             localStorage read/write for dream entries
    emotions.ts            emotion → color mapping
```

---

## API Interface

### LLM API — `analyzeDream()`

```ts
// Request
POST /api/analyze
{
  dream: string,       // dream narrative
  watchData: string,   // Apple Watch CSV text (may be empty)
  thoughts: string     // personal reflection (may be empty)
}

// Response
{
  continuation: string,      // extended dream narrative for pretext
  analysis: {
    subconscious: { items: Array<{ emotion: string, trigger: string }> },
    secondBrain: string,
    health: {
      deepSleep: string,
      rem: string,
      heartRate: string,
      score: number          // 0–100
    }
  },
  shareText: string,         // 1–2 sentence shareable description
  primaryEmotion: string,    // for ball color mapping
  videoPrompt: string        // condensed prompt for text-to-video
}
```

### Text-to-Video API — `generateVideo()`

```ts
// Request
POST /api/video
{ prompt: string }

// Response
{ videoUrl: string }
```

Both APIs have mock implementations in `dreamApi.ts` that return realistic fixture data with a 1.5s delay, used when env var `VITE_USE_MOCK=true`.

---

## Data Persistence

All dream data is stored in `localStorage` under key `mindecho_dreams` as a JSON array. Each entry:

```ts
{
  id: string,
  createdAt: string,        // ISO timestamp
  dreamText: string,
  watchData: string,
  thoughts: string,
  continuation: string,
  analysis: Analysis,
  shareText: string,
  videoUrl: string,
  primaryEmotion: string
}
```

The shareable `/report/:id` URL works by reading from localStorage on load. If the entry is not found locally (someone else opening the shared link), the page shows a graceful "this dream lives on another device" message. Full cross-device sharing would require a backend — out of scope for this prototype.

---

## Out of Scope

- Backend / database (all storage is localStorage)
- User authentication
- Cross-device dream sharing (shareable URL works on same device only)
- Dream collection pagination beyond ~40 entries
- Mobile-specific layout optimization (desktop-first)
