import { useEffect, useMemo, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

type CatalogItem = {
  id: string
  name: string
  tag: string
  price: string
}

const CATALOG: CatalogItem[] = [
  { id: 'noir-01', name: 'Noir Lace', tag: 'Lencería', price: '$—' },
  { id: 'ritual-02', name: 'Ritual Silk', tag: 'Accesorios', price: '$—' },
  { id: 'obsidian-03', name: 'Obsidian Matte', tag: 'Cuidado', price: '$—' },
  { id: 'velvet-04', name: 'Velvet Night', tag: 'Lencería', price: '$—' },
  { id: 'thorn-05', name: 'Thorn Rose', tag: 'Accesorios', price: '$—' },
  { id: 'crypt-06', name: 'Crypt Candle', tag: 'Ambiente', price: '$—' },
]

function useReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (!mq) return
    const onChange = () => setReduced(Boolean(mq.matches))
    onChange()
    mq.addEventListener?.('change', onChange)
    return () => mq.removeEventListener?.('change', onChange)
  }, [])
  return reduced
}

function AgeGate({ onAccept }: { onAccept: () => void }) {
  return (
    <div className="ageGate" role="dialog" aria-modal="true" aria-label="Confirmación de edad">
      <div className="ageGateCard">
        <div className="ageGateKicker">Contenido para adultos</div>
        <h2 className="ageGateTitle">¿Eres mayor de 18?</h2>
        <p className="ageGateText">
          Esta tienda es para mayores de edad. Discreción total: empaques sin marcas.
        </p>
        <div className="ageGateActions">
          <button className="btn btnPrimary" onClick={onAccept}>
            Sí, entrar
          </button>
          <a className="btn btnGhost" href="https://www.google.com" rel="noreferrer">
            Salir
          </a>
        </div>
        <p className="ageGateFineprint">
          Al entrar confirmas que cumples la mayoría de edad en tu país.
        </p>
      </div>
    </div>
  )
}

function App() {
  const reducedMotion = useReducedMotion()
  const rootRef = useRef<HTMLDivElement | null>(null)
  const [ageOk, setAgeOk] = useState(() => localStorage.getItem('inferna_age_ok') === '1')
  const [scrollProgress, setScrollProgress] = useState(0)

  const bgUrl = useMemo(() => {
    const envUrl = import.meta.env.VITE_BG_URL as string | undefined
    return envUrl?.trim() ? envUrl : '/bg-4k-bw.gif'
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement
      const max = Math.max(1, doc.scrollHeight - doc.clientHeight)
      setScrollProgress(doc.scrollTop / max)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (reducedMotion) return
    const root = rootRef.current
    if (!root) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.reveal',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          stagger: 0.06,
          scrollTrigger: {
            trigger: '.revealScope',
            start: 'top 80%',
          },
        },
      )

      gsap.to('.bgMedia', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: 'body',
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      })

      gsap.fromTo(
        '.card',
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power2.out',
          stagger: 0.08,
          scrollTrigger: {
            trigger: '#catalogo',
            start: 'top 70%',
          },
        },
      )
    }, root)

    return () => ctx.revert()
  }, [reducedMotion])

  const acceptAge = () => {
    localStorage.setItem('inferna_age_ok', '1')
    setAgeOk(true)
  }

  return (
    <div ref={rootRef} className="app">
      {!ageOk ? <AgeGate onAccept={acceptAge} /> : null}

      <div className="bg">
        <div className="bgMedia" style={{ backgroundImage: `url("${bgUrl}")` }} />
        <div className="bgVignette" />
        <div className="bgNoise" />
      </div>

      <div className="progress" aria-hidden="true">
        <div className="progressBar" style={{ transform: `scaleY(${scrollProgress})` }} />
      </div>

      <header className="nav">
        <div className="navInner">
          <a className="brand" href="#inicio">
            <span className="brandMark" aria-hidden="true">
              IN
            </span>
            <span className="brandText">Inferna</span>
          </a>
          <nav className="navLinks" aria-label="Navegación">
            <a href="#catalogo">Catálogo</a>
            <a href="#discrecion">Discreción</a>
            <a href="#faq">FAQ</a>
          </nav>
          <div className="navCtas">
            <a className="btn btnGhost" href="#catalogo">
              Ver catálogo
            </a>
            <a className="btn btnPrimary" href="#newsletter">
              Acceso temprano
            </a>
          </div>
        </div>
      </header>

      <main>
        <section id="inicio" className="heroSection">
          <div className="heroInner">
            <p className="kicker">Boutique gótica · Blanco/negro · Discreta</p>
            <h1 className="heroTitle">
              Un catálogo curado para noches largas.
              <span className="heroAccent"> Estética primero.</span>
            </h1>
            <p className="heroLead">
              Experiencia inmersiva con scroll. Selección fina, envío discreto, y una atmósfera
              diseñada para sentirse como un ritual.
            </p>
            <div className="heroActions">
              <a className="btn btnPrimary" href="#catalogo">
                Explorar catálogo
              </a>
              <a className="btn btnGhost" href="#discrecion">
                Ver garantías
              </a>
            </div>
            <div className="scrollCue" aria-hidden="true">
              <span className="scrollDot" />
              <span className="scrollText">Scroll down</span>
            </div>
          </div>
        </section>

        <section className="section revealScope" aria-labelledby="manifiesto">
          <div className="container twoCol">
            <div>
              <h2 id="manifiesto" className="reveal">
                Manifiesto
              </h2>
              <p className="reveal">
                Oscuro no es explícito. Es intención, textura, silencio. Diseñamos una tienda que se
                siente como un club privado: minimalista, gótica, y cuidadosamente curada.
              </p>
            </div>
            <div className="statGrid">
              <div className="stat reveal">
                <div className="statNum">0%</div>
                <div className="statLabel">branding en empaque</div>
              </div>
              <div className="stat reveal">
                <div className="statNum">24h</div>
                <div className="statLabel">procesamiento (meta)</div>
              </div>
              <div className="stat reveal">
                <div className="statNum">∞</div>
                <div className="statLabel">mood: nocturno</div>
              </div>
            </div>
          </div>
        </section>

        <section id="catalogo" className="section" aria-labelledby="catalogo-title">
          <div className="container">
            <div className="sectionHead">
              <h2 id="catalogo-title">Catálogo</h2>
              <p className="muted">
                Muestra conceptual para la landing. Luego conectamos tu backend / Shopify / WooCommerce.
              </p>
            </div>
            <div className="filters" aria-label="Filtros">
              <button className="chip chipActive" type="button">
                Destacados
              </button>
              <button className="chip" type="button">
                Lencería
              </button>
              <button className="chip" type="button">
                Accesorios
              </button>
              <button className="chip" type="button">
                Ambiente
              </button>
              <button className="chip" type="button">
                Cuidado
              </button>
            </div>
            <div className="grid" role="list">
              {CATALOG.map((it) => (
                <article key={it.id} className="card" role="listitem">
                  <div className="cardMedia" aria-hidden="true">
                    <div className="cardRune">{it.id.split('-')[0].toUpperCase()}</div>
                  </div>
                  <div className="cardBody">
                    <div className="cardTop">
                      <div className="pill">{it.tag}</div>
                      <div className="price">{it.price}</div>
                    </div>
                    <h3 className="cardTitle">{it.name}</h3>
                    <p className="cardText">
                      Descripción breve, elegante y no explícita. Textura, materiales, cuidados.
                    </p>
                    <div className="cardActions">
                      <button className="btn btnGhost" type="button">
                        Detalles
                      </button>
                      <button className="btn btnPrimary" type="button">
                        Añadir
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="discrecion" className="section revealScope" aria-labelledby="discrecion-title">
          <div className="container twoCol">
            <div>
              <h2 id="discrecion-title" className="reveal">
                Discreción y confianza
              </h2>
              <ul className="checklist">
                <li className="reveal">
                  <span className="check" aria-hidden="true" />
                  Empaque neutro, sin logotipos
                </li>
                <li className="reveal">
                  <span className="check" aria-hidden="true" />
                  Métodos de pago habituales
                </li>
                <li className="reveal">
                  <span className="check" aria-hidden="true" />
                  Soporte privado (chat / correo)
                </li>
              </ul>
            </div>
            <div className="quote reveal">
              “Gótico, minimal y con interacción. Que la tienda se sienta como un ritual.”
              <span className="quoteBy">— Brief</span>
            </div>
          </div>
        </section>

        <section id="faq" className="section" aria-labelledby="faq-title">
          <div className="container">
            <div className="sectionHead">
              <h2 id="faq-title">FAQ</h2>
              <p className="muted">Lo esencial, sin ruido.</p>
            </div>
            <div className="faq">
              <details>
                <summary>¿El fondo GIF 4K puede cambiarse?</summary>
                <p>
                  Sí. Pon tu archivo en `public/bg-4k-bw.gif` o define `VITE_BG_URL` (GIF o video
                  posterizado).
                </p>
              </details>
              <details>
                <summary>¿Esto ya es una tienda funcional?</summary>
                <p>
                  Es una landing + catálogo mock. Se conecta después a tu stack (Shopify, WooCommerce,
                  backend propio).
                </p>
              </details>
              <details>
                <summary>¿Las animaciones afectan rendimiento?</summary>
                <p>
                  Usamos animaciones “scrub” suaves y respetamos `prefers-reduced-motion`. El fondo
                  es lo más pesado: conviene optimizarlo.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section id="newsletter" className="section">
          <div className="container cta">
            <div>
              <h2>Acceso temprano</h2>
              <p className="muted">Lanzamiento, drops y ofertas discretas.</p>
            </div>
            <form
              className="form"
              onSubmit={(e) => {
                e.preventDefault()
                alert('Listo: aquí conectaríamos tu provider de email.')
              }}
            >
              <label className="srOnly" htmlFor="email">
                Email
              </label>
              <input id="email" className="input" placeholder="tu@email.com" type="email" required />
              <button className="btn btnPrimary" type="submit">
                Unirme
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footerInner">
          <div className="muted">© {new Date().getFullYear()} Inferna</div>
          <div className="footerLinks">
            <a href="#inicio">Arriba</a>
            <a href="#catalogo">Catálogo</a>
            <a href="#faq">FAQ</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
