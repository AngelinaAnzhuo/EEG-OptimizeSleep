import { useEffect, useRef, useState } from 'react';
import AppProvider from '@/context/AppProvider';
import { useApp } from '@/context/AppContext';
import StatusBar from '@/components/StatusBar';
import DynamicIsland from '@/components/DynamicIsland';
import AmbientBackground from '@/components/AmbientBackground';
import TabBar from '@/components/TabBar';
import type { TabId } from '@/components/types';
import HomePage from '@/pages/HomePage';
import AnalyticsPage from '@/pages/AnalyticsPage';
import SmartHomePage from '@/pages/SmartHomePage';
import ProfilePage from '@/pages/ProfilePage';

function Shell() {
  const { theme } = useApp();
  const isNight = theme === 'night';
  const [tab, setTab] = useState<TabId>('home');
  const scrollRef = useRef<HTMLDivElement>(null);

  // reset scroll on tab change
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, [tab]);

  const PAGES: Record<TabId, React.ReactNode> = {
    home: <HomePage />,
    analytics: <AnalyticsPage />,
    smart: <SmartHomePage />,
    profile: <ProfilePage />,
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-3 sm:p-6">
      <div
        className={`relative h-[844px] w-[390px] max-h-[100dvh] overflow-hidden rounded-[55px] border shadow-[0_40px_120px_rgba(0,0,0,0.7),0_0_0_10px_rgba(20,24,50,0.6)] transition-colors duration-500 ${
          isNight ? 'border-white/10 bg-night-950' : 'border-day-200 bg-day-50'
        }`}
      >
        <div className="relative flex h-full flex-col">
          <AmbientBackground variant={tab} />

          <div className="relative z-10">
            <StatusBar />
          </div>

          <main
            ref={scrollRef}
            className="scrollbar-none smooth-scroll relative z-10 flex-1 overflow-y-scroll pt-8"
          >
            <div key={tab} className="animate-slideUp pb-28">
              {PAGES[tab]}
            </div>
          </main>

          <div className="relative z-20">
            <TabBar active={tab} onChange={setTab} />
          </div>
        </div>

        <DynamicIsland />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}
