
import { Code2, ExternalLink } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'

export default function ProjectCard({ project }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.article
      className="card group flex h-full flex-col overflow-hidden"
      whileHover={
        shouldReduceMotion
          ? undefined
          : {
              y: -4,
              boxShadow: '0 18px 38px rgba(38, 53, 42, 0.13)',
            }
      }
      transition={{
        duration: shouldReduceMotion ? 0.01 : 0.22,
        ease: 'easeOut',
      }}
    >
      <div
        className="relative aspect-video w-full overflow-hidden"
        style={{ background: 'var(--secondary-bg)' }}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.name} project preview`}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <Code2 size={40} style={{ color: 'var(--primary)' }} />
          </div>
        )}
        <span
          className="absolute left-4 top-4 rounded-full border px-3 py-1 text-xs font-semibold backdrop-blur"
          style={{
            background: 'var(--surface)',
            borderColor: 'var(--border)',
            color: 'var(--text)',
          }}
        >
          {project.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
          {project.name}
        </h3>

        <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span
              key={item}
              className="rounded-full border px-3 py-1.5 text-xs font-medium"
              style={{
                background: 'var(--bg)',
                borderColor: 'var(--border)',
                color: 'var(--muted)',
              }}
            >
              {item}
            </span>
          ))}
        </div>

        <div
          className="mt-6 flex flex-wrap items-center gap-3 border-t pt-5"
          style={{ borderColor: 'var(--border)' }}
        >
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors hover:border-(--primary) hover:text-(--primary)"
            style={{ borderColor: 'var(--border)' }}
          >
            <Code2 size={16} />
            Repository
          </a>

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors hover:opacity-75"
              style={{
                background: 'var(--primary)',
                color: 'var(--surface)',
              }}
            >
              Live demo <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}
