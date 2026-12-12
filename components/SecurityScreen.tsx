import type { Dict, Lang } from '@/lib/i18n';
import type { Theme } from './NajmaApp';
import { Ic } from './icons';
import { Logo } from './Logo';

const TRUST_IC: (keyof typeof Ic)[] = ['user', 'face', 'lock', 'doc'];

export default function SecurityScreen(props: {
  t: Dict; active: boolean; lang: Lang; theme: Theme;
  onLang: (l: Lang) => void; onTheme: (t: Theme) => void; onInstall?: () => void;
}) {
  const { t, active, lang, theme, onLang, onTheme, onInstall } = props;
  const s = t.security;
  return (
    <section id="screen-security" className="screen" hidden={!active} aria-label={t.tabs.security}>
      <div className="page-head">
        <h2 className="page-sub">{s.title}</h2>
        <p className="muted">{s.lede}</p>
      </div>

      <div className="panel list">
        {s.trust.map((x, i) => {
          const I = Ic[TRUST_IC[i]];
          return (
            <div key={x.t} className="row top">
              <span className="row-ic"><I size={19} /></span>
              <div className="grow">
                <b>{x.t}</b>
                <span className="muted small">{x.d}</span>
              </div>
              <span className="on-badge" aria-hidden="true"><Ic.check size={13} /></span>
            </div>
          );
        })}
      </div>

      <h2 className="section-title">{s.howTitle}</h2>
      <ol className="panel how">
        {s.how.map((x, i) => (
          <li key={x.t}>
            <span className="how-n num">{i + 1}</span>
            <div><b>{x.t}</b><span className="muted small">{x.d}</span></div>
          </li>
        ))}
      </ol>

      <h2 className="section-title">{s.prefs}</h2>
      <div className="panel list">
        <div className="row">
          <span className="row-ic"><Ic.globe size={19} /></span>
          <b className="grow">{s.language}</b>
          <div className="seg" role="radiogroup" aria-label={s.language}>
            <button type="button" role="radio" aria-checked={lang === 'en'} onClick={() => onLang('en')}>English</button>
            <button type="button" role="radio" aria-checked={lang === 'ar'} onClick={() => onLang('ar')} lang="ar">العربية</button>
          </div>
        </div>
        <div className="row">
          <span className="row-ic">{theme === 'light' ? <Ic.sun size={19} /> : <Ic.moon size={19} />}</span>
          <b className="grow">{s.appearance}</b>
          <div className="seg" role="radiogroup" aria-label={s.appearance}>
            <button type="button" role="radio" aria-checked={theme === 'light'} onClick={() => onTheme('light')}>{s.light}</button>
            <button type="button" role="radio" aria-checked={theme === 'dark'} onClick={() => onTheme('dark')}>{s.dark}</button>
          </div>
        </div>
        {onInstall && (
          <div className="row">
            <span className="row-ic"><Ic.download size={19} /></span>
            <div className="grow"><b>{s.install}</b><span className="muted small">{s.installD}</span></div>
            <button type="button" className="btn btn-sm btn-primary" onClick={onInstall}>{s.installBtn}</button>
          </div>
        )}
      </div>

      <div className="about">
        <Logo size={56} tile />
        <b>{t.name}</b>
        <p className="foot-note">{s.copy}</p>
      </div>
    </section>
  );
}
