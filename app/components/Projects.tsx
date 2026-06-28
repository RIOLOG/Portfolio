'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Reveal from './Reveal';

const projects = [
  {
    name: 'ResumeFitX',
    role: 'Founder · AI SaaS · Live product',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Razorpay', 'Claude API', 'Cloudflare R2'],
    tagline: 'AI-powered resume tailoring — designed, built, and shipped solo.',
    problem:
      'Job seekers waste hours manually rewriting resumes for each role. Generic AI tools give generic output with no understanding of what a specific job description actually demands.',
    desc: 'Designed and built the entire product solo — architecture, payments, and AI prompt engineering. Three specialised Claude prompt engines analyse a job description and rewrite resume sections to match. Credit-based billing via Razorpay, file storage on Cloudflare R2, Supabase for auth and database, and an admin panel for usage monitoring.',
    results: [
      'Live at getresume.fit',
      'Razorpay billing integrated',
      '3 specialised AI engines',
      'Admin + analytics panel',
    ],
    link: 'https://www.getresume.fit/',
    accent: '#6c8ef5',
    accentSoft: 'rgba(108,142,245,0.08)',
  },
  {
    name: 'Dermiva',
    role: 'Solo Developer · Client product · Live',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS', 'MDX'],
    tagline: 'Took a clinic from zero web presence to ranking in search and capturing leads.',
    problem:
      'A dermatology clinic in Raebareli was invisible online — losing patients to competitors who showed up in search results while they had nothing.',
    desc: 'Built the entire patient-facing platform: Consiting of treatment pages with full SEO metadata, an MDX-powered blog, Zod-validated lead capture forms piped directly into Supabase, automated sitemaps, and an FAQ chatbot to handle common patient questions. Went from blank domain to live and ranking in under a month.',
    results: [
      '25% increase in leads',
      '20+ treatment pages',
      'Live at dermiva.in',
    ],
    link: 'https://dermiva.in/',
    accent: '#4ade80',
    accentSoft: 'rgba(74,222,128,0.06)',
  },
  {
    name: 'Leave Management System',
    role: 'Architect & Developer · Open source',
    stack: ['Node.js', 'MongoDB', 'RabbitMQ', 'Docker', 'Nginx', 'ELK Stack', 'Jaeger', 'Consul'],
    tagline: 'Production-grade distributed system — the patterns behind real fintech infrastructure.',
    problem:
      'Built to demonstrate the architecture patterns I apply in production BFSI systems — without exposing client code.',
    desc: '5 independent services behind an API Gateway, each with its own isolated MongoDB database following the Database per Service pattern. RabbitMQ handles all async communication with Saga orchestration for distributed transactions. Circuit Breakers prevent cascade failures. Full observability via ELK Stack and Jaeger distributed tracing. Consul handles service discovery and health checks. These are the same reliability patterns applied in production banking systems — this repo shows how they fit together end to end.',
    results: [
      '5 isolated microservices',
      'Saga + Circuit Breaker patterns',
      'Full ELK + Jaeger observability',
      'Open source on GitHub',
    ],
    link: 'https://github.com/RIOLOG',
    accent: '#f97316',
    accentSoft: 'rgba(249,115,22,0.06)',
  },
];

export default function Projects() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="projects" style={{ padding: '80px 24px', maxWidth: '1100px', margin: '0 auto' }}>
      <Reveal>
        <p style={{ fontFamily: 'monospace', fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--text3)', marginBottom: '12px' }}>Selected projects</p>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 'clamp(28px, 4vw, 42px)', color: 'var(--text)', marginBottom: '8px' }}>
          Things I've shipped
        </h2>
        <p style={{ fontSize: '15px', color: 'var(--text3)', marginBottom: '48px', maxWidth: '480px' }}>
          Two live products, one open-source architecture showcase. Click any card to see the full story.
        </p>
      </Reveal>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {projects.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.08}>
            <motion.div
              onClick={() => setActive(active === i ? null : i)}
              whileHover={{ scale: 1.004 }}
              style={{
                background: active === i ? p.accentSoft : 'var(--card)',
                border: `1px solid ${active === i ? p.accent + '50' : 'var(--border)'}`,
                borderRadius: '14px', padding: '28px 32px', cursor: 'pointer',
                transition: 'background 0.3s, border-color 0.3s',
              }}
            >
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '20px' }}>{p.emoji}</span>
                    <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '22px', color: 'var(--text)' }}>{p.name}</h3>
                    <a
                      href={p.link} target="_blank" rel="noreferrer"
                      onClick={e => e.stopPropagation()}
                      style={{
                        fontSize: '11px', color: 'var(--accent)', textDecoration: 'none',
                        border: '1px solid rgba(108,142,245,0.3)', borderRadius: '4px',
                        padding: '2px 8px', fontFamily: 'monospace', letterSpacing: '0.05em',
                        transition: 'background 0.2s',
                      }}
                      onMouseEnter={e => (e.currentTarget.style.background = 'var(--accent-glow)')}
                      onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                    >
                      {p.link.includes('github') ? 'GitHub ↗' : 'Live ↗'}
                    </a>
                  </div>
                  <p style={{ fontSize: '11px', fontFamily: 'monospace', color: 'var(--text3)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '10px' }}>{p.role}</p>
                  <p style={{ fontSize: '14px', color: 'var(--text2)', fontWeight: 500 }}>{p.tagline}</p>
                </div>
                <motion.div
                  animate={{ rotate: active === i ? 45 : 0 }}
                  transition={{ duration: 0.2 }}
                  style={{ color: 'var(--text3)', fontSize: '22px', marginTop: '4px', flexShrink: 0, marginLeft: '16px' }}
                >
                  +
                </motion.div>
              </div>

              {/* Stack pills */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '14px' }}>
                {p.stack.map(s => (
                  <span key={s} style={{
                    fontSize: '11px', fontFamily: 'monospace', padding: '3px 8px',
                    borderRadius: '4px', background: 'rgba(255,255,255,0.04)',
                    border: '1px solid var(--border)', color: 'var(--text3)',
                  }}>{s}</span>
                ))}
              </div>

              {/* Expandable */}
              <AnimatePresence>
                {active === i && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div style={{ paddingTop: '20px', marginTop: '20px', borderTop: '1px solid var(--border)' }}>
                      <p style={{
                        fontSize: '13px', color: 'var(--text3)', fontStyle: 'italic',
                        marginBottom: '14px', paddingLeft: '12px',
                        borderLeft: `2px solid ${p.accent}`,
                      }}>
                        The problem: {p.problem}
                      </p>
                      <p style={{ fontSize: '14px', color: 'var(--text2)', lineHeight: 1.8, marginBottom: '20px' }}>
                        {p.desc}
                      </p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {p.results.map(r => (
                          <span key={r} style={{
                            fontSize: '12px', fontWeight: 500, padding: '5px 13px',
                            borderRadius: '20px', background: p.accentSoft,
                            border: `1px solid ${p.accent}35`, color: p.accent,
                          }}>
                            ✓ {r}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}