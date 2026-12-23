// Lokale SEO-landingdata per plaats in de regio (gemeente Steenbergen + omliggend).
// Rijafstanden/tijden: gemeten met OSRM (open source router) vanaf plaats-centrum
// naar beide leslocaties, 23 dec 2026. Herbereken bij grote wegen-wijzigingen.

export interface LokalePlaats {
  slug: string;
  naam: string;
  // rit naar Sportcentrum De Knotwilg (Steenbergen)
  knotwilg: { km: number; min: number };
  // rit naar Dorpshuis De Vossenkuil (Oud-Vossemeer)
  vossenkuil: { km: number; min: number };
  intro: string;
  extraAlleen: string; // unieke tweede alinea per plaats
}

export const LOKALE_PLAATSEN: LokalePlaats[] = [
  {
    slug: 'halsteren',
    naam: 'Halsteren',
    knotwilg: { km: 9.3, min: 13 },
    vossenkuil: { km: 9.4, min: 12 },
    intro:
      'Vanuit Halsteren ben je in ongeveer twaalf minuten in Dorpshuis De Vossenkuil in Oud-Vossemeer en in dertien minuten in Sportcentrum De Knotwilg in Steenbergen. Judoclub Michigami geeft daar elke week judo aan kinderen vanaf 6 jaar, jongeren en volwassenen — Halsteren ligt letterlijk om de hoek.',
    extraAlleen:
      'Veel gezinnen uit Halsteren kiezen voor Michigami omdat je bij ons twee leslocaties hebt: woensdagavonden in Oud-Vossemeer en vrijdagavonden in Steenbergen. Zo sluit de training aan op het rooster van het gezin, en wie in Halsteren richting Steenbergen werkt of studeert, pikt gewoon de vrijdagavond mee.',
  },
  {
    slug: 'tholen',
    naam: 'Tholen',
    knotwilg: { km: 22.1, min: 26 },
    vossenkuil: { km: 11.5, min: 14 },
    intro:
      'Vanuit Tholen rijd je in ruim tien minuten naar Dorpshuis De Vossenkuil in Oud-Vossemeer — onze woensdaglocatie voor de algemene training van alle leeftijden. Vrijdagavonds lessen we in Sportcentrum De Knotwilg in Steenbergen, een kwartiertje verder rijden via de N426.',
    extraAlleen:
      'Oud-Vossemeer hoort bij gemeente Tholen en ligt daarmee bijna binnen de deur: voor gezinnen uit Tholen, De Heen en Sint-Philipsland is de woensdagtraining van 19:00 tot 20:00 de makkelijkste route naar judo bij een gediplomeerde club met ruim dertig jaar ervaring.',
  },
  {
    slug: 'bergen-op-zoom',
    naam: 'Bergen op Zoom',
    knotwilg: { km: 13.6, min: 17 },
    vossenkuil: { km: 14.2, min: 18 },
    intro:
      'Vanuit Bergen op Zoom ben je via de A4 en N293 in twaalf tot achttien minuten bij onze leslocaties: Sportcentrum De Knotwilg in Steenbergen op vrijdag en Dorpshuis De Vossenkuil in Oud-Vossemeer op woensdag. Judo in Bergen op Zoom-zelf? Steenbergen is dichterbij dan je denkt.',
    extraAlleen:
      'Juist voor ouders uit Bergen op Zoom is Michigami populair: kleine groepen, twee vaste trainingsavonden en contributie van €42 per kwartaal zonder verrassingen. Van 6 tot en met volwassen — ook ouders die zelf ooit wilden beginnen kunnen drie gratis proeflessen volgen.',
  },
  {
    slug: 'kruisland',
    naam: 'Kruisland',
    knotwilg: { km: 8.1, min: 11 },
    vossenkuil: { km: 23.1, min: 26 },
    intro:
      'Kruisland ligt letterlijk voor de deur van Steenbergen: in elf minuten rijd je van Kruisland naar Sportcentrum De Knotwilg aan de Wipstraat 2, waar Judoclub Michigami elke vrijdag twee jeugdgroepen en de oudere judoka\'s traint.',
    extraAlleen:
      'Wie vanuit Kruisland komt, traint meestal mee op vrijdag: de 1e groep van 6 t/m 9 jaar begint om 18:45 en de 2e groep van 9 jaar en ouder om 19:45 — zo zijn de kinderen om 20:45 weer thuis. Ook volwassen leden uit Kruisland trainen hier wekelijks.',
  },
  {
    slug: 'dinteloord',
    naam: 'Dinteloord',
    knotwilg: { km: 7.1, min: 8 },
    vossenkuil: { km: 21.0, min: 21 },
    intro:
      'Vanuit Dinteloord rijd je in acht minuten naar Steenbergen. Sportcentrum De Knotwilg aan de Wipstraat is daarmee de meest voor de hand liggende plek om judo te leren in de regio Dinteloord — bij een club die sinds 1993 bestaat.',
    extraAlleen:
      'Dinteloord hoort bij gemeente Steenbergen, dus je kind traint gewoon "thuis" in de gemeente: vrijdag twee jeugdgroepen (6 t/m 9 jaar en 9 jaar en ouder) en wie later wil toernooien draaien, kan binnen de club doorstromen naar wedstrijdjudo.',
  },
  {
    slug: 'nieuw-vossemeer',
    naam: 'Nieuw-Vossemeer',
    knotwilg: { km: 9.2, min: 15 },
    vossenkuil: { km: 4.4, min: 7 },
    intro:
      'Van Nieuw-Vossemeer naar Oud-Vossemeer is het vijf kilometer: in zeven minuten sta je in Dorpshuis De Vossenkuil, waar elke woensdag van 19:00 tot 20:00 de algemene judotraining voor alle leeftijden is. Vrijdag lessen we bovendien in Steenbergen.',
    extraAlleen:
      'De band tussen Nieuw-Vossemeer en onze club is oud en hecht: meerdere leden van het eerste uur kwamen hier vandaan, en wie in Nieuw-Vossemeer woonde en elders ging studeren, keerde vaak terug als assistent-instructeur. De mat ligt er nog steeds voor klaar.',
  },
];

export function vindPlaats(slug: string): LokalePlaats | undefined {
  return LOKALE_PLAATSEN.find(p => p.slug === slug);
}
