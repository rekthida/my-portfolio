
import { Code2, ExternalLink } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'

export default function ProjectCard({ project }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.article
      className="card group h-full overflow-hidden"
      whileHover={
        shouldReduceMotion
          ? undefined
          : {
              y: -5,
              scale: 1.005,
              boxShadow: '0 18px 38px rgba(38, 53, 42, 0.13)',
            }
      }
      transition={{
        duration: shouldReduceMotion ? 0.01 : 0.22,
        ease: 'easeOut',
      }}
    >
      {/* Full-width project image */}
      <div
        className="w-full overflow-hidden"
        style={{ background: 'var(--secondary-bg)' }}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.name} project preview`}
            className="h-auto w-full object-contain transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-64 items-center justify-center">
            <Code2 size={40} style={{ color: 'var(--primary)' }} />
          </div>
        )}
      </div>

      <div className="p-6">
        <span
          className="text-xs font-bold uppercase tracking-wider"
          style={{ color: 'var(--primary)' }}
        >
          {project.category}
        </span>

        <h3 className="mt-2 text-xl font-bold">{project.name}</h3>

        <p className="mt-3 min-h-12 text-sm leading-6 text-muted">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span
              key={item}
              className="rounded-full px-3 py-1 text-xs"
              style={{ background: 'var(--secondary-bg)' }}
            >
              {item}
            </span>
          ))}
        </div>

        <div
          className="mt-6 flex gap-4 border-t pt-5 text-sm font-semibold"
          style={{ borderColor: 'var(--border)' }}
        >
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-(--primary)"
          >
            <Code2 size={16} />
            Repository
          </a>

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 transition-opacity hover:opacity-75"
              style={{ color: 'var(--primary)' }}
            >
              Live Demo <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}
