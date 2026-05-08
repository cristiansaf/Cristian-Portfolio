import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import SectionLabel from '../components/SectionLabel'

const techs = [
  { icon: '🌐', name: 'HTML5', tag: 'Markup' },
  { icon: '🎨', name: 'CSS3', tag: 'Estilização' },
  { icon: '⚡', name: 'JavaScript', tag: 'ES2025' },
  { icon: '🐍', name: 'Python', tag: 'Backend' },
  { icon: '⚛️', name: 'React', tag: 'Frontend' },
  { icon: '🗄️', name: 'SQL', tag: 'Banco de dados' },
  { icon: '🔧', name: 'Git/GitHub', tag: 'Versionamento' },
]

function TechCard({ icon, name, tag, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-30px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -6, borderColor: 'rgba(59,130,246,0.3)' }}
      className="relative bg-bg3 border border-border rounded-xl p-6 text-center cursor-default overflow-hidden group transition-colors duration-200"
    >
      {/* Glow on hover */}
      <div className="absolute inset-0 bg-accent/[0.07] opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
      <span className="text-4xl block mb-3 relative z-10">{icon}</span>
      <div className="font-semibold text-sm text-white relative z-10">{name}</div>
      <div className="text-muted text-xs mt-1 relative z-10">{tag}</div>
    </motion.div>
  )
}

export default function Tech() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="tech" className="py-28 px-6 md:px-8 bg-bg2">
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <SectionLabel>Stack</SectionLabel>
          <h2
            className="font-bold tracking-tight leading-[1.05] mb-12 text-white"
            style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}
          >
            Tecnologias<br />que domino.
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
          {techs.map((tech, i) => (
            <TechCard key={tech.name} {...tech} delay={i * 0.06} />
          ))}
        </div>
      </div>
    </section>
  )
}
