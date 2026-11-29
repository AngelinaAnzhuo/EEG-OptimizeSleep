import { useCallback, useEffect, useMemo, useState } from 'react';
import { AppContext } from './AppContext';
import type { Lang, Theme, AppContextValue } from './AppContext';
import { translate, greetingKey } from './AppContext';

interface AppProviderProps {
  children: React.ReactNode;
}

export default function AppProvider({ children }: AppProviderProps) {
  const [lang, setLang] = useState<Lang>('en');
  const [theme, setTheme] = useState<Theme>('night');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'night') {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
  }, [theme]);

  const t = useCallback(
    (key: string) => {
      if (key === 'home.greeting.dynamic') return translate(greetingKey(), lang);
      return translate(key, lang);
    },
    [lang],
  );

  const value = useMemo<AppContextValue>(
    () => ({ lang, setLang, theme, setTheme, t }),
    [lang, theme, t],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
