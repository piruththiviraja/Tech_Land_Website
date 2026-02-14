'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface TechItem {
  name: string
  description: string
  icon: string
}

interface TechLayer {
  title: string
  color: string
  direction: 'left' | 'right' | 'top' | 'bottom'
  technologies: TechItem[]
}

const techLayers: TechLayer[] = [
  {
    title: 'Frontend',
    color: '#3b82f6',
    direction: 'left',
    technologies: [
      { name: 'React', description: 'Built 50+ interactive dashboards', icon: '⚛️' },
      { name: 'Next.js', description: 'Optimized for sub-second page loads', icon: '▲' },
      { name: 'TypeScript', description: 'Zero runtime errors in production', icon: 'TS' },
    ]
  },
  {
    title: 'Backend',
    color: '#10b981',
    direction: 'right',
    technologies: [
      { name: 'Node.js', description: 'Handles 50k+ API requests daily', icon: '🟢' },
      { name: 'Python', description: 'Powers ML pipelines and analytics', icon: '🐍' },
      { name: 'GraphQL', description: 'Reduces over-fetching by 70%', icon: 'GQL' },
    ]
  },
  {
    title: 'Cloud',
    color: '#8b5cf6',
    direction: 'top',
    technologies: [
      { name: 'AWS', description: '99.99% uptime guaranteed', icon: '☁️' },
      { name: 'Docker', description: 'Containerized for consistency', icon: '🐳' },
      { name: 'Kubernetes', description: 'Auto-scales to demand', icon: 'K8s' },
    ]
  },
  {
    title: 'DevOps',
    color: '#f59e0b',
    direction: 'bottom',
    technologies: [
      { name: 'GitHub Actions', description: 'Automated CI/CD pipelines', icon: '🚀' },
      { name: 'Terraform', description: 'Infrastructure as code', icon: '🏗️' },
      { name: 'Datadog', description: 'Real-time monitoring and alerts', icon: '📊' },
    ]
  }
]

function TechLayerCard({ layer, index }: { layer: TechLayer; index: number }) {
  const [isVisible, setIsVisible] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(cardRef, { once: true, amount: 0.3 })

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => setIsVisible(true), index * 200)
      return () => clearTimeout(timer)
    }
  }, [isInView, index])

  const getInitialPosition = () => {
    switch (layer.direction) {
      case 'left': return { x: -100, y: 0 }
      case 'right': return { x: 100, y: 0 }
      case 'top': return { x: 0, y: -100 }
      case 'bottom': return { x: 0, y: 100 }
    }
  }

  const initial = getInitialPosition()

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, ...initial }}
      animate={isVisible ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="relative"
    >
      {/* Layer card */}
      <div 
        className="rounded-2xl border p-8 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02]"
        style={{ 
          borderColor: `${layer.color}40`,
          background: `linear-gradient(135deg, ${layer.color}10 0%, transparent 100%)`
        }}
      >
        {/* Title */}
        <h3 
          className="text-3xl font-display font-bold mb-6 flex items-center gap-3"
          style={{ color: layer.color }}
        >
          <motion.div
            animate={isVisible ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="h-3 w-3 rounded-full"
            style={{ background: layer.color, boxShadow: `0 0 20px ${layer.color}` }}
          />
          {layer.title}
        </h3>

        {/* Technologies */}
        <div className="space-y-4">
          {layer.technologies.map((tech, idx) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, x: -20 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + idx * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="flex items-start gap-4">
                <div 
                  className="flex h-12 w-12 items-center justify-center rounded-lg text-xl font-bold transition-transform group-hover:scale-110"
                  style={{ 
                    background: `${layer.color}20`,
                    color: layer.color,
                    border: `1px solid ${layer.color}40`
                  }}
                >
                  {tech.icon}
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-semibold mb-1">{tech.name}</h4>
                  <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                    {tech.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Glow effect */}
      <motion.div
        animate={isVisible ? { opacity: [0, 0.3, 0] } : {}}
        transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
        className="absolute inset-0 -z-10 rounded-2xl blur-3xl"
        style={{ background: layer.color }}
      />
    </motion.div>
  )
}

export default function TechStackSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  return (
    <section 
      ref={sectionRef}
      className="relative min-h-screen w-full bg-tech-dark py-20 px-6"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="h-full w-full"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, #00d4ff 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-display font-bold mb-4">
            Our <span className="glow-text text-tech-blue">Tech Stack</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Layered architecture built for performance, scalability, and reliability
          </p>
        </motion.div>

        {/* Tech layers grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {techLayers.map((layer, index) => (
            <TechLayerCard key={layer.title} layer={layer} index={index} />
          ))}
        </div>

        {/* Central connecting element */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.8 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:block pointer-events-none"
        >
          <div className="relative h-32 w-32">
            {/* Pulsing center dot */}
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="h-4 w-4 rounded-full bg-tech-blue glow-box" />
            </motion.div>

            {/* Connecting lines */}
            {[0, 90, 180, 270].map((rotation, i) => (
              <motion.div
                key={rotation}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 1 + i * 0.1 }}
                className="absolute top-1/2 left-1/2 h-16 w-px bg-gradient-to-t from-tech-blue to-transparent origin-bottom"
                style={{ transform: `translate(-50%, -100%) rotate(${rotation}deg)` }}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-tech-blue/5 blur-3xl" />
    </section>
  )
}
