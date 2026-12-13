import { useState } from 'react'

const LINKS = {
  whatsapp: 'https://wa.me/923126053011',
  behance: 'https://www.behance.net/aroojimran3',
  linkedin: 'https://www.linkedin.com/in/arooj-imran-5a649042b/',
  contraInvitation: 'https://contra.com/s/Mb7qRoU3-custom-invitation-card-design',
}

const services = [
  {
    icon: '🌐',
    title: 'Websites',
    text: 'Modern, fast and responsive websites for restaurants, cafés, agencies and small businesses — designed to look premium on every screen.',
  },
  {
    icon: '🎨',
    title: 'Posters',
    text: 'Eye-catching poster and social media designs with bold colour, strong contrast and clear text hierarchy that stops the scroll.',
  },
  {
    icon: '✨',
    title: 'Logos',
    text: 'Clean, memorable logo designs in many styles — luxury, minimal, vintage, geometric and more — matched to your brand.',
  },
  {
    icon: '💌',
    title: 'Invitation Cards',
    text: 'Beautiful custom invitation cards for weddings, Nikah, Walima, Mehndi, birthdays and every special occasion.',
  },
]

const projects = [
  {
    title: 'The Golden Fork',
    category: 'Premium Restaurant Website',
    text: 'A dark, luxury one-page restaurant website with a rich gold palette, menu showcase and reservation section.',
    live: 'https://the-golden-fork-six.vercel.app',
    gradient: 'from-amber-500/30 via-yellow-600/10 to-transparent',
    accent: 'text-amber-400',
    emoji: '🍽️',
  },
  {
    title: 'Brew & Bloom',
    category: 'Premium Coffee Shop Website',
    text: 'A warm, premium coffee shop website with menu, about, gallery and contact sections — built with React and TypeScript.',
    live: 'https://brew-and-bloom-eosin.vercel.app',
    gradient: 'from-orange-500/30 via-amber-700/10 to-transparent',
    accent: 'text-orange-400',
    emoji: '☕',
  },
  {
    title: 'Nova Digital Agency',
    category: 'Digital Agency Website',
    text: 'A bold digital agency website with services, portfolio and contact sections in a modern, confident style.',
    live: 'https://nova-digital-agency-nu.vercel.app',
    gradient: 'from-blue-600/30 via-indigo-600/10 to-transparent',
    accent: 'text-blue-400',
    emoji: '🚀',
  },
]

const skills = [
  'Graphic Design',
  'Web Design',
  'Logo Design',
  'Invitation Cards',
  'Poster Design',
  'Canva',
  'Figma',
  'React',
  'TypeScript',
  'Tailwind CSS',
  'MS Word',
  'MS Excel',
  'MS PowerPoint',
  'UI / UX Design',
]

function SectionHeading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="mb-10 text-center sm:mb-14">
      <p className="mb-3 text-sm font-bold tracking-[0.25em] text-blue-500 uppercase">{kicker}</p>
      <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{title}</h2>
    </div>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const nav = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <div className="min-h-screen bg-[#05060a] text-slate-100">
      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-[#05060a]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#home" className="text-2xl font-extrabold tracking-tight text-white">
            Arooj<span className="text-blue-600">.</span>
          </a>
          <nav className="hidden items-center gap-8 md:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-slate-300 transition hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              Hire Me
            </a>
          </nav>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-2xl text-white md:hidden"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
        {menuOpen && (
          <nav className="border-t border-white/5 px-5 py-4 md:hidden">
            <div className="flex flex-col gap-3">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-1 text-base font-medium text-slate-200"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden px-5 pt-36 pb-20 sm:px-8 sm:pt-44 sm:pb-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(37,99,235,0.28),transparent_70%)]"
        />
        <div className="relative mx-auto max-w-4xl text-center">
          <p className="mb-6 inline-block rounded-full border border-blue-600/40 bg-blue-600/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-blue-400 uppercase">
            Available for freelance work
          </p>
          <h1 className="text-5xl leading-[1.05] font-extrabold tracking-tight text-white sm:text-7xl">
            Hi, I&apos;m <span className="text-blue-600">Arooj</span>
            <br />
            <span className="text-blue-600">Imran</span>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-xl text-slate-300 sm:text-2xl">
            Graphic &amp; Web Designer specialising in{' '}
            <span className="font-semibold text-blue-500">Websites</span>,{' '}
            <span className="font-semibold text-blue-500">Posters</span>,{' '}
            <span className="font-semibold text-blue-500">Logos</span> &amp;{' '}
            <span className="font-semibold text-blue-500">Invitation Cards</span>
          </p>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            I design attractive, high-contrast visuals and modern websites that help brands look
            professional and turn visitors into customers. BS Artificial Intelligence student at
            the University of Wah.
          </p>
          <div className="mx-auto mt-10 flex max-w-md flex-col gap-4 sm:max-w-none sm:flex-row sm:justify-center">
            <a
              href="#contact"
              className="rounded-xl bg-blue-600 px-10 py-4 text-base font-bold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500"
            >
              Contact Me
            </a>
            <a href={LINKS.whatsapp} target="_blank" rel="noreferrer" className="rounded-xl bg-[#25D366] px-10 py-4 text-base font-bold text-white shadow-lg transition hover:bg-[#1eb85a]">WhatsApp Me</a>
            <a
              href={LINKS.behance}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border-2 border-blue-600/70 px-10 py-4 text-base font-bold text-blue-500 transition hover:bg-blue-600/10"
            >
              👁 View Portfolio
            </a>
            <a
              href="#projects"
              className="rounded-xl border-2 border-blue-600/70 px-10 py-4 text-base font-bold text-blue-500 transition hover:bg-blue-600/10"
            >
              ⬇ My Projects
            </a>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading kicker="What I Do" title="My Services" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <article
                key={service.title}
                className="rounded-2xl border border-white/8 bg-white/[0.03] p-7 transition hover:border-blue-600/50 hover:bg-blue-600/[0.06]"
              >
                <div className="mb-5 text-4xl" aria-hidden="true">
                  {service.icon}
                </div>
                <h3 className="mb-3 text-xl font-bold text-white">{service.title}</h3>
                <p className="text-sm leading-relaxed text-slate-400">{service.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading kicker="Portfolio" title="Featured Projects" />
          <div className="grid gap-6 md:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="flex flex-col overflow-hidden rounded-2xl border border-white/8 bg-white/[0.03] transition hover:border-blue-600/50"
              >
                <div
                  className={`flex h-44 items-center justify-center bg-gradient-to-br ${project.gradient}`}
                >
                  <span className="text-6xl" aria-hidden="true">
                    {project.emoji}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <p className={`mb-2 text-xs font-bold tracking-widest uppercase ${project.accent}`}>
                    {project.category}
                  </p>
                  <h3 className="mb-3 text-2xl font-bold text-white">{project.title}</h3>
                  <p className="mb-6 flex-1 text-sm leading-relaxed text-slate-400">
                    {project.text}
                  </p>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-500"
                  >
                    View Live Website ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-10 text-center text-slate-400">
            See hundreds more designs, logos and invitation cards on my{' '}
            <a
              href={LINKS.behance}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-blue-500 hover:text-blue-400"
            >
              Behance portfolio
            </a>
            .
          </p>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-4xl">
          <SectionHeading kicker="Skills" title="Tools &amp; Expertise" />
          <div className="flex flex-wrap justify-center gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-blue-600/40 bg-blue-600/10 px-5 py-2.5 text-sm font-semibold text-slate-100"
              >
                {skill}
              </span>
            ))}
          </div>
          <div className="mt-12 grid gap-6 text-center sm:grid-cols-3">
            <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-7">
              <p className="text-3xl font-extrabold text-blue-500">3</p>
              <p className="mt-2 text-sm text-slate-400">Live websites published</p>
            </div>
            <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-7">
              <p className="text-3xl font-extrabold text-blue-500">BS AI</p>
              <p className="mt-2 text-sm text-slate-400">University of Wah</p>
            </div>
            <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-7">
              <p className="text-3xl font-extrabold text-blue-500">MOS</p>
              <p className="mt-2 text-sm text-slate-400">
                Microsoft Office Specialist — Word, Excel &amp; PowerPoint
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative overflow-hidden px-5 py-20 sm:px-8 sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_100%,rgba(37,99,235,0.25),transparent_70%)]"
        />
        <div className="relative mx-auto max-w-3xl text-center">
          <SectionHeading kicker="Contact" title="Let's Work Together" />
          <p className="-mt-4 mb-10 text-lg text-slate-400">
            Need a website, logo, poster or invitation card? Reach me on any of these platforms —
            I&apos;d love to hear about your project.
          </p>
          <div className="mx-auto flex max-w-md flex-col gap-4">
            <a
              href={LINKS.contraInvitation}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl bg-blue-600 px-8 py-4 text-base font-bold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500"
            >
              Order an Invitation Card on Contra
            </a>
            <a
              href={LINKS.behance}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border-2 border-blue-600/70 px-8 py-4 text-base font-bold text-blue-500 transition hover:bg-blue-600/10"
            >
              Behance Portfolio
            </a>
            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border-2 border-blue-600/70 px-8 py-4 text-base font-bold text-blue-500 transition hover:bg-blue-600/10"
            >
              Connect on LinkedIn
            </a>
            <a href={LINKS.whatsapp} target="_blank" rel="noreferrer" className="rounded-xl bg-[#25D366] px-8 py-4 text-base font-bold text-white shadow-lg transition hover:bg-[#1eb85a]">Chat on WhatsApp</a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/5 px-5 py-8 text-center text-sm text-slate-500">
        <p>
          © {new Date().getFullYear()} Arooj Imran — Graphic &amp; Web Designer · Pixel Posters
        </p>
      </footer>
    </div>
  )
}
