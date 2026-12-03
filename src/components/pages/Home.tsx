import type { SlotName } from '@/templates/slots'

import { TerminalEntrance } from '@/components/animations/TerminalEntrance'
import { Badge } from '@/components/ui/badge'
import { useLocalizedData } from '@/hooks/useLocalizedData'
import { useT } from '@/hooks/useT'
import { useSlot } from '@/templates/hooks'
import { DEFAULT_SECTIONS } from '@/templates/slots'

const Home = () => {
  const { t } = useT()
  const { experience, institutionLogos, news, research, siteConfig } = useLocalizedData()
  const sectionOrder = siteConfig.sections ?? DEFAULT_SECTIONS
  const sortedNews = [...news].sort((a, b) =>
    (b.sortDate ?? b.date ?? '').localeCompare(a.sortDate ?? a.date ?? ''),
  )

  const Hero = useSlot('hero')
  const NewsDisplay = useSlot('newsDisplay')
  const Footer = useSlot('footer')
  const Bio = useSlot('bio')
  const Skills = useSlot('skills')
  const Journey = useSlot('journey')
  const Mentorship = useSlot('mentorship')
  const SelectedProjects = useSlot('selectedProjects')
  const SelectedPublications = useSlot('selectedPublications')
  const Talks = useSlot('talks')
  const Teaching = useSlot('teaching')
  const Accomplishments = useSlot('accomplishments')
  const Contact = useSlot('contact')

  const renderSection = (sectionId: string, index: number) => {
    const key = `${sectionId}-${index.toString()}`
    switch (sectionId as SlotName) {
      case 'accomplishments':
        return (
          <section key={key}>
            <div className="mb-4 flex items-center gap-3">
              <h2 className="text-2xl font-bold tracking-tight">{t('home.awardsAndHonors')}</h2>
              <Badge className="font-mono text-xs">{t('home.awards')}</Badge>
            </div>
            <Accomplishments />
          </section>
        )
      case 'bio':
        return <Bio key={key} />
      case 'contact':
        return <Contact key={key} />
      case 'footer':
        return <Footer key={key} />
      case 'hero':
        return (
          <Hero
            avatar={siteConfig.avatar ?? ''}
            education={experience.education.courses}
            educationLogos={institutionLogos}
            key={key}
            research={research.currentResearch}
            researchLogos={institutionLogos}
          />
        )
      case 'journey':
        return <Journey filterEducation key={key} />
      case 'mentorship':
        return <Mentorship key={key} />
      case 'newsDisplay':
        return sortedNews.length > 0 && <NewsDisplay key={key} news={sortedNews} />
      case 'selectedProjects':
        return <SelectedProjects key={key} />
      case 'selectedPublications':
        return <SelectedPublications key={key} />
      case 'skills':
        return <Skills key={key} />
      case 'talks':
        return <Talks key={key} />
      case 'teaching':
        return <Teaching key={key} />
      default:
        return null
    }
  }

  return (
    <TerminalEntrance path="home">
      <div className="profile-home mx-auto flex w-full max-w-7xl flex-col gap-8 px-1 py-6 sm:gap-10 sm:px-3 sm:py-9 lg:px-8">
        {sectionOrder.map(renderSection)}
      </div>
    </TerminalEntrance>
  )
}

export default Home
