import type { Metadata } from 'next'

// Print-schermen (examen, ledeninfo, diploma's): nooit indexeren.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export default function PrintLayout({ children }: { children: React.ReactNode }) {
  return children
}
