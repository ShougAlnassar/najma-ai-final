'use client';

import { useState } from 'react';
import type { Dict, Scn } from '@/lib/i18n';
import { Ic } from './icons';
import { Logo } from './Logo';

const QA_ICON: Record<Scn, keyof typeof Ic> = { move: 'transfer', freeze: 'snow', dining: 'chart', dispute: 'alert' };

// Fine banknote-style guilloche lines for the balance card.
const GUILLOCHE = Array.from({ length: 18 }, (_, i) => (
  <ellipse key={i} cx="330" cy="40" rx={40 + i * 14} ry={22 + i * 9} transform={`rotate(${-18 + i * 2} 330 40)`} />
));

export default function HomeScreen({ t, active, onAsk, onActivity }: { t: Dict; active: boolean; onAsk: (k: Scn) => void; onActivity: () => void }) {
  const h = t.home;
  const [hidden, setHidden] = useState(false);
  const mask = (v: string) => (hidden ? '••••••' : v);
  const [first, ...rest] = h.sug;

  return (
    <section id="screen-home" className="screen" hidden={!active} aria-label={t.tabs.home}>
      {/* Balance */}
      <div className="balance">
        <svg className="guilloche" viewBox="0 0 400 240" preserveAspectRatio="xMaxYMin slice" aria-hidden="true">{GUILLOCHE}</svg>
        <div className="balance-top">
          <span className="balance-brand"><Logo size={20} />{t.name}</span>
          <button type="button" className="ghost-icon" onClick={() => setHidden((v) => !v)} aria-label={hidden ? h.show : h.hide} aria-pressed={hidden}>
            {hidden ? <Ic.eyeOff size={17} /> : <Ic.eye size={17} />}
          </button>
        </div>
        <p className="balance-label">{h.total}</p>
        <p className="balance-amt num" dir="ltr">
          {mask('4,215.750')} <small>{h.cur}</small>
        </p>
        <span className="trend">{h.trend}</span>
        <div className="balance-accts">
          {h.accounts.map((a) => (
            <div key={a.no}>
              <span>{a.name}</span>
              <em className="num">{a.no}</em>
              <b className="num">{mask(a.bal)}</b>
            </div>
          ))}
        </div>
      </div>

      {/* Quick actions */}
      <div className="qa" role="group" aria-label="Quick actions">
        {h.qa.map((q) => {
          const I = Ic[QA_ICON[q.k]];
          return (
            <button key={q.k} type="button" onClick={() => onAsk(q.k)}>
              <span className="qa-ic"><I size={21} /></span>
              <span>{q.label}</span>
            </button>
          );
        })}
      </div>

      {/* Najma AI recommendation */}
      <div className="ai-feature">
        <div className="ai-feature-head">
          <Logo size={26} tile />
          <b>{h.sugTitle}</b>
          <span className="count num">{h.sug.length}</span>
        </div>
        <div className="ai-feature-main">
          <span className={`row-ic ${first.tone}`}><Ic.alert size={19} /></span>
          <div className="grow">
            <b>{first.t}</b>
            <span className="muted small">{first.d}</span>
          </div>
        </div>
        <button type="button" className="btn btn-primary btn-block" onClick={() => onAsk(first.k)}>{first.a}</button>
        <div className="ai-feature-more">
          {rest.map((s) => (
            <button key={s.t} type="button" className="mini-row" onClick={() => onAsk(s.k)}>
              <Ic.spark size={16} />
              <span className="grow"><b>{s.t}</b><span className="muted small">{s.d}</span></span>
              <Ic.chevron size={16} />
            </button>
          ))}
        </div>
      </div>

      {/* Month overview */}
      <div className="panel month">
        <div className="month-head">
          <b>{h.month}</b>
          <span className="muted small">{h.monthName}</span>
        </div>
        <div className="month-stats">
          <div><span className="muted small">{h.income}</span><b className="num pos">{mask('1,450.000')}</b></div>
          <div><span className="muted small">{h.spending}</span><b className="num">{mask('612.400')}</b></div>
        </div>
        <div className="split" aria-hidden="true"><i style={{ width: '42%' }} /></div>
      </div>

      {/* Card */}
      <div className="card-row panel">
        <div className="mini-card" aria-hidden="true"><i /></div>
        <div className="grow">
          <b>{h.card}</b>
          <span className="muted small">{h.cardSub}</span>
        </div>
        <span className="status-pill ok">{h.cardState}</span>
      </div>

      {/* Transactions */}
      <div className="section-head">
        <h2 className="section-title">{h.recent}</h2>
        <button type="button" className="link" onClick={onActivity}>{h.seeAll}<Ic.chevron size={16} /></button>
      </div>
      <div className="panel list">
        {h.tx.map((x, i) => {
          const I = Ic[x.ic];
          const head = i === 0 || h.tx[i - 1].g !== x.g;
          return (
            <div key={x.t} className="tx-wrap">
              {head && <div className="group-label">{h.groups[x.g]}</div>}
              <div className="row">
                <span className={`row-ic ${x.kind === 'flag' ? 'warn' : x.kind === 'in' ? 'pos' : ''}`}><I size={18} /></span>
                <div className="grow">
                  <b>{x.t}</b>
                  <span className="muted small">{x.d}</span>
                </div>
                <b className={`num amt ${x.kind}`} dir="ltr">{mask(x.amt)}</b>
              </div>
            </div>
          );
        })}
      </div>
      <p className="foot-note">{t.demo}</p>
    </section>
  );
}
