// Vakanties & lesvrije dagen — enige bron voor zowel de website-agenda als de
// lesplanning (src/lib/lessen.ts). Bewerk HIER, dan klopt het overal.
//
// Locatie: STEENBERGEN = vrijdaggroepen (De Knotwilg)
//          OUD_VOSSEMEER = woensdaggroep (De Vossenkuil)
//          BEIDE = beide locaties

export type Vakantie = {
  naam: string
  van: string        // ISO 'YYYY-MM-DD' (eerste lesdag die valt BINNEN de vakantie)
  tot: string        // ISO 'YYYY-MM-DD' (laatste lesdag die valt BINNEN de vakantie)
  locatie: 'STEENBERGEN' | 'OUD_VOSSEMEER' | 'BEIDE'
}

export const VAKANTIES: Vakantie[] = [
  // ── 2026 ──
  { naam: 'Carnavalsvakantie', van: '2026-02-20', tot: '2026-02-20', locatie: 'BEIDE' },
  { naam: 'Meivakantie', van: '2026-04-22', tot: '2026-04-22', locatie: 'OUD_VOSSEMEER' },
  { naam: 'Meivakantie', van: '2026-04-24', tot: '2026-04-24', locatie: 'STEENBERGEN' },
  { naam: 'Meivakantie', van: '2026-04-29', tot: '2026-04-29', locatie: 'OUD_VOSSEMEER' },
  { naam: 'Meivakantie', van: '2026-05-01', tot: '2026-05-01', locatie: 'STEENBERGEN' },
  { naam: 'Zomervakantie', van: '2026-07-10', tot: '2026-08-21', locatie: 'STEENBERGEN' },
  { naam: 'Zomervakantie', van: '2026-07-08', tot: '2026-08-19', locatie: 'OUD_VOSSEMEER' },
  { naam: 'Herfstvakantie', van: '2026-10-16', tot: '2026-10-23', locatie: 'STEENBERGEN' },
  { naam: 'Herfstvakantie', van: '2026-10-21', tot: '2026-10-21', locatie: 'OUD_VOSSEMEER' },
  { naam: 'Kerstvakantie', van: '2026-12-18', tot: '2027-01-01', locatie: 'STEENBERGEN' },
  { naam: 'Kerstvakantie', van: '2026-12-23', tot: '2026-12-30', locatie: 'OUD_VOSSEMEER' },

  // ── 2027 (schooljaar 2026-2027) ──
  // Sluitingsdata zoals eind 2026 aan de locaties doorgegeven (mail De Knotwilg
  // 22-12-2026, mail Arno/Vossenkuil 23-12-2026) — voorlopig, bij definitieve
  // data opnieuw opnemen. OV-woensdag 10-2 staat als handmatig roosterblok.
  { naam: 'Carnavalsvakantie', van: '2027-02-12', tot: '2027-02-12', locatie: 'BEIDE' },
  { naam: 'Goede Vrijdag', van: '2027-03-26', tot: '2027-03-26', locatie: 'STEENBERGEN' },
  { naam: 'Meivakantie', van: '2027-04-28', tot: '2027-05-05', locatie: 'OUD_VOSSEMEER' },
  { naam: 'Meivakantie', van: '2027-04-30', tot: '2027-05-07', locatie: 'STEENBERGEN' },
  { naam: 'Zomervakantie', van: '2027-07-23', tot: '2027-09-03', locatie: 'STEENBERGEN' },
  { naam: 'Zomervakantie', van: '2027-07-28', tot: '2027-09-01', locatie: 'OUD_VOSSEMEER' },
  // ── schooljaar 2027-2028 (ZUID — Brabant: herfst 23-31 okt 2027, kerst 25 dec
  //    t/m 9 jan 2028, voorjaar 26 feb t/m 5 mrt 2028, mei 29 apr t/m 7 mei 2028,
  //    zomer 22 jul t/m 3 sep 2028; rijksoverheid 2026-12) ──
  // Herfst = de Zuid-vakantieweken: OV wo 27-10, STB vr 29-10. (Oudere versie
  // van dit bestand stond per ongeluk op het NOORD-rooster: 18 t/m 22 okt is
  // hier dus gewone lesweek — mail locaties eind 2026 bevestigt 27/29.)
  { naam: 'Herfstvakantie', van: '2027-10-29', tot: '2027-10-29', locatie: 'STEENBERGEN' },
  { naam: 'Herfstvakantie', van: '2027-10-27', tot: '2027-10-27', locatie: 'OUD_VOSSEMEER' },
  // Kerst doorgetrokken t/m de eerste lesweken van januari: oud & nieuw vallen
  // anders per ongeluk WÉL op een lesdag (zie Nieuwjaar-lesdag 1-1-2027 die
  // handmatig weggehaald moest worden).
  { naam: 'Kerstvakantie', van: '2027-12-20', tot: '2028-01-07', locatie: 'BEIDE' },
  // Carnaval 2028 = clubpatroon: één dag, vrijdag van het carnavalsweekend
  // (valt in de Zuid-voorjaarsvakantie 26 feb t/m 5 mrt).
  { naam: 'Carnavalsvakantie', van: '2028-03-03', tot: '2028-03-03', locatie: 'BEIDE' },
  // Mei 2028 Zuid (29 apr t/m 7 mei): lesdagen wo 3-5 + vr 5-5.
  { naam: 'Meivakantie', van: '2028-05-03', tot: '2028-05-05', locatie: 'BEIDE' },
  // Zomer 2028 Zuid (22 jul t/m 3 sep): eerste lesdag in de vakantie is wo 26-7.
  { naam: 'Zomervakantie', van: '2028-07-26', tot: '2028-09-01', locatie: 'BEIDE' },
]

/** Groep → locatie, afgeleid van het weekrooster (src/data/schedule.ts).
 *  Bewust NIET uit de database: historische TrainingDay-rijen hebben wél
 *  foutieve locaties (VRIJDAG_1E op OUD_VOSSEMEER), die de planning niet mogen
 *  beïnvloeden. */
const GROEP_LOCATIE: Record<string, 'STEENBERGEN' | 'OUD_VOSSEMEER'> = {
  WOENSDAG: 'OUD_VOSSEMEER',
  VRIJDAG_1E: 'STEENBERGEN',
  VRIJDAG_2E: 'STEENBERGEN',
  SENIOREN: 'STEENBERGEN',
}
export function locatieVoorGroep(groep: string): string {
  return GROEP_LOCATIE[groep] ?? 'STEENBERGEN'
}

/** Is `iso` binnen een vakantie die geldt voor `groep`? Geeft de naam of null. */
export function vakantieOp(iso: string, groepOfLocatie: string): string | null {
  const loc = groepOfLocatie in GROEP_LOCATIE ? GROEP_LOCATIE[groepOfLocatie] : groepOfLocatie
  for (const v of VAKANTIES) {
    if (iso < v.van || iso > v.tot) continue
    if (v.locatie === 'BEIDE' || v.locatie === loc) return v.naam
  }
  return null
}

/**
 * Dubbel-controle op de lijst: twee inzendingen die dezelfde locatie delen en
 * wier datumbereik overlappen (bv. per ongeluk twee keer een kerstvakantie).
 * Levert beschrijvingen — lege list = ok. Draait op het admin-dashboard als
 * waarschuwing, dus een tikfout in het bestand valt meteen op.
 */
export function vakantieOverlappen(): string[] {
  const meldingen: string[] = []
  const raakt = (a: Vakantie, b: Vakantie) =>
    (a.locatie === 'BEIDE' || b.locatie === 'BEIDE' || a.locatie === b.locatie) &&
    a.van <= b.tot && b.van <= a.tot
  for (let i = 0; i < VAKANTIES.length; i++)
    for (let j = i + 1; j < VAKANTIES.length; j++) {
      const a = VAKANTIES[i], b = VAKANTIES[j]
      if (raakt(a, b)) meldingen.push(`Overlap: "${a.naam}" (${a.van} t/m ${a.tot}, ${a.locatie}) en "${b.naam}" (${b.van} t/m ${b.tot}, ${b.locatie})`)
    }
  return meldingen
}
