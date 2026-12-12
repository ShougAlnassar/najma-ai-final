import type { Dict } from '@/lib/i18n';
import { Ic } from './icons';

export default function ActivityScreen({ t, active }: { t: Dict; active: boolean }) {
  const a = t.activity;
  return (
    <section id="screen-activity" className="screen" hidden={!active} aria-label={t.tabs.activity}>
      <div className="page-head">
        <h2 className="page-sub">{a.title}</h2>
        <p className="muted">{a.lede}</p>
      </div>
      <h2 className="section-title">{a.today}</h2>
      <ol className="panel timeline">
        {a.items.map((x, i) => (
          <li key={i}>
            <time className="num">{x.time}</time>
            <span className={`tl-dot ${x.ok ? 'ok' : 'wait'}`}>{x.ok ? <Ic.check size={12} /> : null}</span>
            <div className="grow">
              <b>{x.t}</b>
              <span className="muted small">{x.d}</span>
            </div>
            <span className={`status-pill ${x.ok ? 'ok' : 'wait'}`}>{x.s}</span>
          </li>
        ))}
      </ol>
      <p className="foot-note">{a.undo}</p>
    </section>
  );
}
