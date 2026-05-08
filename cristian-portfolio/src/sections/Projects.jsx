import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import SectionLabel from '../components/SectionLabel'

const projects = [
  {
    emoji: '🚀',
    gradient: 'linear-gradient(135deg, #0f2027 0%, #1a3a5c 100%)',
    name: 'Sprint FIAP',
    desc: 'Projeto acadêmico desenvolvido em equipe durante o Challenge FIAP. Solução completa com autenticação, dashboard e API REST.',
    tags: ['React', 'Node.js', 'SQL'],
    github: 'https://github.com',
    live: '#',
  },
  {
    emoji: '🌐',
    gradient: 'linear-gradient(135deg, #0d1b2a 0%, #1b263b 100%)',
    name: 'Plataforma Web',
    desc: 'Sistema web fullstack com painel administrativo, CRUD completo e design responsivo para gestão de conteúdo.',
    tags: ['JavaScript', 'CSS3', 'HTML5'],
    github: 'https://github.com',
    live: '#',
  },
  {
    emoji: '📊',
    gradient: 'linear-gradient(135deg, #0a1628 0%, #112240 100%)',
    name: 'Dashboard Python',
    desc: 'Dashboard analítico desenvolvido em Python com visualizações interativas, integração com CSV e geração de relatórios.',
    tags: ['Python', 'Pandas', 'Matplotlib'],
    github: 'https://github.com',
    live: '#',
  },
  {
    emoji: '📱',
    gradient: 'linear-gradient(135deg, #071015 0%, #0f2030 100%)',
    name: 'Landing Page Responsiva',
    desc: 'Landing page de alta conversão com animações CSS, design system próprio e performance 98/100 no Lighthouse.',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    github: 'https://github.com',
    live: '#',
  },
]

function ProjectCard({ project, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -8 }}
      className="bg-bg2 border border-border hover:border-accent/25 rounded-2xl overflow-hidden flex flex-col transition-colors duration-300 group"
      style={{ boxShadow: '0 0 0 0 rgba(59,130,246,0)' }}
    >
      {/* Project image placeholder */}
      <div
        className="h-44 relative flex items-center justify-center"
        style={{ background: project.gradient }}
      >
        <span className="text-5xl">{project.emoji}</span>
        <div className="absolute inset-0 bg-gradient-to-t from-bg2/40 to-transparent" />
      </div>

      {/* Body */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-semibold text-white text-base mb-2 tracking-tight">{project.name}</h3>
        <p className="text-muted text-sm leading-relaxed flex-1 mb-4">{project.desc}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="bg-accent/10 border border-accent/20 text-accent2 rounded px-2 py-0.5 text-[11px] font-medium tracking-wide"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center border border-border2 hover:border-muted text-muted hover:text-white text-xs font-medium py-2.5 rounded-lg transition-all duration-200"
          >
            GitHub
          </a>
          <a
            href={project.live}
            className="flex-1 text-center bg-accent hover:bg-accent2 text-white text-xs font-medium py-2.5 rounded-lg transition-all duration-200"
          >
            Ver Projeto →
          </a>
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projetos" className="py-28 px-6 md:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <SectionLabel>Portfólio</SectionLabel>
          <h2
            className="font-bold tracking-tight leading-[1.05] mb-12 text-white"
            style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}
          >
            Projetos<br />selecionados.
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5">
          {projects.map((project, i) => (
            <ProjectCard key={project.name} project={project} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  )
}
