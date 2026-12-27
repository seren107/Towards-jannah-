import { useLanguage } from '../../context/LanguageContext';
import { GeometricDivider } from '../ui/GeometricMark';

export function AboutSection() {
  const { t, learningDir, learningMeta } = useLanguage();

  return (
    <>
      <section
        id="about"
        aria-labelledby="about-heading"
        className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/75 text-[var(--text-primary)]"
      >
        <div dir={learningDir} lang={learningMeta.htmlLang} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs font-medium tracking-wide text-[var(--accent-primary)]">
                {t.about.sectionLabel}
              </p>
              <h2
                id="about-heading"
                className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.15] text-[var(--text-primary)] text-balance"
              >
                {t.about.sectionTitle}
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
                {t.about.lead}
              </p>
              <p className="text-[15px] leading-relaxed text-[var(--text-muted)]">
                {t.about.body}
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-center space-y-8">
              <div className="border-t border-[var(--border-subtle)] pt-6 space-y-3">
                <h3 className="text-xs font-semibold tracking-wide text-[var(--accent-primary)]">
                  {t.about.audienceHeading}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {t.about.audiences.join(' · ')}
                </p>
              </div>

              <div className="border-t border-[var(--border-subtle)] pt-6 space-y-3">
                <h3 className="text-xs font-semibold tracking-wide text-[var(--accent-primary)]">
                  {t.about.governanceHeading}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                  {t.about.governanceBody}
                </p>
                <p className="text-xs font-medium text-[var(--accent-primary)]">
                  {t.about.governanceStatus}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-16 sm:py-24"
      >
        <div dir={learningDir} lang={learningMeta.htmlLang} className="max-w-2xl space-y-3 mb-10">
          <p className="text-xs font-medium tracking-wide text-[var(--accent-primary)]">
            {t.contact.sectionLabel}
          </p>
          <h2
            id="contact-heading"
            className="font-serif text-3xl sm:text-4xl font-medium text-[var(--text-primary)] text-balance"
          >
            {t.contact.sectionTitle}
          </h2>
          <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
            {t.contact.intro}
          </p>
          <p className="text-xs font-medium text-[var(--accent-primary)]">
            {t.contact.statusNote}
          </p>
        </div>

        <GeometricDivider className="mb-10" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
              {t.contact.channels.general.title}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {t.contact.channels.general.detail}
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
              {t.contact.channels.scholarly.title}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {t.contact.channels.scholarly.detail}
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
              {t.contact.channels.arabic.title}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {t.contact.channels.arabic.detail}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
