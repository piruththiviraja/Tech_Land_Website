'use client'

import { useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface TimelineStep {
  id: number
  title: string
  description: string
  icon: string
  details: string[]
}

const steps: TimelineStep[] = [
  {
    id: 1,
    title: 'Idea',
    description: 'Your vision becomes our blueprint',
    icon: '💡',
    details: [
      'Stakeholder interviews',
      'Market analysis',
      'Technical feasibility study',
      'Requirements documentation'
    ]
  },
  {
    id: 2,
    title: 'Design',
    description: 'Wireframes to high-fidelity prototypes',
    icon: '🎨',
    details: [
      'User flow mapping',
      'UI/UX design system',
      'Interactive prototypes',
      'Design review cycles'
    ]
  },
  {
    id: 3,
    title: 'Develop',
    description: 'Code that scales from day one',
    icon: '⚙️',
    details: [
      'Agile sprints',
      'Test-driven development',
      'Code reviews',
      'Performance optimization'
    ]
  },
  {
    id: 4,
    title: 'Deploy',
    description: 'Ship with confidence and zero downtime',
    icon: '🚀',
    details: [
      'Staging environment testing',
      'Blue-green deployment',
      'Load balancing setup',
      'SSL and security hardening'
    ]
  },
  {
    id: 5,
    title: 'Scale',
    description: 'Grow without growing pains',
    icon: '📈',
    details: [
      'Auto-scaling infrastructure',
      'Database optimization',
      'CDN integration',
      'Continuous monitoring'
    ]
  }
]

function TimelineCard({ step, index }: { step: TimelineStep; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(cardRef, { once: true, amount: 0.5 })

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="flex-shrink-0 w-80 md:w-96"
    >
      <div className="relative h-full p-8 rounded-2xl border border-tech-blue/20 bg-gradient-to-br from-tech-dark to-tech-darker backdrop-blur-sm hover:border-tech-blue/50 transition-all duration-300 group">
        {/* Step number */}
        <div className="absolute -top-4 -left-4 h-12 w-12 rounded-full bg-tech-blue flex items-center justify-center font-display font-bold text-xl glow-box">
          {step.id}
        </div>

        {/* Icon */}
        <motion.div
          animate={isInView ? { 
            rotate: [0, 10, -10, 0],
            scale: [1, 1.1, 1]
          } : {}}
          transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
          className="text-6xl mb-6 group-hover:scale-110 transition-transform"
        >
          {step.icon}
        </motion.div>

        {/* Title */}
        <h3 className="text-3xl font-display font-bold mb-3 text-tech-blue">
          {step.title}
        </h3>

        {/* Description */}
        <p className="text-gray-400 mb-6">
          {step.description}
        </p>

        {/* Details list */}
        <ul className="space-y-2">
          {step.details.map((detail, idx) => (
            <motion.li
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.5 + index * 0.1 + idx * 0.05 }}
              className="flex items-center gap-2 text-sm text-gray-500"
            >
              <div className="h-1.5 w-1.5 rounded-full bg-tech-blue" />
              {detail}
            </motion.li>
          ))}
        </ul>

        {/* Hover glow */}
        <div className="absolute inset-0 -z-10 rounded-2xl bg-tech-blue/0 group-hover:bg-tech-blue/5 transition-all duration-300 blur-xl" />
      </div>
    </motion.div>
  )
}

export default function BuildTimelineSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!scrollRef.current || typeof window === 'undefined') return

    // Horizontal scroll animation
    const scrollWidth = scrollRef.current.scrollWidth - window.innerWidth

    gsap.to(scrollRef.current, {
      x: -scrollWidth,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: () => `+=${scrollWidth}`,
        scrub: 1,
        pin: true,
        anticipatePin: 1,
      }
    })

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  return (
    <section 
      ref={containerRef}
      className="relative w-full overflow-hidden bg-tech-darker py-20"
    >
      {/* Background grid */}
      <div className="absolute inset-0 grid-overlay opacity-20" />

      <div className="relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 px-6"
        >
          <h2 className="text-5xl md:text-6xl font-display font-bold mb-4">
            How We <span className="glow-text text-tech-blue">Build</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            A proven methodology refined across 100+ successful projects
          </p>
        </motion.div>

        {/* Horizontal scrolling timeline */}
        <div 
          ref={scrollRef}
          className="flex gap-8 px-6 md:px-12"
          style={{ width: 'fit-content' }}
        >
          {steps.map((step, index) => (
            <div key={step.id} className="relative">
              <TimelineCard step={step} index={index} />
              
              {/* Connecting arrow */}
              {index < steps.length - 1 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  className="absolute top-1/2 -right-8 -translate-y-1/2 hidden md:block"
                >
                  <div className="text-4xl text-tech-blue/50">→</div>
                </motion.div>
              )}
            </div>
          ))}
        </div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="text-center mt-12 px-6"
        >
          <p className="text-sm text-gray-500 flex items-center justify-center gap-2">
            <span className="hidden md:inline">Scroll to explore our process</span>
            <motion.span
              animate={{ x: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-tech-blue"
            >
              →
            </motion.span>
          </p>
        </motion.div>
      </div>

      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-tech-purple/10 blur-3xl" />
      <div className="absolute top-1/2 right-1/4 translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-tech-blue/10 blur-3xl" />
    </section>
  )
}
