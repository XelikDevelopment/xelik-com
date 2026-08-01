import { useState } from 'react';

const STEPS = [
  {
    key: 'assess',
    label: 'ASSESS',
    headline: 'We learn what is actually going on.',
    body: 'A free 20-minute consultation. No pitch, no script. We ask about your goals, your history, what has worked, what has not, and why you are here now. The intake informs every decision your coach makes.',
    metrics: [
      { value: '20', unit: 'min', label: 'Free consultation' },
      { value: '100%', unit: 'custom', label: 'No cookie-cutter intake' },
      { value: 'Same day', unit: 'match', label: 'Coach assignment' },
    ],
    fill: 25,
  },
  {
    key: 'build',
    label: 'BUILD',
    headline: 'Your program is built for you alone.',
    body: 'Your coach designs a complete training and nutrition program around your schedule, equipment, and goal. Delivered through Trainerize before your first workout. Not a template with your name on it.',
    metrics: [
      { value: '7', unit: 'days', label: 'Program in your hands' },
      { value: '100%', unit: 'personalized', label: 'No recycled programs' },
      { value: 'Trainerize', unit: 'platform', label: 'Pro delivery software' },
    ],
    fill: 50,
  },
  {
    key: 'coach',
    label: 'COACH',
    headline: 'Weekly check-ins. Real adjustments.',
    body: 'You check in every week with your coach. Progress photos, measurements, training notes, how life went. Your coach reviews all of it and adjusts the program. This is where real coaching happens.',
    metrics: [
      { value: 'Weekly', unit: 'check-in', label: 'Coach accountability' },
      { value: '24-48h', unit: 'response', label: 'Coach response time' },
      { value: 'On-demand', unit: 'messaging', label: 'Direct coach access' },
    ],
    fill: 75,
  },
  {
    key: 'results',
    label: 'RESULTS',
    headline: 'Track progress. Set new goals. Keep going.',
    body: 'Xelik tracks your fitness benchmarks, body composition, and training loads over time. When you hit your goal, you set a new one. Most clients stay because the system works and so does the relationship.',
    metrics: [
      { value: '4.9', unit: 'avg rating', label: 'Client satisfaction' },
      { value: '500+', unit: 'coached', label: 'Total clients' },
      { value: '80%+', unit: 'retention', label: 'Month-over-month' },
    ],
    fill: 100,
  },
];

const RING_R = 80;
const RING_CX = 100;
const RING_CY = 100;
const CIRCUMFERENCE = 2 * Math.PI * RING_R;

function ProgressRing({ fill, transitionMs = 600 }: { fill: number; transitionMs?: number }) {
  const dashoffset = CIRCUMFERENCE * (1 - fill / 100);
  return (
    <svg viewBox="0 0 200 200" style={{ width: '100%', maxWidth: '220px', display: 'block' }} aria-hidden="true">
      {/* Track */}
      <circle
        cx={RING_CX}
        cy={RING_CY}
        r={RING_R}
        fill="none"
        stroke="rgba(255,255,255,0.06)"
        strokeWidth="12"
      />
      {/* Fill arc */}
      <circle
        cx={RING_CX}
        cy={RING_CY}
        r={RING_R}
        fill="none"
        stroke="#CC1C1C"
        strokeWidth="12"
        strokeLinecap="butt"
        strokeDasharray={CIRCUMFERENCE}
        strokeDashoffset={dashoffset}
        transform={`rotate(-90 ${RING_CX} ${RING_CY})`}
        style={{ transition: `stroke-dashoffset ${transitionMs}ms cubic-bezier(0.4,0,0.2,1)` }}
      />
      {/* Center text */}
      <text
        x={RING_CX}
        y={RING_CY - 8}
        textAnchor="middle"
        fill="rgba(245,245,245,0.9)"
        fontSize="26"
        fontWeight="800"
        fontFamily="Montserrat, system-ui, sans-serif"
      >
        {fill}%
      </text>
      <text
        x={RING_CX}
        y={RING_CY + 16}
        textAnchor="middle"
        fill="rgba(160,160,176,0.8)"
        fontSize="10"
        fontFamily="Montserrat, system-ui, sans-serif"
        letterSpacing="0.08em"
      >
        COMPLETE
      </text>
    </svg>
  );
}

export default function XelikProcess() {
  const [active, setActive] = useState(0);
  const step = STEPS[active];

  return (
    <div style={{ width: '100%' }}>
      {/* Section header */}
      <div style={{ borderTop: '2px solid rgba(204,28,28,0.4)', paddingTop: '20px', marginBottom: '56px' }}>
        <p style={{ color: '#CC1C1C', fontSize: '11px', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '12px' }}>
          THE PROCESS
        </p>
        <h2 style={{ color: '#F5F5F5', fontSize: 'clamp(26px, 3.5vw, 44px)', fontFamily: 'Montserrat, system-ui, sans-serif', fontWeight: 800, lineHeight: 1.15, letterSpacing: '-0.01em' }}>
          How Xelik Works
        </h2>
      </div>

      {/* Main layout */}
      <div className="xelik-process-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: '80px', alignItems: 'start' }}>

        {/* LEFT: progress ring */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '28px' }}>
          <ProgressRing fill={step.fill} />
          <div style={{ width: '100%', maxWidth: '220px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ color: 'rgba(160,160,176,0.7)', fontSize: '10px', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Step</span>
              <span style={{ color: '#F5F5F5', fontSize: '10px', fontFamily: 'Montserrat, sans-serif' }}>{active + 1} of {STEPS.length}</span>
            </div>
            <div style={{ height: '2px', backgroundColor: 'rgba(255,255,255,0.07)', borderRadius: '1px', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${step.fill}%`, backgroundColor: '#CC1C1C', transition: 'width 600ms cubic-bezier(0.4,0,0.2,1)' }} />
            </div>
          </div>
        </div>

        {/* RIGHT: tabs + content */}
        <div>
          {/* Step tabs */}
          <div style={{ display: 'flex', gap: '4px', marginBottom: '44px', flexWrap: 'wrap' }}>
            {STEPS.map((s, i) => (
              <button
                key={s.key}
                onClick={() => setActive(i)}
                aria-pressed={i === active}
                style={{
                  padding: '7px 20px',
                  border: 'none',
                  borderRadius: '999px',
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: '11px',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 200ms ease',
                  backgroundColor: i === active ? '#CC1C1C' : 'transparent',
                  color: i === active ? '#F5F5F5' : 'rgba(160,160,176,0.6)',
                  outline: 'none',
                }}
              >
                {s.label}
              </button>
            ))}
          </div>

          {/* Step number + line */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#CC1C1C', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Montserrat, sans-serif', fontSize: '11px', fontWeight: 700, color: '#F5F5F5', flexShrink: 0 }}>
              {active + 1}
            </div>
            <div style={{ height: '1px', backgroundColor: 'rgba(255,255,255,0.1)', flex: 1 }} />
          </div>

          {/* Headline */}
          <h3
            key={step.key + '-h'}
            style={{ color: '#F5F5F5', fontSize: 'clamp(20px, 2.5vw, 30px)', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, lineHeight: 1.25, letterSpacing: '-0.01em', marginBottom: '16px' }}
          >
            {step.headline}
          </h3>

          {/* Body */}
          <p style={{ color: 'rgba(160,160,176,0.85)', fontSize: '15px', lineHeight: '26px', marginBottom: '40px', maxWidth: '50ch' }}>
            {step.body}
          </p>

          {/* Metrics */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
            {step.metrics.map((m, i) => (
              <div key={step.key + '-m-' + i} style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '14px' }}>
                <div style={{ color: '#F5F5F5', fontFamily: 'Montserrat, sans-serif', fontSize: '17px', fontWeight: 800, lineHeight: 1.2, marginBottom: '2px' }}>{m.value}</div>
                <div style={{ color: 'rgba(160,160,176,0.5)', fontSize: '9px', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '4px' }}>{m.unit}</div>
                <div style={{ color: 'rgba(160,160,176,0.7)', fontSize: '11px', lineHeight: '16px' }}>{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .xelik-process-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </div>
  );
}
