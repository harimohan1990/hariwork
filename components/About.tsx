'use client'

import { useEffect, useState } from 'react'
import { Code2, Zap, Target, Users, Layers, Network } from 'lucide-react'

export default function About() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const values = [
    {
      icon: Layers,
      title: 'System Architecture',
      description:
        'Designing scalable, distributed systems with microservices, event-driven architectures, and cloud-native patterns',
    },
    {
      icon: Network,
      title: 'Enterprise Solutions',
      description:
        'Architecting enterprise-grade applications with high availability, fault tolerance, and scalability',
    },
    {
      icon: Code2,
      title: 'Clean Architecture',
      description:
        'Building maintainable systems following SOLID principles, domain-driven design, and architectural patterns',
    },
    {
      icon: Zap,
      title: 'Performance & Scale',
      description:
        'Optimizing systems for performance, throughput, and scalability across distributed architectures',
    },
  ]

  return (
    <section
      id="about"
      className="py-20 md:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto mb-8"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start mb-16">
          <div
            className={`space-y-4 sm:space-y-6 transition-all duration-1000 delay-200 ${
              mounted ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
              Software Architect with{' '}
              <span className="font-semibold text-primary-600">6.8+ years</span>{' '}
              of experience designing and building enterprise-scale systems. I specialize in
              system architecture, distributed systems design, and AI/ML infrastructure,
              with expertise in React, Next.js, TypeScript, Python (FastAPI), and cloud
              platforms (AWS). My focus is on creating scalable, maintainable architectures
              that solve complex business challenges.
            </p>
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
              I architect end-to-end solutions from frontend applications to backend
              microservices and AI-powered systems. My experience includes designing
              distributed systems, integrating LLMs (Claude, LLaMA) via LiteLLM,
              architecting agent-style workflows, and building scalable ML infrastructure
              that handles production workloads reliably.
            </p>
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
              As an architect, I focus on system design, scalability patterns, and
              technical leadership. I translate complex business requirements into
              robust architectural solutions, ensuring systems are maintainable, performant,
              and aligned with long-term business goals. I lead technical decisions and
              mentor teams to deliver high-quality, production-ready systems.
            </p>
          </div>

          <div
            className={`grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 transition-all duration-1000 delay-400 ${
              mounted ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <div
                  key={index}
                  className="p-4 sm:p-6 bg-gradient-to-br from-primary-50 to-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2"
                >
                  <Icon className="w-8 h-8 sm:w-10 sm:h-10 text-primary-600 mb-3 sm:mb-4" />
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 text-xs sm:text-sm">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>

        <div
          className={`bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 md:p-12 text-white transition-all duration-1000 delay-600 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-6 text-center">
            What Drives Me
          </h3>
          <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="w-2 h-2 bg-white rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-base sm:text-lg">Designing scalable system architectures and distributed systems</p>
            </div>
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="w-2 h-2 bg-white rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-base sm:text-lg">Architecting enterprise-grade solutions with cloud-native patterns</p>
            </div>
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="w-2 h-2 bg-white rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-base sm:text-lg">Leading technical decisions and mentoring engineering teams</p>
            </div>
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="w-2 h-2 bg-white rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-base sm:text-lg">Building AI/ML infrastructure and intelligent systems</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
