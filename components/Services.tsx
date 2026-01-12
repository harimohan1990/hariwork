'use client'

import { useEffect, useState } from 'react'
import {
  Code,
  Server,
  Brain,
  Zap,
  Shield,
  Smartphone,
  Database,
  Cloud,
  Sparkles,
  Bot,
  Terminal,
  Layers,
} from 'lucide-react'

export default function Services() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const services = [
    {
      icon: Layers,
      title: 'System Design & Architecture',
      description:
        'Design scalable, distributed systems and enterprise architectures. Create technical specifications, architecture diagrams, and lead system design decisions for high-scale applications.',
      features: [
        'Microservices & Distributed Systems',
        'Scalability & Performance Design',
        'Cloud Architecture (AWS, Azure, GCP)',
        'Database Design & Data Modeling',
        'System Design Patterns (CQRS, Event Sourcing)',
        'Architecture Documentation & Reviews',
      ],
      color: 'from-slate-500 to-gray-700',
    },
    {
      icon: Sparkles,
      title: 'Generative AI',
      description:
        'Build powerful generative AI applications using advanced LLMs, prompt engineering, and content generation. Create intelligent systems that generate text, code, images, and more.',
      features: [
        'LLM-Powered Content Generation',
        'Prompt Engineering & Optimization',
        'Text-to-Code Generation',
        'Creative Content Creation',
        'Fine-tuning & Custom Models',
        'Multi-modal AI Integration',
      ],
      color: 'from-pink-500 to-rose-600',
    },
    {
      icon: Bot,
      title: 'Agentic AI',
      description:
        'Design and deploy autonomous AI agents that can reason, plan, and execute complex tasks. Build intelligent systems with multi-agent collaboration and decision-making capabilities.',
      features: [
        'Autonomous AI Agents',
        'Multi-Agent Systems',
        'Task Planning & Execution',
        'AutoGen-Style Workflows',
        'Agent Collaboration',
        'Decision-Making Systems',
      ],
      color: 'from-indigo-500 to-purple-600',
    },
    {
      icon: Terminal,
      title: 'Vibe Coding',
      description:
        'AI-powered coding assistance and development tools that understand context and intent. Enhance developer productivity with intelligent code generation, refactoring, and suggestions.',
      features: [
        'AI Code Generation',
        'Context-Aware Suggestions',
        'Intelligent Refactoring',
        'Code Review Automation',
        'Natural Language to Code',
        'Developer Productivity Tools',
      ],
      color: 'from-cyan-500 to-blue-600',
    },
    {
      icon: Code,
      title: 'Frontend Development',
      description:
        'Modern, responsive web applications using React, Next.js, TypeScript, and Tailwind CSS. Performance-optimized with code-splitting, lazy loading, and SSR/ISR.',
      features: [
        'React.js & Next.js',
        'TypeScript & JavaScript',
        'Tailwind CSS & Styled Components',
        'Performance Optimization',
        'Responsive Design',
        'Accessibility (WCAG)',
      ],
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Server,
      title: 'Backend Development',
      description:
        'Scalable APIs and serverless architectures using Python (FastAPI), Node.js, and AWS. Clean, efficient backend systems with proper caching and monitoring.',
      features: [
        'Python (FastAPI)',
        'RESTful APIs',
        'AWS Lambda & EC2',
        'Database Design',
        'CI/CD Pipelines',
        'API Gateway',
      ],
      color: 'from-green-500 to-green-600',
    },
    {
      icon: Brain,
      title: 'AI & ML Solutions',
      description:
        'LLM-powered applications, agent-style workflows, and AI integrations. Built with Claude, LLaMA via LiteLLM, LangChain, and custom ML models.',
      features: [
        'LLM Integration (Claude, LLaMA)',
        'LangChain & Retrieval Systems',
        'Agent-Style Workflows',
        'Multi-step Reasoning',
        'Cost-Aware Inference',
        'ML Model Deployment',
      ],
      color: 'from-purple-500 to-purple-600',
    },
  ]

  const additionalServices = [
    {
      icon: Zap,
      title: 'Performance Optimization',
      description: 'Code-splitting, lazy loading, bundle optimization',
    },
    {
      icon: Shield,
      title: 'Testing & Quality',
      description: 'Jest, React Testing Library, Playwright',
    },
    {
      icon: Smartphone,
      title: 'Mobile-First Design',
      description: 'Responsive and adaptive UI/UX',
    },
    {
      icon: Database,
      title: 'Database Solutions',
      description: 'Design and optimization of data architectures',
    },
    {
      icon: Cloud,
      title: 'Cloud Deployment',
      description: 'AWS, Docker, CI/CD with GitHub Actions',
    },
  ]

  return (
    <section
      id="services"
      className="py-20 md:py-32 bg-gradient-to-br from-gray-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive software solutions from frontend to backend, powered
            by AI
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className={`bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden group ${
                  mounted
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-10'
                }`}
                style={{
                  transitionDelay: `${index * 200}ms`,
                }}
              >
                <div
                  className={`h-2 bg-gradient-to-r ${service.color}`}
                ></div>
                <div className="p-6 sm:p-8">
                  <div
                    className={`w-12 h-12 sm:w-16 sm:h-16 rounded-xl bg-gradient-to-r ${service.color} flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
                    {service.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-gray-700"
                      >
                        <span className="text-primary-600 mt-0.5 sm:mt-1 flex-shrink-0">✓</span>
                        <span className="text-xs sm:text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
        </div>

        <div
          className={`transition-all duration-1000 delay-600 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-8">
            Additional Capabilities
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
            {additionalServices.map((service, index) => {
              const Icon = service.icon
              return (
                <div
                  key={index}
                  className="bg-white p-4 sm:p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 text-center"
                >
                  <Icon className="w-8 h-8 sm:w-10 sm:h-10 text-primary-600 mx-auto mb-3 sm:mb-4" />
                  <h4 className="font-semibold text-gray-900 mb-2 text-xs sm:text-sm">
                    {service.title}
                  </h4>
                  <p className="text-xs text-gray-600 leading-tight">{service.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
