import type { ReactNode } from 'react'

import { Fragment } from 'react'

import { TerminalEntrance } from '@/components/animations/TerminalEntrance'
import Footer from '@/components/pages/about/Footer'
import BioSection from '@/components/sections/BioSection'
import ContactSection from '@/components/sections/ContactSection'
import HeroSection from '@/components/sections/HeroSection'
import JourneySection from '@/components/sections/JourneySection'
import MentorshipSection from '@/components/sections/MentorshipSection'
import NewsTimeline from '@/components/sections/NewsTimeline'
import SelectedProjectsSection from '@/components/sections/SelectedProjectsSection'
import SelectedPublicationsSection from '@/components/sections/SelectedPublicationsSection'
import SkillsSection from '@/components/sections/SkillsSection'
import TalksSection from '@/components/sections/TalksSection'
import TeachingSection from '@/components/sections/TeachingSection'
import AccomplishmentsTerminal from '@/components/ui/AccomplishmentsTerminal'
import { Badge } from '@/components/ui/badge'
import { useLocalizedData } from '@/hooks/useLocalizedData'
import { useT } from '@/hooks/useT'

const DEFAULT_SECTIONS = [
  'hero',
  'bio',
  'newsDisplay',
  'selectedPublications',
  'journey',
  'mentorship',
  'talks',
  'teaching',
  'accomplishments',
  'contact',
  'footer',
]

const Home = () => {
  const { t } = useT()
  const { experience, institutionLogos, news, research, siteConfig } = useLocalizedData()
  const sortedNews = [...news].sort((a, b) => (b.sortDate ?? b.date ?? '').localeCompare(a.sortDate ?? a.date ?? ''))

  const sections: Record<string, ReactNode> = {
    accomplishments: (
      <section>
        <div className="mb-4 flex items-center gap-3">
          <h2 className="text-2xl font-bold tracking-tight">{t('home.awardsAndHonors')}</h2>
          <Badge className="font-mono text-xs">{t('home.awards')}</Badge>
        </div>
        <AccomplishmentsTerminal />
      </section>
    ),
    bio: <BioSection />,
    contact: <ContactSection />,
    footer: <Footer />,
    hero: (
      <HeroSection
        avatar={siteConfig.avatar ?? ''}
        education={experience.education.courses}
        educationLogos={institutionLogos}
        research={research.currentResearch}
        researchLogos={institutionLogos}
      />
    ),
    journey: <JourneySection filterEducation />,
    mentorship: <MentorshipSection />,
    newsDisplay: sortedNews.length > 0 ? <NewsTimeline news={sortedNews} /> : null,
    selectedProjects: <SelectedProjectsSection />,
    selectedPublications: <SelectedPublicationsSection />,
    skills: <SkillsSection />,
    talks: <TalksSection />,
    teaching: <TeachingSection />,
  }

  return (
    <TerminalEntrance path="home">
      <div className="profile-home mx-auto flex w-full max-w-7xl flex-col gap-8 px-1 py-6 sm:gap-10 sm:px-3 sm:py-9 lg:px-8">
        {(siteConfig.sections ?? DEFAULT_SECTIONS).map((id, i) => (
          <Fragment key={`${id}-${i.toString()}`}>{sections[id] ?? null}</Fragment>
        ))}
      </div>
    </TerminalEntrance>
  )
}

export default Home
