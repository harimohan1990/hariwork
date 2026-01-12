'use client'

import { useEffect, useState } from 'react'
import {
  Layers,
  Network,
  Boxes,
  GitBranch,
  Database,
  Cloud,
  Cpu,
  Shield,
  Zap,
  GitMerge,
} from 'lucide-react'

export default function SystemDesign() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const architecturePatterns = [
    {
      icon: Layers,
      title: 'Microservices Architecture',
      description:
        'Design and implement scalable microservices architectures with service decomposition, API gateways, and inter-service communication patterns.',
      details: [
        'Service decomposition & domain boundaries',
        'API Gateway & Service Mesh',
        'Event-driven communication',
        'Distributed tracing & monitoring',
        'Container orchestration (Kubernetes)',
        'Service discovery & load balancing',
      ],
      color: 'from-blue-500 to-cyan-600',
    },
    {
      icon: Network,
      title: 'Distributed Systems',
      description:
        'Architect distributed systems with high availability, fault tolerance, and consistency guarantees. Design for scale and resilience.',
      details: [
        'Consistency models (ACID, BASE)',
        'Distributed consensus (Raft, Paxos)',
        'Replication & sharding strategies',
        'CAP theorem considerations',
        'Eventual consistency patterns',
        'Distributed caching (Redis, Memcached)',
      ],
      color: 'from-purple-500 to-pink-600',
    },
    {
      icon: Boxes,
      title: 'System Design Patterns',
      description:
        'Apply proven architectural patterns including CQRS, Event Sourcing, Saga, and Circuit Breaker for robust system design.',
      details: [
        'CQRS (Command Query Responsibility Segregation)',
        'Event Sourcing & Event-Driven Architecture',
        'Saga Pattern for distributed transactions',
        'Circuit Breaker & Bulkhead patterns',
        'API Gateway & Backend for Frontend (BFF)',
        'Strangler Fig pattern for migrations',
      ],
      color: 'from-green-500 to-emerald-600',
    },
    {
      icon: Database,
      title: 'Data Architecture',
      description:
        'Design scalable data architectures with proper database selection, caching strategies, and data modeling for performance.',
      details: [
        'Database selection (SQL vs NoSQL)',
        'Data modeling & normalization',
        'Caching strategies (CDN, Redis)',
        'Read replicas & sharding',
        'Data pipeline architecture',
        'Data warehousing & analytics',
      ],
      color: 'from-orange-500 to-red-600',
    },
    {
      icon: Cloud,
      title: 'Cloud Architecture',
      description:
        'Design cloud-native architectures leveraging AWS, Azure, or GCP services for scalability, reliability, and cost optimization.',
      details: [
        'Cloud-native design patterns',
        'Serverless architecture (Lambda, Functions)',
        'Auto-scaling & load balancing',
        'Multi-region deployment',
        'Infrastructure as Code (Terraform, CDK)',
        'Cost optimization strategies',
      ],
      color: 'from-indigo-500 to-blue-600',
    },
    {
      icon: Cpu,
      title: 'Performance & Scalability',
      description:
        'Design systems for high performance and scalability with proper caching, CDN, database optimization, and horizontal scaling.',
      details: [
        'Horizontal vs vertical scaling',
        'Caching strategies (multi-layer)',
        'CDN & edge computing',
        'Database query optimization',
        'Async processing & message queues',
        'Load testing & capacity planning',
      ],
      color: 'from-yellow-500 to-orange-600',
    },
  ]

  const designPrinciples = [
    {
      icon: Shield,
      title: 'Reliability & Fault Tolerance',
      description: 'Design systems that gracefully handle failures with redundancy, health checks, and automatic recovery.',
    },
    {
      icon: Zap,
      title: 'Performance & Latency',
      description: 'Optimize for low latency and high throughput with efficient algorithms, caching, and parallel processing.',
    },
    {
      icon: GitMerge,
      title: 'Scalability',
      description: 'Design systems that scale horizontally and vertically to handle growing loads and user bases.',
    },
    {
      icon: GitBranch,
      title: 'Maintainability',
      description: 'Create maintainable systems with clean architecture, modular design, and comprehensive documentation.',
    },
  ]

  return (
    <section
      id="system-design"
      className="py-20 md:py-32 bg-gradient-to-br from-white to-gray-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            System Design & Architecture
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Designing scalable, reliable, and maintainable systems using proven
            architectural patterns and best practices
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16">
          {architecturePatterns.map((pattern, index) => {
            const Icon = pattern.icon
            return (
              <div
                key={index}
                className={`bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden group ${
                  mounted
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-10'
                }`}
                style={{
                  transitionDelay: `${index * 150}ms`,
                }}
              >
                <div
                  className={`h-2 bg-gradient-to-r ${pattern.color}`}
                ></div>
                <div className="p-6 sm:p-8">
                  <div
                    className={`w-12 h-12 sm:w-16 sm:h-16 rounded-xl bg-gradient-to-r ${pattern.color} flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
                    {pattern.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 leading-relaxed">
                    {pattern.description}
                  </p>
                  <ul className="space-y-2">
                    {pattern.details.map((detail, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-gray-700"
                      >
                        <span className="text-primary-600 mt-0.5 sm:mt-1 flex-shrink-0">✓</span>
                        <span className="text-xs sm:text-sm">{detail}</span>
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
            Design Principles
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {designPrinciples.map((principle, index) => {
              const Icon = principle.icon
              return (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                >
                  <Icon className="w-10 h-10 text-primary-600 mb-4" />
                  <h4 className="font-semibold text-gray-900 mb-2 text-lg">
                    {principle.title}
                  </h4>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        <div
          className={`mt-16 bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 md:p-12 text-white transition-all duration-1000 delay-800 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-6 text-center">
            System Design Expertise
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-xl font-semibold mb-4">Architecture Design</h4>
              <ul className="space-y-2 text-primary-100">
                <li className="flex items-start gap-2">
                  <span className="mt-1">•</span>
                  <span>Design scalable system architectures for millions of users</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1">•</span>
                  <span>Create technical specifications and architecture diagrams</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1">•</span>
                  <span>Evaluate trade-offs between consistency, availability, and partition tolerance</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1">•</span>
                  <span>Design for high availability (99.9%+ uptime)</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-semibold mb-4">Technical Leadership</h4>
              <ul className="space-y-2 text-primary-100">
                <li className="flex items-start gap-2">
                  <span className="mt-1">•</span>
                  <span>Lead architecture reviews and technical decision-making</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1">•</span>
                  <span>Mentor engineers on system design best practices</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1">•</span>
                  <span>Conduct system design interviews and technical assessments</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1">•</span>
                  <span>Document architecture decisions and design rationale</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
