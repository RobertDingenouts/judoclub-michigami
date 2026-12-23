// SEO/AEO-landingspagina voor de categorie "vechtsport" (regio Steenbergen).
// Why: mensen zoeken op "vechtsport steenbergen", "vechtsport halsteren",
// "zelfverdediging kinderen" etc. zonder "judo" — die queries laten we nu
// niet meer liggen. Volledig server-renderd: alle tekst + FAQPage JSON-LD
// staat in de rauwe HTML (crawlers én AI-engines).
import type { Metadata } from 'next'
import Link from 'next/link'
import { scheduleInfo } from '@/data/schedule'
import { LOKALE_PLAATSEN } from '@/data/regio-seo'

export const dynamic = 'force-static'

const BASE = 'https://judoclubmichigami.nl'

const TITLE = 'Vechtsport in Steenbergen en omgeving — Judoclub Michigami'
const DESCRIPTION =
  'Op zoek naar een vechtsport in Steenbergen, Halsteren, Bergen op Zoom of Tholen? Judoclub Michigami onderwijst sinds 1993 judo: de olympische vechtsport en zelfverdediging voor kinderen vanaf 6 jaar én volwassenen. 3 gratis proeflessen, €42 per kwartaal.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${BASE}/vechtsport` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${BASE}/vechtsport`,
    siteName: 'Judoclub Michigami Steenbergen',
    locale: 'nl_NL',
    type: 'website',
    images: [{ url: `${BASE}/og-image.png`, width: 1200, height: 630, alt: 'Vechtsport judo — Judoclub Michigami Steenbergen' }],
  },
}

const FAQ = [
  {
    q: 'Is judo een vechtsport?',
    a: 'Ja. Judo is een Japanse vechtsport en sinds 1964 een olympische sport. Het woord judo betekent "de zachte weg": in plaats van slaan of schoppen werken judoka\'s met worpen, houdgrepen en bevrijdingen. Judoclub Michigami onderwijst deze vechtsport sinds 1993 in Steenbergen en Oud-Vossemeer.',
  },
  {
    q: 'Wat is het verschil tussen judo en karate of kickboksen?',
    a: 'Bij judo wordt niet geslagen of geschopt — alles draait om worpen, houdgrepen en valtechnieken. Daardoor is judo de veiligste introductie tot vechtsport voor kinderen: er zijn geen schoppen in het gezicht en vallen wordt als allereerst geleerd. Karate en kickboksen richten zich op stoten en schoppen; judo op evenwicht, grip en grondwerk.',
  },
  {
    q: 'Is vechtsport veilig voor kinderen?',
    a: 'Judo is een van de veiligste vechtsporten juist omdat vallen de basis is: leerlingen leren eerst veilig vallen en afrollen voordat er worpen worden geleerd. Bij Judoclub Michigami traint men in kleine groepen onder begeleiding van gediplomeerde instructeurs, in twee veilige sporthallen in Steenbergen en Oud-Vossemeer.',
  },
  {
    q: 'Welke vechtsport past bij mijn kind?',
    a: 'Kinderen die van aanpakken weten én kinderen die rustiger moeten leren vechten, komen bij judo aan hun trekken: je leert vallen, werpen en verdedigen, maar altijd met regels, groet en respect voor de ander. Vanaf 6 jaar starten kinderen in de 1e groep (6 t/m 9 jaar) op vrijdagavond in Sportcentrum De Knotwilg in Steenbergen. Drie proeflessen zijn gratis, dus uitproberen kost niets.',
  },
  {
    q: 'Kan ik als volwassene nog beginnen met vechtsport?',
    a: 'Ja. De algemene training op woensdag (19:00-20:00, Dorpshuis De Vossenkuil in Oud-Vossemeer) is voor alle leeftijden en dus ook voor beginnende volwassenen. Iedereen mag 3 gratis proeflessen volgen — meedoen in een joggingbroek en trui is de eerste maand gewoon toegestaan.',
  },
  {
    q: 'Is vechtsport ook iets voor vrouwen?',
    a: 'Zeker. Vrouwen trainen bij Judoclub Michigami gewoon mee in de algemene training van woensdagavond, en wie er nog nooit aan begon hoeft geen enkele verwachting te hebben: iedereen begint bij de basis. Juist voor vrouwen is judo een sterke keuze als zelfverdediging: je leert omgaan met grijpen en duwen, je evenwicht bewaren en vallen als het toch misgaat — alles eerst onder begeleiding, daarna in vrijworpen.',
  },
  {
    q: 'Leert judo mij of mijn kind zelfverdediging?',
    a: 'Judo is een zelfverdedigingssport: je leert je evenwicht bewaren, afstand houden, grepen breken en veilig vallen als je toch omver gelopen wordt. Waar een straatreality-cursus in een paar uur trucjes belooft, bouwt judo in maanden een echt fysiek repertoire op — met sparren (randori) als eerlijke test onder begeleiding.',
  },
]

export default function VechtsportPage() {
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
        { '@type': 'ListItem', position: 2, name: 'Vechtsport', item: `${BASE}/vechtsport` },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ.map(item => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ]

  return (
    <main className="min-h-screen bg-[#f5f5f0] text-[#2a2a2a]">
      {jsonLd.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s).replace(/</g, '\\u003c') }} />
      ))}
      <div className="mx-auto max-w-3xl px-5 py-12 sm:py-16">
        <nav className="mb-8 text-sm opacity-70" aria-label="Kruimelpad">
          <Link href="/">Home</Link> <span aria-hidden>›</span> <span>Vechtsport</span>
        </nav>

        <h1 className="text-3xl font-bold sm:text-4xl">
          Vechtsport in Steenbergen en omgeving
          <span className="block text-lg font-normal opacity-80 mt-2">
            Judoclub Michigami onderwijst sinds 1993 de olympische vechtsport judo — kinderen vanaf 6 jaar en volwassenen
          </span>
        </h1>

        <div className="mt-8 space-y-4 leading-relaxed">
          <p>
            Iedereen die in de buurt zoekt naar een vechtsport — voor zichzelf of voor de kinderen —
            vindt bij Judoclub Michigami in Steenbergen een thuisbasis. Vanuit Halsteren, Bergen op Zoom,
            Tholen, Kruisland en Dinteloord ben je in tien tot twintig minuten in een van onze twee
            sporthallen. Wij zijn geen sportschool of vechtschool met contracten: het is een
            judovereniging die al meer dan dertig jaar bestaat, met vaste lessen, gediplomeerde
            instructeurs en contributie van €42 per kwartaal.
          </p>

          <h2 className="text-xl font-semibold pt-2">Waarom judo als vechtsport?</h2>
          <p>
            Judo werkt — in tegenstelling tot karate of kickboksen — zonder slaan en schoppen. Je wint door je
            tegenstander te werpen, te fixeren of tot opgave te dwingen met een houdgreep. Daardoor leert je kind
            vechten zonder risico op klappen, en leert het als allereerst de belangrijkste vaardigheid van elke
            vechtsport: vallen. Bij ons bouw je dat stap voor stap op volgens het officiële Kyu/Dan-systeem —
            van witte band tot zwarte band — met examens en diploma's die op onze site verifieerbaar zijn.
          </p>

          <h2 className="text-xl font-semibold pt-2">Vechtsport voor kinderen</h2>
          <p>
            Vanaf 6 jaar starten kinderen in de 1e groep (6 t/m 9 jaar, vrijdag 18:45-19:45 in Sportcentrum
            De Knotwilg aan de Wipstraat 2 in Steenbergen). Van 9 jaar en ouder trainen ze in de 2e groep
            (19:45-20:45). Balans, conditie, discipline en zelfvertrouwen — het zit allemaal in de training,
            en het wordt bij ons nooit droge oefenen: er wordt elke les gespard. Drie proeflessen zijn gratis.
          </p>

          <h2 className="text-xl font-semibold pt-2">Vechtsport voor volwassenen</h2>
          <p>
            Op woensdagavond (19:00-20:00) is er de algemene training voor alle leeftijden in
            Dorpshuis De Vossenkuil, Bou Kooijmanstraat 48 in Oud-Vossemeer. Daar trainen beginners naast
            ervaren judoka's, en wie pas op latere leeftijd voor het eerst op de mat staat is geen uitzondering maar
            regel. Volwassen leden uit de hele regio, van Steenbergen tot Bergen op Zoom, maken van de
            woensdagavond hun vaste sportavond.
          </p>

          <h2 className="text-xl font-semibold pt-2">Zelfverdediging: wat je er écht aan hebt</h2>
          <p>
            Judo is bij uitstek een zelfverdedigingssport. Je leert je evenwicht niet verliezen, grepen
            breken, afstand houden en veilig vallen als het toch misgaat. Geen trucjes voor in een filmpje,
            maar vaardigheden die je wekelijks test in vrijworpen met een partner die écht meewerkt —
            onder toezicht van gediplomeerde instructeurs. Wie in de regio zoekt naar zelfverdedigingslessen
            voor kinderen of volwassenen, kan daarom het beste gewoon drie keer gratis komen
            meetrainen: zo voel je meteen of het bij je past.
          </p>

          <h2 className="text-xl font-semibold pt-2">Leslocaties en -tijden</h2>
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

          <h2 className="text-xl font-semibold pt-2">Veelgestelde vragen over vechtsport</h2>
          {FAQ.map(item => (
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

          <h2 className="text-xl font-semibold pt-8">Judo en vechtsport in de regio</h2>
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            {LOKALE_PLAATSEN.map(p => (
              <Link key={p.slug} href={`/judo/${p.slug}`} className="underline decoration-[#a90000] underline-offset-4">
                Vechtsport {p.naam}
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
