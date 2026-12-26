import Image from 'next/image';
import { site } from '@/content/site';

export default function Footer() {
  const { footer } = site;
  const year = new Date().getFullYear();

  return (
    <footer className="bg-obsidian-deep">
      <div className="container-x py-20 md:py-28">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Image
              src={site.logo.src}
              alt={site.logo.alt}
              width={site.logo.width}
              height={site.logo.height}
              className="h-10 w-auto"
            />
            <p className="t-small mt-8 max-w-xs text-slate">{footer.blurb}</p>
            <a
              href={site.companies[0].url}
              target="_blank"
              rel="noopener noreferrer"
              className="eyebrow group mt-8 inline-flex min-h-11 items-center gap-2 text-[10px] text-ivory transition-colors duration-500 hover:text-brass"
            >
              {footer.groupLinkLabel}
              <span
                aria-hidden="true"
                className="transition-transform duration-500 group-hover:translate-x-0.5"
              >
                ↗
              </span>
              <span className="sr-only"> ({site.a11y.opensInNewTab})</span>
            </a>
          </div>

          <div className="grid gap-12 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
            {/* Offices */}
            <div>
              <h2 className="eyebrow text-[10px] text-slate">{footer.officesHeading}</h2>
              <div className="mt-6 space-y-8">
                {site.offices.map((office) => (
                  <div key={office.city}>
                    <p className="t-small font-medium text-ivory">{office.city}</p>
                    <address className="t-small mt-2 not-italic text-slate">
                      {office.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <h2 className="eyebrow text-[10px] text-slate">{footer.contactHeading}</h2>
              <ul className="t-small mt-6 space-y-3 text-slate">
                <li>
                  <a
                    href={`mailto:${site.contactEmail}`}
                    className="break-all transition-colors duration-500 hover:text-ivory"
                  >
                    {site.contactEmail}
                  </a>
                </li>
                {site.offices.map((office) => (
                  <li key={office.city}>
                    <a href={office.phoneHref} className="transition-colors duration-500 hover:text-ivory">
                      {office.phoneDisplay}{' '}
                      <span className="text-slate">({office.city})</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={site.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors duration-500 hover:text-ivory"
                  >
                    {site.linkedinLabel}
                    <span className="sr-only"> ({site.a11y.opensInNewTab})</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h2 className="eyebrow text-[10px] text-slate">{footer.legalHeading}</h2>
              <ul className="t-small mt-6 space-y-3 text-slate">
                {site.legal.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors duration-500 hover:text-ivory"
                    >
                      {link.label}
                      <span className="sr-only"> ({site.a11y.opensInNewTab})</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="rule-dark mt-20" aria-hidden="true" />

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="t-small text-slate">
            © {year} {site.name}. {footer.rights}
          </p>
          <a
            href="#top"
            className="eyebrow inline-flex min-h-11 w-fit items-center gap-2 text-[10px] text-slate transition-colors duration-500 hover:text-ivory"
          >
            <span aria-hidden="true">↑</span>
            {site.a11y.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
