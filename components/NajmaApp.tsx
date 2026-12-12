'use client';

import { useCallback, useEffect, useState } from 'react';
import { T, type Lang, type Scn } from '@/lib/i18n';
import { Ic } from './icons';
import { Logo } from './Logo';
import HomeScreen from './HomeScreen';
import AssistantScreen from './AssistantScreen';
import ActivityScreen from './ActivityScreen';
import SecurityScreen from './SecurityScreen';

export type Tab = 'home' | 'assistant' | 'activity' | 'security';
export type Theme = 'light' | 'dark';
type InstallEvt = Event & { prompt: () => Promise<void> };

const store = {
  get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
};

export default function NajmaApp() {
  const [lang, setLang] = useState<Lang>('en');
  const [theme, setTheme] = useState<Theme>('light');
  const [tab, setTab] = useState<Tab>('home');
  const [request, setRequest] = useState<{ k: Scn; n: number } | null>(null);
  const [install, setInstall] = useState<InstallEvt | null>(null);
  const [part, setPart] = useState(0);
  const [splash, setSplash] = useState<'on' | 'out' | 'off'>('on');
  const t = T[lang];

  // Restore preferences, register the service worker, catch the install prompt.
  useEffect(() => {
    const hr = new Date().getHours();
    setPart(hr < 12 ? 0 : hr < 17 ? 1 : 2);
    const t1 = setTimeout(() => setSplash('out'), 900);
    const t2 = setTimeout(() => setSplash('off'), 1300);
    if (store.get('najma-lang') === 'ar') setLang('ar');
    if (store.get('najma-theme') === 'dark') setTheme('dark');
    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
    const onPrompt = (e: Event) => { e.preventDefault(); setInstall(e as InstallEvt); };
    addEventListener('beforeinstallprompt', onPrompt);
    return () => { clearTimeout(t1); clearTimeout(t2); removeEventListener('beforeinstallprompt', onPrompt); };
  }, []);

  useEffect(() => {
    const d = document.documentElement;
    d.lang = lang;
    d.dir = t.dir;
    document.title = t.name;
  }, [lang, t]);

  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);

  const changeLang = useCallback((l: Lang) => { setLang(l); store.set('najma-lang', l); }, []);
  const changeTheme = useCallback((v: Theme) => { setTheme(v); store.set('najma-theme', v); }, []);
  const ask = useCallback((k: Scn) => { setTab('assistant'); setRequest({ k, n: Date.now() }); }, []);

  const go = (next: Tab) => {
    setTab(next);
    document.getElementById(`screen-${next}`)?.scrollTo({ top: 0 });
  };

  const tabs: { id: Tab; icon: keyof typeof Ic }[] = [
    { id: 'home', icon: 'home' },
    { id: 'assistant', icon: 'spark' },
    { id: 'activity', icon: 'activity' },
    { id: 'security', icon: 'shield' },
  ];

  return (
    <div className="stage">
      <div className="app" data-tab={tab}>
        {tab !== 'assistant' && (
          <header className="topbar">
            {tab === 'home' ? (
              <div className="hello">
                <span className="avatar" aria-hidden="true"><Ic.person size={20} /></span>
                <div>
                  <span className="muted small">{t.home.welcome}</span>
                  <b>{t.home.greet[part]}</b>
                </div>
              </div>
            ) : (
              <h1 className="top-title">{t.tabs[tab]}</h1>
            )}
            <div className="top-actions">
              <button className="icon-btn has-dot" type="button" onClick={() => go('activity')} aria-label={t.tabs.activity}>
                <Ic.bell size={20} />
              </button>
            </div>
          </header>
        )}

        <main className="screens">
          <HomeScreen t={t} active={tab === 'home'} onAsk={ask} onActivity={() => go('activity')} />
          <AssistantScreen key={lang} t={t} active={tab === 'assistant'} request={request} />
          <ActivityScreen t={t} active={tab === 'activity'} />
          <SecurityScreen
            t={t}
            active={tab === 'security'}
            lang={lang}
            theme={theme}
            onLang={changeLang}
            onTheme={changeTheme}
            onInstall={install ? async () => { await install.prompt(); setInstall(null); } : undefined}
          />
        </main>

        <nav className="tabbar" aria-label="Main">
          {tabs.map(({ id, icon }) => {
            const I = Ic[icon];
            return (
              <button key={id} type="button" className="tab" aria-current={tab === id ? 'page' : undefined} onClick={() => go(id)}>
                <I size={23} />
                <span>{t.tabs[id]}</span>
              </button>
            );
          })}
        </nav>
        {splash !== 'off' && (
          <div className={`splash ${splash === 'out' ? 'out' : ''}`} aria-hidden="true">
            <Logo size={84} />
            <b>Najma AI</b>
          </div>
        )}
      </div>
    </div>
  );
}
