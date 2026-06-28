'use client';
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const roles = [
  'Full-Stack Developer',
  'AI-Powered App Builder',
  'Microservices Engineer',
  'Freelance & Open to Work',
];

function TypingText() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const current = roles[roleIdx];
    if (!deleting) {
      if (displayed.length < current.length) {
        timeoutRef.current = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60);
      } else {
        timeoutRef.current = setTimeout(() => setDeleting(true), 2200);
      }
    } else {
      if (displayed.length > 0) {
        timeoutRef.current = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 30);
      } else {
        setDeleting(false);
        setRoleIdx((i) => (i + 1) % roles.length);
      }
    }
    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
  }, [displayed, deleting, roleIdx]);

  return (
    <span style={{ color: 'var(--accent)' }}>
      {displayed}
      <span style={{ borderRight: '2px solid var(--accent)', marginLeft: '2px', animation: 'blink 1s step-end infinite' }}>&nbsp;</span>
      <style>{`@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }`}</style>
    </span>
  );
}

const tags = [
  'React / Next.js', 'Node.js', 'TypeScript',
  'AI Integration', 'Claude API', 'RAG',
  'Microservices', 'RabbitMQ', 'Docker',
  'WebRTC', 'Azure AD / MSAL', 'AWS',
  'Supabase', 'MongoDB', 'BFSI & Fintech',
];

export default function Hero() {
  return (
    <section
      id="about"
      style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center',
        padding: '100px 24px 80px', maxWidth: '1100px', margin: '0 auto',
        position: 'relative',
      }}
    >
      {/* Background grid */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
        backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
        backgroundSize: '48px 48px',
        maskImage: 'radial-gradient(ellipse 80% 80% at 50% 10%, black 40%, transparent 100%)',
      }} />

      {/* Glow orb */}
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.6, 0.4] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute', top: '15%', right: '-5%', width: '500px', height: '500px',
          background: 'radial-gradient(circle, rgba(108,142,245,0.12) 0%, transparent 70%)',
          borderRadius: '50%', pointerEvents: 'none', zIndex: 0,
        }}
      />

      {/* Responsive layout: row on desktop, column on mobile */}
      <div style={{
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'wrap-reverse',
        gap: '48px',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        position: 'relative',
        zIndex: 1,
      }}>

        {/* Left content */}
        <div style={{ flex: '1 1 300px', minWidth: 0 }}>

          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: 'var(--green-soft)', border: '1px solid rgba(74,222,128,0.2)',
              color: 'var(--green)', fontSize: '12px', fontWeight: 500,
              padding: '5px 14px', borderRadius: '20px', marginBottom: '28px',
            }}
          >
            <span style={{ width: '7px', height: '7px', background: 'var(--green)', borderRadius: '50%', flexShrink: 0, display: 'inline-block' }} />
            Available for freelance &amp; full-time opportunities
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              fontFamily: "'Syne', sans-serif", fontWeight: 800,
              fontSize: 'clamp(36px, 6vw, 72px)', lineHeight: 1.05,
              color: 'var(--text)', marginBottom: '16px',
            }}
          >
            Ankit Singh
          </motion.h1>

          {/* Typing role */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            style={{ fontSize: 'clamp(16px, 2.5vw, 24px)', fontWeight: 300, marginBottom: '24px', minHeight: '34px' }}
          >
            <TypingText />
          </motion.div>

          {/* Bio */}
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
            style={{ fontSize: '15px', color: 'var(--text2)', lineHeight: 1.85, maxWidth: '520px', marginBottom: '32px' }}
          >
            I help businesses ship products that actually work in production — AI-powered SaaS, secure fintech platforms,
            and scalable microservices. 3+ years at Nagarro building for BFSI clients. Outside of work I've launched
            two live products of my own.{' '}
            <span style={{ color: 'var(--text)' }}>
              Open to freelance projects, full-time roles, and interesting collaborations.
            </span>
          </motion.p>

          {/* Tags */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.35 }}
            style={{ display: 'flex', flexWrap: 'wrap', gap: '7px', marginBottom: '32px' }}
          >
            {tags.map((t, i) => (
              <motion.span
                key={t}
                initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + i * 0.04, duration: 0.3 }}
                style={{
                  fontSize: '12px', fontWeight: 500, padding: '4px 10px',
                  border: '1px solid var(--border2)', borderRadius: '4px',
                  color: 'var(--text2)', background: 'var(--card)',
                  whiteSpace: 'nowrap',
                }}
              >
                {t}
              </motion.span>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.5 }}
            style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}
          >
            <a
              href="mailto:heelriolog@gmail.com"
              style={{
                background: 'var(--accent)', color: '#fff', fontWeight: 500,
                padding: '11px 22px', borderRadius: '8px', textDecoration: 'none', fontSize: '14px',
                transition: 'opacity 0.2s', whiteSpace: 'nowrap',
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
            >
              Hire me →
            </a>
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              style={{
                background: 'transparent', color: 'var(--text)', fontWeight: 500,
                padding: '11px 22px', borderRadius: '8px', fontSize: '14px',
                border: '1px solid var(--border2)', cursor: 'pointer', fontFamily: 'inherit',
                transition: 'border-color 0.2s', whiteSpace: 'nowrap',
              }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--accent)')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border2)')}
            >
              View projects
            </button>
            <a
              href="/resume.pdf"
              style={{
                background: 'transparent', color: 'var(--text2)', fontWeight: 400,
                padding: '11px 18px', borderRadius: '8px', fontSize: '14px',
                border: '1px solid var(--border)', cursor: 'pointer', textDecoration: 'none',
                transition: 'color 0.2s', whiteSpace: 'nowrap',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--text)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--text2)')}
            >
              ↓ Resume
            </a>
          </motion.div>
        </div>

        {/* Right — Photo (stacks above on mobile via flex-wrap-reverse) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          style={{ flexShrink: 0, position: 'relative', alignSelf: 'flex-start', marginTop: '16px' }}
        >
          <div style={{
            width: 'clamp(160px, 22vw, 240px)',
            height: 'clamp(200px, 28vw, 300px)',
            borderRadius: '16px', overflow: 'hidden',
            border: '1px solid var(--border2)', position: 'relative',
          }}>
            <img
              src="/images/ankit.jpeg"
              alt="Ankit Singh"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              onError={(e) => {
                const t = e.currentTarget;
                t.style.display = 'none';
                const parent = t.parentElement!;
                parent.style.background = 'var(--card)';
                parent.style.display = 'flex';
                parent.style.alignItems = 'center';
                parent.style.justifyContent = 'center';
                const el = document.createElement('div');
                el.style.cssText = `font-family:'Syne',sans-serif;font-size:56px;font-weight:800;color:var(--accent);`;
                el.textContent = 'AS';
                parent.appendChild(el);
              }}
            />
          </div>

          {/* Badge */}
          <div style={{
            position: 'absolute', bottom: '-12px', right: '-12px',
            width: '52px', height: '52px', borderRadius: '12px',
            background: '#6f0aea', border: '1px solid #333',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '11px', fontWeight: 700, color: '#fff',
            letterSpacing: '0.05em', textAlign: 'center', lineHeight: 1.4,
          }}>
            3+<br />YRS
          </div>
        </motion.div>

      </div>
    </section>
  );
}