# MindEcho

[English](#english) · [中文](#中文)

<a id="english"></a>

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

---

<a id="中文"></a>

## 中文

> 不只是梦——也是你留下的回声。

一款具有电影感的梦境日记 Web 应用。用户记录一段梦境后，会获得 AI 生成的续写、分析和视频，并在一个基于物理效果的玻璃档案馆中探索过去的梦。

---

## 技术栈

| 层级 | 技术 |
|---|---|
| 框架 | React 18 + Vite + TypeScript |
| 路由 | React Router v7 |
| 物理引擎 | Matter.js |
| 文本布局 | @chenglou/pretext |
| 样式 | 内联样式 + CSS 变量（不使用 CSS 框架） |
| 存储 | localStorage（当前范围仅限客户端） |
| 测试 | Vitest + @testing-library/react |

---

## 项目结构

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

## 用户流程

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

## 环境变量

```bash
# .env
VITE_USE_MOCK=true   # set to false to hit real APIs
```

当 `VITE_USE_MOCK=true` 时，两个 API 调用都会在模拟延迟后返回硬编码的测试数据，无需后端。

---

## 本地运行

```bash
npm install
npm run dev       # http://localhost:5173
npm test          # run all tests (18 tests, 9 files)
npm run build     # production build
```

---

## API 契约

> **提供给后端开发者：** 请实现以下两个接口。前端已经完成接入——只需在 `.env` 中设置 `VITE_USE_MOCK=false`，即可从模拟数据切换到真实接口。

### `POST /api/analyze`

使用用户输入的梦境调用 LLM，返回结构化分析。

**请求**
```json
{
  "dream": "I was walking through a fog...",
  "watchData": "...(Apple Watch CSV, may be empty string)",
  "thoughts": "...(personal reflection, may be empty string)"
}
```

**响应**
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

**字段说明**

| 字段 | 说明 |
|---|---|
| `continuation` | 由 LLM 续写的梦境叙事，约 150–300 词，采用文学风格 |
| `analysis.subconscious.items` | 2–4 项；`emotion` 应为以下值之一：`wonder / anxiety / calm / joy / fear / longing / other` |
| `analysis.health` | 如果提供了 `watchData` CSV，则从中解析；如为空则返回合理的默认值 |
| `primaryEmotion` | 上述枚举中的单一主导情绪；用于确定 Archive 中球体的颜色 |
| `videoPrompt` | 精简视觉提示词，最多约 120 词，将传递给视频 API |

---

### `POST /api/video`

调用文本生成视频模型，返回所生成视频的 URL。

**请求**
```json
{
  "prompt": "Cinematic dream sequence: fog and cobblestones..."
}
```

**响应**
```json
{
  "videoUrl": "https://your-storage/video-abc123.mp4"
}
```

**字段说明**

| 字段 | 说明 |
|---|---|
| `videoUrl` | 指向 mp4（或同等格式）的直接 URL，浏览器 `<video>` 标签可直接将其用作 `src` |
| 生成时间 | 预计较慢（10–60 秒）。等待期间，前端会显示跳动的“Generating…”占位提示。提交后两个 API 会并行调用——只要用户进入 Frame III 前 URL 已经可用，视频生成也可以采用异步方式 |

---

## 数据模型（localStorage）

每条保存的梦境记录：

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

> **注意：** 当前所有数据都存储在 `localStorage` 中。可分享的 `/report/:id` URL 只能在同一设备和浏览器上使用。跨设备分享需要后端持久化层，不在当前原型范围内。

---

## 情绪颜色映射

用于 Archive 中梦境球体的颜色。

| 值 | 标签 | 颜色 |
|---|---|---|
| `wonder` | 惊奇 | `rgba(220,175,90,0.52)` — 琥珀金 |
| `anxiety` | 焦虑 | `rgba(200,150,140,0.50)` — 灰粉色 |
| `calm` | 平静 | `rgba(160,150,135,0.45)` — 烟灰色 |
| `joy` | 喜悦 | `rgba(130,165,140,0.48)` — 鼠尾草绿 |
| `fear` | 恐惧 | `rgba(195,140,100,0.50)` — 陶土色 |
| `longing` | 渴望 | `rgba(170,145,185,0.48)` — 淡紫色 |
| `other` | 其他 | `rgba(210,185,80,0.52)` — 金色 |
