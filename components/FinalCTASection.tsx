'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export default function FinalCTASection() {
  const [isHovering, setIsHovering] = useState(false)

  return (
    <section className="relative min-h-screen w-full bg-tech-darker flex items-center justify-center px-6 py-20 overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-1 w-1 rounded-full bg-tech-blue"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl text-center">
        {/* Main headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-display font-bold mb-6 leading-tight"
        >
          Your idea deserves{' '}
          <span className="relative inline-block">
            <span className="glow-text text-tech-blue">architecture</span>
            <motion.div
              className="absolute -bottom-2 left-0 h-1 bg-tech-blue"
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
          </span>
        </motion.h2>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto"
        >
          We transform visions into scalable systems. Let's build something extraordinary together.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <button
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
            className="group relative inline-flex items-center gap-3 px-12 py-6 text-lg font-display font-bold tracking-wider overflow-hidden rounded-full transition-all duration-300 hover:scale-105"
          >
            {/* Button background */}
            <div className="absolute inset-0 bg-gradient-to-r from-tech-blue to-tech-purple" />
            
            {/* Ripple effect on hover */}
            <motion.div
              className="absolute inset-0 bg-white"
              initial={{ scale: 0, opacity: 0.5 }}
              animate={isHovering ? { scale: 2, opacity: 0 } : { scale: 0, opacity: 0.5 }}
              transition={{ duration: 0.6 }}
            />

            {/* Button content */}
            <span className="relative z-10 text-white">Build With Tech Land</span>
            <motion.span
              className="relative z-10 text-white text-2xl"
              animate={isHovering ? { x: 5 } : { x: 0 }}
              transition={{ duration: 0.3 }}
            >
              →
            </motion.span>

            {/* Glow effect */}
            <div className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-tech-blue to-tech-purple blur-2xl opacity-0 group-hover:opacity-75 transition-opacity duration-300" />
          </button>

          {/* Floating elements around button */}
          {isHovering && (
            <>
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute h-2 w-2 rounded-full bg-tech-blue"
                  style={{
                    left: '50%',
                    top: '50%',
                  }}
                  initial={{ x: 0, y: 0, opacity: 1 }}
                  animate={{
                    x: Math.cos((i * Math.PI * 2) / 8) * 100,
                    y: Math.sin((i * Math.PI * 2) / 8) * 100,
                    opacity: 0,
                  }}
                  transition={{ duration: 0.8 }}
                />
              ))}
            </>
          )}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 grid grid-cols-3 gap-8 max-w-3xl mx-auto"
        >
          {[
            { value: '100+', label: 'Projects Shipped' },
            { value: '99.9%', label: 'Uptime SLA' },
            { value: '24/7', label: 'Support' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-display font-bold text-tech-blue mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-gray-500 uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Contact info */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 pt-12 border-t border-gray-800"
        >
          <p className="text-gray-500 text-sm mb-4">
            Trusted by startups and enterprises worldwide
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-gray-600 text-sm">
            <a href="mailto:hello@techland.dev" className="hover:text-tech-blue transition-colors">
              hello@techland.dev
            </a>
            <span>•</span>
            <a href="#" className="hover:text-tech-blue transition-colors">
              Schedule a call
            </a>
            <span>•</span>
            <a href="#" className="hover:text-tech-blue transition-colors">
              View case studies
            </a>
          </div>
        </motion.div>
      </div>

      {/* Massive ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-tech-blue/5 blur-3xl" />
      
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-overlay opacity-10" />
    </section>
  )
}
