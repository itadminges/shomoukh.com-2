import { Hero } from '@/components/home/hero'
import {
  AboutPreview,
  PhilosophyPreview,
  ProgramsPreview,
  LearningEnvironment,
  Testimonials,
  HomeCTA,
} from '@/components/home/sections'

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <PhilosophyPreview />
      <ProgramsPreview />
      <LearningEnvironment />
      <Testimonials />
      <HomeCTA />
    </>
  )
}
