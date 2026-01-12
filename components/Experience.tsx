'use client'

import { useEffect, useState } from 'react'
import { Briefcase, Calendar, MapPin, TrendingUp } from 'lucide-react'

export default function Experience() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const experiences = [
    {
      company: 'UST Global',
      role: 'Senior Software Developer Team Lead',
      period: 'October 2024 - December 2024',
      location: 'Bengaluru, Karnataka, India · Remote',
      duration: '3 months',
      highlights: [
        'Model Deployment & Scaling: Designed and deployed large language models (LLMs) into production systems, ensuring scalability, low latency, and cost-efficient inference across cloud platforms (AWS, Azure, GCP)',
        'Retrieval-Augmented Generation (RAG): Implemented RAG pipelines combining vector databases (Pinecone, FAISS, Weaviate) with LLMs to deliver context-aware responses, improving accuracy and reducing hallucinations in enterprise applications',
        'AI Agents: Built autonomous AI agents capable of multi-step reasoning, tool usage, and workflow orchestration, integrating them with APIs, databases, and external services for real-world automation',
        'MLOps: Established MLOps pipelines for LLM deployment, monitoring, and versioning, implementing CI/CD workflows for model updates, A/B testing, and production rollouts with automated quality checks',
        'Python/ML: Integrated Claude and LLaMA via LiteLLM using Python FastAPI, enabling controlled experimentation and cost-aware inference for AI-powered features with scalable REST APIs',
      ],
    },
    {
      company: 'UST Global',
      role: 'Lead Software Engineer',
      period: 'October 2024 - September 2025',
      location: 'Bengaluru, Karnataka, India',
      duration: '1 year',
      highlights: [
        'Model Deployment & Scaling: Architected and deployed LLM-based systems into production on AWS, implementing auto-scaling, load balancing, and cost optimization strategies for high-throughput inference workloads',
        'Retrieval-Augmented Generation (RAG): Designed RAG systems using vector databases (Pinecone, FAISS) integrated with LangChain, enabling semantic search and context-aware responses for clinical analytics platform',
        'AI Agents: Developed autonomous AI agents with multi-step reasoning capabilities, tool usage, and workflow orchestration for clinical data processing, integrating with healthcare APIs and databases',
        'MLOps: Built end-to-end MLOps pipelines for ML model lifecycle management, including model training, versioning, deployment automation, monitoring, and rollback strategies using GitHub Actions and Docker',
        'Backend Architecture: Developed Python-based backend (FastAPI) for clinical analytics platform deployed on AWS Lambda and S3, achieving 35% reduction in application latency through optimized ML inference',
      ],
    },
    {
      company: 'Genpact',
      role: 'Sr Software Engineer',
      period: 'February 2024 - October 2024',
      location: 'Bengaluru, Karnataka, India · Hybrid',
      duration: '9 months',
      highlights: [
        'Model Deployment & Scaling: Designed and deployed LLM models into production systems for financial services, ensuring scalability, low latency, and cost-efficient inference across AWS cloud platform',
        'Retrieval-Augmented Generation (RAG): Implemented RAG pipelines combining vector databases (Weaviate, FAISS) with LLMs using LangChain, delivering context-aware responses for financial data exploration and reducing hallucinations',
        'AI Agents: Built autonomous AI agents capable of multi-step reasoning, tool usage, and workflow orchestration for financial data processing, integrating with APIs, databases, and external services for automation',
        'MLOps: Established MLOps workflows for LLM deployment and monitoring, implementing CI/CD pipelines for model updates, versioning, and production deployments, reducing AWS costs by $50,000 globally',
        'Full-Stack: Led React to Next.js migration with Python REST API integration, achieving 40% improvement in Dashboard performance through optimized API calls and ML-powered data processing',
      ],
    },
    {
      company: 'Atos Syntel',
      role: 'Software Engineer',
      period: 'October 2022 - December 2023',
      location: 'Bengaluru, Karnataka, India · On-site',
      duration: '1 year 3 months',
      highlights: [
        'Python Backend: Developed Python REST APIs (FastAPI/Flask) for PayPal client applications, handling payment processing, user authentication, and data management with secure endpoints',
        'REST API: Designed and implemented comprehensive RESTful APIs using Python, integrating with graph libraries and third-party services, achieving 3x performance improvement',
        'Backend Architecture: Built scalable Python backend services with async processing, implementing caching strategies and efficient database operations for high-performance APIs',
        'ML Integration: Integrated Python-based ML models into REST API endpoints for Insurance client applications, enabling intelligent data processing and report generation',
        'Full-Stack: Developed React frontend consuming Python REST APIs for PayPal and Insurance clients, ensuring seamless data flow and real-time updates through optimized API integration',
      ],
    },
    {
      company: 'Altisource',
      role: 'Software Engineer',
      period: 'July 2021 - October 2022',
      location: 'Bengaluru, Karnataka, India',
      duration: '1 year 4 months',
      highlights: [
        'Frontend: Developed HubZu web app sales features for home sales product, maintaining responsive and adaptive design for big screens and mobile devices, resulting in 30% sales increase in USA market',
        'Backend: Tested Spring Boot APIs in Postman to support backend team, ensuring seamless integration between frontend and backend systems',
        'Full-Stack: Built AltiAssetMgt document management app with features like highlight text and annotations using React-Raphael, maintaining Lighthouse score 85-95 (Performance, Accessibility, Best Practice, SEO)',
        'Performance: Optimized application performance through CSS optimization, code-splitting, and efficient rendering strategies, ensuring fast load times',
        'Quality: Maintained high code quality standards with focus on accessibility, SEO, and best practices, resulting in excellent Lighthouse scores across all metrics',
      ],
    },
    {
      company: 'ATCS Inc.',
      role: 'Software Engineer',
      period: 'January 2021 - June 2021',
      location: 'Jaipur, Rajasthan, India',
      duration: '6 months',
      highlights: [
        'Frontend: Developed adaptive design Dashboard for commercial vehicle brand applications in automotive industry, showcasing all sales insights with responsive layouts',
        'Performance: Increased performance and maintained app using CSS optimization with CSS modules, reducing load times and improving user experience',
        'UX: Developed Loading module to increase customer retention and implemented chart library for showcasing reports and status of customer queries',
        'Full-Stack: Built end-to-end features integrating frontend React components with backend APIs, ensuring seamless data flow and real-time updates',
        'Optimization: Focused on performance optimization and best practices, improving application speed and user engagement metrics',
      ],
    },
    {
      company: 'Moonraft Innovation Labs',
      role: 'Software Engineer',
      period: 'September 2018 - September 2019',
      location: 'Bangalore',
      duration: '1 year 1 month',
      highlights: [
        'Frontend: Developed responsive designs for Hotel Chain client, Banking Based Client, and Super Market Client using HTML, CSS, JavaScript, and React.js',
        'Routing: Implemented React-Router-Dom library for navigation routing mechanism, creating seamless user experiences across different application sections',
        'Performance: Learned and applied best practices to improve and optimize application performance, focusing on code efficiency and user experience',
        'Full-Stack: Worked on multiple client projects, building scalable web applications with modern JavaScript frameworks and responsive design principles',
        'Skills: Gained expertise in React.js, JavaScript, HTML5, and CSS, building foundation for full-stack development career',
      ],
    },
  ]

  return (
    <section
      id="experience"
      className="py-20 md:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Professional Experience
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            6.8+ years of building scalable, production-ready solutions
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`bg-gradient-to-r from-gray-50 to-white rounded-2xl p-4 sm:p-6 md:p-8 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 ${
                mounted
                  ? 'opacity-100 translate-x-0'
                  : 'opacity-0 -translate-x-10'
              }`}
              style={{
                transitionDelay: `${index * 150}ms`,
              }}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4 sm:mb-6">
                <div className="mb-4 md:mb-0">
                  <div className="flex items-center gap-2 sm:gap-3 mb-2">
                    <Briefcase className="w-5 h-5 sm:w-6 sm:h-6 text-primary-600 flex-shrink-0" />
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">
                      {exp.company}
                    </h3>
                  </div>
                  <p className="text-lg sm:text-xl text-primary-600 font-semibold ml-7 sm:ml-9">
                    {exp.role}
                  </p>
                </div>
                <div className="flex flex-col md:items-end gap-2 ml-7 sm:ml-9 md:ml-0">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                    <span className="font-medium text-sm sm:text-base">{exp.period}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                    <span className="text-sm sm:text-base">{exp.location}</span>
                  </div>
                  <span className="text-xs sm:text-sm text-gray-500">{exp.duration}</span>
                </div>
              </div>

              <div className="ml-7 sm:ml-9 space-y-2 sm:space-y-3">
                {exp.highlights.map((highlight, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2 sm:gap-3 text-gray-700"
                  >
                    <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-primary-600 mt-0.5 flex-shrink-0" />
                    <p className="text-sm sm:text-base leading-relaxed">{highlight}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div
          className={`mt-16 bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 md:p-12 text-white text-center transition-all duration-1000 delay-600 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Key Achievements
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-6 sm:mt-8">
            <div>
              <div className="text-3xl sm:text-4xl font-bold mb-2">35%</div>
              <p className="text-primary-100 text-sm sm:text-base">Latency Reduction</p>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold mb-2">$50K</div>
              <p className="text-primary-100 text-sm sm:text-base">AWS Cost Savings</p>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold mb-2">95%</div>
              <p className="text-primary-100 text-sm sm:text-base">Test Coverage</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
