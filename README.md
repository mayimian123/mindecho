# MindEcho

> Not just dreams — echoes of who you are.

A cinematic dream journaling web app. Users record a dream, receive an AI-generated continuation + analysis + video, and explore past dreams in a physics-based glass archive.

---

## Tech Stack

| Layer | Tech |
|---|---|
| Framework | React 18 + Vite + TypeScript |
| Routing | React Router v7 |
| Physics | Matter.js |
| Text layout | @chenglou/pretext |
| Styling | Inline styles + CSS variables (no CSS framework) |
| Storage | localStorage (client-side only, current scope) |
| Tests | Vitest + @testing-library/react |

---

## Project Structure

```
src/
├── pages/
│   ├── LandingPage.tsx       /            Splash screen with slogan + Enter button
│   ├── InputPage.tsx         /dream       Dream input with 3-tab form
│   ├── ReportPage.tsx        /report/:id  3-frame scroll-snap report
│   └── ArchivePage.tsx       /archive     Glass box physics dream collection
│
├── components/
│   ├── Nav.tsx               Fixed top nav (MindEcho logo + Archive link)
│   ├── FilmGrain.tsx         Global fixed noise overlay
│   ├── ScrollFrames.tsx      Scroll-snap 3-frame container + progress indicator
│   ├── PretextCanvas.tsx     Canvas text renderer with mouse obstacle avoidance
│   ├── EyeCursor.tsx         Custom all-seeing eye SVG cursor
│   ├── InputTabs.tsx         3-dot tab switcher (Dream / Watch Data / Thoughts)
│   ├── AnalysisCards.tsx     3 analysis cards for Report Frame II
│   ├── VideoPlayer.tsx       Cinematic video player + share section
│   ├── GlassBox.tsx          Matter.js container with glass styling
│   ├── DreamBall.tsx         Physics-positioned emotion sphere
│   └── DreamCard.tsx         Popover card on ball click
│
├── api/
│   └── dreamApi.ts           analyzeDream() + generateVideo() — real + mock
│
├── hooks/
│   ├── useMouse.ts           Mouse position tracker
│   └── usePhysics.ts         Matter.js engine, returns ball positions
│
└── lib/
    ├── types.ts              All shared TypeScript types
    ├── storage.ts            localStorage read/write
    └── emotions.ts           Emotion → color + label mapping
```

---

## User Flow

```
/ (Landing)
  └─ Begin → /dream (Input)
               └─ Submit dream → calls POST /api/analyze + POST /api/video in parallel
                                  └─ stores result in localStorage
                                      └─ navigate to /report/:id
                                           ├─ Frame I:   Dream continuation text (pretext canvas + eye cursor)
                                           ├─ Frame II:  Analysis cards (subconscious / second brain / health)
                                           └─ Frame III: Cinematic video + share URL

/archive
  └─ Loads all dreams from localStorage
      └─ Renders as physics glass balls (emotion-colored)
          └─ Click ball → DreamCard popover → View Full Report
```

---

## Environment Variables

```bash
# .env
VITE_USE_MOCK=true   # set to false to hit real APIs
```

When `VITE_USE_MOCK=true`, both API calls return hardcoded fixture data with a simulated delay. No backend needed.

---

## Running Locally

```bash
npm install
npm run dev       # http://localhost:5173
npm test          # run all tests (18 tests, 9 files)
npm run build     # production build
```

---

## API Contracts

> **For the backend developer:** implement these two endpoints. The frontend is already wired up — just set `VITE_USE_MOCK=false` in `.env` to switch from mock to real.

### `POST /api/analyze`

Calls an LLM with the user's dream input. Returns a structured analysis.

**Request**
```json
{
  "dream": "I was walking through a fog...",
  "watchData": "...(Apple Watch CSV, may be empty string)",
  "thoughts": "...(personal reflection, may be empty string)"
}
```

**Response**
```json
{
  "continuation": "The fog thickened as I walked...",
  "analysis": {
    "subconscious": {
      "items": [
        { "emotion": "Anxiety",  "trigger": "description of what's driving it" },
        { "emotion": "Longing",  "trigger": "description of what's driving it" },
        { "emotion": "Wonder",   "trigger": "description of what's driving it" }
      ]
    },
    "secondBrain": "This dream is processing... (1-2 paragraph LLM text)",
    "health": {
      "deepSleep": "1h 42m",
      "rem":       "58m",
      "heartRate": "52 bpm",
      "score":     74
    }
  },
  "shareText":      "One or two sentence shareable description of the dream.",
  "primaryEmotion": "longing",
  "videoPrompt":    "Cinematic dream sequence: fog, cobblestones... (condensed prompt for video API)"
}
```

**Field notes**

| Field | Notes |
|---|---|
| `continuation` | LLM-extended dream narrative, ~150–300 words, literary style |
| `analysis.subconscious.items` | 2–4 items; `emotion` should be one of: `wonder / anxiety / calm / joy / fear / longing / other` |
| `analysis.health` | Parse from `watchData` CSV if provided; return plausible defaults if empty |
| `primaryEmotion` | Single dominant emotion from the enum above; used for ball color in Archive |
| `videoPrompt` | Condensed visual prompt, max ~120 words, to be passed to the video API |

---

### `POST /api/video`

Calls a text-to-video model. Returns a URL to the generated video.

**Request**
```json
{
  "prompt": "Cinematic dream sequence: fog and cobblestones..."
}
```

**Response**
```json
{
  "videoUrl": "https://your-storage/video-abc123.mp4"
}
```

**Field notes**

| Field | Notes |
|---|---|
| `videoUrl` | Direct URL to an mp4 (or equivalent) that the browser `<video>` tag can `src` directly |
| Generation time | Expected to be slow (10–60s). Frontend shows a pulsing "Generating…" placeholder while waiting. Both API calls are fired in parallel on submit — video generation can be async as long as the URL is ready before the user reaches Frame III |

---

## Data Model (localStorage)

Each saved dream entry:

```ts
{
  id:            string        // UUID generated client-side
  createdAt:     string        // ISO timestamp
  dreamText:     string
  watchData:     string
  thoughts:      string
  continuation:  string        // from /api/analyze
  analysis:      DreamAnalysis // from /api/analyze
  shareText:     string        // from /api/analyze
  videoUrl:      string        // from /api/video
  primaryEmotion: PrimaryEmotion
}
```

> **Note:** Currently all data is stored in `localStorage`. The shareable `/report/:id` URL only works on the same device/browser. Cross-device sharing requires a backend persistence layer — out of scope for the current prototype.

---

## Emotion Color Mapping

Used for dream ball colors in the Archive.

| Value | Label | Color |
|---|---|---|
| `wonder` | Wonder | `rgba(220,175,90,0.52)` — amber gold |
| `anxiety` | Anxiety | `rgba(200,150,140,0.50)` — dusty rose |
| `calm` | Calm | `rgba(160,150,135,0.45)` — smoke grey |
| `joy` | Joy | `rgba(130,165,140,0.48)` — sage |
| `fear` | Fear | `rgba(195,140,100,0.50)` — clay |
| `longing` | Longing | `rgba(170,145,185,0.48)` — lilac |
| `other` | Other | `rgba(210,185,80,0.52)` — gold |
