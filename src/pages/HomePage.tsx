import { useEffect, useState } from 'react';
import { Radio, Battery, Activity, Moon, AlarmClock, Play, Pause } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import Card, { Heading, SubText } from '@/components/Card';
import ThemeLangToggles from '@/components/ThemeLangToggles';
import MorningCheckIn from '@/components/MorningCheckIn';

function fmtDuration(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function computeRemaining(wakeH: number, wakeM: number, lang: 'en' | 'zh') {
  const now = new Date();
  const wake = new Date(now);
  wake.setHours(wakeH, wakeM, 0, 0);
  if (wake.getTime() <= now.getTime()) wake.setDate(wake.getDate() + 1);
  const diffMs = wake.getTime() - now.getTime();
  const totalMin = Math.max(0, Math.round(diffMs / 60000) - 25); // minus optimal wake window
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  if (lang === 'en') return `${h}h ${m}m`;
  return `${h} 小时 ${m} 分`;
}

export default function HomePage() {
  const { t, lang, theme } = useApp();
  const isNight = theme === 'night';
  const [monitoring, setMonitoring] = useState(false);
  const [duration, setDuration] = useState(0);
  const [wakeHour, setWakeHour] = useState(7);
  const [wakeMinute, setWakeMinute] = useState(30);
  const [alarmOn, setAlarmOn] = useState(true);
  const [showMorning, setShowMorning] = useState(false);
  const [remaining, setRemaining] = useState(computeRemaining(7, 30, lang));

  useEffect(() => {
    if (!monitoring) {
      setDuration(0);
      return;
    }
    const id = setInterval(() => setDuration((d) => d + 1), 1000);
    return () => clearInterval(id);
  }, [monitoring]);

  useEffect(() => {
    setRemaining(computeRemaining(wakeHour, wakeMinute, lang));
    const id = setInterval(() => setRemaining(computeRemaining(wakeHour, wakeMinute, lang)), 30000);
    return () => clearInterval(id);
  }, [wakeHour, wakeMinute, lang]);

  const wakeLabel = `${String(wakeHour).padStart(2, '0')}:${String(wakeMinute).padStart(2, '0')}`;
  const optTotal = wakeHour * 60 + wakeMinute - 25;
  const optH = Math.floor((((optTotal % 1440) + 1440) % 1440) / 60);
  const optM = (((optTotal % 60) + 60) % 60);
  const optLabel = `${String(optH).padStart(2, '0')}:${String(optM).padStart(2, '0')}`;
  const txt = (en: string, zh: string) => (lang === 'en' ? en : zh);

  return (
    <div className="flex flex-col gap-4 px-5 pb-4">
      {/* Header */}
      <header className="flex items-start justify-between gap-3 pt-1">
        <div className="animate-slideUp">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-cyan/80">
            <Activity className="h-3.5 w-3.5" strokeWidth={2.2} />
            {t('brand.tag')}
          </p>
          <h1 className={`mt-2 max-w-[230px] font-display text-[22px] font-semibold leading-tight text-balance ${isNight ? 'text-white' : 'text-day-600'}`}>
            {t('home.greeting.dynamic')}
          </h1>
          <p className={`mt-1 text-xs ${isNight ? 'text-white/50' : 'text-day-400'}`}>{t('home.subgreeting')}</p>
        </div>
        <div className="shrink-0 pt-1">
          <ThemeLangToggles />
        </div>
      </header>

      {/* Morning check-in card (toggleable mock) */}
      {showMorning && (
        <MorningCheckIn
          onDismiss={() => setShowMorning(false)}
        />
      )}

      {/* EEG device card */}
      <Card className="animate-slideUp" style={{ animationDelay: '60ms' }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-blue/30 to-accent-purple/20">
              <Radio className="h-5 w-5 text-accent-blue" strokeWidth={2.2} />
              <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-accent-cyan" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-accent-cyan ring-2 ring-night-900" />
              </span>
            </div>
            <div>
              <p className={`text-[15px] font-semibold ${isNight ? 'text-white' : 'text-day-600'}`}>{t('home.deviceTitle')}</p>
              <p className={`text-xs ${isNight ? 'text-white/45' : 'text-day-400'}`}>{t('home.deviceStatus')}</p>
            </div>
          </div>
          <div className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs ${isNight ? 'bg-white/5 text-white/70' : 'bg-day-200/70 text-day-600'}`}>
            <Battery className="h-3.5 w-3.5 text-accent-cyan" strokeWidth={2.2} />
            86%
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <MiniStat label={t('home.signal')} value={txt('Strong', '良好')} pct={88} isNight={isNight} />
          <MiniStat label={txt('Sensors', '电极')} value={txt('5 / 5', '5 / 5')} pct={100} isNight={isNight} />
        </div>
      </Card>

      {/* Wake-up window picker */}
      <Card className="animate-slideUp" style={{ animationDelay: '120ms' }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlarmClock className="h-4 w-4 text-accent-purple" strokeWidth={2.2} />
            <Heading>{t('home.wakeTitle')}</Heading>
          </div>
          <span className="rounded-full bg-accent-purple/15 px-2.5 py-1 text-[11px] font-medium text-accent-purple">
            {t('home.optimalWindow')}: {optLabel}
          </span>
        </div>
        <SubText className="mt-1">{t('home.wakeSubtitle')}</SubText>

        <div className="mt-4 flex items-center justify-center gap-4">
          <WheelPicker value={wakeHour} min={0} max={23} onChange={setWakeHour} suffix=":" isNight={isNight} />
          <WheelPicker value={wakeMinute} min={0} max={59} step={5} onChange={(v) => setWakeMinute(Math.round(v / 5) * 5)} isNight={isNight} />
          <span className={`ml-1 text-sm font-medium ${isNight ? 'text-white/70' : 'text-day-500'}`}>
            {wakeHour < 12 ? (lang === 'en' ? 'AM' : '上午') : lang === 'en' ? 'PM' : '下午'}
          </span>
        </div>

        {/* Dynamic remaining-sleep subtitle */}
        <div className="mt-3 flex items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-accent-cyan/12 to-accent-blue/12 py-2.5">
          <Moon className="h-3.5 w-3.5 text-accent-cyan" strokeWidth={2.2} />
          <span className={`text-xs ${isNight ? 'text-white/70' : 'text-day-500'}`}>
            {t('home.remaining')}: <span className="font-semibold text-accent-cyan">~{remaining}</span> {t('home.remainingSuffix')}
          </span>
        </div>

        <div className="mt-2 flex items-center justify-between rounded-xl bg-white/5 px-3 py-2.5">
          <span className={`text-xs ${isNight ? 'text-white/60' : 'text-day-500'}`}>
            {t('home.latestWake')}: <span className="font-semibold text-accent-cyan">{wakeLabel}</span>
          </span>
          <button
            onClick={() => setAlarmOn((v) => !v)}
            role="switch"
            aria-checked={alarmOn}
            className={`relative h-5 w-9 rounded-full transition-colors duration-300 ${alarmOn ? 'bg-gradient-to-r from-accent-cyan to-accent-blue' : isNight ? 'bg-white/12' : 'bg-day-300'}`}
          >
            <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-md transition-all duration-300 ${alarmOn ? 'left-[18px]' : 'left-0.5'}`} />
          </button>
        </div>
      </Card>

      {/* Primary monitoring button */}
      <button
        onClick={() => setMonitoring((v) => !v)}
        className={`group relative mt-1 flex w-full items-center justify-center gap-3 overflow-hidden rounded-3xl px-6 py-6 transition-all duration-500 animate-slideUp ${
          monitoring ? 'bg-gradient-to-r from-accent-purple/30 to-accent-blue/30 ring-1 ring-accent-blue/40' : 'animate-glowPulse bg-gradient-to-r from-accent-blue to-accent-purple'
        }`}
        style={{ animationDelay: '180ms' }}
      >
        <span className={`relative flex h-12 w-12 items-center justify-center rounded-2xl transition-colors ${monitoring ? 'bg-accent-cyan/20 text-accent-cyan' : 'bg-white/20 text-white'}`}>
          {monitoring ? <Pause className="h-5 w-5" strokeWidth={2.6} fill="currentColor" /> : <Play className="h-5 w-5" strokeWidth={2.6} fill="currentColor" />}
        </span>
        <span className="text-left">
          <span className="block text-[17px] font-semibold text-white">{monitoring ? t('home.stopMonitoring') : t('home.startMonitoring')}</span>
          <span className="block text-xs text-white/70">
            {monitoring ? `${t('home.monitoring')} · ${fmtDuration(duration)} ${t('home.recorded')}` : t('home.subgreeting')}
          </span>
        </span>
        {monitoring && (
          <span className="relative flex items-end gap-[3px] pl-2">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className="w-[3px] rounded-full bg-accent-cyan" style={{ height: 18, animation: `breathe 1.1s ease-in-out ${i * 0.16}s infinite` }} />
            ))}
          </span>
        )}
      </button>

      {/* Morning card trigger (mock toggle) */}
      <button
        onClick={() => setShowMorning(true)}
        className={`flex animate-slideUp items-center justify-between rounded-2xl px-4 py-3 text-sm transition-colors ${isNight ? 'bg-white/5 text-white/70 hover:bg-white/8' : 'bg-day-200/50 text-day-500 hover:bg-day-200/80'}`}
        style={{ animationDelay: '240ms' }}
      >
        <span>{txt('Simulate morning check-in', '模拟晨起打卡')}</span>
        <span className="text-xs text-accent-cyan">{txt('Demo', '演示')}</span>
      </button>

      {/* Last night quick summary */}
      <Card className="animate-slideUp" style={{ animationDelay: '280ms' }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Moon className="h-4 w-4 text-accent-pink" strokeWidth={2.2} />
            <Heading>{t('home.lastNight')}</Heading>
          </div>
          <span className="rounded-full bg-accent-cyan/15 px-2.5 py-1 text-[11px] font-medium text-accent-cyan">{t('home.score')} 88</span>
        </div>
        <div className="mt-3 flex items-end gap-5">
          <div>
            <p className={`font-display text-3xl font-semibold ${isNight ? 'text-white' : 'text-day-600'}`}>
              7<span className={`text-xl ${isNight ? 'text-white/50' : 'text-day-400'}`}>h</span> 45<span className={`text-xl ${isNight ? 'text-white/50' : 'text-day-400'}`}>m</span>
            </p>
            <p className={`mt-0.5 text-xs ${isNight ? 'text-white/45' : 'text-day-400'}`}>{t('home.duration')}</p>
          </div>
          <div className="flex-1 space-y-2">
            {[
              { label: txt('Deep', '深睡'), pct: 24, color: 'from-accent-blue to-accent-purple' },
              { label: txt('Light', '浅睡'), pct: 56, color: 'from-accent-cyan to-accent-blue' },
              { label: 'REM', pct: 20, color: 'from-accent-pink to-accent-purple' },
            ].map((s) => (
              <div key={s.label} className="flex items-center gap-2">
                <span className={`w-10 text-[11px] ${isNight ? 'text-white/55' : 'text-day-500'}`}>{s.label}</span>
                <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/8">
                  <span className={`block h-full rounded-full bg-gradient-to-r ${s.color} transition-all duration-700`} style={{ width: `${s.pct}%` }} />
                </span>
                <span className={`w-9 text-right text-[11px] tabular-nums ${isNight ? 'text-white/70' : 'text-day-500'}`}>{s.pct}%</span>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}

function MiniStat({ label, value, pct, isNight }: { label: string; value: string; pct: number; isNight: boolean }) {
  return (
    <div className={`rounded-xl px-3 py-2.5 ${isNight ? 'bg-white/5' : 'bg-day-200/50'}`}>
      <div className="flex items-center justify-between">
        <span className={`text-[11px] ${isNight ? 'text-white/50' : 'text-day-400'}`}>{label}</span>
        <span className={`text-[11px] font-semibold ${isNight ? 'text-white/80' : 'text-day-600'}`}>{value}</span>
      </div>
      <span className="mt-1.5 block h-1 overflow-hidden rounded-full bg-white/8">
        <span className="block h-full rounded-full bg-gradient-to-r from-accent-cyan to-accent-blue transition-all duration-700" style={{ width: `${pct}%` }} />
      </span>
    </div>
  );
}

function WheelPicker({
  value,
  min,
  max,
  step = 1,
  onChange,
  isNight,
  suffix,
}: {
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
  isNight: boolean;
  suffix?: string;
}) {
  const adjust = (delta: number) => {
    const range = max - min + 1;
    let next = value + delta * step;
    while (next < min) next += range;
    while (next > max) next -= range;
    onChange(next);
  };
  const ring = isNight ? 'bg-white/5 text-white' : 'bg-day-200/60 text-day-600';

  return (
    <div className="flex flex-col items-center">
      <button onClick={() => adjust(1)} className={`transition-transform hover:scale-110 ${isNight ? 'text-white/40' : 'text-day-300'}`} aria-label="increment">
        <svg width="14" height="8" viewBox="0 0 14 8" fill="none"><path d="M1 7L7 1L13 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      <div className={`relative my-1 flex h-12 w-[58px] items-center justify-center rounded-2xl ${ring}`}>
        <span className="font-display text-2xl font-semibold tabular-nums">{String(value).padStart(2, '0')}</span>
        {suffix && <span className={`absolute -right-1.5 text-2xl font-semibold ${isNight ? 'text-white/40' : 'text-day-300'}`}>{suffix}</span>}
      </div>
      <button onClick={() => adjust(-1)} className={`transition-transform hover:scale-110 ${isNight ? 'text-white/40' : 'text-day-300'}`} aria-label="decrement">
        <svg width="14" height="8" viewBox="0 0 14 8" fill="none"><path d="M1 1L7 7L13 1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
    </div>
  );
}
