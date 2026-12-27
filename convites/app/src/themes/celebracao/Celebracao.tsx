import type { CelebracaoInvitation } from './types'
import './style.css'

export function Celebracao({ invitation }: { invitation: CelebracaoInvitation }) {
  const { date, photos } = invitation

  return <main className="celebracao">
    <div className="celebracao__page">
      <header className="celebracao__top">
        <span>Um convite pra você{invitation.isDemo && <strong className="celebracao__demo"> · Convite demonstrativo</strong>}</span>
        <span className="celebracao__top-date">{date.day} / {date.month}</span>
      </header>

      <section className="celebracao__hero" aria-labelledby="celebracao-title">
        <div>
          <p className="celebracao__eyebrow"><span aria-hidden="true">✳</span> A melhor parte é comemorar junto</p>
          <h1 id="celebracao-title">{invitation.title}<span aria-hidden="true">.</span></h1>
          <p className="celebracao__intro">Bora reunir a família e celebrar mais uma volta ao sol.</p>
          <a className="celebracao__link" href="#detalhes">Confere os detalhes <span aria-hidden="true">↗</span></a>
        </div>

        <div className="celebracao__photos">
          <div className="celebracao__photo-main">
            <img src={photos[0].src} alt={photos[0].alt}/>
            <span>{photos[0].caption}</span>
          </div>
          <div className="celebracao__age"><strong>{invitation.age}</strong><span>anos<br/>de história</span></div>
          <figure className="celebracao__photo-memory">
            <img src={photos[1].src} alt={photos[1].alt}/>
            <figcaption>{photos[1].caption} <span aria-hidden="true">✳</span></figcaption>
          </figure>
        </div>
      </section>

      <section className="celebracao__details" id="detalhes" aria-label="Detalhes da comemoração">
        <div className="celebracao__detail"><span>Quando</span><strong>{date.day} de {date.month}</strong><small>{date.weekday}</small></div>
        <div className="celebracao__detail"><span>Horário</span><strong>{date.time}</strong><small>pode chegar!</small></div>
        <div className="celebracao__detail"><span>Onde</span><strong>{invitation.place}</strong><small>esperamos você</small></div>
      </section>

      <section className="celebracao__message" aria-labelledby="recado-title">
        <div>
          <p className="celebracao__eyebrow"><span aria-hidden="true">✳</span> Pode confirmar na agenda</p>
          <h2 id="recado-title">O recado<br/><em>é esse.</em></h2>
        </div>
        <div className="celebracao__message-body">
          <span className="celebracao__quote" aria-hidden="true">“</span>
          <p>{invitation.message}</p>
        </div>
      </section>

      {photos.length > 2 && <section className="celebracao__gallery" aria-labelledby="gallery-title">
        <div>
          <p className="celebracao__eyebrow"><span aria-hidden="true">✳</span> Pra guardar</p>
          <h2 id="gallery-title">Mais momentos<span>.</span></h2>
        </div>
        <div className="celebracao__gallery-photos">
          {photos.slice(2).map((photo) => <figure key={photo.src}>
            <img src={photo.src} alt={photo.alt} loading="lazy"/>
            <figcaption>{photo.caption}</figcaption>
          </figure>)}
        </div>
      </section>}

      <section className="celebracao__bring" aria-labelledby="bring-title">
        <div><p className="celebracao__eyebrow">Pra não esquecer</p><h2 id="bring-title">O que levar<span>.</span></h2></div>
        <ul>{invitation.bring.map((item, index) => <li key={item}><span aria-hidden="true">0{index + 1}</span>{item}</li>)}</ul>
      </section>
      <footer className="celebracao__footer"><span>Feito pra celebrar junto</span><span>Até lá! <span aria-hidden="true">✳</span></span></footer>
    </div>
  </main>
}
