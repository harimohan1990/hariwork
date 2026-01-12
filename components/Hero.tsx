'use client'

import { useEffect, useState } from 'react'
import { ArrowDown, Code, Brain, Server } from 'lucide-react'
import Link from 'next/link'

export default function Hero() {
  const [mounted, setMounted] = useState(false)
  const [animationsReady, setAnimationsReady] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Delay background animations to improve LCP
    const timer = setTimeout(() => setAnimationsReady(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-primary-50 pt-20"
    >
      {/* Animated background elements - delayed for LCP */}
      {animationsReady && (
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-48 h-48 md:w-72 md:h-72 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 md:opacity-30 animate-blob"></div>
          <div className="absolute top-40 right-10 w-48 h-48 md:w-72 md:h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 md:opacity-30 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-1/2 w-48 h-48 md:w-72 md:h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 md:opacity-30 animate-blob animation-delay-4000"></div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="text-center space-y-8">
          <div className="space-y-4 px-4">
            {/* Critical LCP content - render immediately without opacity transition */}
            <h1 className="hero-title text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
              <span className="block">Hari Mohan</span>
              <span className="block text-primary-600 mt-2 text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
                Software Architect
              </span>
            </h1>
            <div 
              className={`flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4 text-base sm:text-lg md:text-xl lg:text-2xl text-gray-700 transition-opacity duration-500 ${
                mounted ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <span className="flex items-center gap-2">
                <Code className="w-5 h-5 sm:w-6 sm:h-6 text-primary-600" />
                <span className="whitespace-nowrap">React | Next.js</span>
              </span>
              <span className="hidden sm:inline text-gray-400">•</span>
              <span className="flex items-center gap-2">
                <Server className="w-5 h-5 sm:w-6 sm:h-6 text-primary-600" />
                <span className="whitespace-nowrap">TypeScript | Python</span>
              </span>
              <span className="hidden sm:inline text-gray-400">•</span>
              <span className="flex items-center gap-2">
                <Brain className="w-5 h-5 sm:w-6 sm:h-6 text-primary-600" />
                <span className="whitespace-nowrap">AI | ML</span>
              </span>
            </div>
            <p 
              className={`text-lg sm:text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mt-4 sm:mt-6 px-4 transition-opacity duration-500 delay-100 ${
                mounted ? 'opacity-100' : 'opacity-0'
              }`}
            >
              Empowering{' '}
              <span className="font-bold text-primary-600">28K+ Developers</span>{' '}
              Worldwide 🌍
            </p>
            <p 
              className={`text-base sm:text-lg text-gray-500 max-w-2xl mx-auto px-4 transition-opacity duration-500 delay-200 ${
                mounted ? 'opacity-100' : 'opacity-0'
              }`}
            >
              Enterprise Solutions Architect | AI/ML Systems Designer | Full-Stack Engineering Leader
            </p>
          </div>

          <div 
            className={`flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center pt-6 sm:pt-8 px-4 transition-opacity duration-500 delay-300 ${
              mounted ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Link
              href="#contact"
              className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-primary-600 text-white rounded-lg font-semibold text-base sm:text-lg hover:bg-primary-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl text-center"
            >
              Get In Touch
            </Link>
            <Link
              href="#services"
              className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-white text-primary-600 border-2 border-primary-600 rounded-lg font-semibold text-base sm:text-lg hover:bg-primary-50 transition-all duration-300 transform hover:scale-105 text-center"
            >
              Our Services
            </Link>
          </div>

          <div 
            className={`pt-12 transition-opacity duration-500 delay-400 ${
              mounted ? 'opacity-100 animate-bounce' : 'opacity-0'
            }`}
          >
            <a href="#about" className="inline-block">
              <ArrowDown className="w-8 h-8 text-primary-600" />
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  )
}
