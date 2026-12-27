import type { JardimEncantadoInvitation } from './themes/jardim-encantado/types'
import type { CelebracaoInvitation } from './themes/celebracao/types'

export type InvitationBase = {
  slug: string
  isDemo: boolean
}

export type EventDate = { day: string; month: string; weekday: string; time: string; year: string }
export type Venue = { name: string; address: string; mapsUrl?: string }
export type DressCode = { title: string; description: string }
export type Gifts = { message: string; pixKey?: string }
export type Rsvp = { deadline: string; whatsapp?: string }

export type Invitation = JardimEncantadoInvitation | CelebracaoInvitation
