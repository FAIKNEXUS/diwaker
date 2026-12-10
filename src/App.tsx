import { useEffect, useMemo, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { App as CapApp } from '@capacitor/app';
import { SplashScreen } from '@capacitor/splash-screen';
import { StatusBar, Style } from '@capacitor/status-bar';
import { INITIAL_PORTFOLIO_CONTENT, PortfolioContent } from './data/portfolioContent';
import { TopNav, NavItem } from './components/sections/TopNav';
import { HeroSection } from './components/sections/HeroSection';
import { MarqueeDivider } from './components/sections/MarqueeDivider';
import { AboutSection } from './components/sections/AboutSection';
import { JourneySection } from './components/sections/JourneySection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { AchievementsSection } from './components/sections/AchievementsSection';
import { BeyondSection } from './components/sections/BeyondSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/sections/Footer';
import { OfflineIndicator } from './components/ui/OfflineIndicator';

const STORAGE_KEY = 'diwaker_portfolio_content_v1';

function loadReadOnlyPortfolioContent(): PortfolioContent {
  try {
    const savedRaw = localStorage.getItem(STORAGE_KEY);
    if (savedRaw) {
      const parsed = JSON.parse(savedRaw) as Partial<PortfolioContent> & {
        identity?: {
          photoUrl?: string | null;
          aboutStory?: string;
        };
      };

      const preservedPhoto = parsed.identity?.photoUrl ?? null;
      const hasCustomStory =
        parsed.identity?.aboutStory &&
        !parsed.identity.aboutStory.includes('[Editable Placeholder]');

      return {
        ...INITIAL_PORTFOLIO_CONTENT,
        identity: {
          ...INITIAL_PORTFOLIO_CONTENT.identity,
          photoUrl: preservedPhoto,
          ...(hasCustomStory
            ? {
                aboutStory: parsed.identity!.aboutStory!,
                aboutStoryIsPlaceholder: false,
              }
            : {}),
        },
      };
    }
  } catch {
    // Ignore storage read errors
  }

  return INITIAL_PORTFOLIO_CONTENT;
}

export default function App() {
  const [content] = useState<PortfolioContent>(loadReadOnlyPortfolioContent);

  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return;
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Native Android (Capacitor) system integration: immediate splash hide, dark bar & hardware back
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    void SplashScreen.hide().catch(() => {});
    void StatusBar.setStyle({ style: Style.Dark }).catch(() => {});
    void StatusBar.setBackgroundColor({ color: '#030306' }).catch(() => {});

    let handlePromise: ReturnType<typeof CapApp.addListener> | null = null;
    handlePromise = CapApp.addListener('backButton', () => {
      const openDialog = document.querySelector('[role="dialog"]');
      const openNav = document.querySelector('[data-mobile-nav-open="true"]');
      if (openDialog || openNav) {
        window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
        return;
      }
      if (window.scrollY > 120) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      void CapApp.exitApp();
    });

    return () => {
      void handlePromise?.then((h) => h.remove());
    };
  }, []);

  const navItems: NavItem[] = useMemo(() => {
    const items: NavItem[] = [{ id: 'about', label: 'About' }];
    if (content.journey.length > 0) items.push({ id: 'journey', label: 'Journey' });
    if (content.skills.length > 0) items.push({ id: 'skills', label: 'Skills' });
    if (content.projects.length > 0) items.push({ id: 'projects', label: 'Projects' });
    if (content.achievements.length > 0 && items.length < 5) {
      items.push({ id: 'achievements', label: 'Achievements' });
    }
    if (items.length < 5) {
      items.push({ id: 'contact', label: 'Connect' });
    } else {
      items[4] = { id: 'contact', label: 'Connect' };
    }
    return items;
  }, [
    content.journey.length,
    content.skills.length,
    content.projects.length,
    content.achievements.length,
  ]);

  const handleNavigateAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#030306] text-[#f4f6fb]">
      <TopNav brandName={content.identity.brandName} navItems={navItems} />

      <main>
        <HeroSection
          identity={content.identity}
          reducedMotion={reducedMotion}
          onNavigateAbout={handleNavigateAbout}
        />

        <MarqueeDivider
          brandName={content.identity.brandName}
          tagline={content.identity.tagline}
        />

        <AboutSection identity={content.identity} reducedMotion={reducedMotion} />

        <JourneySection milestones={content.journey} reducedMotion={reducedMotion} />

        <SkillsSection skills={content.skills} reducedMotion={reducedMotion} />

        <ProjectsSection projects={content.projects} reducedMotion={reducedMotion} />

        <AchievementsSection achievements={content.achievements} />

        <BeyondSection interests={content.beyondEngineering} reducedMotion={reducedMotion} />

        <ContactSection
          headline={content.contact.headline}
          prompt={content.contact.prompt}
          socials={content.contact.socials}
          reducedMotion={reducedMotion}
        />
      </main>

      <Footer
        brandName={content.identity.brandName}
        tagline={content.identity.tagline}
        navItems={navItems}
      />

      <OfflineIndicator />
    </div>
  );
}
