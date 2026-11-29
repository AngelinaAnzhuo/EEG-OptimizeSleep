import { useState } from 'react';
import { Zap, Smile, Meh, CloudFog, BatteryLow, Check, X } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import type { Lang } from '@/context/AppContext';

const MOODS = [
  { id: 'energized', key: 'morning.energized', icon: Zap, color: 'from-amber-300 to-amber-500' },
  { id: 'refreshing', key: 'morning.refreshing', icon: Smile, color: 'from-accent-cyan to-accent-blue' },
  { id: 'normal', key: 'morning.normal', icon: Meh, color: 'from-accent-purple to-accent-blue' },
  { id: 'drowsy', key: 'morning.drowsy', icon: CloudFog, color: 'from-accent-blue to-accent-purple' },
  { id: 'exhausted', key: 'morning.exhausted', icon: BatteryLow, color: 'from-accent-pink to-accent-purple' },
] as const;

interface MorningCheckInProps {
  onDismiss: () => void;
}

export default function MorningCheckIn({ onDismiss }: MorningCheckInProps) {
  const { t, lang, theme } = useApp();
  const isNight = theme === 'night';
  const [mood, setMood] = useState<string | null>(null);

  return (
    <div className="animate-slideUp overflow-hidden rounded-3xl border border-accent-cyan/30 bg-gradient-to-br from-accent-blue/15 via-accent-purple/10 to-accent-pink/10 p-5 backdrop-blur-xl">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-accent-cyan" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent-cyan" />
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-cyan/90">
            {lang === 'en' ? 'Morning Check-in' : '晨起打卡'}
          </span>
        </div>
        <button
          onClick={onDismiss}
          className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors ${isNight ? 'bg-white/8 text-white/60 hover:bg-white/12' : 'bg-day-200/70 text-day-500 hover:bg-day-200'}`}
          aria-label={t('morning.dismiss')}
        >
          <X className="h-3.5 w-3.5" strokeWidth={2.4} />
        </button>
      </div>

      <h2 className={`mt-3 font-display text-[18px] font-semibold leading-snug text-balance ${isNight ? 'text-white' : 'text-day-600'}`}>
        {t('morning.title')}
      </h2>
      <p className={`mt-1 text-xs ${isNight ? 'text-white/50' : 'text-day-400'}`}>{t('morning.subtitle')}</p>

      <div className="mt-4 flex justify-between gap-2">
        {MOODS.map((m) => {
          const Icon = m.icon;
          const selected = mood === m.id;
          return (
            <button
              key={m.id}
              onClick={() => setMood(m.id)}
              className="group flex flex-1 flex-col items-center gap-1.5"
              aria-label={t(m.key)}
            >
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${m.color} transition-all duration-300 ${
                  selected ? 'scale-110 ring-2 ring-white/60' : 'opacity-65 group-hover:opacity-100 group-hover:scale-105'
                }`}
              >
                <Icon className="h-5 w-5 text-white" strokeWidth={2.2} />
              </span>
              <span
                className={`text-center text-[9px] leading-tight transition-colors ${
                  selected ? (isNight ? 'font-medium text-white' : 'font-medium text-day-600') : isNight ? 'text-white/45' : 'text-day-400'
                }`}
              >
                {t(m.key)}
              </span>
            </button>
          );
        })}
      </div>

      <div
        className={`mt-4 flex items-center gap-2 overflow-hidden rounded-xl bg-accent-cyan/15 px-3 py-2 text-xs text-accent-cyan transition-all duration-500 ${
          mood ? 'max-h-12 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2.6} />
        {t('morning.saved')}
      </div>

      {mood && (
        <button
          onClick={onDismiss}
          className={`mt-3 w-full rounded-xl py-2 text-xs font-medium transition-colors ${isNight ? 'bg-white/6 text-white/55 hover:bg-white/10' : 'bg-day-200/60 text-day-500 hover:bg-day-200'}`}
        >
          {t('morning.dismiss')}
        </button>
      )}
    </div>
  );
}

export function moodLabel(id: string, lang: Lang): string {
  const m = MOODS.find((x) => x.id === id);
  if (!m) return id;
  const dict: Record<string, { en: string; zh: string }> = {
    energized: { en: 'Energized', zh: '元气满满' },
    refreshing: { en: 'Refreshing', zh: '神清气爽' },
    normal: { en: 'Normal', zh: '还行' },
    drowsy: { en: 'Drowsy', zh: '犯困' },
    exhausted: { en: 'Exhausted', zh: '疲惫' },
  };
  return dict[m.id][lang];
}

export const MOOD_IDS = MOODS.map((m) => m.id);
