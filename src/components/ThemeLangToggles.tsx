import { Sun, Moon, Languages } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function ThemeLangToggles() {
  const { theme, setTheme, lang, setLang } = useApp();
  const isNight = theme === 'night';

  return (
    <div className="flex items-center gap-2">
      {/* Language */}
      <button
        onClick={() => setLang(lang === 'en' ? 'zh' : 'en')}
        aria-label="Switch language"
        className={`flex h-8 items-center gap-1 rounded-full px-2.5 text-xs font-semibold transition-colors ${
          isNight
            ? 'bg-white/8 text-white/80 hover:bg-white/12'
            : 'bg-day-200/80 text-day-600 hover:bg-day-200'
        }`}
      >
        <Languages className="h-3.5 w-3.5" strokeWidth={2.2} />
        {lang === 'en' ? '中' : 'EN'}
      </button>

      {/* Theme pill toggle */}
      <button
        onClick={() => setTheme(isNight ? 'day' : 'night')}
        aria-label="Switch theme"
        className={`relative flex h-8 w-[60px] items-center rounded-full p-1 transition-colors duration-400 ${
          isNight ? 'bg-white/10' : 'bg-accent-blue/15'
        }`}
      >
        <span
          className={`absolute flex h-6 w-6 items-center justify-center rounded-full transition-all duration-400 ${
            isNight
              ? 'left-1 bg-gradient-to-br from-accent-purple to-accent-blue text-white'
              : 'left-[33px] bg-gradient-to-br from-accent-blue to-accent-cyan text-white'
          }`}
        >
          {isNight ? <Moon className="h-3.5 w-3.5" strokeWidth={2.4} /> : <Sun className="h-3.5 w-3.5" strokeWidth={2.4} />}
        </span>
      </button>
    </div>
  );
}
