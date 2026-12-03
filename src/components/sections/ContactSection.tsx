import { GraduationCap, Mail, MapPin } from 'lucide-react'

import { useLocalizedData } from '@/hooks/useLocalizedData'
import { useT } from '@/hooks/useT'

const ContactSection = () => {
  const { t } = useT()
  const { siteOwner } = useLocalizedData()
  const { academicEmail, email, location } = siteOwner.contact

  const contacts = [
    { icon: GraduationCap, label: t('contact.academicEmail'), mail: true, value: academicEmail },
    { icon: Mail, label: t('contact.email'), mail: true, value: email },
    { icon: MapPin, label: t('contact.location'), mail: false, value: location },
  ].filter((item) => item.value)

  if (contacts.length === 0) return null

  return (
    <section aria-labelledby="contact-title">
      <h2 className="mb-4 text-2xl font-bold tracking-tight" id="contact-title">
        {t('contact.title')}
      </h2>
      <div className="flex flex-wrap gap-x-8 gap-y-4 rounded-xl border border-border bg-card px-4 py-5 sm:px-5">
        {contacts.map(({ icon: Icon, label, mail, value }) => (
          <div className="flex min-w-0 items-start gap-2 text-sm" key={label}>
            <Icon aria-label={label} className="mt-0.5 size-4 shrink-0 text-primary" />
            {mail ? (
              <a
                className="break-all font-medium text-foreground hover:text-primary hover:underline"
                href={`mailto:${value ?? ''}`}
              >
                {value}
              </a>
            ) : (
              <span className="text-muted-foreground">{value}</span>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

export default ContactSection
