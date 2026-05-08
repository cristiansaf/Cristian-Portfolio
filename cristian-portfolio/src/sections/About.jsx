import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import SectionLabel from '../components/SectionLabel'

const stats = [
  { num: '1+', label: 'Anos de código' },
  { num: '2+', label: 'Projetos desenvolvidos' },
  { num: '7', label: 'Tecnologias dominadas' },
  { num: '∞', label: 'Vontade de aprender' },
]

function StatCard({ num, label, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="bg-bg3 border border-border hover:border-border2 rounded-xl p-5 transition-colors duration-200"
    >
      <div className="font-bold text-3xl text-white tracking-tight">{num}</div>
      <div className="text-muted text-xs mt-1">{label}</div>
    </motion.div>
  )
}

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="sobre" className="py-28 px-6 md:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">

          {/* Text side */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <SectionLabel>Sobre mim</SectionLabel>
            <h2
              className="font-bold tracking-tight leading-[1.05] mb-6 text-white"
              style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}
            >
              Tecnologia é<br />minha linguagem.
            </h2>

            <p className="text-muted leading-relaxed mb-4 text-[0.95rem]">
              Sou <strong className="text-white font-medium">Cristian</strong>, estudante de Engenharia
              de Software na <strong className="text-white font-medium">FIAP</strong>. Apaixonado por
              transformar problemas complexos em soluções digitais elegantes e escaláveis.
            </p>
            <p className="text-muted leading-relaxed mb-4 text-[0.95rem]">
              Acredito que o melhor código é aquele que une{' '}
              <strong className="text-white font-medium">performance, legibilidade e propósito</strong>.
              Estou sempre aprendendo, explorando novas stacks e construindo projetos que impactam pessoas.
            </p>
            <p className="text-muted leading-relaxed text-[0.95rem]">
              Além do desenvolvimento, tenho interesse em{' '}
              <strong className="text-white font-medium">UX/UI, arquitetura de sistemas</strong> e no
              ecossistema de startups tech.
            </p>

            <div className="grid grid-cols-2 gap-3 mt-8">
              {stats.map((s, i) => (
                <StatCard key={s.label} {...s} delay={0.1 * i} />
              ))}
            </div>
          </motion.div>

          {/* Visual side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="hidden md:flex items-center justify-center"
          >
            <div className="relative w-full aspect-square max-w-sm bg-bg2 border border-border rounded-2xl overflow-hidden flex items-center justify-center">
              {/* Glow bg */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse at 50% 50%, rgba(59,130,246,0.08) 0%, transparent 70%)',
                }}
              />
              {/* Avatar circle */}
              <div
                className="relative w-28 h-28 rounded-full flex items-center justify-center font-bold text-5xl text-white animate-float glow-blue-lg"
                style={{
                  background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                }}
              >
                C
              </div>
              {/* Corner decorations */}
              <div className="absolute top-4 right-4 text-border text-xs font-mono opacity-50">01 / DEV</div>
              <div className="absolute bottom-4 left-4 text-border text-xs font-mono opacity-50">FIAP · 2026</div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
