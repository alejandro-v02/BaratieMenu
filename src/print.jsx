import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { pages, mysteryBox } from './menuData'
import Badge from './Badge'
import Icon from './Icon'
import { Chest } from './Chest'
import './print.css'

const BADGE = 152
const berry = (p) => (p.startsWith('+') ? `+฿${p.slice(1)}` : `฿${p}`)

// todas las secciones del menú por título, en el orden de la carta web
const S = {}
pages.forEach((p) => p.sections.forEach((s) => (S[s.title] = s)))
const bebidas = pages.find((p) => p.title === 'Bebidas')

function Item({ it }) {
  if (it.desc) {
    const rank = it.rank || (it.tag ? [it.tag.split(' ')[0], it.tag.split(' ').slice(1).join(' ')] : null)
    return (
      <li className="p-item p-item-desc">
        <div className="p-top">
          <span className="p-name-chip">{it.name}</span>
          <span className="p-price">{berry(it.price)}</span>
        </div>
        <div className="p-card">
          {rank && (
            <span className="p-rank">
              <span>{rank[0]}</span>
              <b>{rank[1]}</b>
            </span>
          )}
          <p>{it.desc}</p>
        </div>
      </li>
    )
  }
  return (
    <li className="p-item p-item-simple">
      <div className="p-text">
        {it.tag && <small>{it.tag}</small>}
        <span>{it.name}</span>
      </div>
      <span className="p-price">{berry(it.price)}</span>
    </li>
  )
}

function Heads({ title, quote, small }) {
  return (
    <div className={`p-banners${small ? ' small' : ''}`}>
      <div className="p-pennant p-pennant-title">
        <h2>{title}</h2>
      </div>
      {quote && (
        <div className="p-pennant p-pennant-quote">
          <p>“{quote}”</p>
        </div>
      )}
    </div>
  )
}

function Block({ sec, side = 'left', cols = 1, children }) {
  return (
    <section className={`p-section side-${side}`}>
      <div className="p-head">
        {sec.photo || (sec.icon && !sec.noBadge) ? <Badge icon={sec.icon} photo={sec.photo} size={BADGE} /> : null}
        <Heads title={sec.title} quote={sec.quote} />
      </div>
      {sec.items && <ul className={`p-items cols-${cols}`}>{sec.items.map((it) => <Item key={it.name} it={it} />)}</ul>}
      {children}
    </section>
  )
}

function Scoops({ chips }) {
  return (
    <div className="p-scoops-wrap">
      <div className="p-cone-ticket">
        <span>{chips.label}</span>
        <b>{berry(chips.price)}</b>
      </div>
      <div className="p-scoops">
        {chips.flavors.map((f) => (
          <div className="p-scoop" key={f.name} style={{ '--c': f.color, '--s': f.swirl }}>
            <span className={`p-ball${f.chunks ? ' chunks' : ''}${f.swirl ? ' swirl' : ''}`}>
              <i />
            </span>
            <span className="p-cone" />
            <b>{f.name}</b>
          </div>
        ))}
      </div>
    </div>
  )
}

// Anuncio compacto de la Cajita Sorpresa: una franja entre los platos, con el cofre, lo que trae y el precio
function BoxAd({ box }) {
  return (
    <div className="p-ad">
      <svg className="p-ad-cloud" viewBox="0 0 300 130" preserveAspectRatio="none" aria-hidden="true">
        <path className="shadow" transform="translate(4 5)" d="M60 108C20 108 10 70 42 62C38 28 90 18 108 42C125 8 190 8 205 40C235 22 285 42 262 74C300 85 280 118 245 108C225 126 185 124 170 108C150 126 105 124 92 108C80 118 70 114 60 108Z" />
        <path className="main" d="M60 108C20 108 10 70 42 62C38 28 90 18 108 42C125 8 190 8 205 40C235 22 285 42 262 74C300 85 280 118 245 108C225 126 185 124 170 108C150 126 105 124 92 108C80 118 70 114 60 108Z" />
      </svg>
      <div className="p-ad-ribbon">¡CAJITA INFANTIL!</div>
      <div className="p-ad-chest">
        <Chest open />
      </div>
      <div className="p-ad-info">
        <h3>CAJITA SORPRESA</h3>
        <p className="p-ad-list">
          {box.items.map((it, i) => (
            <span key={it.name}>
              {i > 0 && <i> · </i>}
              {it.name}
            </span>
          ))}
        </p>
        <p className="p-ad-tag">{box.tagline}</p>
      </div>
      <div className="p-ad-price">
        <small>PRECIO</small>
        <b>{berry(box.price)}</b>
      </div>
    </div>
  )
}

// Portada: el logo original en un marco (así su fondo de mapa se ve como parte del diseño) y el eslogan
// Portada: Chopper a un lado, el logo en el centro y los tres piratas asomándose por el borde de la hoja
function Cover() {
  return (
    <header className="p-cover">
      <img className="p-side p-side-left" src="/personajes/personaje-4.png" alt="" />
      <div className="p-logo">
        <img src="/logo-baratie.png" alt="Baratie, Rey de los piratas" />
      </div>
      <img className="p-side p-side-right" src="/personajes/personaje-1.png" alt="" />
    </header>
  )
}

function Footer({ n }) {
  return <div className="p-footer">Baratie · El Rey Pirata — {n}</div>
}

const Deco = ({ src, cls = "" }) => <img className={`p-deco ${cls}`} src={src} alt="" />

function App() {
  return (
    <>
      {/* PÁGINA 1: portada, entradas y hamburguesas */}
      <div className="sheet">
        <Cover />
        <Block sec={S["Entradas"]} side="left" cols={2} />
        <Block sec={S["Hamburguesas"]} side="right" />
        <div className="p-slogan">“El sabor de un verdadero Pirata”</div>
      </div>

      {/* PÁGINA 2: hot dogs y otras delicias, con el barco */}
      <div className="sheet">
        <Block sec={S["Hot Dogs"]} side="left" />
        <Block sec={S["Otras Delicias"]} side="right" />
        <Footer n={2} />
      </div>

      {/* PÁGINA 3: especiales, anuncio de la cajita, bebidas y limonadas */}
      <div className="sheet">
        <Block sec={S["Especiales"]} side="left" />
        <BoxAd box={mysteryBox} />
        <section className="p-section side-right">
          <div className="p-head">
            <Badge icon={bebidas.icon} photo={bebidas.photo} size={BADGE} />
            <Heads title={bebidas.title} quote={bebidas.subtitle} />
          </div>
        </section>
        <Block sec={S["Limonadas"]} side="left" cols={2} />
        <Footer n={3} />
      </div>

      {/* PÁGINA 4: sodas y granizados, con los chibis */}
      <div className="sheet">
        <Block sec={S["Sodas Saborizadas"]} side="right" cols={2} />
        <Block sec={S["Granizados"]} side="left" cols={2} />
        <Deco src="/personajes/personaje-5.png" cls="chibis" />
        <Footer n={4} />
      </div>

      {/* PÁGINA 5: malteadas, helados y cierre con la mesa */}
      <div className="sheet">
        <Block sec={S["Malteadas"]} side="right" cols={2} />
        <section className="p-section side-left">
          <div className="p-head">
            <Badge icon={S["Helados"].icon} photo={S["Helados"].photo} size={BADGE} />
            <Heads title={S["Helados"].title} quote={S["Helados"].quote} />
          </div>
          <Scoops chips={S["Helados"].chips} />
        </section>
        <div className="p-final">
          <div className="p-final-msg">
            <p>Pequeños antojos y grandes sabores</p>
            <strong>¡La combinación perfecta para tu aventura!</strong>
          </div>
          <img src="/personajes/final.png" alt="" />
        </div>
      </div>
    </>
  )
}

createRoot(document.getElementById("print-root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
