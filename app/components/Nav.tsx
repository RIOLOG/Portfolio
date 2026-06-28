'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const links = ['About', 'Projects', 'Experience', 'Skills', 'Contact'];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
    setActive(id);
  };

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: '16px 24px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        transition: 'all 0.3s ease',
        background: scrolled ? 'rgba(10,10,15,0.9)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      }}
    >
      <motion.div
        style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '18px', color: 'var(--text)', cursor: 'pointer' }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        whileHover={{ scale: 1.02 }}
      >
        AS<span style={{ color: 'var(--accent)' }}>.</span>
      </motion.div>

      <div style={{ display: 'flex', gap: '4px' }}>
        {links.map((l) => (
          <motion.button
            key={l}
            onClick={() => scrollTo(l)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            style={{
              background: active === l ? 'var(--accent-glow)' : 'transparent',
              border: 'none', color: active === l ? 'var(--accent)' : 'var(--text2)',
              padding: '7px 14px', borderRadius: '6px', fontSize: '13px',
              fontFamily: 'inherit', cursor: 'pointer', transition: 'all 0.2s',
            }}
          >
            {l}
          </motion.button>
        ))}
        <motion.a
          href="mailto:heelriolog@gmail.com"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          style={{
            background: 'var(--accent)', color: '#fff',
            padding: '7px 16px', borderRadius: '6px', fontSize: '13px',
            fontWeight: 500, textDecoration: 'none', marginLeft: '8px',
            display: 'inline-block',
          }}
        >
          Hire me
        </motion.a>
      </div>
    </motion.nav>
  );
}
