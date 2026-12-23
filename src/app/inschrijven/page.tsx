import type { Metadata } from 'next'

// Server-wrapper: metadata kan niet vanuit de 'use client'-component.
export const metadata: Metadata = {
  title: 'Inschrijven judo in Steenbergen — Judoclub Michigami',
  description:
    'Meld je aan voor judo bij Judoclub Michigami in Steenbergen en Oud-Vossemeer. 3 gratis proeflessen, kinderen vanaf 6 jaar en volwassenen. Contributie €42 per kwartaal.',
  alternates: { canonical: 'https://judoclubmichigami.nl/inschrijven' },
}

export { default } from './InschrijvenClient'
