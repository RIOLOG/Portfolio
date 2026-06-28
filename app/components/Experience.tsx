'use client';
import { motion } from 'framer-motion';
import Reveal from './Reveal';

const highlights = [
  {
    icon: '🪪',
    title: 'eKYC Onboarding Platform',
    desc: '8-step React workflow with AES-GCM encryption, AWS Liveness Detection, and secure session handling. Reduced rework by 60%, improved completion rates by 25%.',
    metric: '60% less rework',
  },
  // {
  //   icon: '🎥',
  //   title: 'AI Avatar WebRTC Infrastructure',
  //   desc: 'Migrated real-time comms from STUN to TURN-based WebRTC, eliminating internal IP exposure. 100% secure media relay across all sessions.',
  //   metric: '100% secure relay',
  // },
  {
    icon: '🤖',
    title: 'RAG Banking Chatbot',
    desc: 'Built with React.js and Azure AD/MSAL SSO. Conversational assistant for branch banking queries — reduced branch footfall by 7%.',
    metric: '7% branch footfall drop',
  },
  {
    icon: '⚙️',
    title: 'Angular / NgRx Enterprise Apps',
    desc: 'CQRS-backed ASP.NET APIs with NgRx state management. Improved resource retrieval by 30%, cut Contract Module dev effort by 20%.',
    metric: '30% faster retrieval',
  },
  {
    icon: '🏦',
    title: 'MERN Microservices for BFSI',
    desc: 'RabbitMQ-based async notification processing across microservices ecosystems. Contributed to 15+ feature releases across BFSI clients.',
    metric: '15+ releases shipped',
  },
  {
    icon: '🔐',
    title: 'Production Deployment & VAPT',
    desc: 'Led Nginx-based frontend production go-live with zero downtime. Resolved 15+ critical issues across camera integration, video processing, and VAPT compliance.',
    metric: '100% UAT sign-off',
  },
];

export default function Experience() {
  return (
    <section id="experience" style={{ padding: '80px 24px', maxWidth: '1100px', margin: '0 auto' }}>
      <Reveal>
        <p style={{ fontFamily: 'monospace', fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--text3)', marginBottom: '12px' }}>Experience</p>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 'clamp(28px, 4vw, 42px)', color: 'var(--text)', marginBottom: '8px' }}>
          Where I've worked
        </h2>
        <p style={{ fontSize: '15px', color: 'var(--text3)', marginBottom: '48px', maxWidth: '480px' }}>
          3+ years building production systems at Nagarro — not prototypes, not demos.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <div style={{
          background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '16px',
          overflow: 'hidden',
        }}>
          {/* Header */}
          <div style={{ padding: '28px 32px 24px', borderBottom: '1px solid var(--border)', position: 'relative' }}>
            <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '3px', background: 'linear-gradient(to bottom, var(--accent), transparent)' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '24px', color: 'var(--text)', marginBottom: '4px' }}>Nagarro</h3>
                <p style={{ fontSize: '13px', color: 'var(--text3)', fontFamily: 'monospace', letterSpacing: '0.06em' }}>Software Engineer · India</p>
              </div>
              <span style={{ fontFamily: 'monospace', fontSize: '12px', color: 'var(--text3)', background: 'rgba(255,255,255,0.04)', padding: '5px 12px', borderRadius: '4px', border: '1px solid var(--border)', whiteSpace: 'nowrap' }}>
                Mar 2023 – Present
              </span>
            </div>
          </div>

          {/* Highlights grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '1px', background: 'var(--border)' }}>
            {highlights.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ background: 'rgba(108,142,245,0.04)' }}
                style={{ background: 'var(--card)', padding: '22px 24px', transition: 'background 0.2s' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                  <span style={{ fontSize: '20px' }}>{h.icon}</span>
                  <span style={{
                    fontFamily: 'monospace', fontSize: '11px', color: 'var(--accent)',
                    background: 'var(--accent-glow)', padding: '2px 8px', borderRadius: '4px',
                    whiteSpace: 'nowrap',
                  }}>
                    {h.metric}
                  </span>
                </div>
                <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text)', marginBottom: '6px', lineHeight: 1.4 }}>{h.title}</p>
                <p style={{ fontSize: '12px', color: 'var(--text3)', lineHeight: 1.65 }}>{h.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Awards footer */}
          <div style={{ padding: '20px 32px', borderTop: '1px solid var(--border)', display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', color: 'var(--text3)', fontFamily: 'monospace', marginRight: '4px' }}>Recognition:</span>
            {[
              { text: '🏆 Brightest Mind Award', sub: "Nagarro's top individual honour" },
              { text: '⭐ Top 5% Performer', sub: '3 consecutive review cycles' },
              { text: '☁️ Azure Cloud Certified', sub: 'LinkedIn Learning' },
            ].map(a => (
              <span key={a.text} style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px',
                background: 'rgba(250,204,21,0.06)', border: '1px solid rgba(250,204,21,0.15)',
                color: '#fbbf24', fontSize: '12px', fontWeight: 500,
                padding: '5px 12px', borderRadius: '20px',
              }}>
                {a.text}
                <span style={{ color: 'rgba(250,204,21,0.5)', fontWeight: 400 }}>· {a.sub}</span>
              </span>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}