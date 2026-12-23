// SEO-footer: zorgt dat Google crawlbare, lokale content ziet.
// SSR rendert altijd NL-eerst (localStorage-taal is pas client-side bekend),
// dus de crawlbare HTML blijft Nederlandstalig; EN-bezoekers zien de EN-tekst.
// De FAQ-strings hier MUST synchron blijven met FAQ_ITEMS (FAQPage JSON-LD).

'use client';

import Link from 'next/link';
import { useT } from '@/i18n/LangContext';

// Eén bron voor FAQ: de getoonde HTML-tekst én de FAQPage JSON-LD komen hieruit.
export const FAQ_ITEMS: { q: string; a: string }[] = [
  {
    q: 'Vanaf welke leeftijd kan je bij Judoclub Michigami judo leren?',
    a: 'Kinderen vanaf 6 jaar starten in de 1e groep (6 t/m 9 jaar) op vrijdagavond in Sportcentrum De Knotwilg in Steenbergen. Van 9 jaar en ouder train je in de 2e groep, en volwassenen (13+) kunnen gewoon meedoen — ook als beginner.',
  },
  {
    q: 'Wanneer zijn de lestijden van Judoclub Michigami?',
    a: 'Woensdag van 19:00 tot 20:00 is er de algemene training voor alle leeftijden in Dorpshuis De Vossenkuil in Oud-Vossemeer. Vrijdag traint men in Sportcentrum De Knotwilg in Steenbergen: de 1e groep (6 t/m 9 jaar) van 18:45 tot 19:45 en de 2e groep (9 jaar en ouder) van 19:45 tot 20:45.',
  },
  {
    q: 'Wat kostet judo bij Judoclub Michigami?',
    a: 'De contributie is €42 per kwartaal (€168 per jaar). Daarbij komt eenmalig €15 inschrijfgeld en €15 verzekering per jaar. Meerdere kinderen van hetzelfde gezin trainen al vanaf één ouderbijdrage.',
  },
  {
    q: 'Kan ik gratis proefles judo volgen in Steenbergen of Oud-Vossemeer?',
    a: 'Ja, iedereen mag 3 gratis proeflessen judo volgen zonder verplichtingen. Kom langs op een trainingsavond of meld je aan via het proeflesformulier op judoclubmichigami.nl.',
  },
  {
    q: 'Moet ik meteen een judopak (judogi) kopen?',
    a: 'Nee, de eerste maand is een judogi niet verplicht. Train gewoon in een broek en trui. Later kan een judogi worden besteld via de trainer.',
  },
  {
    q: 'Is judo veilig voor kinderen?',
    a: 'Judo is een veilige vechtsport waarbij vallen de basis is: leerlingen leren eerst veilig vallen en vallen afrollen voordat er worpen worden geleerd. Judoclub Michigami traint in kleine groepen onder begeleiding van gediplomeerde instructeurs.',
  },
];

export function SeoFooter() {
  const { t } = useT();
  const faqJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map(item => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  });
  return (
    <footer
      id="judo-steenbergen"
      className="border-t border-[#2a2a2a]/10 bg-[#f5f5f0] text-[#2a2a2a] px-6 py-10 text-sm leading-relaxed"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: faqJsonLd }}
      />
      <div className="max-w-3xl space-y-4">
        <h2 className="text-lg font-semibold">
          {t('Judoclub Michigami — judo in Steenbergen en Oud-Vossemeer')}
        </h2>
        <p>
          {t('Judoclub Michigami is een judovereniging in de gemeente Steenbergen, opgericht in 1993. Wij geven judoles voor kinderen vanaf 6 jaar, jongeren en volwassenen — van beginner tot gevorderde, recreatief en prestatiegericht. Judoles in Steenbergen en Oud-Vossemeer, voor iedereen uit Steenbergen, Oud-Vossemeer, Nieuw-Vossemeer, De Heen, Kruisland, Dinteloord, Sint-Philipsland, Oud-Gastel, Halsteren, Tholen, Bergen op Zoom, Wouw en omstreken.')}
        </p>

        <h3 className="font-semibold">{t('Trainingstijden')}</h3>
        <p>
          <strong>{t('Woensdag 19:00 - 20:00')}</strong> — {t('algemene training voor alle leeftijden in De Vossenkuil, Oud-Vossemeer.')}
          <br />
          <strong>{t('Vrijdag 18:45 - 19:45')}</strong> — {t('1e groep (6 t/m 9 jaar) in Sportcentrum De Knotwilg, Wipstraat 2, Steenbergen.')}
          <br />
          <strong>{t('Vrijdag 19:45 - 20:45')}</strong> — {t('2e groep (9 jaar en ouder) in Sportcentrum De Knotwilg, Steenbergen.')}
        </p>

        <h3 className="font-semibold">{t('Veelgestelde vragen over judo in Steenbergen')}</h3>
        <div className="space-y-3">
          {FAQ_ITEMS.map(item => (
            <div key={item.q}>
              <h4 className="font-semibold">{t(item.q)}</h4>
              <p>{t(item.a)}</p>
            </div>
          ))}
        </div>

        <h3 className="font-semibold">{t('Proefles judo')}</h3>
        <p>
          {t('Nieuwsgierig? Iedereen mag 3 gratis proeflessen judo volgen, zonder verplichtingen. Kom langs op een trainingsavond of meld je aan via het proeflesformulier op deze website. Judo is een veilige vechtsport en zelfverdedigingssport die balans, discipline en zelfvertrouwen ontwikkelt — geschikt voor jong en oud.')}
        </p>

        <h3 className="font-semibold">{t('Op zoek naar een vechtsport in Steenbergen?')}</h3>
        <p>
          {t('Wie in de regio zoekt naar een vechtsport voor kinderen of volwassenen, zit met judo goed: het is een olympische vechtsport zonder slaan en schoppen, waarin vallen de basis is. Lees meer over judo als vechtsport en zelfverdediging op onze vechtsport-pagina.')}{' '}
          <Link href="/vechtsport" className="font-semibold text-[#a90000] hover:underline">{t('Naar de vechtsport-pagina →')}</Link>
        </p>

        <h3 className="font-semibold">{t('Contributie')}</h3>
        <p>
          {t('€42 per kwartaal (€168 per jaar), eenmalige inschrijfkosten €15 en €15 verzekering per jaar. Lid worden? Schrijf je in via judoclubmichigami.nl/inschrijven.')}
        </p>

        <h3 className="font-semibold">{t('Judo in de regio')}</h3>
        <p className="flex flex-wrap gap-x-4 gap-y-1">
          <Link href="/judo/halsteren">{t('Judo Halsteren')}</Link>
          <Link href="/judo/tholen">{t('Judo Tholen')}</Link>
          <Link href="/judo/bergen-op-zoom">{t('Judo Bergen op Zoom')}</Link>
          <Link href="/judo/kruisland">{t('Judo Kruisland')}</Link>
          <Link href="/judo/dinteloord">{t('Judo Dinteloord')}</Link>
          <Link href="/judo/nieuw-vossemeer">{t('Judo Nieuw-Vossemeer')}</Link>
        </p>

        <p className="text-xs opacity-70">
          Judoclub Michigami Steenbergen · Sportcentrum De Knotwilg, Wipstraat
          2, 4651 XW Steenbergen · Dorpshuis De Vossenkuil, Bou Kooijmanstraat
          48, 4698 AM Oud-Vossemeer · judoclub_michigami@hotmail.com
        </p>
      </div>
    </footer>
  );
}
