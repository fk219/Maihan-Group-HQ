import Image from 'next/image';
import { site } from '@/content/site';

export default function Footer() {
  const { footer } = site;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gold/20 bg-navy-deep">
      <div className="container-x py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Image
              src={site.logo.src}
              alt={site.logo.alt}
              width={site.logo.width}
              height={site.logo.height}
              className="h-11 w-auto"
            />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate">{footer.blurb}</p>
            <a
              href={site.companies[0].url}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-4 inline-flex min-h-11 items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-gold transition-colors hover:text-gold-light"
            >
              {footer.groupLinkLabel}
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              >
                ↗
              </span>
              <span className="sr-only"> ({site.a11y.opensInNewTab})</span>
            </a>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
            {/* Offices */}
            <div>
              <h2 className="eyebrow text-[10px] text-gold">{footer.officesHeading}</h2>
              <div className="mt-5 space-y-6">
                {site.offices.map((office) => (
                  <div key={office.city}>
                    <p className="text-sm font-medium text-ivory">{office.city}</p>
                    <address className="mt-1.5 text-[13.5px] not-italic leading-relaxed text-slate">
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
              <h2 className="eyebrow text-[10px] text-gold">{footer.contactHeading}</h2>
              <ul className="mt-5 space-y-3 text-[13.5px] text-slate">
                <li>
                  <a
                    href={`mailto:${site.contactEmail}`}
                    className="break-all transition-colors hover:text-gold"
                  >
                    {site.contactEmail}
                  </a>
                </li>
                {site.offices.map((office) => (
                  <li key={office.city}>
                    <a href={office.phoneHref} className="transition-colors hover:text-gold">
                      {office.phoneDisplay}{' '}
                      <span className="text-ivory/60">({office.city})</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={site.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-gold"
                  >
                    {site.linkedinLabel}
                    <span className="sr-only"> ({site.a11y.opensInNewTab})</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h2 className="eyebrow text-[10px] text-gold">{footer.legalHeading}</h2>
              <ul className="mt-5 space-y-3 text-[13.5px] text-slate">
                {site.legal.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-gold"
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

        <div className="hairline-navy mt-14" aria-hidden="true" />

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12px] text-slate">
            © {year} {site.name}. {footer.rights}
          </p>
          <a
            href="#top"
            className="inline-flex min-h-11 w-fit items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-slate transition-colors hover:text-gold"
          >
            <span aria-hidden="true">↑</span>
            {site.a11y.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
