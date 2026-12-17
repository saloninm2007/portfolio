import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowLeft, ArrowRight, MessageCircle, ReceiptText, Layers, ShieldCheck, LineChart } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type React from 'react';
import '../../styles/kyp-case-study.css';

// Know Your Policy: AI assistant case study. The phones run the live prototype from /public/kyp.
const PROTO = '/kyp/prototype.html';
const BEFORE = '/kyp/assets/images/before-screen.jpg';
const TOTAL = 14;

function Phone({ hash = '', lazy = true, scale = 0.8, className = '', title }: { hash?: string; lazy?: boolean; scale?: number; className?: string; title?: string }) {
  return (
    <div className={`kyp-ph ${className}`} style={{ ['--s' as any]: scale }}>
      <div className="kyp-scr">
        <iframe src={`${PROTO}${hash ? '#' + hash : ''}`} title={title ?? `Live prototype ${hash || 'home'}`} loading={lazy ? 'lazy' : 'eager'} />
      </div>
    </div>
  );
}

function BeforePhone({ scale = 0.8, scroll = false, children }: { scale?: number; scroll?: boolean; children?: React.ReactNode }) {
  return (
    <div className="kyp-ph" style={{ ['--s' as any]: scale }}>
      <div className="kyp-scr" style={{ overflowY: scroll ? 'auto' : 'hidden' }}>
        <img className="kyp-full" src={BEFORE} alt="The old Know Your Policy screen" />
        {children}
      </div>
    </div>
  );
}

function Head({ n, title, accent, sub }: { n: number; title: string; accent?: string; sub?: string }) {
  return (
    <div className="kyp-head">
      <div className="kyp-label">
        {String(n).padStart(2, '0')} / {TOTAL}
      </div>
      <h2 className="kyp-h2">
        {title} {accent && <em>{accent}</em>}
      </h2>
      {sub && <p className="kyp-sub">{sub}</p>}
    </div>
  );
}

function Block({ children, id, className = '' }: { children: React.ReactNode; id?: string; className?: string }) {
  return (
    <motion.section
      id={id}
      className={`kyp-block ${className}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.55 }}
    >
      <div className="kyp-w">{children}</div>
    </motion.section>
  );
}

const AUDIT = [
  ['Same value, every row', '"14000+ Hospitals" under waiting periods'],
  ['Ask box buried', 'Below a big heading, easy to miss'],
  ['Jargon as labels', 'SI, TPA, sub-limits'],
  ['Two lists, same rows', 'MUST CHECK and SHOULD HAVE repeat'],
  ['No consequence', '"1% of SI" says nothing in rupees'],
];
const PINS = [
  { top: '92%', left: '84%' },
  { top: '43%', left: '6%' },
  { top: '72%', left: '84%' },
  { top: '62%', left: '8%' },
  { top: '78%', left: '58%' },
];

const MOMENTS: [number, number, string, string][] = [
  [6, 68, 'What did I buy?', 'Just bought'],
  [24, 72, 'I should read this…', 'Avoiding it'],
  [44, 46, "Is mum's knee covered?", 'One worry'],
  [63, 35, 'Surgery next month', 'Planning'],
  [80, 55, 'Where could I get burned?', 'Spotting gaps'],
  [94, 13, "I'm at the hospital", 'Right now'],
];

const PRINCIPLES = [
  { icon: MessageCircle, t: 'Start from the question', d: "Not from the insurer's table of contents." },
  { icon: ReceiptText, t: 'Show the bill', d: 'Every term gets a rupee example.' },
  { icon: Layers, t: 'Calm first, depth on tap', d: 'Glance on top, detail one tap away.' },
  { icon: ShieldCheck, t: 'Never overpromise', d: 'Say plainly where money leaves your pocket.' },
];

const AI_TRAITS = [
  ["Knows the screen you're on", 'Opened from co-pay, so it starts with your co-pay, already answered.'],
  ['Understands intent', '"Surgery coming up" is recognised as planning, not a co-pay question.'],
  ['Answers with UI, not paragraphs', 'It drops the real planner into the thread. Fill it in without leaving.'],
  ['Takes action', 'Answers carry next steps like pinning a plan to home.'],
  ['Grounded in your policy', 'Every answer comes from your cover, caps and dates, never general advice.'],
];
const RULES = [
  ['Voice', 'Plain language', 'No jargon, rupee examples by default'],
  ['Stance', "On the customer's side", 'Says where money leaves your pocket'],
  ['Guardrail', 'Never invents cover', 'Only answers from the policy data'],
  ['Fallback', 'Starts from a situation', 'Incident prompts, never a blank box'],
];

const FLOWS = [
  { tag: 'Still planning', steps: ['Procedure, approach, who', "What you'd pay", 'Cashless hospital + steps', 'Pinned to home'] },
  { tag: 'Already happened', steps: ['Who was treated', 'Readiness ring', '8 documents', 'Progress on home'] },
];

const PAIRS = [
  {
    x: `<div class="c"><div class="row"><span>Co-pay</span><b>0%</b></div><div class="row strike"><span>Your share of a bill</span><b>₹0</b></div></div>`,
    v: `<div class="c"><div class="row"><span>Total bill</span><b>₹3,00,000</b></div><div class="row ok"><span>Insurer pays</span><b>₹2,40,000</b></div><div class="row warn"><span>You pay · 20%</span><b>₹60,000</b></div></div>`,
    t: 'An honest bill, not a comforting ₹0',
    d: 'No co-pay never meant zero out of pocket.',
  },
  {
    x: `<div class="c"><b>Your policy in simplest words</b><div class="ln"></div><div class="ln"></div><div class="ln" style="width:70%"></div><div class="ln"></div><div class="ln" style="width:50%"></div></div>`,
    v: `<div class="c"><b style="font-size:15px">₹10 Lakh</b><div class="tlx" style="margin-top:6px"><div>Any</div><div>20%</div><div>3</div><div>0</div></div></div>`,
    t: 'Tiles beat a paragraph',
    d: 'Readable in two seconds. Every tile opens its explainer.',
  },
  {
    x: `<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px"><div class="dkc">Claim checklist</div><div class="dkc">Pre-auth</div></div>`,
    v: `<div class="dkc" style="padding:14px">Plan a hospitalisation or claim →</div>`,
    t: 'One door for plan or claim',
    d: '"Has it happened?" forks the journey inside.',
  },
  {
    x: `<div class="bar2"><div style="flex:8">Insurer 80%</div><div style="flex:2" class="you">You</div></div>`,
    v: `<div class="c"><div class="row"><span>Robotic surgery</span><b>₹4,00,000</b></div><div class="row ok"><span>Policy pays (cap)</span><b>₹1,00,000</b></div><div class="row warn"><span>You pay</span><b>₹3,00,000</b></div></div>`,
    t: 'Tables, not tappable-looking bars',
    d: 'The coloured bar read like a button.',
  },
  {
    x: `<div class="c"><div class="ln"></div><div class="ln" style="width:60%"></div><div style="margin-top:22px;font-size:10px;opacity:.6">input scrolled out of view ↓</div></div>`,
    v: `<div class="c" style="padding:0;overflow:hidden"><div style="padding:8px 10px"><div class="ln"></div><div class="ln" style="width:60%"></div></div><div class="inp"><span>Type your question…</span><b>↑</b></div></div>`,
    t: 'Full-screen chat, pinned input',
    d: 'The bottom sheet lost its input on long answers.',
  },
  {
    x: `<div class="c" style="text-align:center;opacity:.6;padding:18px">Ask me anything…</div>`,
    v: `<span class="chip">I'm getting admitted soon</span><span class="chip">I need to make a claim</span><span class="chip">My surgery is robotic</span>`,
    t: 'Start from a situation',
    d: 'Incident prompts beat a blank box.',
  },
];

const ROUNDS = [
  ['Recreate', 'Audit the original honestly'],
  ['First principles', 'Ask first, risks ranked'],
  ['Full data', 'All 22 clauses, 5 groups'],
  ['Calm', 'Tiles in, watch-outs inside'],
  ['Plan or claim', 'One journey, pin to home'],
  ['Chat + UI', 'Every screen is a chat with blocks'],
];

const BLOCKS = ['Bill table', 'Compare', 'Timeline', 'Stat', 'Covered', 'Tip', 'Planner', 'Checklist'];

const MEASURES = [
  ['Questions answered in app', 'Fewer policy queries reaching support'],
  ['Complete claims, first time', 'Fewer claims bounced for missing papers'],
  ['Plans made before admission', 'Pinned plans ahead of planned surgery'],
  ['Time to first answer', 'From opening KYP to a usable answer'],
];

const GALLERY = [
  ['', 'Home', 'Ask, glance, plan or claim'],
  ['copay', 'Co-pay opens as a chat', 'Tap "I\'ve a surgery coming up" to summon the planner'],
  ['plan', 'Plan a hospitalisation', 'Try robotic knee replacement'],
  ['claim', 'Plan or claim', 'Already happened? Get a checklist'],
  ['chat', 'Ask anything', 'Start from a real situation'],
  ['waiting', 'Waiting periods', 'A timeline, not a clause'],
];

const BEFORE_AFTER: [string, string, number, string, number][] = [
  ['Coverage explained', '6 rows, twice', 30, '22 clauses, 5 groups', 100],
  ['Rupee examples', 'None', 6, '8 block types', 100],
  ['Places to ask', '1 box', 14, 'Every screen', 100],
  ['Claim help', 'None', 6, 'Plan or claim journey', 100],
  ['Repeated filler values', '9', 100, '0', 6],
];

const LEARNINGS = [
  ['₹0', 'Honesty is a feature', '"Your share: ₹0" felt reassuring and was wrong. Anxious users only trust screens that show where money leaves.'],
  ['2 → 1', "Model the user's journey, not the org chart", 'Claims and pre-auth sit with different teams. For the user it is one claim, caught at two moments.'],
  ['UI + chat', 'Design the system, not the screen', 'Pure chat gets people stuck, pure screens leave them guessing. Shared blocks let one design serve both.'],
];

export function KYPCaseStudy({ project, onClose }: { project: any; onClose: () => void }) {
  const gal = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = project ? 'hidden' : 'unset';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    if (project) window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  const slide = (dir: number) => {
    const g = gal.current;
    if (!g) return;
    const item = g.querySelector<HTMLElement>('.kyp-gi');
    g.scrollBy({ left: dir * ((item?.offsetWidth ?? 300) + 24), behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="kyp fixed inset-0 z-50 overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-label="Know Your Policy case study"
        >
          <button className="kyp-close" onClick={onClose} aria-label="Close case study">
            <X size={20} strokeWidth={1.75} />
          </button>

          <motion.div
            className="kyp-stack"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 60 }}
            transition={{ type: 'spring', damping: 26 }}
          >
            {/* HERO */}
            <section className="kyp-block kyp-hero">
              <div className="kyp-w">
                <div className="kyp-hero-top">
                  <span className="kyp-pill">CoverSure · AI policy assistant</span>
                  <span className="kyp-label">B2C · Insurtech · AI</span>
                </div>
                <h1 className="kyp-h1">
                  Designing an AI that <em>explains</em> your insurance.
                </h1>
                <div className="kyp-hero-grid">
                  <div className="kyp-hero-meta">
                    <div>
                      <div className="kyp-label">The brief</div>
                      <p>Turn a policy nobody reads into an AI assistant people can ask before, during and after a claim.</p>
                    </div>
                    <div>
                      <div className="kyp-label">My role</div>
                      <p>Led end to end: problem framing, conversation design, AI and UI interaction model, prototype.</p>
                    </div>
                    <div>
                      <span className="kyp-live">Live prototype</span>
                      <p className="kyp-small">Both phones run the assistant. Ask a question, tap a tile, plan a surgery.</p>
                    </div>
                  </div>
                  <div className="kyp-hero-phones">
                    <Phone hash="" lazy={false} scale={0.74} className="tilt-l" title="Live prototype: home" />
                    <Phone hash="copay" lazy={false} scale={0.74} className="tilt-r" title="Live prototype: co-pay chat" />
                  </div>
                </div>
              </div>
            </section>

            {/* 01 CONTEXT */}
            <Block>
              <div className="kyp-split">
                <div>
                  <Head n={1} title="Context" />
                  <p className="kyp-lead">
                    Know Your Policy is meant to build trust in CoverSure. It mirrored the insurer's document instead. I led its redesign into an AI assistant: conversation plus UI, grounded in the user's own policy, from reframing the problem to a working prototype.
                  </p>
                  <div className="kyp-facts">
                    {[
                      ['My role', 'Design lead'],
                      ['Chat + UI', 'AI assistant'],
                      ['Data to UI', 'System'],
                      ['Ready to test', 'Prototype'],
                    ].map(([k, v]) => (
                      <div key={k} className="kyp-card">
                        <div className="kyp-label">{k}</div>
                        <b>{v}</b>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="kyp-center">
                  <Phone hash="waiting" scale={0.7} className="tilt-l" />
                </div>
              </div>
            </Block>

            {/* 02 PROBLEM */}
            <Block>
              <Head n={2} title="The problem was never layout. It was" accent="translation." sub="People don't lack information about their policy. They lack its consequence, and they find it at the hospital desk." />
              <div className="kyp-split kyp-mt">
                <div className="kyp-card kyp-quote">
                  <div className="kyp-tags">
                    <span>Proportionate deduction</span>
                    <span>Sub-limit applies</span>
                    <span>24 month waiting</span>
                  </div>
                  <p>“Will this cover me, and how much will I pay?”</p>
                </div>
                <div className="kyp-stats">
                  {[
                    ['22', 'clauses decide how much of a claim is actually paid'],
                    ['0', 'of them were explained with an example on the old screen'],
                    ['1', 'question users really have, and it was never answered directly'],
                  ].map(([n, t]) => (
                    <div key={n} className="kyp-card kyp-stat">
                      <b>{n}</b>
                      <span>{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Block>

            {/* 03 AUDIT */}
            <Block>
              <Head n={3} title="Audit: organised on the surface," accent="empty underneath." />
              <div className="kyp-audit kyp-card kyp-mt">
                <ol className="kyp-pins-list">
                  {AUDIT.slice(0, 3).map(([t, d], i) => (
                    <li key={t}>
                      <i>{i + 1}</i>
                      <p>
                        <b>{t}</b>
                        <span>{d}</span>
                      </p>
                    </li>
                  ))}
                </ol>
                <div className="kyp-center">
                  <BeforePhone scale={0.72}>
                    {PINS.map((p, i) => (
                      <span key={i} className="kyp-pin" style={p}>
                        {i + 1}
                      </span>
                    ))}
                  </BeforePhone>
                </div>
                <ol className="kyp-pins-list" start={4}>
                  {AUDIT.slice(3).map(([t, d], i) => (
                    <li key={t}>
                      <i>{i + 4}</i>
                      <p>
                        <b>{t}</b>
                        <span>{d}</span>
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </Block>

            {/* 04 MOMENTS */}
            <Block>
              <Head n={4} title="Design for moments," accent="not personas." sub="Anxiety, not demographics, decides how much a screen can ask of someone." />
              <div className="kyp-card kyp-mt kyp-curve-card">
                <div className="kyp-curve">
                  <svg viewBox="0 0 1000 320" preserveAspectRatio="none" aria-hidden>
                    <defs>
                      <linearGradient id="kypg" x1="0" x2="1">
                        <stop offset="0" stopColor="#B9A4E8" />
                        <stop offset=".6" stopColor="#6B3FA0" />
                        <stop offset="1" stopColor="#1C0F1F" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M60 220 C 150 250, 230 255, 310 235 S 430 140, 500 160 S 600 100, 690 112 S 820 200, 840 180 S 920 38, 950 38"
                      fill="none"
                      stroke="url(#kypg)"
                      strokeWidth="3"
                      strokeDasharray="2 9"
                      vectorEffect="non-scaling-stroke"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="kyp-axis">
                    <span>Anxious</span>
                    <span>Calm</span>
                  </div>
                  {MOMENTS.map(([x, y, q, s], i) => (
                    <div key={q} className="kyp-pt" style={{ left: `${x}%`, top: `${y}%` }}>
                      <div className="d" style={{ opacity: 0.35 + i * 0.13 }} />
                      <q>“{q}”</q>
                      <small>{s}</small>
                    </div>
                  ))}
                </div>
                <div className="kyp-modes">
                  {[
                    ['Browse to understand', 'Calm overview, tiles, structure'],
                    ['Ask one thing', 'Chat on every screen'],
                    ['Act now', 'Plan or claim journey'],
                  ].map(([t, d], i) => (
                    <div key={t} data-i={i}>
                      <b>{t}</b>
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Block>

            {/* 05 PRINCIPLES */}
            <Block>
              <Head n={5} title="Principles that governed" accent="every decision." />
              <div className="kyp-grid4 kyp-mt">
                {PRINCIPLES.map(({ icon: Icon, t, d }) => (
                  <div key={t} className="kyp-card kyp-pr">
                    <Icon size={20} strokeWidth={1.75} />
                    <h3>{t}</h3>
                    <p>{d}</p>
                  </div>
                ))}
              </div>
            </Block>

            {/* 06 AI ASSISTANT */}
            <Block>
              <Head n={6} title="Designing the" accent="AI assistant." sub="Not a chatbot bolted on. The assistant lives on every screen, knows where you are, and answers with the same UI the app uses." />
              <div className="kyp-card kyp-ai kyp-mt">
                <div className="kyp-center">
                  <Phone hash="copay" scale={0.74} title="Live prototype: the assistant from co-pay" />
                  <span className="kyp-try">Try it: tap “I’ve a surgery coming up”</span>
                </div>
                <ol className="kyp-traits">
                  {AI_TRAITS.map(([t, d], i) => (
                    <li key={t}>
                      <i>{i + 1}</i>
                      <p>
                        <b>{t}</b>
                        <span>{d}</span>
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="kyp-rules">
                {RULES.map(([k, t, d]) => (
                  <div key={k}>
                    <small>{k}</small>
                    <b>{t}</b>
                    <span>{d}</span>
                  </div>
                ))}
              </div>
            </Block>

            {/* 07 FLOWS */}
            <Block>
              <Head n={7} title="Two anxious journeys," accent="one front door." />
              <div className="kyp-card kyp-flow kyp-mt">
                <div className="kyp-flow-start">
                  <span className="kyp-node dark">Home</span>
                  <span className="kyp-arrow">→</span>
                  <span className="kyp-node">Has it happened?</span>
                </div>
                <div className="kyp-flow-rows">
                  {FLOWS.map((f) => (
                    <div key={f.tag} className="kyp-flow-row">
                      <span className="kyp-tagq">{f.tag}</span>
                      <div className="kyp-steps">
                        {f.steps.map((s, i) => (
                          <span key={s} className="kyp-step">
                            <i>{i + 1}</i>
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Block>

            {/* 08 TRADE-OFFS */}
            <Block>
              <Head n={8} title="Trade-offs: built it, saw it," accent="killed it." sub="I prototyped before debating. Most rejected ideas died on a real phone, not in a review." />
              <div className="kyp-pairs kyp-mt">
                {PAIRS.map((p) => (
                  <div key={p.t} className="kyp-card kyp-pair">
                    <div className="vs">
                      <div className="pane x">
                        <span className="t">Rejected</span>
                        <div className="ui" dangerouslySetInnerHTML={{ __html: p.x }} />
                      </div>
                      <div className="pane v">
                        <span className="t">Chosen</span>
                        <div className="ui" dangerouslySetInnerHTML={{ __html: p.v }} />
                      </div>
                    </div>
                    <div className="cap">
                      <b>{p.t}</b>
                      <span>{p.d}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Block>

            {/* 09 ROUNDS */}
            <Block>
              <Head n={9} title="Six rounds, each one" accent="removing something." />
              <div className="kyp-rounds kyp-mt">
                {ROUNDS.map(([t, d], i) => (
                  <div key={t} className={`kyp-card ${i === ROUNDS.length - 1 ? 'last' : ''}`}>
                    <span className="kyp-label">V{i + 1}</span>
                    <h3>{t}</h3>
                    <p>{d}</p>
                  </div>
                ))}
              </div>
            </Block>

            {/* 10 SYSTEMS */}
            <Block>
              <Head
                n={10}
                title="Thinking in systems: one data model,"
                accent="the screen and the AI."
                sub="Each answer block is designed once and works on the page and inside chat. It is also the contract between engineering and the AI model: the model picks a block and fills it from policy data, so the assistant answers with real UI and content scales without new screens."
              />
              <div className="kyp-card kyp-sys kyp-mt">
                <div className="box dark">
                  <h3>Policy data</h3>
                  <p>Cover, caps, waiting dates, members, hospitals</p>
                </div>
                <span className="kyp-arrow">→</span>
                <div className="box soft">
                  <h3>Answer blocks</h3>
                  <div className="kyp-blk">
                    {BLOCKS.map((b) => (
                      <span key={b}>{b}</span>
                    ))}
                  </div>
                </div>
                <span className="kyp-arrow">→</span>
                <div className="kyp-sys-out">
                  <div className="box">
                    <h3>On the page</h3>
                    <p>Tap a tile, see the block</p>
                  </div>
                  <div className="box">
                    <h3>In the chat</h3>
                    <p>Ask, get the same block back</p>
                  </div>
                </div>
              </div>
            </Block>

            {/* 11 THE BET */}
            <Block>
              <Head n={11} title="The bet," accent="and how we'll know." />
              <div className="kyp-bet kyp-mt">
                <div className="kyp-hyp">
                  <div className="kyp-label">Hypothesis</div>
                  <p>
                    If every clause shows its rupee consequence, and every screen can be questioned, people will understand their cover <em>before</em> they need it.
                  </p>
                </div>
                <div className="kyp-ms">
                  {MEASURES.map(([t, d]) => (
                    <div key={t} className="kyp-card">
                      <LineChart size={18} strokeWidth={1.75} />
                      <b>{t}</b>
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </div>
              <p className="kyp-note">Success measures to validate in testing. No results claimed yet.</p>
            </Block>

            {/* 12 SCREENS */}
            <Block>
              <div className="kyp-gal-head">
                <div>
                  <Head n={12} title="Screens and" accent="visuals." />
                  <p className="kyp-sub">
                    <span className="kyp-live">Live</span> Every phone below is the working prototype.
                  </p>
                </div>
                <div className="kyp-nav">
                  <button onClick={() => slide(-1)} aria-label="Previous screen">
                    <ArrowLeft size={18} strokeWidth={1.75} />
                  </button>
                  <button onClick={() => slide(1)} aria-label="Next screen">
                    <ArrowRight size={18} strokeWidth={1.75} />
                  </button>
                </div>
              </div>
              <div className="kyp-gal" ref={gal} tabIndex={0}>
                {GALLERY.map(([h, t, d]) => (
                  <div key={t} className="kyp-gi">
                    <Phone hash={h} scale={0.66} title={`Live prototype: ${t}`} />
                    <h3>{t}</h3>
                    <p>{d}</p>
                  </div>
                ))}
              </div>
            </Block>

            {/* 13 BEFORE / AFTER */}
            <Block>
              <Head n={13} title="Same policy." accent="A different relationship with it." />
              <div className="kyp-card kyp-ba kyp-mt">
                <div className="kyp-center">
                  <BeforePhone scale={0.66} scroll />
                  <span className="kyp-label">Before · scroll it</span>
                </div>
                <div className="kyp-bars">
                  {BEFORE_AFTER.map(([t, b, bw, a, aw]) => (
                    <div key={t}>
                      <h3>{t}</h3>
                      <div className="bar">
                        <small>Before</small>
                        <span className="o" style={{ width: `${bw}%` }}>{b}</span>
                      </div>
                      <div className="bar">
                        <small>After</small>
                        <span className="n" style={{ width: `${aw}%` }}>{a}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="kyp-center">
                  <Phone hash="" scale={0.66} title="Live prototype: after" />
                  <span className="kyp-label" style={{ color: '#6B3FA0' }}>After · live</span>
                </div>
              </div>
            </Block>

            {/* 14 REFLECTIONS */}
            <Block>
              <Head n={14} title="Reflections" />
              <div className="kyp-grid3 kyp-mt">
                {LEARNINGS.map(([n, t, d]) => (
                  <div key={t} className="kyp-card kyp-lr">
                    <b>{n}</b>
                    <h3>{t}</h3>
                    <p>{d}</p>
                  </div>
                ))}
              </div>
              <div className="kyp-next">
                <span className="kyp-label">Next</span>
                {['Live policy data', 'Model picks the block', 'Saved plans and checklists', 'Tests with recent claimants'].map((s) => (
                  <span key={s} className="kyp-chip">{s}</span>
                ))}
              </div>
            </Block>

            {/* CLOSE */}
            <section className="kyp-block kyp-end">
              <div className="kyp-w">
                <h2 className="kyp-h1" style={{ fontSize: 'clamp(2.4rem, 6vw, 5rem)' }}>
                  Thank <em>you.</em>
                </h2>
                <p className="kyp-small">Know Your Policy redesign · CoverSure · Prototype uses a sample policy</p>
                <button className="kyp-back" onClick={onClose}>
                  <span>Back to work</span>
                  <i>
                    <ArrowLeft size={15} strokeWidth={1.75} />
                  </i>
                </button>
              </div>
            </section>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
