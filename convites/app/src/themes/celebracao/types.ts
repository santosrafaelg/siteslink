import type { InvitationBase } from '../../types'

type Photo = { src: string; alt: string; caption: string }

export type CelebracaoInvitation = InvitationBase & {
  theme: 'celebracao'
  title: string
  age: string
  date: { day: string; month: string; weekday: string; time: string }
  place: string
  message: string
  bring: string[]
  photos: [Photo, Photo, ...Photo[]]
}
