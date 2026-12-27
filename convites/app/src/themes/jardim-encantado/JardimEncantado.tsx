import { useEffect, useRef, useState } from 'react'
import { Icon } from '../../components/Icon'
import { PixKey } from '../../components/PixKey'
import { RsvpForm } from '../../components/RsvpForm'
import { Modal } from './Modal'
import type { JardimEncantadoInvitation } from './types'
import './style.css'

type Panel = 'presenca' | 'traje' | 'local' | 'presentes'

export function JardimEncantado({ invitation: i }: { invitation: JardimEncantadoInvitation }) {
  const [phase, setPhase] = useState<'closed' | 'opening' | 'open'>('closed')
  const invitationTitle = useRef<HTMLHeadingElement>(null)
  const [panel, setPanel] = useState<Panel | null>(null)
  const [name, setName] = useState('')
  const [guests, setGuests] = useState('1')

  useEffect(() => {
    if (phase !== 'opening') return
    const timer = window.setTimeout(() => setPhase('open'), 4800)
    return () => window.clearTimeout(timer)
  }, [phase])

  useEffect(() => {
    if (phase === 'open') invitationTitle.current?.focus({ preventScroll: true })
  }, [phase])

  function openInvitation() {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setPhase(reduceMotion ? 'open' : 'opening')
  }

  return <main className={`theme-jardim-encantado experience experience--${phase}`}>
    <div className="sky" aria-hidden="true"><div className="sky__moon"/><div className="sky__stars"/></div>
    {i.isDemo && <div className="demo-label">Convite demonstrativo <span>·</span> dados fictícios</div>}
    {phase === 'opening' && <div className="opening-portrait" aria-hidden="true"><div className="opening-portrait__frame"><img src={i.portrait.src} alt=""/></div><span>Uma história encantada começa aqui</span></div>}

    {phase !== 'open' ? <section className="cover" aria-labelledby="cover-title">
      <div className="cover__top"><span className="line"/><span>um convite para você</span><span className="line"/></div>
      <div className="cover__intro"><span className="tiny-star">✦</span><p>Uma história especial<br/>está prestes a começar</p></div>
      <div className="envelope" aria-hidden="true"><div className="envelope__letter"><span>com carinho,</span><strong>{i.person}</strong></div><div className="envelope__back"/><div className="envelope__front"/><div className="envelope__seal"><Icon name="sparkle" size={24}/></div>
        {phase === 'opening' && <div className="opening-magic"><span className="opening-magic__halo"/><span className="opening-magic__ring"/>{Array.from({ length: 12 }, (_, index) => <span className="opening-magic__spark" key={index}>✦</span>)}</div>}
      </div>
      <div className="cover__bottom"><h1 id="cover-title">Você está convidado<span>.</span></h1><p>Prepare o coração para uma noite encantada.</p><button className="button button--gold" onClick={openInvitation} disabled={phase === 'opening'}>Abrir meu convite <Icon name="arrow" size={18}/></button><span className="cover__hint">feito com carinho, para você <span>✧</span></span></div>
      {phase === 'opening' && <span className="opening-status" role="status">Abrindo seu convite...</span>}
    </section> : <section className="invitation" aria-labelledby="invitation-title">
      <div className="invitation__border" aria-hidden="true"/>
      <div className="invitation__top"><span className="line"/><span>uma noite para lembrar</span><span className="line"/></div>
      <div className="invitation__main">
        <div className="invitation__portrait"><img src={i.portrait.src} alt={i.portrait.alt}/></div>
        <span className="invitation__star" aria-hidden="true">✦</span>
        <p className="invitation__intro">{i.introduction}</p>
        <h1 id="invitation-title" className={i.person.length > 18 ? 'name--long' : i.person.length > 10 ? 'name--medium' : undefined} tabIndex={-1} ref={invitationTitle}>{i.person}</h1>
        <div className="age"><span/><p>{i.age}</p><span/></div>
        <p className="invitation__message">{i.message}</p>
        <div className="event-details"><div><span>{i.date.weekday}</span><strong>{i.date.day}</strong><span>de {i.date.month}</span></div><div className="event-details__separator"/><div><span>às</span><strong>{i.date.time}</strong><span>{i.date.year}</span></div></div>
        <div className="venue"><Icon name="pin" size={15}/><p><strong>{i.venue.name}</strong><br/>{i.venue.address}</p></div>
      </div>
      <div className="invitation__footer"><p>Toque para descobrir os detalhes</p><nav className="actions" aria-label="Detalhes do convite">
        <button onClick={() => setPanel('presenca')}><span><Icon name="heart"/></span>Confirmar<br/>presença</button>
        <button onClick={() => setPanel('traje')}><span><Icon name="dress"/></span>Traje</button>
        <button onClick={() => setPanel('local')}><span><Icon name="pin"/></span>Como<br/>chegar</button>
        <button onClick={() => setPanel('presentes')}><span><Icon name="gift"/></span>Presentear</button>
      </nav></div>
    </section>}

    {panel === 'presenca' && <Modal title="Confirme sua presença" onClose={() => setPanel(null)}>
      <p className="modal__description">Sua presença vai deixar essa noite ainda mais especial. Confirme {i.rsvp.deadline}.</p>
      <RsvpForm rsvp={i.rsvp} person={i.person} name={name} guests={guests} onNameChange={setName} onGuestsChange={setGuests} actionClassName="button button--gold modal__action" noticeClassName="modal__notice"/>
    </Modal>}
    {panel === 'traje' && <Modal title="Para vestir" onClose={() => setPanel(null)}><p className="modal__overline">O traje da noite</p><p className="modal__highlight">{i.dressCode.title}</p><p className="modal__description">{i.dressCode.description}</p><div className="modal__decoration" aria-hidden="true">✧ &nbsp; ✦ &nbsp; ✧</div></Modal>}
    {panel === 'local' && <Modal title="Onde a magia acontece" onClose={() => setPanel(null)}><p className="modal__highlight">{i.venue.name}</p><p className="modal__description">{i.venue.address}</p>{i.venue.mapsUrl && <a className="button button--gold modal__action" href={i.venue.mapsUrl} target="_blank" rel="noreferrer">Abrir no Google Maps <Icon name="arrow" size={17}/></a>}</Modal>}
    {panel === 'presentes' && <Modal title="Um gesto de carinho" onClose={() => setPanel(null)}><p className="modal__description">{i.gifts.message}</p>{i.gifts.pixKey && <PixKey pixKey={i.gifts.pixKey} labelClassName="modal__overline" valueClassName="pix-key" actionClassName="button button--gold modal__action" noticeClassName="modal__notice"/>}</Modal>}
  </main>
}
