// ISR: revalidate every hour to pick up static data changes (agenda, technieken, less)
export const revalidate = 3600;

import type { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: 'https://judoclubmichigami.nl/' },
};

import MichigamiApp from './ClientPage';

export default function Page() {
  return <MichigamiApp />;
}
