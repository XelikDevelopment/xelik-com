import { useState, useEffect, useRef } from 'react';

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

function ProgressRing({ fill }: { fill: number }) {
  const dashoffset = CIRCUMFERENCE * (1 - fill / 100);
  return (
    <svg viewBox="0 0 200 200" style={{ width: '100%', maxWidth: '200px', display: 'block' }} aria-hidden="true">
      <circle cx={RING_CX} cy={RING_CY} r={RING_R} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="12" />
      <circle
        cx={RING_CX} cy={RING_CY} r={RING_R} fill="none"
        stroke="#CC1C1C" strokeWidth="12" strokeLinecap="butt"
        strokeDasharray={CIRCUMFERENCE} strokeDashoffset={dashoffset}
        transform={`rotate(-90 ${RING_CX} ${RING_CY})`}
        style={{ transition: 'stroke-dashoffset 500ms cubic-bezier(0.4,0,0.2,1)' }}
      />
      <text x={RING_CX} y={RING_CY - 8} textAnchor="middle" fill="rgba(245,245,245,0.9)" fontSize="26" fontWeight="800" fontFamily="Montserrat, system-ui, sans-serif">{fill}%</text>
      <text x={RING_CX} y={RING_CY + 16} textAnchor="middle" fill="rgba(160,160,176,0.8)" fontSize="10" fontFamily="Montserrat, system-ui, sans-serif" letterSpacing="0.08em">COMPLETE</text>
    </svg>
  );
}

export default function XelikProcess() {
  const [active, setActive] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const step = STEPS[active];

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const handleScroll = () => {
      const wrapper = wrapperRef.current;
      if (!wrapper) return;
      const rect = wrapper.getBoundingClientRect();
      const wrapperTop = window.scrollY + rect.top;
      const wrapperHeight = wrapper.offsetHeight;
      const vh = window.innerHeight;
      const scrolled = window.scrollY - wrapperTop;
      const totalScrollable = wrapperHeight - vh;
      if (totalScrollable <= 0) return;
      const progress = Math.max(0, Math.min(1, scrolled / totalScrollable));
      const stepIndex = Math.min(STEPS.length - 1, Math.floor(progress * STEPS.length));
      setActive(stepIndex);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMobile]);

  const sectionHeader = (
    <div style={{ borderTop: '2px solid rgba(204,28,28,0.4)', paddingTop: '20px', marginBottom: '48px' }}>
      <p style={{ color: '#CC1C1C', fontSize: '11px', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '12px' }}>THE PROCESS</p>
      <h2 style={{ color: '#F5F5F5', fontSize: 'clamp(26px, 3.5vw, 44px)', fontFamily: 'Montserrat, system-ui, sans-serif', fontWeight: 800, lineHeight: 1.15, letterSpacing: '-0.01em' }}>
        How Xelik Works
      </h2>
    </div>
  );

  const stepContent = (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: '80px', alignItems: 'center', height: '100%' }}>
      {/* LEFT: progress ring */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
        <ProgressRing fill={step.fill} />
        <div style={{ width: '100%', maxWidth: '200px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ color: 'rgba(160,160,176,0.7)', fontSize: '10px', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Step</span>
            <span style={{ color: '#F5F5F5', fontSize: '10px', fontFamily: 'Montserrat, sans-serif' }}>{active + 1} of {STEPS.length}</span>
          </div>
          <div style={{ height: '2px', backgroundColor: 'rgba(255,255,255,0.07)', borderRadius: '1px', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${step.fill}%`, backgroundColor: '#CC1C1C', transition: 'width 500ms cubic-bezier(0.4,0,0.2,1)' }} />
          </div>
        </div>
        {!isMobile && (
          <p style={{ color: 'rgba(160,160,176,0.4)', fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', fontFamily: 'Montserrat, sans-serif', marginTop: '8px' }}>
            {active < STEPS.length - 1 ? 'Scroll to continue' : 'Keep scrolling'}
          </p>
        )}
      </div>

      {/* RIGHT: content */}
      <div>
        {/* Step indicator dots */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '40px' }}>
          {STEPS.map((s, i) => (
            <div
              key={s.key}
              onClick={() => isMobile && setActive(i)}
              style={{
                width: i === active ? '32px' : '8px',
                height: '8px',
                borderRadius: '4px',
                backgroundColor: i === active ? '#CC1C1C' : 'rgba(255,255,255,0.15)',
                transition: 'all 400ms ease',
                cursor: isMobile ? 'pointer' : 'default',
              }}
            />
          ))}
        </div>

        {/* Step label */}
        <p style={{ color: '#CC1C1C', fontSize: '11px', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '16px' }}>
          {active + 1}. {step.label}
        </p>

        {/* Headline */}
        <h3 style={{ color: '#F5F5F5', fontSize: 'clamp(22px, 2.8vw, 34px)', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, lineHeight: 1.2, letterSpacing: '-0.01em', marginBottom: '16px', transition: 'opacity 300ms ease' }}>
          {step.headline}
        </h3>

        {/* Body */}
        <p style={{ color: 'rgba(160,160,176,0.85)', fontSize: '15px', lineHeight: '26px', marginBottom: '40px', maxWidth: '48ch' }}>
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
  );

  if (isMobile) {
    return (
      <div>
        {sectionHeader}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <ProgressRing fill={step.fill} />
          </div>
          <div>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '28px' }}>
              {STEPS.map((s, i) => (
                <div key={s.key} onClick={() => setActive(i)} style={{ width: i === active ? '28px' : '8px', height: '8px', borderRadius: '4px', backgroundColor: i === active ? '#CC1C1C' : 'rgba(255,255,255,0.15)', transition: 'all 300ms ease', cursor: 'pointer' }} />
              ))}
            </div>
            <p style={{ color: '#CC1C1C', fontSize: '11px', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '12px' }}>{active + 1}. {step.label}</p>
            <h3 style={{ color: '#F5F5F5', fontSize: '22px', fontFamily: 'Montserrat, sans-serif', fontWeight: 700, lineHeight: 1.25, marginBottom: '12px' }}>{step.headline}</h3>
            <p style={{ color: 'rgba(160,160,176,0.85)', fontSize: '14px', lineHeight: '24px', marginBottom: '28px' }}>{step.body}</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
              {step.metrics.map((m, i) => (
                <div key={i} style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '10px' }}>
                  <div style={{ color: '#F5F5F5', fontFamily: 'Montserrat, sans-serif', fontSize: '14px', fontWeight: 800 }}>{m.value}</div>
                  <div style={{ color: 'rgba(160,160,176,0.5)', fontSize: '8px', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{m.unit}</div>
                  <div style={{ color: 'rgba(160,160,176,0.7)', fontSize: '10px', lineHeight: '14px' }}>{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Desktop: scroll-pinned layout
  return (
    <div ref={wrapperRef} style={{ height: '400vh', position: 'relative' }}>
      <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
        <div style={{ width: '100%', maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          {sectionHeader}
          {stepContent}
        </div>
      </div>
    </div>
  );
}
