import { motion } from 'framer-motion'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
})

const GithubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
)

const LinkedinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center px-6 md:px-8 relative overflow-hidden"
    >
      {/* Background gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 50% -10%, rgba(59,130,246,0.12) 0%, transparent 70%), radial-gradient(ellipse 40% 40% at 80% 80%, rgba(59,130,246,0.05) 0%, transparent 60%)',
          }}
        />
        {/* Grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
            maskImage:
              'radial-gradient(ellipse 80% 80% at 50% 50%, black 0%, transparent 100%)',
          }}
        />
      </div>

      <div className="max-w-4xl mx-auto w-full pt-28 pb-20 relative z-10">
        {/* Badge */}
        <motion.div {...fadeUp(0)} className="mb-8">
          <span className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 rounded-full px-4 py-1.5 text-accent2 text-xs tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            Disponível para oportunidades
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          {...fadeUp(0.1)}
          className="leading-[0.9] tracking-tight mb-3 font-bold text-white"
          style={{ fontSize: 'clamp(3.5rem, 12vw, 8rem)' }}
        >
          <span className="text-gradient">Cristian.</span>
        </motion.h1>

        {/* Role */}
        <motion.p
          {...fadeUp(0.2)}
          className="font-syne font-medium text-muted mb-6"
          style={{ fontSize: 'clamp(1rem, 2.5vw, 1.4rem)' }}
        >
          Estudante de Engenharia de Software{' '}
          <span className="text-accent2">@ FIAP</span>
        </motion.p>

        {/* Description */}
        <motion.p
          {...fadeUp(0.3)}
          className="text-muted leading-relaxed mb-10 max-w-lg"
          style={{ fontSize: '1.05rem' }}
        >
          Construindo experiências digitais precisas e elegantes. Apaixonado por
          código limpo, design funcional e tecnologias que escalam.
        </motion.p>

        {/* Actions */}
        <motion.div {...fadeUp(0.4)} className="flex flex-wrap gap-3">
          <a
            href="#projetos"
            className="bg-accent hover:bg-accent2 text-white font-medium px-7 py-3 rounded-lg transition-all duration-200 hover:-translate-y-0.5 glow-blue text-sm"
          >
            Ver Projetos
          </a>
          <a
            href="https://github.com/cristiansaf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 border border-border2 hover:border-muted text-text hover:bg-white/[0.03] px-6 py-3 rounded-lg transition-all duration-200 hover:-translate-y-0.5 text-sm"
          >
            <GithubIcon />
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/cristian-schmidt-5a2073385"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 border border-border2 hover:border-muted text-text hover:bg-white/[0.03] px-6 py-3 rounded-lg transition-all duration-200 hover:-translate-y-0.5 text-sm"
          >
            <LinkedinIcon />
            LinkedIn
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted2 text-[10px] tracking-[0.2em] uppercase"
      >
        <div className="w-px h-10 bg-gradient-to-b from-muted2 to-transparent animate-scroll" />
        <span>scroll</span>
      </motion.div>
    </section>
  )
}
