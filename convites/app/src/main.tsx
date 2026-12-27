import React from 'react'
import { createRoot } from 'react-dom/client'
import { invitations } from './data/invitations'
import { Celebracao, JardimEncantado } from './themes'
import type { Invitation } from './types'
import './base.css'

const slug = new URLSearchParams(window.location.search).get('convite') ?? 'julia'
const invitation = invitations.find((item) => item.slug === slug)

function App() {
  if (!invitation) return <main className="not-found"><h1>Convite não encontrado</h1><p>Confira o link recebido e tente novamente.</p></main>
  return <React.Suspense fallback={<main className="loading-invitation">Carregando convite...</main>}><InvitationTheme invitation={invitation} /></React.Suspense>
}

function InvitationTheme({ invitation }: { invitation: Invitation }) {
  const { theme } = invitation
  switch (theme) {
    case 'jardim-encantado':
      return <JardimEncantado invitation={invitation} />
    case 'celebracao':
      return <Celebracao invitation={invitation} />
    default: {
      const unsupported: never = theme
      throw new Error(`Tema de convite não suportado: ${unsupported}`)
    }
  }
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>)
