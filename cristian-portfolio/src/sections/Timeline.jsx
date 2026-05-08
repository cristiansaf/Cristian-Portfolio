import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import SectionLabel from '../components/SectionLabel'

const events = [
  {
    date: '2026 – Presente',
    title: 'Engenharia de Software',
    badge: 'Atual',
    sub: 'FIAP — São Paulo, SP',
    desc: 'Graduação em Engenharia de Software com foco em desenvolvimento web, arquitetura de sistemas, banco de dados e metodologias ágeis. Participação ativa em challenges e hackathons.',
    accent: true,
  },
  {
    date: '2026',
    title: 'Primeiro Projeto Web',
    sub: 'Projetos Pessoais',
    desc: 'Desenvolvimento dos primeiros projetos com HTML, CSS e JavaScript. Criação de landing pages e exploração do universo do front-end moderno.',
  },
  {
    date: '2026',
    title: 'Python & Backend',
    sub: 'Estudo Autodidata',
    desc: 'Mergulho no ecossistema Python: automação, análise de dados com Pandas e primeiros projetos de backend. Descoberta da paixão por resolver problemas com código.',
  },
  {
    date: '2026',
    title: 'React & Ecossistema Moderno',
    sub: 'Evolução Técnica',
    desc: 'Domínio do ecossistema React, Git/GitHub para colaboração em equipe e SQL para persistência de dados. Desenvolvimento de projetos fullstack completos.',
  },
  {
    date: '2027+',
    title: 'Próximo Capítulo',
    sub: 'Em construção…',
    desc: 'Buscando oportunidades de estágio e projetos reais. Foco em arquitetura de software, cloud computing e contribuições open source.',
    purple: true,
  },
]

function TimelineItem({ event, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className="relative pl-8 mb-12 last:mb-0"
    >
      {/* Dot */}
      <div
        className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 border-bg"
        style={{
          background: event.purple
            ? 'linear-gradient(135deg, #3b82f6, #7c3aed)'
            : '#3b82f6',
          boxShadow: event.purple
            ? '0 0 20px rgba(124,58,237,0.5)'
            : '0 0 15px rgba(59,130,246,0.5)',
        }}
      />

      <div className="text-accent2 text-[10px] uppercase tracking-widest font-medium mb-1.5">
        {event.date}
      </div>
      <div className="font-semibold text-white text-lg leading-tight mb-1 flex items-center gap-2 flex-wrap tracking-tight">
        {event.title}
        {event.badge && (
          <span
            className="text-white text-[10px] font-medium px-2.5 py-0.5 rounded-full"
            style={{ background: 'linear-gradient(135deg, #3b82f6, #7c3aed)' }}
          >
            {event.badge}
          </span>
        )}
      </div>
      <div className="text-muted text-sm italic mb-2">{event.sub}</div>
      <p className="text-muted text-sm leading-relaxed max-w-xl">{event.desc}</p>
    </motion.div>
  )
}

export default function Timeline() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="jornada" className="py-28 px-6 md:px-8 bg-bg2">
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <SectionLabel>Jornada</SectionLabel>
          <h2
            className="font-bold tracking-tight leading-[1.05] mb-14 text-white"
            style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}
          >
            Construindo minha jornada.<br />
          </h2>
        </motion.div>

        {/* Timeline wrapper with vertical line */}
        <div className="relative">
          <div
            className="absolute left-[6px] top-0 bottom-0 w-px"
            style={{
              background:
                'linear-gradient(to bottom, transparent, #2a2a2a 10%, #2a2a2a 90%, transparent)',
            }}
          />
          {events.map((event, i) => (
            <TimelineItem key={event.date + event.title} event={event} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  )
}
