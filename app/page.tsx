'use client'

import dynamic from 'next/dynamic'
import { useEffect } from 'react'

// Dynamic imports for heavy animation components to optimize loading
const HeroSection = dynamic(() => import('@/components/HeroSection'), {
  ssr: false,
})

const BirthOfTechLand = dynamic(() => import('@/components/BirthOfTechLand'), {
  ssr: false,
})

const ProjectsSection = dynamic(() => import('@/components/ProjectsSection'), {
  ssr: false,
})

const TechStackSection = dynamic(() => import('@/components/TechStackSection'), {
  ssr: false,
})

const BuildTimelineSection = dynamic(() => import('@/components/BuildTimelineSection'), {
  ssr: false,
})

const FinalCTASection = dynamic(() => import('@/components/FinalCTASection'), {
  ssr: false,
})

export default function HomePage() {
  useEffect(() => {
    // Smooth scroll behavior
    const handleScroll = () => {
      const sections = document.querySelectorAll('section')
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect()
        if (rect.top < window.innerHeight * 0.75 && rect.bottom > 0) {
          section.classList.add('visible')
        }
      })
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll() // Initial check

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <main className="relative w-full overflow-x-hidden">
      {/* Fixed navigation (minimal) */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between backdrop-blur-sm bg-tech-darker/50 border-b border-white/5">
        <div className="font-display text-xl font-bold tracking-wider">
          <span className="text-tech-blue">TECH</span>
          <span className="text-white"> LAND</span>
        </div>
        <button className="px-6 py-2 rounded-full border border-tech-blue/50 text-sm font-semibold text-tech-blue hover:bg-tech-blue/10 transition-all">
          Contact
        </button>
      </nav>

      {/* Story sections */}
      <HeroSection />
      <BirthOfTechLand />
      <ProjectsSection />
      <TechStackSection />
      <BuildTimelineSection />
      <FinalCTASection />

      {/* Footer */}
      <footer className="relative bg-black py-12 px-6 border-t border-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="font-display text-lg font-bold mb-4">
                <span className="text-tech-blue">TECH</span>
                <span className="text-white"> LAND</span>
              </div>
              <p className="text-gray-500 text-sm">
                Building clarity in digital chaos since 2020.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-gray-300">Services</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-tech-blue transition-colors">Architecture</a></li>
                <li><a href="#" className="hover:text-tech-blue transition-colors">Development</a></li>
                <li><a href="#" className="hover:text-tech-blue transition-colors">DevOps</a></li>
                <li><a href="#" className="hover:text-tech-blue transition-colors">Consulting</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-gray-300">Company</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-tech-blue transition-colors">About</a></li>
                <li><a href="#" className="hover:text-tech-blue transition-colors">Case Studies</a></li>
                <li><a href="#" className="hover:text-tech-blue transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-tech-blue transition-colors">Blog</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-gray-300">Connect</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-tech-blue transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-tech-blue transition-colors">LinkedIn</a></li>
                <li><a href="#" className="hover:text-tech-blue transition-colors">GitHub</a></li>
                <li><a href="#" className="hover:text-tech-blue transition-colors">Discord</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-600">
            <p>© 2026 Tech Land. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-tech-blue transition-colors">Privacy</a>
              <a href="#" className="hover:text-tech-blue transition-colors">Terms</a>
              <a href="#" className="hover:text-tech-blue transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
