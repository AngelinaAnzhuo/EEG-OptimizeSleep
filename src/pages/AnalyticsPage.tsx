import { useMemo, useState } from 'react';
import {
  Brain, TrendingUp, Clock, ChevronDown, Sparkles, Moon, Sun, Calendar,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import Card, { Heading } from '@/components/Card';
import { moodLabel } from '@/components/MorningCheckIn';

// ---------- EEG waveform helpers ----------
interface BandPoint { t: number; delta: number; theta: number; alpha: number }

const POINTS: BandPoint[] = Array.from({ length: 41 }, (_, i) => {
  const cycle = Math.sin((i / 40) * Math.PI * 3.2);
  const fade = Math.sin((i / 40) * Math.PI);
  return {
    t: i,
    delta: Math.max(0.05, 0.6 + 0.5 * fade + 0.25 * cycle),
    theta: Math.max(0.05, 0.45 + 0.3 * fade - 0.15 * cycle),
    alpha: Math.max(0.02, 0.2 + 0.15 * (1 - fade) + 0.08 * Math.sin(i / 3)),
  };
});

const W = 320, H = 120, PX = 8, PT = 8, PB = 8;

function buildPath(points: number[]) {
  const n = points.length;
  const toX = (i: number) => PX + (i / (n - 1)) * (W - PX * 2);
  const toY = (v: number) => PT + (1 - v) * (H - PT - PB);
  return points.map((v, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(v).toFixed(1)}`).join(' ');
}

// Sleep stages transition curve (hypnogram): 0=awake,1=light,2=stable,3=deep,4=verydeep, 1.5≈REM
const STAGE_CURVE = [0, 1, 2, 3, 4, 3, 2, 1.5, 2, 3, 4, 3, 2, 1.5, 2, 3, 3, 2, 1.5, 2, 1, 0];
const STAGE_W = 320, STAGE_H = 90, SX = 8, STP = 8, SBP = 16;

function stagePath() {
  const toX = (i: number) => SX + (i / (STAGE_CURVE.length - 1)) * (STAGE_W - SX * 2);
  const toY = (v: number) => STP + (1 - v / 4) * (STAGE_H - STP - SBP);
  return STAGE_CURVE.map((v, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(v).toFixed(1)}`).join(' ');
}

// ---------- Trend data ----------
type RangeKey = 'week' | 'month' | 'year';

interface TrendBar { label: string; score: number; moodId: string }

const TREND_DATA: Record<RangeKey, TrendBar[]> = {
  week: [
    { label: 'Mon', score: 82, moodId: 'refreshing' }, { label: 'Tue', score: 76, moodId: 'normal' },
    { label: 'Wed', score: 88, moodId: 'energized' }, { label: 'Thu', score: 71, moodId: 'drowsy' },
    { label: 'Fri', score: 90, moodId: 'energized' }, { label: 'Sat', score: 84, moodId: 'refreshing' },
    { label: 'Sun', score: 87, moodId: 'refreshing' },
  ],
  month: [
    { label: 'W1', score: 79, moodId: 'normal' }, { label: 'W2', score: 83, moodId: 'refreshing' },
    { label: 'W3', score: 86, moodId: 'energized' }, { label: 'W4', score: 81, moodId: 'normal' },
  ],
  year: [
    { label: 'Q1', score: 78, moodId: 'normal' }, { label: 'Q2', score: 82, moodId: 'refreshing' },
    { label: 'Q3', score: 85, moodId: 'refreshing' }, { label: 'Q4', score: 88, moodId: 'energized' },
  ],
};

const MOOD_COLOR: Record<string, string> = {
  energized: '#fbbf24', refreshing: '#2dd4bf', normal: '#a78bff', drowsy: '#5b8cff', exhausted: '#f472d0',
};

const SCIENCE_ARTICLES = [
  { key: 'article1' }, { key: 'article2' }, { key: 'article3' },
];

export default function AnalyticsPage() {
  const { t, lang, theme } = useApp();
  const isNight = theme === 'night';
  const [expanded, setExpanded] = useState(false);
  const [range, setRange] = useState<RangeKey>('week');

  const deltaPath = useMemo(() => buildPath(POINTS.map((p) => p.delta)), []);
  const thetaPath = useMemo(() => buildPath(POINTS.map((p) => p.theta)), []);
  const alphaPath = useMemo(() => buildPath(POINTS.map((p) => p.alpha)), []);
  const sPath = useMemo(stagePath, []);

  const trends = TREND_DATA[range];
  const maxScore = 100;

  // overview mini bar charts (last 7 days for each metric)
  const weekScores = TREND_DATA.week.map((d) => d.score);
  const deepRatios = [21, 25, 19, 27, 24, 22, 23];
  const remDurations = [80, 95, 70, 105, 95, 88, 95]; // minutes

  const overviewCards = [
    { key: 'analytics.weeklyScore', icon: TrendingUp, data: weekScores, max: 100, suffix: '', display: '87/100', color: 'text-accent-cyan', barFrom: 'from-accent-blue', barTo: 'to-accent-cyan' },
    { key: 'analytics.deepRatio', icon: Brain, data: deepRatios, max: 40, suffix: '%', display: '23%', color: 'text-accent-blue', barFrom: 'from-accent-purple', barTo: 'to-accent-blue' },
    { key: 'analytics.remDur', icon: Clock, data: remDurations, max: 120, suffix: 'm', display: '1h35', color: 'text-accent-pink', barFrom: 'from-accent-pink', barTo: 'to-accent-purple' },
  ];

  return (
    <div className="flex flex-col gap-4 px-5 pb-4 pt-1">
      <header className="animate-slideUp">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-purple/80">
          {lang === 'en' ? '11.28 · Friday' : '11.28 · 周五'}
        </p>
        <h1 className={`mt-2 font-display text-[22px] font-semibold ${isNight ? 'text-white' : 'text-day-600'}`}>{t('analytics.title')}</h1>
      </header>

      {/* ===== Overview mini bar charts ===== */}
      <section className="grid animate-slideUp grid-cols-3 gap-3" style={{ animationDelay: '40ms' }}>
        {overviewCards.map((card) => {
          const Icon = card.icon;
          return (
            <Card key={card.key} className="p-3">
              <div className="flex items-center justify-between">
                <Icon className={`h-3.5 w-3.5 ${card.color}`} strokeWidth={2.2} />
                <span className={`font-display text-sm font-semibold ${isNight ? 'text-white' : 'text-day-600'}`}>{card.display}</span>
              </div>
              {/* mini bar chart */}
              <div className="mt-2 flex h-[42px] items-end gap-[3px]">
                {card.data.map((v, i) => (
                  <span
                    key={i}
                    className={`flex-1 rounded-sm bg-gradient-to-t ${card.barFrom} ${card.barTo} transition-all duration-700`}
                    style={{ height: `${Math.max(12, (v / card.max) * 100)}%`, animationDelay: `${i * 50}ms`, opacity: 0.8 }}
                  />
                ))}
              </div>
              <p className={`mt-1.5 text-[9px] leading-tight ${isNight ? 'text-white/45' : 'text-day-400'}`}>{t(card.key)}</p>
            </Card>
          );
        })}
      </section>

      {/* ===== Tier 1: Last Night (expandable) ===== */}
      <section className="animate-slideUp" style={{ animationDelay: '60ms' }}>
        <p className={`mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] ${isNight ? 'text-white/40' : 'text-day-400'}`}>
          {t('analytics.tier1')}
        </p>

        <button
          onClick={() => setExpanded((v) => !v)}
          className={`flex w-full items-center justify-between rounded-3xl border p-4 text-left transition-colors ${isNight ? 'glass-night border-white/10' : 'glass-day border-day-200'}`}
        >
          <div className="flex items-center gap-4">
            <div className={`text-center ${isNight ? '' : ''}`}>
              <p className={`font-display text-3xl font-semibold ${isNight ? 'text-white' : 'text-day-600'}`}>88</p>
              <p className={`text-[10px] ${isNight ? 'text-white/45' : 'text-day-400'}`}>{t('home.score')}</p>
            </div>
            <div className="h-10 w-px bg-white/10" />
            <div>
              <p className={`text-sm font-semibold ${isNight ? 'text-white' : 'text-day-600'}`}>7h 45m</p>
              <p className={`text-xs ${isNight ? 'text-white/45' : 'text-day-400'}`}>{lang === 'en' ? '23:18 → 07:03' : '23:18 → 07:03'}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden gap-2 sm:flex">
              {[['Deep', '24%', 'from-accent-blue to-accent-purple'], ['REM', '20%', 'from-accent-pink to-accent-purple']].map(([l, v, c]) => (
                <span key={l} className="flex items-center gap-1.5">
                  <span className={`h-2 w-2 rounded-full bg-gradient-to-r ${c}`} />
                  <span className={`text-[11px] ${isNight ? 'text-white/60' : 'text-day-500'}`}>{l} {v}</span>
                </span>
              ))}
            </div>
            <ChevronDown className={`h-5 w-5 text-accent-cyan transition-transform duration-500 ${expanded ? 'rotate-180' : ''}`} strokeWidth={2.2} />
          </div>
        </button>

        {/* Expanded detail */}
        <div className={`grid transition-all duration-500 ${expanded ? 'mt-3 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
          <div className="overflow-hidden">
            {/* EEG waveform */}
            <Card>
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Brain className="h-4 w-4 text-accent-blue" strokeWidth={2.2} />
                  <Heading>{t('analytics.waveform')}</Heading>
                </div>
                <span className={`rounded-full px-2.5 py-1 text-[11px] ${isNight ? 'bg-white/5 text-white/55' : 'bg-day-200/70 text-day-500'}`}>{lang === 'en' ? 'Last night' : '昨夜'}</span>
              </div>
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="deltaStroke" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#5b8cff" /><stop offset="100%" stopColor="#a78bff" /></linearGradient>
                  <linearGradient id="thetaStroke" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#2dd4bf" /><stop offset="100%" stopColor="#5b8cff" /></linearGradient>
                  <linearGradient id="alphaStroke" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#f472d0" /><stop offset="100%" stopColor="#a78bff" /></linearGradient>
                </defs>
                {[0.25, 0.5, 0.75].map((g) => (
                  <line key={g} x1={PX} x2={W - PX} y1={PT + g * (H - PT - PB)} y2={PT + g * (H - PT - PB)} stroke={isNight ? 'rgba(255,255,255,0.06)' : 'rgba(91,140,255,0.08)'} strokeDasharray="3 4" />
                ))}
                <path d={deltaPath} fill="none" stroke="url(#deltaStroke)" strokeWidth={2.4} strokeLinecap="round" strokeDasharray="1200" className="animate-waveDraw" />
                <path d={thetaPath} fill="none" stroke="url(#thetaStroke)" strokeWidth={2} strokeLinecap="round" strokeDasharray="1200" className="animate-waveDraw" style={{ animationDelay: '0.15s' }} />
                <path d={alphaPath} fill="none" stroke="url(#alphaStroke)" strokeWidth={1.6} strokeLinecap="round" strokeDasharray="1200" className="animate-waveDraw" style={{ animationDelay: '0.3s' }} />
              </svg>
              <div className="mt-3 flex flex-wrap gap-3">
                {[['analytics.delta', '#5b8cff'], ['analytics.theta', '#2dd4bf'], ['analytics.alpha', '#f472d0']].map(([k, c]) => (
                  <span key={k} className={`flex items-center gap-1.5 text-[11px] ${isNight ? 'text-white/60' : 'text-day-500'}`}>
                    <span className="h-2 w-2 rounded-full" style={{ background: c }} />{t(k)}
                  </span>
                ))}
              </div>
            </Card>

            {/* Sleep stages hypnogram */}
            <div className="mt-3">
              <Card>
                <div className="mb-2 flex items-center gap-2">
                  <Moon className="h-4 w-4 text-accent-purple" strokeWidth={2.2} />
                  <Heading>{t('analytics.stages')}</Heading>
                </div>
                <svg viewBox={`0 0 ${STAGE_W} ${STAGE_H}`} className="w-full" preserveAspectRatio="none">
                  {[0, 1, 2, 3, 4].map((lv) => (
                    <line key={lv} x1={SX} x2={STAGE_W - SX} y1={STP + (1 - lv / 4) * (STAGE_H - STP - SBP)} y2={STP + (1 - lv / 4) * (STAGE_H - STP - SBP)} stroke={isNight ? 'rgba(255,255,255,0.05)' : 'rgba(91,140,255,0.06)'} strokeDasharray="2 4" />
                  ))}
                  <path d={sPath} fill="none" stroke="url(#deltaStroke)" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1200" className="animate-waveDraw" />
                </svg>
                <div className="mt-2 flex flex-wrap gap-2">
                  {[['analytics.awake', 0], ['analytics.stage1', 1], ['analytics.rem', 1.5], ['analytics.stage3', 3], ['analytics.stage4', 4]].map(([k]) => (
                    <span key={k as string} className={`rounded-full px-2 py-0.5 text-[10px] ${isNight ? 'bg-white/6 text-white/55' : 'bg-day-200/60 text-day-500'}`}>{t(k as string)}</span>
                  ))}
                </div>
              </Card>
            </div>

            {/* Deep / REM ratios */}
            <div className="mt-3 grid grid-cols-2 gap-3">
              {[
                { label: t('analytics.deepRatio'), val: '24%', color: 'from-accent-blue to-accent-purple' },
                { label: t('analytics.remDur'), val: '1h35m', color: 'from-accent-pink to-accent-purple' },
              ].map((r) => (
                <Card key={r.label} className="p-4 text-center">
                  <p className={`font-display text-2xl font-semibold bg-gradient-to-r ${r.color} bg-clip-text text-transparent`}>{r.val}</p>
                  <p className={`mt-1 text-[11px] ${isNight ? 'text-white/45' : 'text-day-400'}`}>{r.label}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== Tier 2: Trends ===== */}
      <section className="animate-slideUp" style={{ animationDelay: '120ms' }}>
        <p className={`mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] ${isNight ? 'text-white/40' : 'text-day-400'}`}>{t('analytics.tier2')}</p>

        <Card>
          {/* range switcher */}
          <div className="mb-4 flex gap-1.5">
            {(['week', 'month', 'year'] as const).map((r) => (
              <button
                key={r}
                onClick={() => setRange(r)}
                className={`flex-1 rounded-xl py-1.5 text-xs font-medium transition-all duration-300 ${
                  range === r
                    ? 'bg-gradient-to-r from-accent-blue/25 to-accent-cyan/20 text-accent-cyan ring-1 ring-accent-cyan/30'
                    : isNight ? 'bg-white/5 text-white/50 hover:bg-white/8' : 'bg-day-200/50 text-day-400 hover:bg-day-200/80'
                }`}
              >
                {t(`analytics.range${r.charAt(0).toUpperCase() + r.slice(1)}`)}
              </button>
            ))}
          </div>

          {/* bar chart */}
          <div className="flex h-[130px] items-end justify-between gap-2">
            {trends.map((bar, i) => (
              <div key={bar.label} className="flex flex-1 flex-col items-center gap-1.5">
                <span className={`text-[10px] tabular-nums ${isNight ? 'text-white/60' : 'text-day-500'}`}>{bar.score}</span>
                <div className="flex w-full flex-1 items-end">
                  <div
                    className="w-full rounded-t-lg bg-gradient-to-t from-accent-blue to-accent-cyan transition-all duration-700"
                    style={{ height: `${(bar.score / maxScore) * 100}%`, animationDelay: `${i * 60}ms`, opacity: 0.85 }}
                  />
                </div>
                <span className={`text-[10px] ${isNight ? 'text-white/45' : 'text-day-400'}`}>{bar.label}</span>
              </div>
            ))}
          </div>

          {/* mood row under chart */}
          <div className="mt-3 flex items-center justify-between gap-1">
            {trends.map((bar) => (
              <div key={bar.label} className="flex flex-1 flex-col items-center gap-0.5">
                <span className="h-2 w-2 rounded-full" style={{ background: MOOD_COLOR[bar.moodId] }} />
                <span className={`text-[8px] leading-tight ${isNight ? 'text-white/40' : 'text-day-400'}`}>
                  {moodLabel(bar.moodId, lang).slice(0, lang === 'en' ? 4 : 2)}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center gap-3 border-t border-white/8 pt-3">
            <span className="flex items-center gap-1.5 text-[11px]">
              <span className="h-2 w-3 rounded-sm bg-gradient-to-r from-accent-blue to-accent-cyan" />
              <span className={isNight ? 'text-white/60' : 'text-day-500'}>{t('analytics.scoreAxis')}</span>
            </span>
            <span className="flex items-center gap-1.5 text-[11px]">
              <span className="h-2 w-2 rounded-full bg-accent-pink" />
              <span className={isNight ? 'text-white/60' : 'text-day-500'}>{t('analytics.moodAxis')}</span>
            </span>
          </div>
        </Card>
      </section>

      {/* ===== Tier 3: Insights & Science ===== */}
      <section className="animate-slideUp" style={{ animationDelay: '180ms' }}>
        <p className={`mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] ${isNight ? 'text-white/40' : 'text-day-400'}`}>{t('analytics.tier3')}</p>

        {/* habits */}
        <Card>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-accent-cyan" strokeWidth={2.2} />
            <Heading>{t('analytics.habitsTitle')}</Heading>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {[
              { icon: Moon, label: t('analytics.favSleep'), val: '23:24', color: 'text-accent-purple' },
              { icon: Sun, label: t('analytics.favWake'), val: '07:12', color: 'text-accent-cyan' },
              { icon: Clock, label: t('analytics.avgDur'), val: '7h 38m', color: 'text-accent-blue' },
              { icon: TrendingUp, label: t('analytics.consistency'), val: '86%', color: 'text-accent-pink' },
            ].map((h) => (
              <div key={h.label} className={`rounded-2xl p-3 ${isNight ? 'bg-white/5' : 'bg-day-200/50'}`}>
                <h.icon className={`h-4 w-4 ${h.color}`} strokeWidth={2.2} />
                <p className={`mt-2 text-sm font-semibold ${isNight ? 'text-white' : 'text-day-600'}`}>{h.val}</p>
                <p className={`text-[10px] ${isNight ? 'text-white/45' : 'text-day-400'}`}>{h.label}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* science articles */}
        <div className="mt-3">
          <div className="mb-2 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-accent-pink" strokeWidth={2.2} />
            <Heading>{t('analytics.scienceTitle')}</Heading>
          </div>
          <div className="flex flex-col gap-3">
            {SCIENCE_ARTICLES.map((a) => (
              <ArticleCard key={a.key} articleKey={a.key} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function ArticleCard({ articleKey }: { articleKey: string }) {
  const { t, theme } = useApp();
  const isNight = theme === 'night';
  const [open, setOpen] = useState(false);

  return (
    <div className={`overflow-hidden rounded-2xl border transition-colors ${isNight ? 'border-white/8 bg-white/4' : 'border-day-200 bg-day-100/50'}`}>
      <button onClick={() => setOpen((v) => !v)} className="flex w-full items-center justify-between p-4 text-left">
        <span className={`text-sm font-medium ${isNight ? 'text-white' : 'text-day-600'}`}>{t(`analytics.${articleKey}.title`)}</span>
        <ChevronDown className={`h-4 w-4 text-accent-cyan transition-transform duration-300 ${open ? 'rotate-180' : ''}`} strokeWidth={2.2} />
      </button>
      <div className={`grid transition-all duration-400 ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="overflow-hidden">
          <p className={`px-4 pb-4 text-xs leading-relaxed ${isNight ? 'text-white/55' : 'text-day-500'}`}>{t(`analytics.${articleKey}.body`)}</p>
        </div>
      </div>
    </div>
  );
}
