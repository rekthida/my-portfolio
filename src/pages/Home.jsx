import Hero from '../components/home/Hero'
import AboutSection from '../components/about/AboutSection'
import SkillsSection from '../components/skills/SkillsSection'
import ProjectsSection from '../components/projects/ProjectsSection'
import EducationSection from '../components/education/EducationSection'
import ActivitiesSection from '../components/activities/ActivitiesSection'
import ContactSection from '../components/contact/ContactSection'

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection horizontal />
      <EducationSection horizontal />
      <ActivitiesSection horizontal />
      <ContactSection />
    </>
  )
}
