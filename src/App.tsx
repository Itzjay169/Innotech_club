import { useEffect, useState } from 'react';
import { Theme } from '@astryxdesign/core/theme';
import { innotechTheme } from './theme/innotechTheme';
import ClickSpark from './components/reactbits/ClickSpark';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { DomainsSection } from './components/DomainsSection';
import { EventsSection } from './components/EventsSection';
import { GallerySection } from './components/GallerySection';
import { JoinSection } from './components/JoinSection';
import { Footer } from './components/Footer';

export function App() {
  const [themeMode, setThemeMode] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem('innotech-theme');
    return saved === 'light' || saved === 'dark' ? saved : 'dark';
  });

  const [preselectedDomain, setPreselectedDomain] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeMode);
    window.localStorage.setItem('innotech-theme', themeMode);
  }, [themeMode]);

  const toggleTheme = () => {
    setThemeMode(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleApplyForDomain = (domainTitle: string) => {
    setPreselectedDomain(domainTitle);
    document.getElementById('join')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Theme theme={innotechTheme} mode={themeMode}>
      <ClickSpark
        sparkColor={themeMode === 'dark' ? ['#FBD50A', '#2E9DDE', '#FFFFFF'] : ['#0E6BA8', '#B45309']}
        sparkSize={9}
        sparkRadius={16}
        sparkCount={7}
        duration={380}
        className="min-h-dvh"
      >
        <div className="flex min-h-dvh flex-col">
          <Navbar themeMode={themeMode} onToggleTheme={toggleTheme} />
          <main id="main-content" className="flex-1">
            <HeroSection themeMode={themeMode} />
            <AboutSection themeMode={themeMode} />
            <DomainsSection themeMode={themeMode} onApplyForDomain={handleApplyForDomain} />
            <EventsSection themeMode={themeMode} />
            <GallerySection themeMode={themeMode} />
            <JoinSection themeMode={themeMode} preselectedDomain={preselectedDomain} />
          </main>
          <Footer
            themeMode={themeMode}
            onToggleTheme={toggleTheme}
            onSelectDomain={handleApplyForDomain}
          />
        </div>
      </ClickSpark>
    </Theme>
  );
}

export default App;
