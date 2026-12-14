import type { Metadata } from "next";
import { ContactForm } from "@/components/sections/ContactForm";
import { Footer } from "@/components/sections/Footer";
import { Marquee } from "@/components/sections/Marquee";
import { TopBar } from "@/components/sections/TopBar";
import { site } from "@/content";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.name} for projects, collaborations, or a quick hello.`,
};

export default function ContactPage() {
  const contactMarqueeItems = [
    site.availability.label,
    site.careLabel.care,
    `Based in ${site.location}`,
  ];

  return (
    <>
      <TopBar />
      <main className="flex-1 bg-paper">
        <section className="relative w-full overflow-x-clip bg-paper">
          {/* Desktop full-height right-bleeding lavender backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden bg-lavender lg:absolute lg:inset-y-0 lg:right-0 lg:left-1/2 lg:block"
          />

          <div className="relative mx-auto grid w-full max-w-[1440px] grid-cols-1 lg:grid-cols-12">
            {/* Left: Say Hello heading + underline form on paper */}
            <div className="px-5 py-12 sm:px-10 sm:py-16 lg:col-span-6 lg:py-20 lg:pr-16 lg:pl-14">
              <div className="border-b border-hairline pb-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/70">
                  (01) Correspondence
                </p>
                <h1 className="mt-2 font-serif text-5xl leading-[0.95] tracking-[-0.02em] text-ink sm:text-6xl">
                  Say <span className="italic text-cherry">Hello</span>
                </h1>
              </div>

              <div className="mt-10">
                <ContactForm fallbackEmail={site.email} />
              </div>
            </div>

            {/* Right: Lavender panel (full-width stacked on mobile, bleeding right on desktop) */}
            <aside className="bg-lavender px-5 py-12 sm:px-10 sm:py-16 lg:col-span-6 lg:bg-transparent lg:py-20 lg:pr-14 lg:pl-16">
              <p className="font-serif text-[36px] leading-[1.1] tracking-[-0.02em] text-ink sm:text-[42px]">
                Open to new projects, creative collaborations, and thoughtful
                engineering roles.
              </p>

              <div className="mt-8">
                <a
                  href={`mailto:${site.email}`}
                  className="group inline-flex flex-col font-serif text-[36px] leading-tight text-ink sm:text-[40px]"
                >
                  <span className="transition-colors group-hover:text-cherry">
                    {site.email}
                  </span>
                  <span className="mt-1 block h-px w-full origin-left scale-x-0 bg-cherry transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              </div>

              <div className="mt-12">
                <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/75">
                  Elsewhere
                </p>
                <ul className="divide-y divide-ink/20 border-y border-ink/20">
                  {site.socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-ink transition-colors hover:text-cherry"
                      >
                        <span>{social.label}</span>
                        <span className="text-ink/75">{social.handle} ↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </section>

        {/* Cherry marquee strip */}
        <Marquee items={contactMarqueeItems} label="Availability and response time" />
      </main>
      <Footer />
    </>
  );
}
