import CallButtons from './components/CallButtons'
import ThemeToggle from './components/ThemeToggle'
import { FlameIcon } from './components/Icons'
import { BUSINESS, tel2Href, telHref } from './config'
import { trackClick } from './tracking'
import { useTheme } from './useTheme'

const BENEFITS = [
  { icon: '⚡', title: 'Rápido', text: 'Llegamos a tu domicilio en el menor tiempo posible.' },
  { icon: '🛡️', title: 'Seguro', text: 'Personal capacitado y equipo en regla para tu tranquilidad.' },
  { icon: '🤝', title: 'Confiable', text: 'Facturamos tu servicio y te atendemos con amabilidad en cada pedido.' },
]

const STEPS = [
  { n: 1, title: 'Llámanos o escríbenos', text: 'Por teléfono o WhatsApp, como prefieras.' },
  { n: 2, title: 'Dinos tu dirección', text: 'Y cuántos litros necesitas para tu tanque estacionario.' },
  { n: 3, title: 'Recibe tu gas', text: 'Pagas al recibir con efectivo, tarjeta o transferencia.' },
]

const YEAR = new Date().getFullYear()

const PAYMENTS = [
  { icon: '💵', label: 'Efectivo' },
  { icon: '💳', label: 'Tarjeta' },
  { icon: '🏦', label: 'Transferencia' },
]

export default function App() {
  const [mode, setMode] = useTheme()

  return (
    <>
      <header className="topbar">
        <div className="container topbar-inner">
          <a href="#inicio" className="brand" aria-label={BUSINESS.name}>
            <span className="brand-mark"><FlameIcon /></span>
            <span className="brand-name">Lomas <strong>Gas</strong></span>
          </a>
          <div className="topbar-actions">
            <a className="topbar-phone" href={telHref} onClick={() => trackClick('call')}>{BUSINESS.phoneDisplay}</a>
            <ThemeToggle mode={mode} setMode={setMode} />
          </div>
        </div>
      </header>

      <main id="inicio">
        <section className="hero">
          <div className="container hero-inner">
            <p className="eyebrow">Servicio a domicilio · {BUSINESS.serviceAreas.join(' y ')}, {BUSINESS.city}</p>
            <h1>
              Gas LP estacionario a domicilio, <span className="accent">rápido, seguro y confiable</span>
            </h1>
            <p className="lead">
              Llenamos tu tanque estacionario sin que salgas de casa. Llámanos o mándanos
              WhatsApp y te atendemos al momento.
            </p>
            <CallButtons />
            <p className="alt-phone">
              También puedes llamar al <a href={tel2Href} onClick={() => trackClick('call')}>{BUSINESS.phone2Display}</a>
            </p>
            <ul className="hero-pay" aria-label="Formas de pago">
              {PAYMENTS.map((p) => (
                <li key={p.label}><span aria-hidden="true">{p.icon}</span> {p.label}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <h2>¿Por qué Lomas Gas?</h2>
            <div className="grid-3">
              {BENEFITS.map((b) => (
                <article key={b.title} className="card">
                  <div className="card-icon" aria-hidden="true">{b.icon}</div>
                  <h3>{b.title}</h3>
                  <p>{b.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section alt">
          <div className="container">
            <h2>Pedir es muy fácil</h2>
            <ol className="steps">
              {STEPS.map((s) => (
                <li key={s.n} className="step">
                  <span className="step-n">{s.n}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <h2>Formas de pago</h2>
            <div className="grid-3">
              {PAYMENTS.map((p) => (
                <div key={p.label} className="card pay-card">
                  <div className="card-icon" aria-hidden="true">{p.icon}</div>
                  <h3>{p.label}</h3>
                </div>
              ))}
            </div>
            <p className="pay-note">Si lo necesitas, te facturamos tu servicio.</p>
          </div>
        </section>

        <section className="section alt" id="zonas">
          <div className="container">
            <h2>Zonas de servicio</h2>
            <p className="zones-lead">Por ahora llevamos gas a domicilio en estas alcaldías:</p>
            <ul className="zones">
              {BUSINESS.serviceAreas.map((z) => (
                <li key={z} className="zone"><span aria-hidden="true">📍</span> {z}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section final-cta">
          <div className="container">
            <h2>¿Se te acabó el gas?</h2>
            <p className="lead">Te lo llevamos hoy mismo. Un clic y listo.</p>
            <CallButtons />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <p>
            <strong>{BUSINESS.name}</strong> · {BUSINESS.tagline}
          </p>
          <p>
            Tel. y WhatsApp: <a href={telHref}>{BUSINESS.phoneDisplay}</a> · Tel.:{' '}
            <a href={tel2Href}>{BUSINESS.phone2Display}</a> ·{' '}
            <a href={BUSINESS.facebookUrl} target="_blank" rel="noopener noreferrer">Facebook: Lomas Gas</a>
          </p>
          <p>
            Correo: <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a> · Zonas:{' '}
            {BUSINESS.serviceAreas.join(' y ')}
          </p>
          <p className="small">© {YEAR} {BUSINESS.name}. Todos los derechos reservados.</p>
        </div>
      </footer>

      <div className="mobile-bar">
        <CallButtons compact />
      </div>
    </>
  )
}
