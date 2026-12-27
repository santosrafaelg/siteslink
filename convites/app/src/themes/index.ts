import { lazy } from 'react'

// Cada tema carrega seu CSS somente quando é selecionado.
export const JardimEncantado = lazy(() => import('./jardim-encantado/JardimEncantado').then(({ JardimEncantado }) => ({ default: JardimEncantado })))
export const Celebracao = lazy(() => import('./celebracao/Celebracao').then(({ Celebracao }) => ({ default: Celebracao })))
