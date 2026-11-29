import { useState } from 'react';
import {
  AlarmClock, Lightbulb, LampCeiling, Blinds, AppWindow, BedDouble, ThermometerSun,
  Moon, Sparkles, Zap, Plus,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import Card, { Heading } from '@/components/Card';
import Toggle from '@/components/Toggle';

interface Device {
  id: string;
  nameKey: string;
  icon: typeof Blinds;
  color: string;
  iconColor: string;
  defaultOn: boolean;
  defaultSync: boolean;
}

const DEVICES: Device[] = [
  { id: 'alarm', nameKey: 'smart.alarm', icon: AlarmClock, color: 'from-accent-cyan/30 to-accent-blue/15', iconColor: 'text-accent-cyan', defaultOn: true, defaultSync: true },
  { id: 'lamp', nameKey: 'smart.lamp', icon: Lightbulb, color: 'from-amber-400/25 to-amber-300/10', iconColor: 'text-amber-300', defaultOn: false, defaultSync: false },
  { id: 'overhead', nameKey: 'smart.overhead', icon: LampCeiling, color: 'from-accent-blue/25 to-accent-cyan/12', iconColor: 'text-accent-blue', defaultOn: false, defaultSync: false },
  { id: 'curtains', nameKey: 'smart.curtains', icon: Blinds, color: 'from-accent-cyan/30 to-accent-blue/15', iconColor: 'text-accent-cyan', defaultOn: false, defaultSync: true },
  { id: 'window', nameKey: 'smart.window', icon: AppWindow, color: 'from-accent-purple/25 to-accent-pink/12', iconColor: 'text-accent-purple', defaultOn: false, defaultSync: false },
  { id: 'bed', nameKey: 'smart.bed', icon: BedDouble, color: 'from-accent-blue/25 to-accent-purple/12', iconColor: 'text-accent-blue', defaultOn: false, defaultSync: true },
  { id: 'heater', nameKey: 'smart.heater', icon: ThermometerSun, color: 'from-amber-400/25 to-accent-pink/12', iconColor: 'text-amber-300', defaultOn: false, defaultSync: false },
];

export default function SmartHomePage() {
  const { t, theme } = useApp();
  const isNight = theme === 'night';

  const [power, setPower] = useState<Record<string, boolean>>(
    () => Object.fromEntries(DEVICES.map((d) => [d.id, d.defaultOn])),
  );
  const [sync, setSync] = useState<Record<string, boolean>>(
    () => Object.fromEntries(DEVICES.map((d) => [d.id, d.defaultSync])),
  );

  const activeCount = Object.values(power).filter(Boolean).length;

  return (
    <div className="flex flex-col gap-4 px-5 pb-4 pt-1">
      <header className="flex animate-slideUp items-end justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-cyan/80">{t('smart.subtitle')}</p>
          <h1 className={`mt-2 font-display text-[22px] font-semibold ${isNight ? 'text-white' : 'text-day-600'}`}>{t('smart.title')}</h1>
          <p className={`mt-1 text-xs ${isNight ? 'text-white/45' : 'text-day-400'}`}>{activeCount} {t('smart.devicesOn')}</p>
        </div>
        <button className={`flex h-10 w-10 items-center justify-center rounded-2xl border transition-colors ${isNight ? 'border-white/10 bg-white/5 text-white/70 hover:bg-white/10' : 'border-day-200 bg-day-100/60 text-day-500 hover:bg-day-100'}`}>
          <Plus className="h-4 w-4" strokeWidth={2.2} />
        </button>
      </header>

      {/* Scenes */}
      <section className="grid animate-slideUp grid-cols-2 gap-3" style={{ animationDelay: '60ms' }}>
        {[
          { key: 'smart.sceneSleep', icon: Moon, color: 'from-accent-purple/30 to-accent-blue/15', iconColor: 'text-accent-purple' },
          { key: 'smart.sceneWake', icon: Sparkles, color: 'from-accent-cyan/30 to-accent-blue/15', iconColor: 'text-accent-cyan' },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <button
              key={s.key}
              className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition-all duration-300 hover:border-white/20 ${
                isNight ? 'glass-night border-white/10 hover:bg-white/8' : 'glass-day border-day-200 hover:bg-white/90'
              }`}
            >
              <span className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${s.color}`}>
                <Icon className={`h-4 w-4 ${s.iconColor}`} strokeWidth={2.2} />
              </span>
              <span className={`text-sm font-medium ${isNight ? 'text-white' : 'text-day-600'}`}>{t(s.key)}</span>
            </button>
          );
        })}
      </section>

      {/* Device list */}
      <section className="flex flex-col gap-3">
        {DEVICES.map((d, i) => {
          const Icon = d.icon;
          const on = power[d.id];
          const synced = sync[d.id];
          return (
            <Card
              key={d.id}
              className={`animate-slideUp transition-all duration-500 ${on ? 'border-accent-blue/30' : ''}`}
              style={{ animationDelay: `${120 + i * 50}ms` }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${d.color} transition-transform duration-500 ${on ? 'scale-105' : 'opacity-55'}`}>
                    <Icon className={`h-5 w-5 ${on ? d.iconColor : isNight ? 'text-white/50' : 'text-day-400'}`} strokeWidth={2.2} />
                  </span>
                  <div>
                    <p className={`text-[15px] font-semibold ${isNight ? 'text-white' : 'text-day-600'}`}>{t(d.nameKey)}</p>
                    <p className={`text-xs ${on ? 'text-accent-cyan' : isNight ? 'text-white/40' : 'text-day-400'}`}>{on ? t('smart.on') : t('smart.off')}</p>
                  </div>
                </div>
                <Toggle on={on} onClick={() => setPower((s) => ({ ...s, [d.id]: !s[d.id] }))} />
              </div>

              {/* Wake-sync badge */}
              <div className="mt-3 flex items-center justify-between">
                <button
                  onClick={() => setSync((s) => ({ ...s, [d.id]: !s[d.id] }))}
                  className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-300 ${
                    synced
                      ? 'bg-gradient-to-r from-accent-blue/20 to-accent-cyan/20 text-accent-cyan ring-1 ring-accent-cyan/30'
                      : isNight ? 'bg-white/6 text-white/50 hover:bg-white/10' : 'bg-day-200/60 text-day-500 hover:bg-day-200'
                  }`}
                >
                  <Zap className={`h-3.5 w-3.5 transition-transform duration-300 ${synced ? 'scale-110' : ''}`} strokeWidth={2.4} />
                  {synced ? t('smart.syncOn') : t('smart.syncWake')}
                </button>
              </div>
            </Card>
          );
        })}
      </section>
    </div>
  );
}
