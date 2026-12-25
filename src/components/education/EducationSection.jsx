
import { useState } from 'react'
import {
  GraduationCap,
  CheckCircle2,
  Eye,
  X,
  Award,
} from 'lucide-react'

import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import FadeIn from '../animations/FadeIn'
import StaggerContainer from '../animations/StaggerContainer'
import StaggerItem from '../animations/StaggerItem'
import HorizontalScroller from '../common/HorizontalScroller'
import SectionHeading from '../common/SectionHeading'
import { education } from '../../data/education'

export default function EducationSection({ horizontal = false }) {
  const shouldReduceMotion = useReducedMotion()

  const [selectedCertificate, setSelectedCertificate] = useState(null)

  return (
    <section
      id="education"
      className="portfolio-section section-space"
      style={{ background: 'var(--surface)' }}
    >
      <div className="container-shell">

        <FadeIn>
          <SectionHeading
            eyebrow="Academic journey"
            title="Education & Learning"
          />
        </FadeIn>

        <HorizontalScroller enabled={horizontal} label="Education and learning">
          <StaggerContainer
            className={
              horizontal
                ? 'horizontal-scroll-track flex w-max min-w-full gap-6'
                : 'grid grid-cols-1 gap-7 md:grid-cols-2'
            }
            stagger={0.15}
          >
            {education.map((item) => (
              <StaggerItem
                key={`${item.school}-${item.degree}`}
                direction="up"
                distance={25}
                scale={0.96}
                className={
                  horizontal
                    ? 'horizontal-scroll-item w-[min(92vw,640px)] shrink-0 snap-start md:w-[min(70vw,640px)]'
                    : undefined
                }
              >
              <motion.article
                className="group h-full overflow-hidden rounded-[24px] border shadow-sm"
                style={{
                  background: '#1b2b21',
                  borderColor: 'rgba(255,255,255,0.1)',
                }}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : { y: -7, transition: { duration: 0.25 } }
                }
              >

                {/* Image */}
                <div className="relative aspect-[16/9] overflow-hidden bg-gray-200">
                  <img
                    src={item.image}
                    alt={item.school}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Status */}
                  <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-green-800 shadow-sm">
                    {item.status === 'current'
                      ? 'Currently Studying'
                      : 'Completed'}
                  </span>
                </div>

                {/* Content */}
                <div className="flex h-full flex-col p-6 sm:p-7">

                  {/* Category */}
                  <p
                    className="mb-3 text-xs font-bold tracking-[0.15em]"
                    style={{ color: '#a9c49e' }}
                  >
                    {item.category}
                  </p>

                  {/* School */}
                  <div className="flex items-start gap-3">
                    <div className="mt-1 rounded-lg bg-white/10 p-2">
                      {item.status === 'current' ? (
                        <GraduationCap size={20} color="#c3d9b8" />
                      ) : (
                        <CheckCircle2 size={20} color="#c3d9b8" />
                      )}
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-xl font-bold text-white">
                        {item.school}
                      </h3>

                      <p
                        className="mt-1 text-sm font-medium"
                        style={{ color: '#c3d9b8' }}
                      >
                        {item.degree}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mt-5 text-sm leading-7 text-gray-300">
                    {item.note}
                  </p>

                  {/* Tags */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full px-3 py-1.5 text-xs font-medium text-gray-200"
                        style={{ background: 'rgba(255,255,255,0.09)' }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Footer */}
                  <div
                    className="mt-7 border-t pt-5"
                    style={{ borderColor: 'rgba(255,255,255,0.13)' }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">

                      <div className="flex items-center gap-2 text-sm font-semibold text-white">
                        <GraduationCap size={19} />
                        <span>{item.period}</span>
                      </div>

                      {/* View Certificate */}
                      {item.certificate && (
                        <button
                          type="button"
                          onClick={() => setSelectedCertificate({
                            image: item.certificate,
                            title: item.degree,
                          })}
                          className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition-colors hover:bg-white/10"
                          style={{ color: '#c3d9b8' }}
                        >
                          <Eye size={17} />
                          View Certificate
                        </button>
                      )}

                    </div>
                  </div>

                </div>
              </motion.article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </HorizontalScroller>

        {/* Certificate Modal */}
        <AnimatePresence>
          {selectedCertificate && (
            <motion.div
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCertificate(null)}
            >
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={`${selectedCertificate.title} certificate`}
                className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.9, y: 25 }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: shouldReduceMotion ? 0.01 : 0.25 }}
                onClick={(e) => e.stopPropagation()}
              >

                {/* Modal Header */}
                <div className="flex items-center justify-between gap-3 border-b border-gray-200 px-5 py-4">

                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-green-50 p-2">
                      <Award size={21} className="text-green-700" />
                    </div>

                    <div>
                      <h3 className="font-bold text-gray-900">
                        Certificate
                      </h3>
                      <p className="text-xs text-gray-500">
                        {selectedCertificate.title}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedCertificate(null)}
                    className="rounded-full p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
                    aria-label="Close certificate"
                  >
                    <X size={22} />
                  </button>

                </div>

                {/* Certificate Image */}
                <div className="max-h-[75vh] overflow-auto bg-gray-100 p-3 sm:p-5">
                  <img
                    src={selectedCertificate.image}
                    alt={`${selectedCertificate.title} certificate`}
                    className="mx-auto h-auto w-full max-w-[794px] object-contain"
                    style={{ aspectRatio: '210 / 297' }}
                  />
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  )
}
