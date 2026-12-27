import { useId } from 'react'
import { Icon } from './Icon'
import type { Rsvp } from '../types'

export function RsvpForm({ rsvp, person, name, guests, onNameChange, onGuestsChange, actionClassName, noticeClassName }: {
  rsvp: Rsvp
  person: string
  name: string
  guests: string
  onNameChange: (name: string) => void
  onGuestsChange: (guests: string) => void
  actionClassName?: string
  noticeClassName?: string
}) {
  const nameId = useId()
  const guestsId = useId()
  const message = `Olá! Sou ${name.trim()} e confirmo presença no evento de ${person}. Seremos ${guests} ${guests === '1' ? 'pessoa' : 'pessoas'}.`
  const whatsappUrl = rsvp.whatsapp ? `https://wa.me/${rsvp.whatsapp}?text=${encodeURIComponent(message)}` : undefined

  return <form onSubmit={(event) => { event.preventDefault(); if (whatsappUrl) window.open(whatsappUrl, '_blank', 'noopener,noreferrer') }}>
    <label htmlFor={nameId}>Seu nome</label>
    <input id={nameId} required pattern=".*\S.*" maxLength={100} placeholder="Nome e sobrenome" value={name}
      onInvalid={(event) => { if (event.currentTarget.validity.patternMismatch) event.currentTarget.setCustomValidity('Informe seu nome.') }}
      onChange={(event) => { event.currentTarget.setCustomValidity(''); onNameChange(event.currentTarget.value) }}/>
    <label htmlFor={guestsId}>Total de pessoas, incluindo você</label><select id={guestsId} value={guests} onChange={(event) => onGuestsChange(event.target.value)}>{[1,2,3,4,5,6,7,8,9,10].map((n) => <option key={n} value={n}>{n} {n === 1 ? 'pessoa' : 'pessoas'}</option>)}</select>
    {whatsappUrl ? <button className={actionClassName} type="submit">Continuar no WhatsApp <Icon name="arrow" size={17}/></button> : <p className={noticeClassName}>A confirmação será disponibilizada quando o contato do evento for informado.</p>}
  </form>
}
