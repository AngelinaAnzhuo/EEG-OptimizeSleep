# Project memory

## Product intent & audience

- **Lumina** — mobile web app prototype for an EEG-based smart sleep & smart-home assistant.
- Target users: people seeking better sleep through brainwave monitoring and automated home automation.
- Core value: warm/healing futuristic sleep companion that unifies sleep monitoring, history analysis, and smart-home control in one mobile experience.

## Brand personality & voice

- Futuristic yet healing/comforting; high aesthetic, not cookie-cutter.
- Warm, gentle greetings (e.g. time-of-day-aware messaging) balanced with high-tech ambient visuals.
- Tone: calm, reassuring, polished — “脑电波守护你的好梦” vibe.

## Visual design & UX direction

- **Container:** centered iPhone-style portrait frame with rounded corners, dynamic island, status bar.
- **Background:** dark night-tech — deep blue / purple-black gradient with soft neon breathing glow, subtle grid/aurora effects; ambient light color transitions per active tab.
- **Navigation:** fixed bottom tab bar, 3 tabs (Home / Analytics / Smart Home) with animated active indicator and smooth page transitions.
- **Home:** time-aware greeting; connection status card with breathing pulse; interactive “start monitoring” button with live timer + audio-wave bars; last-night sleep summary (total, deep/light/REM progress bars, score); quick toggle cards.
- **Analytics:** custom SVG sleep-stage waveform with gradient stroke, draw-in animation, area fill, legend (deep/light/REM/awake), time axis; morning mood feedback via emoji selection + 10-point recovery slider; inline “feedback recorded” confirmation.
- **Smart Home:** card-based toggle panels (curtains, bedside lamp, sleep sound) with smooth toggles, status text, automation hints (e.g. “auto-triggers in light-sleep window”), expandable intensity bars; scene buttons (sleep-in / wake-up modes).
- **Motion:** smooth transitions on toggles, tabs, selections, waveform; entrance animations.
- **Stack constraints:** React + Tailwind, Lucide React icons, `@/` alias to `src/`; no extra UI/icon packages unless explicitly requested.

## Decisions, constraints & rationale

- Single mobile-portrait shell frames the entire app; all three pages render within it.
- Sleep waveform is hand-drawn SVG (no chart library) to stay dependency-light and fully stylable.
- Monitoring state and all toggles are local React state-driven; prototype uses simulated/mock data.
- Components organized by page (Home, Analytics, SmartHome) with shared shell/components for modularity.
- Build + typecheck pass expected before considering a task complete.

## Open questions & assumptions

- No backend or real EEG hardware; all data is mocked for prototype.
- User language is Chinese; UI copy and greetings are in Chinese.
- Exact color tokens are inferred (deep blue/purple-black + neon glow); no explicit design system requested.
- Accessibility level not specified; prioritizing visual fidelity and animation smoothness for now.