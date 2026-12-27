import type { DressCode, EventDate, Gifts, InvitationBase, Rsvp, Venue } from '../../types'

export type JardimEncantadoInvitation = InvitationBase & {
  theme: 'jardim-encantado'
  person: string
  age: string
  introduction: string
  message: string
  portrait: { src: string; alt: string }
  date: EventDate
  venue: Venue
  dressCode: DressCode
  gifts: Gifts
  rsvp: Rsvp
}
