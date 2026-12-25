import { BriefcaseBusiness, GraduationCap, Laptop, ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import FadeIn from '../animations/FadeIn'
import StaggerContainer from '../animations/StaggerContainer'
import StaggerItem from '../animations/StaggerItem'
import HorizontalScroller from '../common/HorizontalScroller'
import SectionHeading from '../common/SectionHeading'
import { activities } from '../../data/activities'

const icons = [GraduationCap, BriefcaseBusiness, Laptop]

export default function ActivitiesSection({ horizontal = false }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="activities" className="portfolio-section section-space">
      <div className="container-shell">
        <FadeIn direction="left">
          <SectionHeading
            eyebrow="Beyond the classroom"
            title="Experience & Activities"
          />
        </FadeIn>

        <HorizontalScroller
          enabled={horizontal}
          label="Experience and activities"
        >
          <StaggerContainer
            className={
              horizontal
                ? 'horizontal-scroll-track flex w-max min-w-full gap-6'
                : 'grid gap-6 md:grid-cols-2 lg:grid-cols-3'
            }
            stagger={0.1}
          >
            {activities.map((item, index) => {
              const Icon = icons[index % icons.length]

              return (
                <StaggerItem
                  key={item.title}
                  scale={0.95}
                  distance={15}
                  className={
                    horizontal
                      ? 'horizontal-scroll-item w-[calc(100vw-32px)] shrink-0 snap-start sm:w-[calc(100vw-40px)] md:w-[calc((100vw-64px)/2)] lg:w-[min(30.5vw,357px)]'
                      : undefined
                  }
                >
                <motion.article
                  whileHover={shouldReduceMotion ? undefined : { y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="card group h-full overflow-hidden"
                >
                  {/* Activity Image */}
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                    <div
                      className="absolute bottom-4 left-4 grid h-11 w-11 place-items-center rounded-xl backdrop-blur-md"
                      style={{
                        background: 'var(--card-bg)',
                        color: 'var(--primary)',
                      }}
                    >
                      <Icon size={21} />
                    </div>
                  </div>

                  {/* Activity Content */}
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-lg font-bold">
                        {item.title}
                      </h3>

                      <span
                        className="shrink-0 rounded-full px-3 py-1 text-[11px] font-bold"
                        style={{
                          background: 'var(--secondary-bg)',
                          color: 'var(--primary)',
                        }}
                      >
                        {item.period}
                      </span>
                    </div>

                    <p
                      className="mt-2 text-sm font-semibold"
                      style={{ color: 'var(--primary)' }}
                    >
                      {item.organization}
                    </p>

                    <p className="mt-4 min-h-24 text-sm leading-6 text-muted">
                      {item.description}
                    </p>

                    <div
                      className="mt-5 flex flex-wrap gap-2"
                    >
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border px-2 py-1 text-xs"
                          style={{ borderColor: 'var(--border)' }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
                </StaggerItem>
              )
            })}
          </StaggerContainer>
        </HorizontalScroller>
      </div>
    </section>
  )
}