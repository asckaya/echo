import {
  ArrowUpRight,
  BrainCircuit,
  FlaskConical,
  GitFork,
  GraduationCap,
  Radar,
} from 'lucide-react'

import type { HeroSlotProps } from '@/templates/slots'

import { useLocalizedData } from '@/hooks/useLocalizedData'
import { useT } from '@/hooks/useT'

const researchIcons: Partial<Record<string, typeof FlaskConical>> = {
  'brain-circuit': BrainCircuit,
  'git-fork': GitFork,
}

type HeroAffiliationsProps = Pick<
  HeroSlotProps,
  'education' | 'educationLogos' | 'research' | 'researchLogos'
>

export function HeroAffiliations({
  education = [],
  educationLogos = {},
  research = [],
  researchLogos = {},
}: HeroAffiliationsProps) {
  const { experienceTimeline } = useLocalizedData()
  const { t } = useT()

  if (research.length === 0 && education.length === 0) return null

  const schools = new Map<string, NonNullable<HeroSlotProps['education']>>()
  for (const item of education) {
    const degrees = schools.get(item.institution)
    if (degrees) {
      degrees.push(item)
    } else {
      schools.set(item.institution, [item])
    }
  }

  return (
    <div className="grid w-full items-start gap-5 lg:auto-cols-fr lg:grid-flow-col lg:gap-8">
      {research.length > 0 && (
        <section aria-labelledby="home-research-heading" className="min-w-0">
          <h2
            className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase"
            id="home-research-heading"
          >
            <Radar aria-hidden="true" className="size-4 text-[var(--success-color)]" />
            {t('home.currentResearch')}
          </h2>
          <ul className="divide-y divide-dashed divide-border/65 border-t border-border/65">
            {research.map((item) => {
              const Icon = researchIcons[item.icon ?? ''] ?? FlaskConical
              const logo = researchLogos[item.lab]
              const href =
                item.link && item.link !== '#'
                  ? item.link
                  : experienceTimeline.find((entry) => entry.company === item.lab)?.companyUrl
              const Row = href ? 'a' : 'div'

              return (
                <li key={item.lab}>
                  <Row
                    className="group flex items-start gap-2.5 py-2.5 no-underline"
                    href={href}
                    rel={href ? 'noreferrer' : undefined}
                    target={href ? '_blank' : undefined}
                  >
                    {logo ? (
                      <img alt="" className="mt-0.5 size-4 shrink-0 object-contain" src={logo} />
                    ) : (
                      <Icon
                        aria-hidden="true"
                        className="mt-0.5 size-4 shrink-0 text-[var(--success-color)]"
                      />
                    )}
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold leading-snug text-foreground">
                        {item.lab}
                      </span>
                      <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">
                        {item.advisor ?? item.focus}
                      </span>
                    </span>
                    {href && (
                      <ArrowUpRight
                        aria-hidden="true"
                        className="mt-0.5 size-3.5 shrink-0 text-primary motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                      />
                    )}
                  </Row>
                </li>
              )
            })}
          </ul>
        </section>
      )}
      {schools.size > 0 && (
        <section aria-labelledby="home-education-heading" className="min-w-0">
          <h2
            className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase"
            id="home-education-heading"
          >
            <GraduationCap aria-hidden="true" className="size-4 text-primary" />
            {t('experience.education')}
          </h2>
          <ul className="space-y-3 border-t border-border/65 pt-2.5">
            {[...schools.entries()].map(([institution, degrees]) => (
              <li key={institution}>
                <div className="flex items-center gap-2.5">
                  {educationLogos[institution] && (
                    <img
                      alt=""
                      className="size-6 shrink-0 rounded-sm bg-white object-contain p-0.5"
                      height={24}
                      src={educationLogos[institution]}
                      width={24}
                    />
                  )}
                  <p className="text-xs leading-snug text-muted-foreground">{institution}</p>
                </div>
                <ul className="mt-1.5 divide-y divide-dashed divide-border/65">
                  {degrees.map((item) => (
                    <li
                      className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-3 gap-y-0.5 py-1.5"
                      key={`${item.course}-${item.year}`}
                    >
                      <p className="text-sm font-semibold leading-snug text-foreground">
                        {item.course}
                      </p>
                      <span className="text-xs whitespace-nowrap text-primary">{item.year}</span>
                      {item.detail && (
                        <p className="col-span-2 text-xs leading-snug text-muted-foreground">
                          {item.detail}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
