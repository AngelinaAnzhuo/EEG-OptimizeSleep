import { Home, BarChart3, SlidersHorizontal, User } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import type { TabId, TabItem } from './types';

const TABS: TabItem[] = [
  { id: 'home', labelKey: 'tab.home', icon: Home },
  { id: 'analytics', labelKey: 'tab.analytics', icon: BarChart3 },
  { id: 'smart', labelKey: 'tab.smarthome', icon: SlidersHorizontal },
  { id: 'profile', labelKey: 'tab.profile', icon: User },
];

interface TabBarProps {
  active: TabId;
  onChange: (id: TabId) => void;
}

export default function TabBar({ active, onChange }: TabBarProps) {
  const { t, theme } = useApp();
  const isNight = theme === 'night';

  return (
    <div className="absolute inset-x-0 bottom-0 z-30 px-4 pb-5 pt-2">
      <div
        className={`flex items-center justify-around rounded-[26px] border px-2 py-2 shadow-[0_8px_40px_rgba(0,0,0,0.45)] ${
          isNight ? 'glass-night border-white/10' : 'glass-day border-day-200'
        }`}
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = active === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              className="group relative flex flex-1 flex-col items-center gap-1 py-1.5 outline-none"
              aria-label={t(tab.labelKey)}
              aria-pressed={isActive}
            >
              <span
                className={`absolute -top-0.5 h-1 rounded-full bg-gradient-to-r from-accent-blue to-accent-cyan transition-all duration-500 ${
                  isActive ? 'w-5 opacity-100' : 'w-0 opacity-0'
                }`}
              />
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-2xl transition-all duration-500 ${
                  isActive
                    ? 'bg-gradient-to-br from-accent-blue/35 to-accent-cyan/25 text-white shadow-[0_4px_18px_rgba(91,140,255,0.5)]'
                    : isNight
                      ? 'text-white/45 group-hover:text-white/70'
                      : 'text-day-400 group-hover:text-day-600'
                }`}
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={2.2} />
              </span>
              <span
                className={`text-[10px] tracking-wide transition-colors duration-300 ${
                  isActive
                    ? isNight
                      ? 'font-medium text-white'
                      : 'font-medium text-day-600'
                    : isNight
                      ? 'text-white/40'
                      : 'text-day-400'
                }`}
              >
                {t(tab.labelKey)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
