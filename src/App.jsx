import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import CurvedCardCanvas from './components/CurvedCardCanvas'
import TestimonialSlider from './components/TestimonialSlider'
import { projects, experience, skills, education, email } from './portfolioData'
import easevia from './assets/projects/easevia.png'
import portrait from './assets/somasundar-portrait-cutout.png'
import namio from './assets/projects/namio_pay.png'
import sigma from './assets/projects/sigma.png'
import aboss from './assets/projects/aboss_portfolio.png'
import civicAi from './assets/projects/civic-ai.jpg'
import sansExport from './assets/projects/sans-export.jpg'
import elytsEdge from './assets/projects/elyts-edge.jpg'

gsap.registerPlugin(ScrollTrigger)

const toolkitLogos = import.meta.glob('./assets/toolkit/*.svg', {
  eager: true,
  import: 'default',
})

const toolkit = [
  ['HTML', 'html'],
  ['CSS', 'css'],
  ['JavaScript', 'javascript'],
  ['TypeScript', 'typescript'],
  ['React.js', 'react'],
  ['Next.js', 'next'],
  ['Tailwind CSS', 'tailwind'],
  ['C#', 'csharp'],
  ['.NET', 'dotnet'],
  ['GSAP', 'gsap'],
  ['WPF', 'wpf'],
  ['Git', 'git'],
]

const works = [
  ['Easevia', 'Flight booking', easevia],
  ['Namio', 'Fintech', namio],
  ['Sigma', 'Web application', sigma],
  ['ABOSS Portfolio', 'Corporate portfolio', aboss],
]

const showcaseCards = [
  { title: ['Easevia'], detail: 'Flight search and booking', image: easevia },
  { title: ['Namio'], detail: 'Fintech web application', image: namio },
]

const projectImages = {
  'Civic AI': civicAi,
  'Sans Export Website': sansExport,
  'Elyts Edge': elytsEdge,
  Easevia: easevia,
  Namio: namio,
  Sigma: sigma,
}
const rollingCards = projects.map(({ title, type, description }) => {
  const words = title.split(' ')
  const splitAt = Math.ceil(words.length / 2)
  return {
    title: [words.slice(0, splitAt).join(' '), words.slice(splitAt).join(' ')].filter(Boolean),
    detail: type,
    description,
    image: projectImages[title],
  }
})
const heroCards = rollingCards.filter(({ image }) => image)

const chapters = [
  { id: 'home', theme: 'blue', dwell: 0.45 },
  { id: 'studio', theme: 'white', dwell: 0.48 },
  { id: 'card', theme: 'lavender', dwell: 1.05 },
  { id: 'works', theme: 'blue', dwell: 0.48 },
  { id: 'audience', theme: 'white', dwell: 0.52 },
  { id: 'ethos', theme: 'lavender', dwell: 0.55 },
  { id: 'testimonials', theme: 'blue', dwell: 0.62 },
  { id: 'directory', theme: 'white', dwell: 1.05 },
  { id: 'contact', theme: 'lavender' },
]

function WorkGrid({ preview = false }) {
  return (
    <div className={preview ? 'work-grid work-grid--preview' : 'work-grid'}>
      {works.map(([title, category, image]) => (
        <article key={title}>
          <img className="campaign-image" src={image} alt="" loading="lazy" decoding="async" />
          <h3>{title}</h3>
          <p>{category}</p>
        </article>
      ))}
    </div>
  )
}

function ChapterContent({ id, sceneMotion, navigate }) {
  switch (id) {
    case 'home':
      return <>
        <h1 className="sr-only">Somasundar S | Frontend Developer</h1>
        <CurvedCardCanvas motionRef={sceneMotion} serviceCards={heroCards} />
        <span className="hero-marketing" aria-hidden="true">Frontend Developer</span>
      </>
    case 'studio':
      return <>
        <h2 className="chapter-title chapter-title--right">About me</h2>
        <div className="studio-art" data-depth>
          <div className="studio-portrait-frame">
            <img className="studio-print" src={portrait} alt="Portrait of Somasundar S" loading="lazy" decoding="async" />
          </div>
        </div>
        <p className="chapter-copy">I&apos;m Somasundar S, a frontend developer based in Ramanathapuram, India, with 4+ years of experience building responsive websites and applications. I focus on accessible interfaces, reusable components, API integration, and performance.</p>
      </>
    case 'card':
      return <div className="chapter-content chapter-content--long" data-travel>
        <div className="chapter-opening">
          <h2 className="chapter-title chapter-title--wide" aria-label="Projects">
            {Array.from('PROJECTS', (letter, index) => (
              <span aria-hidden="true" key={index}>{letter}</span>
            ))}
          </h2>
          <CurvedCardCanvas variant="showcase" motionRef={sceneMotion} serviceCards={showcaseCards} />
        </div>
        <div className="services-details">
          <div className="services-intro">
            <h3>Project carousel</h3>
            <p>Browse selected projects and current freelance work.</p>
          </div>
          <div className="services-rolling">
            <CurvedCardCanvas variant="services" motionRef={sceneMotion} serviceCards={rollingCards} />
            <p className="services-rolling-hint" aria-hidden="true">Drag to rotate</p>
            <ul className="services-grid">
              {projects.map(({ title, description }) => (
                <li className="service-card-content" key={title}>
                  {projectImages[title] && <img src={projectImages[title]} alt="" draggable={false} />}
                  <div>
                    <h4>{title}</h4>
                    <p>{description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    case 'works':
      return <>
        <h2 className="chapter-title">Selected<br />work</h2>
        <div className="chapter-work" data-depth><WorkGrid /></div>
      </>
    case 'audience':
      return <>
        <h2 className="chapter-title">My<br />toolkit</h2>
        <p className="chapter-copy">I build responsive web interfaces, add motion with GSAP, and develop Windows desktop applications with C#, .NET, and WPF.</p>
        <ul className="toolkit-strip" data-depth aria-label="Technologies">
          {toolkit.map(([name, logo]) => (
            <li key={logo}>
              <img src={toolkitLogos[`./assets/toolkit/${logo}.svg`]} alt="" width="56" height="56" loading="lazy" decoding="async" />
              <span>{name}</span>
            </li>
          ))}
        </ul>
      </>
    case 'ethos':
      return <>
        <h2 className="chapter-title chapter-title--wide">Skills</h2>
        <div className="ethos-cards" data-depth>
          {skills.map(([title, description]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </>
    case 'testimonials':
      return <>
        <h2 className="chapter-title">Experience</h2>
        <TestimonialSlider experience={experience} />
        <small className="testimonial-note">Work history</small>
      </>
    case 'directory':
      return <div className="chapter-content chapter-content--long" data-travel>
        <div className="chapter-opening">
          <div className="directory-wordmark" data-directory-title>
            <h2 className="chapter-title chapter-title--wide"><span>Project </span>Library</h2>
          </div>
          <div className="directory-preview" data-directory-preview>
            <div className="directory-window">
              <div className="directory-window-bar">
                <strong>Somasundar S</strong>
                <span>Selected projects</span>
              </div>
              <WorkGrid preview />
            </div>
          </div>
        </div>
        <div className="chapter-copy-grid">
          <p>Explore my work across booking, fintech, and responsive web applications. My current freelance work includes a dental clinic website, an AI project, and an admin mobile app.</p>
          <div className="personal-education">
            <h3>Education</h3>
            <p>Master of Computer Applications (MCA)</p>
            <p>Bharathidasan University · Currently studying</p>
          </div>
        </div>
      </div>
    case 'contact':
      return <>
        <h2 className="chapter-title chapter-title--join">Get <em>in touch</em></h2>
        <div className="join-art" data-depth aria-hidden="true">
          {[easevia, namio, sigma].map((src) => (
            <img key={src} src={src} alt="" loading="lazy" decoding="async" />
          ))}
        </div>
        <address className="chapter-copy personal-contact">
          <a href={'mailto:' + email}>{email}</a>
          <a href="tel:+916381646279">+91 63816 46279</a>
          <a href="https://www.linkedin.com/in/somasundar-s-4b73a6336/">LinkedIn</a>
        </address>
        <div className="chapter-credit">
          <small>© {new Date().getFullYear()} Somasundar S</small>
          <a href="#home" onClick={(event) => navigate(event, 'home')}>Back to top ↑</a>
        </div>
      </>
  }
}

export default function App() {
  const root = useRef(null)
  const stage = useRef(null)
  const progress = useRef(null)
  const controller = useRef(null)
  const sceneMotion = useRef({ hero: 0, showcase: 0, services: 0, reduced: false })

  useLayoutEffect(() => {
    const stageElement = stage.current
    const progressElement = progress.current
    const panels = gsap.utils.toArray('.chapter', stageElement)
    const setActiveChapter = (index) => {
      const { id, theme } = chapters[index]
      stageElement.dataset.active = id
      stageElement.dataset.theme = theme
    }
    const clearActiveChapter = () => {
      delete stageElement.dataset.active
      delete stageElement.dataset.theme
    }
    const fittedHeadings = stageElement.querySelectorAll('#card .chapter-title, #testimonials .chapter-title, #directory .chapter-title')
    const fitHeadings = () => {
      fittedHeadings.forEach((heading) => {
        const availableWidth = heading.parentElement.clientWidth * 0.982
        if (heading.offsetWidth) heading.style.setProperty('--heading-scale', availableWidth / heading.offsetWidth)
      })
    }
    const headingObserver = new ResizeObserver(fitHeadings)
    fittedHeadings.forEach((heading) => {
      headingObserver.observe(heading)
      headingObserver.observe(heading.parentElement)
    })
    fitHeadings()
    const media = gsap.matchMedia(root.current)

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({ smoothWheel: true, lerp: 0.12 })
      const tick = (time) => lenis.raf(time * 1000)
      const updateScroll = () => ScrollTrigger.update()
      lenis.on('scroll', updateScroll)
      gsap.ticker.add(tick)

      const motion = sceneMotion.current
      motion.reduced = false
      motion.services = 0
      const stops = [0]
      let at = 0

      gsap.set(panels, { zIndex: (index) => index + 1 })
      gsap.set(panels.slice(1), {
        yPercent: 115,
        rotation: (index) => index % 2 ? -8 : 8,
        transformOrigin: '50% 50%',
      })
      const directoryTitle = stageElement.querySelector('[data-directory-title]')
      const directoryPreview = stageElement.querySelector('[data-directory-preview]')
      gsap.set(directoryTitle, { yPercent: 28 })
      gsap.set(directoryPreview, { yPercent: 85, rotateX: 14, rotation: -7, scale: 0.94 })

      const timeline = gsap.timeline({ defaults: { ease: 'none' } })
      const textSelector = 'h2, h3, h4, p, small, .directory-window-bar > *, .chapter-credit a, .curved-track, .curved-controls'
      const lateTextSelector = '.services-details, .chapter-copy-grid'
      const textReveals = []
      const textTargets = (section) => Array.from(section.querySelectorAll(textSelector)).filter(
        (element) => !element.closest('.curved-slider') || element.matches('.curved-track, .curved-controls'),
      )
      const queueTextReveal = (targets, start) => {
        if (!targets.length) return
        gsap.set(targets, {
          attr: { 'data-scroll-text': '' },
          '--scroll-text-y': (_, element) => element.matches('h2') ? '56px' : '26px',
          '--scroll-text-opacity': 0,
        })
        const animation = gsap.to(targets, {
          paused: true,
          '--scroll-text-y': '0px',
          '--scroll-text-opacity': 1,
          duration: 0.62,
          stagger: { amount: Math.min(0.35, (targets.length - 1) * 0.075) },
          ease: 'power3.out',
        })
        textReveals.push({ animation, start })
      }

      panels.slice(0, -1).forEach((outgoing, index) => {
        const incoming = panels[index + 1]
        const { dwell } = chapters[index]
        const travel = outgoing.querySelector('[data-travel]')
        const depth = incoming.querySelector('[data-depth]')
        const strip = outgoing.querySelector('.toolkit-strip')
        const transition = at + dwell
        queueTextReveal(textTargets(incoming).filter((element) => !element.closest(lateTextSelector)), transition + 0.74)

        if (travel) {
          const hold = outgoing.id === 'card' || outgoing.id === 'directory' ? 0.32 : 0
          const distance = outgoing.id === 'card'
            ? { y: () => Math.min(0, outgoing.clientHeight - travel.offsetHeight) }
            : { yPercent: -58 }
          timeline.to(travel, { ...distance, duration: dwell - hold }, at + hold)
          queueTextReveal(textTargets(travel).filter((element) => element.closest(lateTextSelector)), at + hold + 0.34)
        }
        if (outgoing.id === 'card') {
          timeline.fromTo(motion, { services: 0 }, {
            services: 1, duration: dwell - 0.32, immediateRender: false,
          }, at + 0.32)
        }
        if (strip) {
          timeline.to(strip, { xPercent: -12, duration: dwell }, at)
        }
        if (outgoing.id !== 'home') {
          timeline.to(outgoing, { yPercent: -13, duration: 0.9, ease: 'sine.inOut' }, transition)
        }
        timeline.to(incoming, { yPercent: 0, rotation: 0, duration: 0.9, ease: 'power2.inOut' }, transition)
        if (depth) {
          timeline.fromTo(depth, { y: 100 }, { y: 0, duration: 0.72, ease: 'power2.out', immediateRender: false }, transition + 0.18)
        }
        if (incoming.id === 'directory') {
          timeline.to(directoryTitle, { yPercent: 0, duration: 0.72, ease: 'power2.out' }, transition)
          timeline.to(directoryPreview, {
            yPercent: 0, rotateX: 0, rotation: 0, scale: 1, duration: 0.86, ease: 'power2.out',
          }, transition + 0.04)
        }

        at = transition + 0.9
        stops.push(at)
      })
      timeline.to('.join-art img', {
        yPercent: -40,
        rotation: (index) => index % 2 ? -12 : 9,
        ease: 'sine.inOut',
        duration: 0.48,
        stagger: 0.08,
      }, at)

      stageElement.dataset.animated = 'true'
      let previous = -1
      const update = () => {
        const time = timeline.time()
        const active = stops.findLastIndex((stop) => time + 0.12 >= stop)
        motion.hero = gsap.utils.clamp(0, 1, time / stops[1])
        const cardStart = stops[1] + chapters[1].dwell
        motion.showcase = gsap.utils.clamp(0, 1, (time - cardStart) / (stops[3] - cardStart))
        progressElement.style.transform = 'scaleX(' + timeline.progress() + ')'
        if (active !== previous) {
          previous = active
          setActiveChapter(active)
          panels.forEach((panel, index) => {
            panel.inert = index !== active
          })
        }
      }
      timeline.eventCallback('onUpdate', update)

      const trigger = ScrollTrigger.create({
        animation: timeline,
        trigger: stageElement,
        start: 'top top',
        end: () => '+=' + Math.round(timeline.duration() * stageElement.clientHeight),
        pin: true,
        scrub: true,
        invalidateOnRefresh: true,
        onRefresh: update,
      })

      textReveals.forEach(({ animation, start }) => {
        ScrollTrigger.create({
          animation,
          start: () => trigger.start + (trigger.end - trigger.start) * start / timeline.duration(),
          end: 'max',
          toggleActions: 'play none none reverse',
        })
      })

      controller.current = {
        go(id) {
          const index = chapters.findIndex((chapter) => chapter.id === id)
          const offset = stops[index] / timeline.duration()
          lenis.scrollTo(trigger.start + (trigger.end - trigger.start) * offset)
        },
      }
      update()

      return () => {
        controller.current = null
        delete stageElement.dataset.animated
        clearActiveChapter()
        progressElement.style.removeProperty('transform')
        panels.forEach((panel) => { panel.inert = false })
        gsap.ticker.remove(tick)
        lenis.off('scroll', updateScroll)
        lenis.destroy()
      }
    })

    media.add('(prefers-reduced-motion: reduce)', () => {
      sceneMotion.current.reduced = true
      let previous = -1
      const updateVisibleChapter = () => {
        const index = panels.findIndex((panel) => panel.getBoundingClientRect().bottom > 1)
        if (index >= 0 && index !== previous) {
          previous = index
          setActiveChapter(index)
        }
      }
      updateVisibleChapter()
      window.addEventListener('scroll', updateVisibleChapter, { passive: true })
      window.addEventListener('resize', updateVisibleChapter)
      return () => {
        window.removeEventListener('scroll', updateVisibleChapter)
        window.removeEventListener('resize', updateVisibleChapter)
        clearActiveChapter()
      }
    })

    return () => {
      headingObserver.disconnect()
      media.revert()
    }
  }, [])

  const navigate = (event, id) => {
    if (!controller.current || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    controller.current.go(id)
  }

  return (
    <div className="portfolio" ref={root}>
      <div className="portfolio-progress" ref={progress} aria-hidden="true" />
      <header className="portfolio-header">
        <a className="portfolio-logo" href="#home" onClick={(event) => navigate(event, 'home')}>
          Somasundar S
        </a>
        <nav aria-label="Main navigation">
          {[['works', 'Work'], ['ethos', 'Skills'], ['testimonials', 'Experience'], ['contact', 'Contact']].map(([id, label]) => (
            <a key={id} href={'#' + id} onClick={(event) => navigate(event, id)}>{label}</a>
          ))}
        </nav>
      </header>

      <main ref={stage} className="chapter-stage">
        {chapters.map(({ id, theme }) => (
          <section
            key={id}
            id={id}
            className={'chapter chapter--' + theme}
            aria-label={id === 'home' ? 'Home' : undefined}
          >
            <ChapterContent id={id} sceneMotion={sceneMotion} navigate={navigate} />
          </section>
        ))}
      </main>

      <a
        className="portfolio-action"
        href="#contact"
        onClick={(event) => navigate(event, 'contact')}
      >
        <span>Let&apos;s talk</span><span aria-hidden="true">↗</span>
      </a>
    </div>
  )
}
