'use client'

import { useEffect, useState } from 'react'
import {
  Mail,
  Phone,
  Linkedin,
  Instagram,
  Github,
  Globe,
  MapPin,
  Code2,
} from 'lucide-react'
import Link from 'next/link'

export default function Contact() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const contactInfo = [
    {
      icon: Phone,
      label: 'Phone / WhatsApp',
      value: '+91 6366653022',
      href: 'tel:+916366653022',
      display: '+91 6366653022',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'harimohan.info@gmail.com',
      href: 'mailto:harimohan.info@gmail.com',
      display: 'harimohan.info@gmail.com',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/hari-mohan-47299b54',
      href: 'https://www.linkedin.com/in/hari-mohan-47299b54',
      display: 'hari-mohan-47299b54',
    },
    {
      icon: Instagram,
      label: 'Instagram',
      value: 'instagram.com/fit.engineer5',
      href: 'https://www.instagram.com/fit.engineer5',
      display: '@fit.engineer5',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/harimohan1990',
      href: 'https://github.com/harimohan1990',
      display: 'harimohan1990',
    },
    {
      icon: Globe,
      label: 'Portfolio',
      value: 'hariportfolios.netlify.app',
      href: 'https://hariportfolios.netlify.app',
      display: 'hariportfolios.netlify.app',
    },
    {
      icon: Globe,
      label: 'Blog',
      value: 'codewithhari.dev',
      href: 'https://codewithhari.dev',
      display: 'codewithhari.dev',
    },
    {
      icon: Code2,
      label: 'LeetCode',
      value: 'leetcode.com/u/icodehari',
      href: 'https://leetcode.com/u/icodehari/',
      display: 'icodehari',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'HSR Layout sector 6, Bangalore, Karnataka 560068',
      href: '#',
      display: 'HSR Layout sector 6, Bangalore',
    },
  ]

  return (
    <section
      id="contact"
      className="py-20 md:py-32 bg-gradient-to-br from-gray-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Get In Touch
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Let's connect and build meaningful products together
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {/* Contact Information */}
          <div
            className={`space-y-6 transition-all duration-1000 delay-200 ${
              mounted
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 -translate-x-10'
            }`}
          >
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">
                Contact Information
              </h3>
              <div className="space-y-3 sm:space-y-4">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon
                  return (
                    <Link
                      key={index}
                      href={info.href}
                      target={info.href.startsWith('http') ? '_blank' : undefined}
                      rel={
                        info.href.startsWith('http')
                          ? 'noopener noreferrer'
                          : undefined
                      }
                      className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-lg hover:bg-primary-50 transition-colors duration-200 group"
                    >
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-primary-100 flex items-center justify-center group-hover:bg-primary-600 transition-colors duration-200 flex-shrink-0">
                        <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary-600 group-hover:text-white transition-colors duration-200" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs sm:text-sm text-gray-500 mb-1">
                          {info.label}
                        </p>
                        <p className="text-sm sm:text-base text-gray-900 font-medium break-words">
                          {info.display}
                        </p>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Contact Form / CTA */}
          <div
            className={`space-y-6 transition-all duration-1000 delay-400 ${
              mounted
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 translate-x-10'
            }`}
          >
            <div className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl p-6 sm:p-8 md:p-12 text-white">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 sm:mb-6">
                Open To Opportunities
              </h3>
              <p className="text-base sm:text-lg text-primary-100 mb-6 sm:mb-8 leading-relaxed">
                I'm currently open to Software Architect, Enterprise Solutions Architect,
                and AI/ML Systems Architect roles. Whether you're looking to design scalable
                systems, architect enterprise solutions, or build AI infrastructure, I'd love
                to discuss how we can work together.
              </p>
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-2 h-2 bg-white rounded-full flex-shrink-0"></div>
                  <p className="text-sm sm:text-base">System Architecture & Design</p>
                </div>
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-2 h-2 bg-white rounded-full flex-shrink-0"></div>
                  <p className="text-sm sm:text-base">Enterprise Solutions</p>
                </div>
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-2 h-2 bg-white rounded-full flex-shrink-0"></div>
                  <p className="text-sm sm:text-base">AI/ML Infrastructure</p>
                </div>
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-2 h-2 bg-white rounded-full flex-shrink-0"></div>
                  <p className="text-sm sm:text-base">Technical Leadership</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
                Quick Connect
              </h3>
              <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">
                Prefer to reach out directly? Use any of the contact methods
                above, or connect with me on LinkedIn for a quick chat.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Link
                  href="https://www.linkedin.com/in/hari-mohan-47299b54"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 px-4 sm:px-6 py-2.5 sm:py-3 bg-primary-600 text-white rounded-lg font-semibold text-center hover:bg-primary-700 transition-colors duration-300 flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="whitespace-nowrap">Connect on LinkedIn</span>
                </Link>
                <Link
                  href="mailto:harimohan.info@gmail.com"
                  className="flex-1 px-4 sm:px-6 py-2.5 sm:py-3 bg-white text-primary-600 border-2 border-primary-600 rounded-lg font-semibold text-center hover:bg-primary-50 transition-colors duration-300 flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="whitespace-nowrap">Send Email</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
