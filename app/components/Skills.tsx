'use client';
import { motion } from 'framer-motion';
import Reveal from './Reveal';

const skillGroups = [
  {
    cat: 'Frontend',
    color: '#6c8ef5',
    skills: ['React.js', 'Next.js', 'Angular', 'TypeScript', 'Tailwind CSS', 'NgRx', 'Redux', 'MobX'],
  },
  {
    cat: 'Backend',
    color: '#4ade80',
    skills: ['Node.js', 'Express.js', 'ASP.NET', 'FastAPI', 'REST APIs', 'RabbitMQ'],
  },
  {
    cat: 'AI & Integration',
    color: '#a78bfa',
    skills: ['Claude API', 'RAG', 'Azure AD / MSAL', 'WebRTC (TURN/STUN)', 'AWS Liveness Detection', 'AES-GCM Encryption'],
  },
  {
    cat: 'Databases',
    color: '#fb923c',
    skills: ['MongoDB', 'MySQL', 'Supabase', 'Cloudflare R2'],
  },
  {
    cat: 'DevOps & Cloud',
    color: '#38bdf8',
    skills: ['Docker', 'Nginx', 'AWS', 'ELK Stack', 'Jaeger', 'Consul', 'Git', 'JIRA', 'Postman'],
  },
  {
    cat: 'Architecture',
    color: '#f472b6',
    skills: ['Microservices', 'CQRS', 'Event-Driven', 'Saga Orchestration', 'API Gateway', 'Circuit Breakers', 'Design Patterns'],
  },
  {
    cat: 'Languages',
    color: '#facc15',
    skills: ['JavaScript', 'TypeScript', 'Python', 'C++', 'HTML', 'CSS'],
  },
];

const proficiencies = [
  { label: 'Full-Stack Development', pct: 92 },
  { label: 'AI / LLM Integration', pct: 85 },
  { label: 'Microservices Architecture', pct: 88 },
  { label: 'BFSI / Fintech Domain', pct: 80 },
];

export default function Skills() {
  return (
    <section id="skills" style={{ padding: '80px 24px', maxWidth: '1100px', margin: '0 auto' }}>
      <Reveal>
        <p style={{ fontFamily: 'monospace', fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--text3)', marginBottom: '12px' }}>Skills</p>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 'clamp(28px, 4vw, 42px)', color: 'var(--text)', marginBottom: '8px' }}>
          What I work with
        </h2>
        <p style={{ fontSize: '15px', color: 'var(--text3)', marginBottom: '48px', maxWidth: '480px' }}>
          Tools I've used in production — not just side projects.
        </p>
      </Reveal>

      {/* Proficiency bars */}
      <Reveal delay={0.05}>
        <div style={{
          background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '14px',
          padding: '28px 32px', marginBottom: '16px',
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px 40px',
        }}>
          {proficiencies.map((p, i) => (
            <div key={p.label}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '7px' }}>
                <span style={{ fontSize: '13px', color: 'var(--text2)', fontWeight: 500 }}>{p.label}</span>
                <span style={{ fontSize: '12px', fontFamily: 'monospace', color: 'var(--text3)' }}>{p.pct}%</span>
              </div>
              <div style={{ height: '4px', background: 'rgba(255,255,255,0.06)', borderRadius: '2px', overflow: 'hidden' }}>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${p.pct}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.2, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  style={{ height: '100%', background: 'var(--accent)', borderRadius: '2px' }}
                />
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Skill group grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '14px' }}>
        {skillGroups.map((g, gi) => (
          <Reveal key={g.cat} delay={gi * 0.05}>
            <div style={{
              background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '12px',
              padding: '20px 22px', position: 'relative', overflow: 'hidden', height: '100%',
            }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: g.color, opacity: 0.5 }} />
              <p style={{
                fontFamily: 'monospace', fontSize: '10px', letterSpacing: '0.12em',
                textTransform: 'uppercase', color: g.color, marginBottom: '12px',
              }}>{g.cat}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {g.skills.map((s, si) => (
                  <motion.span
                    key={s}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: gi * 0.04 + si * 0.025, duration: 0.28 }}
                    whileHover={{ scale: 1.06 }}
                    style={{
                      fontSize: '12px', color: 'var(--text2)', padding: '4px 10px',
                      borderRadius: '4px', background: 'rgba(255,255,255,0.03)',
                      border: '1px solid var(--border)', cursor: 'default',
                      display: 'inline-block', transition: 'color 0.15s, border-color 0.15s',
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLElement).style.color = g.color;
                      (e.currentTarget as HTMLElement).style.borderColor = g.color + '50';
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLElement).style.color = 'var(--text2)';
                      (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
                    }}
                  >
                    {s}
                  </motion.span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}