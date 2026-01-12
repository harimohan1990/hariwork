import Link from 'next/link'
import { Linkedin, Instagram, Github, Mail, Phone, Code2 } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      icon: Linkedin,
      href: 'https://www.linkedin.com/in/hari-mohan-47299b54',
      label: 'LinkedIn',
    },
    {
      icon: Instagram,
      href: 'https://www.instagram.com/fit.engineer5',
      label: 'Instagram',
    },
    {
      icon: Github,
      href: 'https://github.com/harimohan1990',
      label: 'GitHub',
    },
    {
      icon: Mail,
      href: 'mailto:harimohan.info@gmail.com',
      label: 'Email',
    },
  ]

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-8">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
              Hari Mohan
            </h3>
            <p className="text-sm sm:text-base text-gray-400 mb-3 sm:mb-4">
              Software Architect specializing in system design, enterprise solutions,
              distributed systems, and AI/ML infrastructure. Designing scalable architectures.
            </p>
            <div className="flex items-center gap-2 text-gray-400 text-xs sm:text-sm">
              <Phone className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>+91 6366653022</span>
            </div>
          </div>

          <div>
            <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Quick Links</h4>
            <ul className="space-y-1.5 sm:space-y-2">
              <li>
                <Link
                  href="#home"
                  className="text-xs sm:text-sm text-gray-400 hover:text-primary-400 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="#about"
                  className="text-xs sm:text-sm text-gray-400 hover:text-primary-400 transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="#services"
                  className="text-xs sm:text-sm text-gray-400 hover:text-primary-400 transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="#system-design"
                  className="text-xs sm:text-sm text-gray-400 hover:text-primary-400 transition-colors"
                >
                  System Design
                </Link>
              </li>
              <li>
                <Link
                  href="#experience"
                  className="text-xs sm:text-sm text-gray-400 hover:text-primary-400 transition-colors"
                >
                  Experience
                </Link>
              </li>
              <li>
                <Link
                  href="#contact"
                  className="text-xs sm:text-sm text-gray-400 hover:text-primary-400 transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="sm:col-span-2 md:col-span-1">
            <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Connect</h4>
            <div className="flex gap-3 sm:gap-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon
                return (
                  <Link
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-primary-600 transition-colors duration-300"
                    aria-label={social.label}
                  >
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </Link>
                )
              })}
            </div>
            <div className="mt-4 sm:mt-6 space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-gray-400">
              <p>
                <Link
                  href="https://hariportfolios.netlify.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary-400 transition-colors"
                >
                  Portfolio
                </Link>
              </p>
              <p>
                <Link
                  href="https://codewithhari.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary-400 transition-colors"
                >
                  Blog
                </Link>
              </p>
              <p>
                <Link
                  href="https://leetcode.com/u/icodehari/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary-400 transition-colors flex items-center gap-2"
                >
                  <Code2 className="w-3 h-3 sm:w-4 sm:h-4" />
                  LeetCode
                </Link>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 sm:pt-8 text-center text-gray-400 text-xs sm:text-sm px-4">
          <p>
            © {currentYear} Hari Mohan. All rights reserved. | HSR Layout sector
            6, Bangalore, Karnataka 560068
          </p>
        </div>
      </div>
    </footer>
  )
}
