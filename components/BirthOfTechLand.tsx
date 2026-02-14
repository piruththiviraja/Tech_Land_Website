'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

export default function BirthOfTechLand() {
  const [terminalLines, setTerminalLines] = useState<string[]>([])
  const [showLogo, setShowLogo] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            startTerminalAnimation()
            observer.disconnect()
          }
        })
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const startTerminalAnimation = () => {
    const lines = [
      '> Initializing Tech Land...',
      '> Loading core systems...',
      '> Building architecture...',
      '> Compiling innovation engine...',
      '> System ready.',
      '> Welcome to Tech Land.'
    ]

    let currentLine = 0
    const interval = setInterval(() => {
      if (currentLine < lines.length) {
        setTerminalLines(prev => [...prev, lines[currentLine]])
        currentLine++
      } else {
        clearInterval(interval)
        setTimeout(() => setShowLogo(true), 500)
      }
    }, 400)

    return () => clearInterval(interval)
  }

  return (
    <section 
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-tech-dark flex items-center justify-center py-20"
    >
      {/* Animated background code */}
      <div className="absolute inset-0 opacity-5">
        <pre className="text-tech-blue text-xs leading-relaxed overflow-hidden h-full">
{`function buildSystem() {
  const architecture = new SystemDesign();
  const components = [
    'authentication',
    'database',
    'api',
    'frontend',
    'deployment'
  ];
  
  components.forEach(component => {
    architecture.integrate(component);
  });
  
  return architecture.deploy();
}

class TechLand {
  constructor() {
    this.vision = 'clarity';
    this.mission = 'build';
    this.execute();
  }
}`}
        </pre>
      </div>

      <div className="relative z-10 max-w-4xl px-6">
        {/* Terminal Window */}
        <div className="rounded-lg border border-tech-blue/20 bg-black/80 p-8 shadow-2xl backdrop-blur-sm">
          <div className="mb-6 flex gap-2">
            <div className="h-3 w-3 rounded-full bg-red-500" />
            <div className="h-3 w-3 rounded-full bg-yellow-500" />
            <div className="h-3 w-3 rounded-full bg-green-500" />
          </div>

          <div className="font-mono text-sm md:text-base">
            {terminalLines.map((line, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="mb-2 text-tech-blue"
              >
                {line}
                {index === terminalLines.length - 1 && (
                  <span className="cursor-blink ml-1 inline-block h-4 w-2 bg-tech-blue" />
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Logo Formation */}
        {showLogo && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="mt-16 text-center"
          >
            <div className="relative inline-block">
              <h2 className="font-display text-6xl font-black tracking-wider md:text-8xl glow-text">
                TECH LAND
              </h2>
              
              {/* Particle effects around logo */}
              <div className="absolute -top-4 -left-4 h-2 w-2 rounded-full bg-tech-blue animate-ping" />
              <div className="absolute -top-2 -right-6 h-3 w-3 rounded-full bg-tech-purple animate-ping" style={{ animationDelay: '0.3s' }} />
              <div className="absolute -bottom-4 left-1/4 h-2 w-2 rounded-full bg-tech-pink animate-ping" style={{ animationDelay: '0.6s' }} />
              <div className="absolute -bottom-2 right-1/4 h-3 w-3 rounded-full bg-tech-blue animate-ping" style={{ animationDelay: '0.9s' }} />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-6 text-xl text-gray-400"
            >
              Where innovation meets infrastructure
            </motion.p>
          </motion.div>
        )}
      </div>

      {/* Glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-tech-blue/10 blur-3xl" />
    </section>
  )
}
