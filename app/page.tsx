import dynamic from 'next/dynamic'
import Hero from '@/components/Hero'

// Lazy load non-critical components to improve initial LCP
const About = dynamic(() => import('@/components/About'), {
  loading: () => <div className="min-h-screen" />,
})

const Services = dynamic(() => import('@/components/Services'), {
  loading: () => <div className="min-h-[400px]" />,
})

const SystemDesign = dynamic(() => import('@/components/SystemDesign'), {
  loading: () => <div className="min-h-[400px]" />,
})

const Experience = dynamic(() => import('@/components/Experience'), {
  loading: () => <div className="min-h-[400px]" />,
})

const Contact = dynamic(() => import('@/components/Contact'), {
  loading: () => <div className="min-h-[400px]" />,
})

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <About />
      <Services />
      <SystemDesign />
      <Experience />
      <Contact />
    </main>
  )
}
