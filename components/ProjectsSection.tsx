'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface ProjectData {
  id: number
  title: string
  description: string
  stats: {
    label: string
    value: string
    unit: string
  }[]
  bgColor: string
  accentColor: string
}

const projects: ProjectData[] = [
  {
    id: 1,
    title: 'HealthSync Platform',
    description: 'Real-time patient monitoring system serving 50+ hospitals',
    stats: [
      { label: 'Build Time', value: '14', unit: 'days' },
      { label: 'Active Users', value: '10000', unit: '+' },
      { label: 'Uptime', value: '99.9', unit: '%' }
    ],
    bgColor: '#0f172a',
    accentColor: '#3b82f6'
  },
  {
    id: 2,
    title: 'FinanceFlow API',
    description: 'High-performance transaction processing infrastructure',
    stats: [
      { label: 'Requests Daily', value: '5000000', unit: '' },
      { label: 'Response Time', value: '45', unit: 'ms' },
      { label: 'Data Security', value: '256', unit: '-bit' }
    ],
    bgColor: '#1e1b4b',
    accentColor: '#8b5cf6'
  }
]

function CountUpAnimation({ value, unit }: { value: string; unit: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return

    const target = parseInt(value.replace(/[^0-9.]/g, ''))
    const duration = 2000
    const steps = 60
    const stepValue = target / steps
    let current = 0

    const timer = setInterval(() => {
      current += stepValue
      if (current >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [isInView, value])

  return (
    <span ref={ref}>
      {count.toLocaleString()}{unit}
    </span>
  )
}

function ProjectCard({ project, index }: { project: ProjectData; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(cardRef, { once: true, amount: 0.3 })

  useEffect(() => {
    if (!cardRef.current) return

    gsap.fromTo(
      cardRef.current,
      {
        opacity: 0,
        x: index % 2 === 0 ? -100 : 100,
      },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    )
  }, [index])

  return (
    <div 
      ref={cardRef}
      className="min-h-screen flex items-center justify-center px-6 py-20"
      style={{ 
        background: `linear-gradient(135deg, ${project.bgColor} 0%, ${project.accentColor}15 100%)`
      }}
    >
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">
        {/* Project Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="inline-block mb-4 px-4 py-1 rounded-full text-xs font-semibold tracking-wider"
            style={{ 
              background: `${project.accentColor}20`,
              color: project.accentColor,
              border: `1px solid ${project.accentColor}40`
            }}
          >
            PROJECT {project.id.toString().padStart(2, '0')}
          </div>

          <h3 className="text-4xl md:text-5xl font-display font-bold mb-4"
            style={{ color: project.accentColor }}
          >
            {project.title}
          </h3>

          <p className="text-xl text-gray-400 mb-8">
            {project.description}
          </p>

          {/* Stats */}
          <div className="space-y-6">
            {project.stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 + idx * 0.1 }}
                className="flex items-baseline gap-4"
              >
                <div className="text-4xl md:text-5xl font-display font-bold"
                  style={{ color: project.accentColor }}
                >
                  <CountUpAnimation value={stat.value} unit={stat.unit} />
                </div>
                <div className="text-gray-400 text-sm uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Mockup/Visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative"
        >
          {/* Simulated UI Dashboard */}
          <div className="relative rounded-2xl border p-6 backdrop-blur-sm"
            style={{ 
              borderColor: `${project.accentColor}40`,
              background: `${project.bgColor}cc`
            }}
          >
            {/* Dashboard header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex gap-2">
                <div className="h-3 w-3 rounded-full bg-red-500" />
                <div className="h-3 w-3 rounded-full bg-yellow-500" />
                <div className="h-3 w-3 rounded-full bg-green-500" />
              </div>
              <div className="text-xs text-gray-500 font-mono">LIVE</div>
            </div>

            {/* Animated graph */}
            <div className="space-y-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="h-2 rounded-full bg-gray-800 flex-1 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${Math.random() * 60 + 40}%` } : {}}
                      transition={{ duration: 1, delay: 0.6 + i * 0.1 }}
                      className="h-full rounded-full"
                      style={{ background: project.accentColor }}
                    />
                  </div>
                  <span className="text-xs text-gray-500 font-mono w-12">
                    {Math.floor(Math.random() * 100)}%
                  </span>
                </div>
              ))}
            </div>

            {/* Simulated API calls */}
            <div className="mt-6 space-y-2">
              {['GET /api/data', 'POST /api/sync', 'PUT /api/update'].map((call, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 1 + i * 0.1 }}
                  className="flex items-center justify-between text-xs font-mono p-2 rounded"
                  style={{ background: `${project.accentColor}10` }}
                >
                  <span className="text-gray-400">{call}</span>
                  <span className="text-green-400">200 OK</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Glow effect */}
          <div 
            className="absolute inset-0 -z-10 rounded-2xl blur-3xl opacity-30"
            style={{ background: project.accentColor }}
          />
        </motion.div>
      </div>
    </div>
  )
}

export default function ProjectsSection() {
  return (
    <section className="relative w-full">
      {projects.map((project, index) => (
        <ProjectCard key={project.id} project={project} index={index} />
      ))}
    </section>
  )
}
