'use client';
import { motion } from 'framer-motion';
import Reveal from './Reveal';

const links = [
  { icon: '✉️', label: 'Email', value: 'heelriolog@gmail.com', href: 'mailto:heelriolog@gmail.com' },
  { icon: '💼', label: 'LinkedIn', value: 'linkedin.com/in/rishu2701', href: 'https://linkedin.com/in/rishu2701' },
  { icon: '⌨️', label: 'GitHub', value: 'github.com/RIOLOG', href: 'https://github.com/RIOLOG' },
  { icon: '📞', label: 'Phone', value: '+91 93699 39008', href: 'tel:+919369939008' },
];

export default function Contact() {
  return (
    <section id="contact" style={{ padding: '80px 24px 120px', maxWidth: '1100px', margin: '0 auto' }}>
      <Reveal>
        <p style={{ fontFamily: 'monospace', fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--text3)', marginBottom: '12px' }}>Contact</p>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 'clamp(28px, 4vw, 48px)', color: 'var(--text)', marginBottom: '16px', lineHeight: 1.1 }}>
          Have a project<br />or problem to solve?
        </h2>
        <p style={{ fontSize: '16px', color: 'var(--text2)', marginBottom: '52px', maxWidth: '400px' }}>
          I'm open to freelance work, full-time roles, and interesting collaborations. Let's talk.
        </p>
      </Reveal>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '12px', marginBottom: '48px' }}>
        {links.map((l, i) => (
          <Reveal key={l.label} delay={i * 0.07}>
            <motion.a
              href={l.href}
              target={l.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              whileHover={{ y: -3, borderColor: 'var(--accent)' }}
              style={{
                display: 'flex', alignItems: 'center', gap: '14px',
                background: 'var(--card)', border: '1px solid var(--border)',
                borderRadius: '12px', padding: '20px 24px',
                textDecoration: 'none', transition: 'border-color 0.2s',
              }}
            >
              <span style={{ fontSize: '22px' }}>{l.icon}</span>
              <div>
                <p style={{ fontSize: '11px', fontFamily: 'monospace', color: 'var(--text3)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '3px' }}>{l.label}</p>
                <p style={{ fontSize: '14px', color: 'var(--text)', fontWeight: 500 }}>{l.value}</p>
              </div>
            </motion.a>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.3}>
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <p style={{ fontSize: '13px', color: 'var(--text3)' }}>
            © {new Date().getFullYear()} Ankit Singh. Built with Next.js & Framer Motion.
          </p>
          <div style={{ display: 'flex', gap: '20px' }}>
            {['GitHub', 'LinkedIn'].map(s => (
              <a key={s} href={s === 'GitHub' ? 'https://github.com/RIOLOG' : 'https://linkedin.com/in/rishu2701'}
                target="_blank" rel="noreferrer"
                style={{ fontSize: '13px', color: 'var(--text3)', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--text)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text3)')}
              >
                {s} ↗
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
