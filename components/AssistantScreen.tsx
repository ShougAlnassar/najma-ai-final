'use client';

import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { matchScenario, type Dict, type Scn } from '@/lib/i18n';
import { Ic } from './icons';
import { Logo } from './Logo';

type Item =
  | { id: number; kind: 'me' | 'ai'; text: string }
  | { id: number; kind: 'typing' }
  | { id: number; kind: 'steps'; k: Scn; done: number; finished: boolean }
  | { id: number; kind: 'insight' }
  | { id: number; kind: 'confirm'; k: Scn; state: 'pending' | 'no' | 'ok' };

type NewItem = Item extends infer U ? (U extends Item ? Omit<U, 'id'> : never) : never;

const BARS = [96.75, 71.25, 34.5];

export default function AssistantScreen({ t, active, request }: { t: Dict; active: boolean; request: { k: Scn; n: number } | null }) {
  const c = t.chat;
  const [items, setItems] = useState<Item[]>(() => [{ id: 0, kind: 'ai', text: c.hi }]);
  const [busy, setBusy] = useState(false);
  const [face, setFace] = useState(false);
  const [q, setQ] = useState('');
  const run = useRef(0);
  const ids = useRef(1);
  const mounted = useRef(Date.now());
  const logRef = useRef<HTMLDivElement>(null);
  const reduce = useRef(false);

  useEffect(() => { reduce.current = matchMedia('(prefers-reduced-motion: reduce)').matches; }, []);
  useEffect(() => { const el = logRef.current; if (el) el.scrollTop = el.scrollHeight; }, [items, active]);

  const wait = (ms: number) => new Promise((r) => setTimeout(r, reduce.current ? 0 : ms));
  const push = (it: NewItem) => { const id = ids.current++; setItems((a) => [...a, { ...it, id } as Item]); return id; };
  const patch = (id: number, p: Record<string, unknown>) => setItems((a) => a.map((x) => (x.id === id ? ({ ...x, ...p } as Item) : x)));
  const drop = (id: number) => setItems((a) => a.filter((x) => x.id !== id));
  const typing = async (ms: number) => { const id = push({ kind: 'typing' }); await wait(ms); drop(id); };

  const play = useCallback(async (k: Scn, text?: string) => {
    const my = ++run.current;
    const s = c.S[k];
    setBusy(true);
    push({ kind: 'me', text: text ?? s.chip });
    await typing(700); if (my !== run.current) return;
    push({ kind: 'ai', text: s.intro });
    const sid = push({ kind: 'steps', k, done: 0, finished: false });
    for (let i = 0; i < s.steps.length; i++) {
      await wait(650); if (my !== run.current) return;
      patch(sid, { done: i + 1 });
    }
    patch(sid, { finished: true });
    if (s.insight) { await typing(500); if (my !== run.current) return; push({ kind: 'insight' }); }
    await typing(600); if (my !== run.current) return;
    push({ kind: 'confirm', k, state: 'pending' });
    setBusy(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [c]);

  const free = async (text: string) => {
    const my = ++run.current;
    setBusy(true);
    push({ kind: 'me', text });
    await typing(700); if (my !== run.current) return;
    push({ kind: 'ai', text: c.free });
    setBusy(false);
  };

  const decide = async (id: number, k: Scn, ok: boolean) => {
    if (busy) return;
    if (!ok) { patch(id, { state: 'no' }); return; }
    const my = run.current;
    setBusy(true);
    if (c.S[k].confirm.face) { setFace(true); await wait(1300); setFace(false); }
    if (my !== run.current) return;
    patch(id, { state: 'ok' });
    await typing(600); if (my !== run.current) return;
    push({ kind: 'ai', text: c.S[k].done });
    setBusy(false);
  };

  const reset = () => { run.current++; setFace(false); setBusy(false); setItems([{ id: ids.current++, kind: 'ai', text: c.hi }]); };

  // Requests from the Home screen (quick actions, recommendations).
  useEffect(() => {
    if (!request || request.n < mounted.current) return;
    run.current++;
    setFace(false);
    play(request.k);
  }, [request, play]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const text = q.trim();
    if (!text || busy) return;
    setQ('');
    const k = matchScenario(text);
    if (k) play(k, text); else free(text);
  };

  return (
    <section id="screen-assistant" className="screen chat" hidden={!active} aria-label={t.tabs.assistant}>
      <div className="chat-head">
        <Logo size={40} tile />
        <div className="grow">
          <b>{t.name}</b>
          <span className="status"><i />{c.status}</span>
        </div>
        <button type="button" className="btn btn-sm btn-outline" onClick={reset}>{c.newChat}</button>
      </div>

      <div className="log" ref={logRef} aria-live="polite">
        {items.map((it) => {
          switch (it.kind) {
            case 'me':
            case 'ai':
              return <div key={it.id} className={`msg ${it.kind}`}>{it.text}</div>;
            case 'typing':
              return <div key={it.id} className="typing" aria-label="…"><i /><i /><i /></div>;
            case 'steps': {
              const s = c.S[it.k];
              return (
                <div key={it.id} className="bubble-card">
                  <h4><Ic.gear size={17} />{s.title}<span>{it.finished ? c.checks(s.steps.length, (s.steps.length * 0.6 + 0.4).toFixed(1)) : c.work}</span></h4>
                  <ul className="steps">
                    {s.steps.map((x, i) => (
                      <li key={x} className={i < it.done ? 'ok' : i === it.done && !it.finished ? 'run' : ''}>
                        <span className="dot">{i < it.done && <Ic.check size={12} />}</span>{x}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            }
            case 'insight':
              return (
                <div key={it.id} className="bubble-card">
                  <h4>{c.dTitle}<span className="badge-warn">{c.dBadge}</span></h4>
                  <div className="bars">
                    {BARS.map((v, i) => (
                      <div key={i} className="bar">
                        <span>{c.dBars[i]}</span>
                        <i><b style={{ width: `${(v / BARS[0]) * 100}%` }} /></i>
                        <em className="num">{v.toFixed(3)}</em>
                      </div>
                    ))}
                  </div>
                  <p className="muted small">{c.dText}</p>
                </div>
              );
            case 'confirm': {
              const s = c.S[it.k].confirm;
              return (
                <div key={it.id} className="bubble-card confirm">
                  <h4>{s.h}<span>{c.need}</span></h4>
                  <dl className="rows">
                    {s.rows.map(([a, b]) => (<div key={a}><dt>{a}</dt><dd className="num">{b}</dd></div>))}
                  </dl>
                  {it.state === 'pending' && (
                    <div className="acts">
                      <button type="button" className="btn btn-primary" disabled={busy} onClick={() => decide(it.id, it.k, true)}>
                        {s.face && <Ic.face size={18} />}{s.btn}
                      </button>
                      <button type="button" className="btn btn-outline" disabled={busy} onClick={() => decide(it.id, it.k, false)}>{c.no}</button>
                    </div>
                  )}
                  {it.state === 'no' && <p className="muted small">{c.cancel}</p>}
                  {it.state === 'ok' && <p className="done"><Ic.check size={18} />{c.ok}</p>}
                </div>
              );
            }
          }
        })}
      </div>

      <div className="chips">
        {(Object.keys(c.S) as Scn[]).map((k) => (
          <button key={k} type="button" className="chip" disabled={busy} onClick={() => play(k)}>{c.S[k].chip}</button>
        ))}
      </div>
      <form className="compose" onSubmit={submit} autoComplete="off">
        <label htmlFor="q" className="sr-only">{c.label}</label>
        <input id="q" value={q} onChange={(e) => setQ(e.target.value)} placeholder={c.placeholder} disabled={busy} enterKeyHint="send" />
        <button className="send" type="submit" aria-label={c.send} disabled={busy || !q.trim()}><Ic.send size={20} /></button>
      </form>

      {face && (
        <div className="face" role="status">
          <div>
            <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
              <path className="scan" d="M18 8H12a4 4 0 00-4 4v6M46 8h6a4 4 0 014 4v6M18 56h-6a4 4 0 01-4-4v-6M46 56h6a4 4 0 004-4v-6M24 26v3M40 26v3M32 26v10h-3M25 44a10 10 0 0014 0" />
            </svg>
            <p>{c.face}</p>
            <small>{c.faceS}</small>
          </div>
        </div>
      )}
    </section>
  );
}
