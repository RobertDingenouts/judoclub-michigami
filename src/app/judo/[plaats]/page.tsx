// Lokale SEO-landingspagina's: /judo/halsteren, /judo/tholen, …
// Volledig server-renderd (statisch via generateStaticParams): alle tekst +
// FAQPage JSON-LD staat in de rauwe HTML, dus crawlers en AI-engines zien alles.
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { LOKALE_PLAATSEN, vindPlaats } from '@/data/regio-seo'
import { scheduleInfo } from '@/data/schedule'

export const dynamic = 'force-static'

const BASE = 'https://judoclubmichigami.nl'

interface Params {
  params: Promise<{ plaats: string }>
}

export function generateStaticParams() {
  return LOKALE_PLAATSEN.map(p => ({ plaats: p.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { plaats } = await params
  const p = vindPlaats(plaats)
  if (!p) return {}
  const title = `Judo ${p.naam} — judolessen bij Judoclub Michigami`
  const description = `Judo in ${p.naam}? Judoclub Michigami traint op ${p.knotwilg.min} min rijden in Steenbergen en op ${p.vossenkuil.min} min in Oud-Vossemeer. 3 gratis proeflessen, vanaf 6 jaar. Contributie €42 per kwartaal.`
  return {
    title,
    description,
    alternates: { canonical: `${BASE}/judo/${p.slug}` },
    openGraph: {
      title,
      description,
      url: `${BASE}/judo/${p.slug}`,
      siteName: 'Judoclub Michigami Steenbergen',
      locale: 'nl_NL',
      type: 'website',
      images: [{ url: `${BASE}/og-image.png`, width: 1200, height: 630, alt: `Judo ${p.naam} — Judoclub Michigami` }],
    },
  }
}

function faqVoorPlaats(naam: string, minVos: number, minKnot: number) {
  return [
    {
      q: `Kan ik vanuit ${naam} terecht bij Judoclub Michigami?`,
      a: `Ja. Vanuit ${naam} rijd je in ${minVos} minuten naar Dorpshuis De Vossenkuil in Oud-Vossemeer (algemene training alle leeftijden, woensdag 19:00-20:00) en in ${minKnot} minuten naar Sportcentrum De Knotwilg in Steenbergen (vrijdag: 1e groep 6 t/m 9 jaar om 18:45 en 2e groep vanaf 9 jaar om 19:45).`,
    },
    {
      q: `Wat kostet judo bij Judoclub Michigami voor leden uit ${naam}?`,
      a: 'De contributie is voor iedereen gelijk: €42 per kwartaal, eenmalig €15 inschrijfgeld en €15 verzekering per jaar. Er zijn geen verborgen kosten.',
    },
    {
      q: `Mag ik in ${naam} eerst gratis proefles judo volgen?`,
      a: 'Ja, iedereen mag 3 gratis proeflessen volgen bij Judoclub Michigami, dus ook kinderen en volwassenen uit ' + naam + '. Meld je aan via het proeflesformulier op judoclubmichigami.nl of loop gewoon een trainingsavond binnen.',
    },
  ]
}

export default async function JudoLokaalPage({ params }: Params) {
  const { plaats } = await params
  const p = vindPlaats(plaats)
  if (!p) notFound()

  const url = `${BASE}/judo/${p.slug}`
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
        { '@type': 'ListItem', position: 2, name: `Judo ${p.naam}`, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqVoorPlaats(p.naam, p.vossenkuil.min, p.knotwilg.min).map(item => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ]

  const anderePlaatsen = LOKALE_PLAATSEN.filter(x => x.slug !== p.slug)

  return (
    <main className="min-h-screen bg-[#f5f5f0] text-[#2a2a2a]">
      {jsonLd.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <div className="mx-auto max-w-3xl px-5 py-12 sm:py-16">
        <nav className="mb-8 text-sm opacity-70" aria-label="Kruimelpad">
          <Link href="/">Home</Link> <span aria-hidden>›</span> <span>Judo {p.naam}</span>
        </nav>

        <h1 className="text-3xl font-bold sm:text-4xl">
          Judo in {p.naam}
          <span className="block text-lg font-normal opacity-80 mt-2">
            bij Judoclub Michigami Steenbergen — kinderen vanaf 6 jaar, jongeren en volwassenen
          </span>
        </h1>

        <div className="mt-8 space-y-4 leading-relaxed">
          <p>{p.intro}</p>

          <h2 className="text-xl font-semibold pt-2">Leslocaties en lestijden vanuit {p.naam}</h2>
          <p>
            Vanaf {p.naam} is Dorpshuis De Vossenkuil (Bou Kooijmanstraat 48, 4698 AM Oud-Vossemeer){' '}
            {p.vossenkuil.km} km rijden — circa {p.vossenkuil.min} minuten — en Sportcentrum De Knotwilg
            (Wipstraat 2, 4651 XW Steenbergen) {p.knotwilg.km} km — circa {p.knotwilg.min} minuten.
          </p>
          {scheduleInfo.days.map(dag => (
            <div key={dag.day} className="rounded-lg border border-[#2a2a2a]/10 bg-white p-4">
              <h3 className="font-semibold">{dag.dayLabel}</h3>
              <ul className="mt-1 space-y-1">
                {dag.sessions.map((s, i) => (
                  <li key={i}>
                    <strong>{s.startTime} - {s.endTime}</strong> — {s.groupName} ({s.ageRange}) in {s.location}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <p className="pt-2">{p.extraAlleen}</p>

          <h2 className="text-xl font-semibold pt-2">Wat je bij ons leert</h2>
          <p>
            Judoclub Michigami bestaat sinds 1993 en traint in kleine groepen onder begeleiding van
            gediplomeerde instructeurs. Leden leren veilig vallen, worpen en houdgrepen volgens het
            officiële Kyu/Dan-systeem (wit tot zwarte band), en kunnen binnen de club ook
            wedstrijdjudo draaien. Judo ontwikkelt balans, discipline en zelfvertrouwen — bij ons
            recreatief én prestatiegericht, voor jong en oud.
          </p>
          <p>
            <Link href="/vechtsport" className="underline decoration-[#a90000] underline-offset-4">
              Waarom judo een goede vechtsport is voor leden uit {p.naam}
            </Link>{' '}
            — van veilig vallen tot werpen, met drie gratis proeflessen.
          </p>

          <h2 className="text-xl font-semibold pt-2">Veelgestelde vragen over judo vanuit {p.naam}</h2>
          {faqVoorPlaats(p.naam, p.vossenkuil.min, p.knotwilg.min).map(item => (
            <div key={item.q} className="border-l-4 border-[#a90000] pl-4">
              <h3 className="font-semibold">{item.q}</h3>
              <p className="text-[15px]">{item.a}</p>
            </div>
          ))}

          <div className="pt-6 flex flex-wrap gap-3">
            <Link
              href="/inschrijven"
              className="rounded-md bg-[#a90000] px-6 py-3 font-semibold text-white hover:bg-[#8c0000]"
            >
              3 gratis proeflessen — meld je aan
            </Link>
            <Link
              href="/"
              className="rounded-md border border-[#a90000] px-6 py-3 font-semibold text-[#a90000] hover:bg-[#fdf6f6]"
            >
              Terug naar de clubwebsite
            </Link>
          </div>

          <h2 className="text-xl font-semibold pt-8">Judo in de rest van de regio</h2>
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            {anderePlaatsen.map(x => (
              <Link key={x.slug} href={`/judo/${x.slug}`} className="underline decoration-[#a90000] underline-offset-4">
                Judo {x.naam}
              </Link>
            ))}
          </p>

          <p className="pt-8 text-xs opacity-70">
            Judoclub Michigami Steenbergen · Sportcentrum De Knotwilg, Wipstraat 2, 4651 XW Steenbergen ·
            Dorpshuis De Vossenkuil, Bou Kooijmanstraat 48, 4698 AM Oud-Vossemeer ·
            judoclub_michigami@hotmail.com
          </p>
        </div>
      </div>
    </main>
  )
}
