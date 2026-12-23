import type { Metadata } from 'next'

// Server-wrapper: metadata kan niet vanuit de 'use client'-component.
export const metadata: Metadata = {
  title: 'Toestemmingsformulier — Judoclub Michigami',
  robots: { index: false, follow: false },
}

export { default } from './ToestemmingClient'
