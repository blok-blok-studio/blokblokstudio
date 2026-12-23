/**
 * de.ts: German. Full translation of en.ts: case studies, blog bodies, video copy and transcripts, specialty pages, consent sentence.
 * Shape: see ./types.ts. Keep every key; translate values only.
 */
import type { LocaleBundle } from './types';

export const de: LocaleBundle = {
  projects: {
    'coach-luki': {
      desc: 'Conversion-starke Personal-Training-Website für Berlins führenden veganen Personal Trainer.',
      challenge: 'Luke Satterly (Coach Luki) gehört zu den engagiertesten Personal Trainern Berlins. Als veganer Athlet, der Kunden bei Holmes Place und John Reed trainiert, brauchte er eine Seite mit seiner Energie: markant, ergebnisorientiert und auf Abschluss gebaut. Das Ziel war simpel. Jemand landet auf der Seite, versteht sofort, was Luki macht, sieht die Belege und bucht ein Gespräch. Kein Füllmaterial. Keine Verwirrung. Nur Ergebnisse.',
      solution: 'Wir haben eine Website entworfen, auf der jeder Abschnitt auf ein Ziel hinarbeitet: die Buchung eines kostenlosen Erstgesprächs. Über die Stripe-Integration kaufen Kunden ihre Trainingspakete direkt und ohne Umwege. Lokales SEO für Berlin war von Anfang an eingebaut, ausgerichtet auf Suchen wie „Personal Trainer Berlin“ und „veganer Fitness Coach Berlin“.',
      results: 'Eine vollständig auf Conversion optimierte Personal-Training-Seite, live in Berlin, gestaltet, gebaut und ausgeliefert von Blok Blok Studio. Kunden buchen und bezahlen jetzt direkt über die Seite, ohne DMs und Rechnungen. Die lokale SEO-Positionierung bringt organischen Traffic von Suchenden aus Berlin.',
    },
    'bronco-plumbing': {
      desc: 'Website zur Lead-Generierung und Online-Wachstumssystem für einen Sanitärbetrieb in Dallas-Fort Worth.',
      challenge: 'Colton Staley gründete Bronco Plumbing 2026 in Dallas-Fort Worth als inhabergeführten Betrieb im ersten Jahr. Start bei null: keine Website, keine Online-Präsenz, kein Weg für Hausbesitzer in DFW, ihn bei der Suche nach einem Klempner zu finden. Im Handwerk bekommt den Anruf, wer bei Google zuerst auftaucht und Qualität belegen kann.',
      solution: 'Wir haben eine Website rund um Colton selbst gebaut: Inhaber bei jedem Einsatz, ehrliche Kostenvoranschläge, echte Google-Bewertungen live eingebunden. Jeder Abschnitt führt zu einem Anruf oder einer Anfrage, mit einer fixierten mobilen Anrufleiste für Hausbesitzer mitten im Notfall. Lokales SEO für Sanitärsuchen in DFW war von Tag eins dabei, und die Kontaktpipeline speist direkt seinen Auftragsablauf.',
      results: 'In seinem ersten Jahr erzielte Colton über 300.000 $ Bruttoumsatz aus Sanitärarbeit und Online-System zusammen. Die Seite hält 5,0 Sterne bei 66 Google-Bewertungen, rangiert für ihre Suchbegriffe im Schnitt auf Position 5,2 und erreichte in den ersten drei Monaten der Messung über 8.000 Suchimpressionen. Von Mai bis Dezember erzielte die Seite 18.600 Suchimpressionen bei Google, und sein Google-Unternehmensprofil brachte von Juli bis Dezember rund 100 Anrufe. Die Seite für Abwasserleitungsreparaturen lädt auf dem Handy in 1,1 Sekunden und erreicht im PageSpeed-Test von Google 100 Punkte bei SEO.',
      metrics: [
        {
          value: '300.000+ $',
          label: 'Bruttoumsatz in seinem ersten Jahr',
        },
        {
          value: '5,0',
          label: 'Google-Bewertung bei 66 Rezensionen',
        },
        {
          value: '5,2',
          label: 'Durchschnittliche Google-Position',
        },
        {
          value: '8.000+',
          label: 'Suchimpressionen in 3 Monaten',
        },
      ],
    },
    'coach-kofi': {
      desc: 'Leistungsstarke Personal-Brand- und Coaching-Plattform mit markanter visueller Identität.',
      challenge: 'Coach Kofi brauchte eine Personal-Brand-Website, die zu seiner Philosophie „Just Do The Work“ passt. Der bisherige Auftritt spiegelte weder die Energie noch die Autorität, die er in Bewegungs-, Leistungs- und Entwicklungscoaching einbringt.',
      solution: 'Wir haben eine markante Schwarz-Weiß-Website mit kräftiger Typografie, professioneller Fotografie und einem klaren Weg vom Besucher zum Coaching-Kunden entworfen. Die Seite bietet Echtzeit-Buchung, Social-Proof-Zähler (über 150 Kunden, über 8.000 Coaching-Stunden) und ein Mobile-First-Design.',
      results: 'Ein professioneller Markenauftritt, der Autorität sofort vermittelt. Der vereinfachte Buchungsablauf steigerte die Beratungsanfragen um 200 %, und das markante Design wurde plattformübergreifend zum Markenzeichen von Coach Kofi.',
      metrics: [
        {
          value: '200 %',
          label: 'Mehr Beratungsanfragen nach dem Launch',
        },
      ],
    },
    'exotic-ripz': {
      desc: 'Lebendige E-Commerce-Plattform für eine Community-Marke rund um Sammelkarten.',
      challenge: 'Exotic Ripz brauchte einen Online-Shop, der die Begeisterung und Energie der Sammelkarten-Community einfängt. Die Plattform musste Booster-Packs, Neuerscheinungen, Nachschub und Community-Aktivität über Discord, Twitch und Social Media abbilden.',
      solution: 'Wir haben einen voll ausgestatteten Shopify-Shop gebaut, mit markantem animiertem Branding, eingebundenen Discord-Community-Links, Präsenz auf allen Plattformen (Discord, YouTube, Twitch, TikTok, Instagram, X, Threads), smarter Produktkategorisierung und conversion-optimierten Pop-ups zur E-Mail-Erfassung.',
      results: 'Über 191.000 $ Umsatz mit Sammelkarten bei 1.790 Bestellungen über den Shop, den wir gebaut und ausgeliefert haben, inklusive komplett eingerichtetem Versand-Backend. Die E-Mail-Liste wuchs im ersten Monat um 400 % durch smarte Rabatt-Erfassung, und Booster-Drops waren regelmäßig innerhalb von Stunden ausverkauft. Der Shop wurde an die Inhaber übergeben, die die Seite inzwischen offline genommen haben; einen Live-Link gibt es daher nicht.',
      metrics: [
        {
          value: '191.000 $',
          label: 'Umsatz über den Shop',
        },
        {
          value: '1.790',
          label: 'Verschickte Bestellungen',
        },
        {
          value: '400 %',
          label: 'Wachstum der E-Mail-Liste im ersten Monat',
        },
      ],
    },
    'kds-systems': {
      desc: 'Moderne Cloud-Plattform für einen Anbieter von Managed IT und Cloud-Computing.',
      challenge: 'KDS Systems Inc. brauchte einen professionellen digitalen Auftritt, der ihre Expertise in Cloud Computing, Microsoft Office 365, Speicherlösungen und gehosteten Anwendungen vermittelt. Die bisherige Seite zeigte weder Größe noch Zuverlässigkeit ihrer Managed-IT-Services.',
      solution: 'Wir haben eine klare, moderne Website mit dunkler, technischer Ästhetik, kräftigen grünen Akzenten und verständlich aufgeschlüsselten Leistungen entworfen. Bereiche für Cloud Computing, Speicher und gehostete Anwendungen mit visueller Ikonografie, Buchungs-CTAs für Beratungen und Vertrauenssignalen auf Enterprise-Niveau.',
      results: 'Ein professioneller Markenauftritt, der KDS Systems als verlässlichen Cloud-Partner positioniert. Der vereinfachte Beratungsablauf und die klare Kommunikation der Leistungen haben die Zahl qualifizierter Anfragen deutlich erhöht.',
    },
    'public-affair': {
      desc: 'Anspruchsvolle Markenidentität und Web-Erlebnis für eine Premium-Lifestyle-Marke.',
      challenge: 'Public Affair brauchte einen digitalen Auftritt, der Luxus, Anspruch und Exklusivität vermittelt. Die Marke verlangte eine elegante Altersverifikation, die den Ton setzt, bevor Besucher die eigentliche Seite betreten.',
      solution: 'Wir haben ein elegantes Markenerlebnis gestaltet, beginnend mit einem durchdachten Alterscheck mit eigener Schreibschrift-Typografie und einer satten Palette aus Marineblau und Gold. Jeder Berührungspunkt fühlt sich hochwertig an, vom P.A.-Monogramm bis zum feinen Text, der die Verifikation wie eine Einladung statt einer Hürde wirken lässt.',
      results: 'Die Markenbekanntheit in den Zielgruppen stieg deutlich. Den Alterscheck schließen über 95 % der Besucher ab. Der Einstieg wird als Erlebnis wahrgenommen, nicht als Abschreckung. Die Premium-Positionierung führte zu höherem wahrgenommenen Wert und höheren durchschnittlichen Bestellwerten.',
      metrics: [
        {
          value: '95 %+',
          label: 'Besucher, die den Alterscheck abschließen',
        },
      ],
    },
    'military-newschool': {
      desc: 'Institutioneller Webauftritt für das Center for Military-Affiliated Students der New School.',
      challenge: 'Das 2023 gegründete Center for Military-Affiliated Students der New School brauchte einen digitalen Auftritt, der die Community mit Militärbezug würdigt und sich zugleich in die moderne Designsprache der Universität einfügt. Unterstützungsangebote, Programme und Ressourcen mussten klar kommuniziert werden.',
      solution: 'Wir haben eine klare, professionelle Seite innerhalb des Ökosystems der New School gestaltet, mit überzeugender Fotografie, klarer Informationsarchitektur und barrierefreien Inhalten, die Studierende mit Militärbezug in eine Gemeinschaft aus Forschenden, Künstlern und Designern einladen.',
      results: 'Das Center hat jetzt einen starken digitalen Auftritt, der seine Mission wirksam vermittelt. Mehr Interesse von Studieninteressierten mit Militärbezug und ein leichterer Zugang zu Unterstützungsprogrammen und Services.',
    },
    'grant-parkhurst': {
      desc: 'Portfolio-Website und Self-Service-Kundenportal für einen Fotografen aus Salt Lake City.',
      challenge: 'Grant Parkhurst fotografiert Porträts, Events und auf Film in Salt Lake City. Er brauchte einen Ort, der die Arbeiten in ihren natürlichen Proportionen zeigt, die Orte nennt, die er abdeckt, Buchungen annimmt und ihm erlaubt, fertige Galerien an Kunden zu übergeben, ohne Download-Links per Mail zu verschicken.',
      solution: 'Wir haben eine Website gebaut, auf der kein Foto beschnitten wird: Service-Karten, Album-Cover, die in der Reihe auf einer Linie bleiben, ein Bereich für die abgedeckten Orte und ein Buchungsablauf. Dahinter ein Kundenportal unter /portal: Grant meldet sich an, legt Galerien an, lädt in seinen eigenen Fotospeicher hoch und teilt sie; Kunden sehen und laden ihre Sets herunter.',
      results: 'Website und Portal gingen im August und September 2026 live, Grant verwaltet seine Galerien seit dem ersten Tag selbst. Die öffentliche Domain läuft inzwischen nicht mehr über unser Hosting, daher gibt es hier keinen Live-Link; die Screenshots zeigen die Seite, wie wir sie ausgeliefert haben.',
    },
    'mind-and-body-retreats': {
      desc: 'Veranstaltungskalender, Retreats und Buchungen für private Erlebnisse für eine Wellness-Marke aus Washington, DC.',
      challenge: 'Mind & Body Retreats bietet Pilates, Klangbäder, Workshops und Retreats an besonderen Orten in Washington, DC, Maryland und Virginia an. Buchungen liefen über eine externe Event-App und Instagram, die Fotobibliothek bestand nur aus Hochformaten, und die Gründerin wünschte sich eine Website, die so durchdacht wirkt wie die Treffen selbst: ruhig, von Fotos getragen und mit wenig Text.',
      solution: 'Wir haben eine vierseitige Website um einen Veranstaltungskalender herum gebaut: randlose Retreat-Bänder, bei denen das Foto die Seite wechselt, ein Bereich für private Erlebnisse mit kostenpflichtiger Beratung und eine nach Workshops geordnete Lookbook-Galerie. Warteliste und Anfrageformulare schreiben direkt in die eigene Datenbank der Website. Von Hand in Next.js programmiert, gehostet auf Vercel, mit strukturierten Daten für jede Veranstaltung und jedes Erlebnis und beim Launch in der Google Search Console verifiziert.',
      results: 'Die Website ging im August 2026 live, und das erste darauf gelistete Retreat, im September in West Virginia, war ausverkauft. Jeder Workshop hat seinen eigenen Fotobereich, Stimmen der Gäste laufen als Karussell statt als Zitatwand, und jeden Monat kommen neue Veranstaltungen mit ihren Buchungslinks dazu.',
    },
  },
  blog: {
    'why-your-website-is-losing-customers': {
      readTime: '5 Min. Lesezeit',
      content: `Ihre Website verliert Kunden aus vorhersehbaren Gründen: Sie lädt zu langsam, sie sagt nicht, was Sie tun, sie frustriert Besucher auf dem Smartphone, und sie gibt niemandem einen Grund, Ihnen zu vertrauen. Nichts davon ist Spekulation. Studien von Google, der Nielsen Norman Group und dem Baymard Institute belegen jeden dieser Punkte mit Zahlen, und jeder einzelne lässt sich beheben.

## 1. Langsame Ladezeiten kosten Conversions

Als die BBC ihren eigenen Traffic untersuchte, stellte sie fest, dass sie mit jeder zusätzlichen Sekunde Ladezeit weitere 10 % ihrer Nutzer verlor. Die Kehrseite ist genauso real: Vodafone verbesserte seinen Largest Contentful Paint um 31 % und steigerte den Umsatz um 8 %, und Rakuten 24 erhöhte den Umsatz pro Besucher um 53 %, nachdem die Schwellenwerte der Core Web Vitals erreicht waren. Alle drei Ergebnisse sind in den web.dev-Fallstudien von Google dokumentiert (siehe Quellen unten).

Die aktuellen Zielwerte von Google sind konkret: Hauptinhalt sichtbar (LCP) innerhalb von 2,5 Sekunden, Reaktion auf Taps und Klicks (INP) innerhalb von 200 Millisekunden und eine Layout-Verschiebung (CLS) unter 0,1, gemessen am 75. Perzentil echter Besuche.

**Die Lösung:** Bilder komprimieren und verkleinern (WebP oder AVIF), die Website über ein CDN ausliefern, ungenutztes JavaScript streichen und alles unterhalb des sichtbaren Bereichs per Lazy Loading nachladen. Ein modernes Framework wie Next.js erledigt das meiste davon von Haus aus.

## 2. Kein klares Nutzenversprechen

Die Nielsen Norman Group hat auf Basis einer Analyse von über 200 Millionen Seitenaufrufen festgestellt, dass die ersten 10 Sekunden entscheidend sind. Vermittelt eine Seite in diesem Zeitfenster nicht ihren Nutzen, springen die meisten Besucher ab. Wer länger als 30 Sekunden bleibt, bleibt oft mehrere Minuten. Und eine Studie von Google-Forschern zeigt, dass Menschen die visuelle Attraktivität einer Website innerhalb von 50 Millisekunden beurteilen, bevor sie ein einziges Wort gelesen haben.

**Die Lösung:** Beginnen Sie mit einer klaren, nutzenorientierten Überschrift. Sagen Sie Besuchern genau, welches Problem Sie lösen und für wen. Allgemeine Einstiege wie „Willkommen auf unserer Website“ verschwenden die einzigen Sekunden, die zählen.

## 3. Schlechte mobile Nutzererfahrung

Google verwendet für Indexierung und Ranking die mobile Version Ihrer Website, gecrawlt mit einem Smartphone-Agent. Die Netzwerkdaten von Cloudflare zeigen, dass 2025 43 % aller Web-Anfragen von Mobilgeräten kamen, nach 41 % im Vorjahr. Wenn Ihre Website auf dem Smartphone winzige Schaltflächen und unlesbaren Text hat, enttäuschen Sie Google und einen großen Teil Ihrer Zielgruppe zugleich.

**Die Lösung:** Mobile-first gestalten und auf echten Geräten testen. WCAG 2.2 setzt die Untergrenze für barrierefreie Tap-Ziele bei 24 mal 24 CSS-Pixeln; betrachten Sie das als Minimum und machen Sie Hauptschaltflächen deutlich größer. Text muss ohne Zoomen lesbar sein, die Navigation mit dem Daumen erreichbar.

## 4. Schwache oder fehlende Handlungsaufforderungen

Wenn Besucher nicht erkennen, was sie als Nächstes tun sollen, gehen sie. Jede Seite braucht einen klaren Call-to-Action, ob das nun ein Gesprächstermin, eine Angebotsanfrage oder ein Download ist.

**Die Lösung:** Ein primärer CTA pro Seite. Machen Sie ihn mit kontrastreichen Farben deutlich sichtbar. Verwenden Sie handlungsorientierte Sprache („Kostenloses Audit sichern“ schlägt „Absenden“).

## 5. Keine Vertrauenssignale

Die Meta-Analyse des Baymard Institute über 50 Studien beziffert die durchschnittliche Warenkorbabbruchrate auf etwas über 70 %. Unter den behebbaren Gründen gaben 19 % der US-Käufer an, der Website ihre Kreditkartendaten nicht anzuvertrauen, und 17 % brachen wegen Website-Fehlern oder Abstürzen ab. Das Web Credibility Project der Stanford University, gestützt auf Forschung mit über 4.500 Teilnehmern, fand heraus, dass Menschen die Glaubwürdigkeit einer Website vor allem am visuellen Design festmachen, und empfiehlt, die echten Menschen hinter der Website, eine physische Adresse und klare Kontaktinformationen zu zeigen.

**Die Lösung:** Setzen Sie Social Proof auf der gesamten Website ein, nicht nur auf einer eigenen Referenzseite. Zeigen Sie echte Ergebnisse, echte Menschen und echte Zahlen. Machen Sie Ihre Kontaktdaten leicht auffindbar.

## Bereit, Ihre Website in Ordnung zu bringen?

Wenn Ihnen einige dieser Punkte bekannt vorkommen, sind Sie nicht allein. Die meisten Unternehmenswebsites leiden unter mindestens zwei oder drei dieser Probleme. Die gute Nachricht: Alle lassen sich beheben.

Buchen Sie ein kostenloses Strategiegespräch mit unserem Team. Wir zeigen Ihnen genau, was Ihre Website ausbremst und wie sie zum Wachstumsmotor wird.

## Quellen

- **Google web.dev, Why speed matters**: https://web.dev/articles/why-speed-matters
- **Google web.dev, Core Web Vitals**: https://web.dev/articles/vitals
- **Nielsen Norman Group, How Long Do Users Stay on Web Pages?**: https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/
- **Tuch et al., Studie zum ersten Eindruck (Google Research)**: https://research.google/pubs/the-role-of-visual-complexity-and-prototypicality-regarding-first-impression-of-websites-working-towards-understanding-aesthetic-judgments/
- **Cloudflare Radar 2025 Year in Review**: https://blog.cloudflare.com/radar-2025-year-in-review/
- **W3C, WCAG 2.2 Target Size (Minimum)**: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- **Baymard Institute, Cart Abandonment Rate Statistics**: https://baymard.com/lists/cart-abandonment-rate
- **Stanford Web Credibility Project, Guidelines**: https://credibility.stanford.edu/guidelines/index.html`,
    },
    'seo-checklist-2026': {
      readTime: '7 Min. Lesezeit',
      content: `Gute Rankings hängen auch 2026 von den Grundlagen ab: eine Website, die Google crawlen kann, Seiten, die schnell laden, eine Struktur, die Maschinen verstehen, und Inhalte, die echte Fragen beantworten. Google bestätigt, dass dieselben Grundlagen inzwischen auch darüber entscheiden, ob Sie in AI Overviews und im AI Mode auftauchen. Hier ist die Checkliste, die wir bei jeder Website durchgehen, die wir bauen.

## Technische SEO-Grundlagen

- **HTTPS überall**: Google nutzt HTTPS seit 2014 als Rankingsignal. Es ist ein leichtes Signal, aber Browser markieren unsichere Seiten, und Besucher bemerken das.
- **Schnelle Core Web Vitals**: LCP unter 2,5 Sekunden, INP unter 200 Millisekunden, CLS unter 0,1, gemessen am 75. Perzentil echter Besuche. INP hat FID 2024 als Metrik für die Reaktionsfähigkeit abgelöst, alte FID-Dashboards können also weg.
- **Mobile-first-Indexierung**: Google crawlt mit einem Smartphone-Agent und nutzt Ihre mobile Version für Indexierung und Ranking. Ihre mobile Website IST Ihre Website.
- **Saubere URL-Struktur**: Verwenden Sie beschreibende, lesbare URLs. Vermeiden Sie Query-Parameter, wo es geht.
- **XML-Sitemap**: In der Google Search Console einreichen. Aktuell halten.
- **robots.txt**: Blockieren, was nicht indexiert werden soll (Admin-Seiten, API-Routen).

## On-Page-SEO

- **Eindeutige Title-Tags**: Laut Google gibt es keine feste Zeichengrenze, aber lange Titel werden passend zum Bildschirm abgeschnitten. Wichtige Wörter nach vorn, jede Seite bekommt einen eigenen beschreibenden Text, und Floskeln sowie wiederholte Keywords bleiben draußen.
- **Meta-Descriptions**: Schreiben Sie für jede Seite eine überzeugende Zusammenfassung. Google kürzt lange Snippets, also gehört der Nutzen in den ersten Satz.
- **Überschriften-Hierarchie**: Eine H1 pro Seite, logische Struktur von H2 bis H6.
- **Interne Verlinkung**: Verwandte Seiten verbinden. Beschreibende Linktexte verwenden.
- **Bildoptimierung**: Alt-Texte, komprimierte Formate (WebP/AVIF), Lazy Loading.

## Strukturierte Daten

Strukturierte Daten helfen Google, Ihre Inhalte zu verstehen, und können Ihnen Rich Results einbringen (FAQ-Ausklappungen, Sternebewertungen, Breadcrumbs). Googles eigene Fallstudien zeigen, dass sich das in echten Zahlen niederschlägt: Rotten Tomatoes maß eine um 25 % höhere Klickrate auf Seiten mit strukturierten Daten, und Nestlé maß eine um 82 % höhere Klickrate auf Seiten, die als Rich Results erscheinen.

- **Organization-Schema**: Sagt Google, wer Sie sind.
- **LocalBusiness-Schema**: Unverzichtbar für lokales SEO.
- **BreadcrumbList-Schema**: Erleichtert die Navigation in den Suchergebnissen.
- **FAQPage-Schema**: Kann erweiterte FAQ-Snippets in der Suche einbringen.
- **Article-Schema**: Für Blogbeiträge und News-Inhalte.

## KI-Suche ist immer noch SEO

Google sagt ausdrücklich, dass es keine zusätzlichen Anforderungen gibt, um in AI Overviews oder im AI Mode zu erscheinen: keine speziellen Dateien, kein neues Markup, keine separate Optimierung. Dieselben Grundlagen aus Crawlbarkeit, Page Experience und hilfreichen Inhalten entscheiden, ob KI-Funktionen Ihre Seiten anzeigen und zitieren. Und wenn Sie einschränken möchten, wie Ihre Inhalte dort verwendet werden, gelten die bestehenden Steuerungen (nosnippet, max-snippet, noindex) weiterhin.

## Content-Strategie

- **Long-Tail-Keywords anvisieren**: Weniger Wettbewerb, höhere Kaufabsicht.
- **Echte Fragen beantworten**: Durchsuchen Sie „Ähnliche Fragen“ bei Google und Ihre eigenen Kunden-E-Mails nach Content-Ideen.
- **Inhalte aktuell halten**: Vierteljährlich prüfen. Fakten, Screenshots und Datumsangaben aktualisieren, damit Seiten korrekt bleiben.
- **Thematische Autorität aufbauen**: Erstellen Sie Cluster aus verwandten Inhalten rund um Ihre Kernthemen.

## Unterm Strich

SEO ist kein einmaliges Projekt, sondern eine laufende Praxis. Aber wer die Grundlagen von Tag eins an richtig macht, hat einen riesigen Vorsprung vor Wettbewerbern, die das Thema als Nebensache behandeln.

Wenn Sie diese Checkliste lieber nicht allein durchgehen möchten, buchen Sie ein kostenloses Strategiegespräch. Wir schauen gemeinsam, wo Ihre Website steht und was zuerst zu tun ist.

## Quellen

- **Google web.dev, Core Web Vitals**: https://web.dev/articles/vitals
- **Google Search Central, HTTPS als Rankingsignal**: https://developers.google.com/search/blog/2014/08/https-as-ranking-signal
- **Google Search Central, Mobile-first-Indexierung**: https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing
- **Google Search Central, Title-Links**: https://developers.google.com/search/docs/appearance/title-link
- **Google Search Central, Einführung in strukturierte Daten**: https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data
- **Google Search Central, KI-Funktionen und Ihre Website**: https://developers.google.com/search/docs/appearance/ai-features`,
    },
    'brand-identity-investment': {
      readTime: '5 Min. Lesezeit',
      content: `Die meisten Unternehmen behandeln Branding als Dekoration. Die Zahlen sagen etwas anderes. Das BrandZ-Ranking von Kantar beziffert den Wert der 100 wertvollsten Marken der Welt für 2026 auf zusammen 13,1 Billionen Dollar, ein Plus von 22 % in einem einzigen Jahr. Eine Marke ist ein Vermögenswert, und wie jeder Vermögenswert wächst sie mit Zinseszins. Hier ist, was eine starke Identität für ein Unternehmen tatsächlich leistet, und woran Sie erkennen, dass Ihre Sie ausbremst.

## Was Markenidentität wirklich ist

Markenidentität ist das vollständige visuelle und sprachliche System, das Ihr Unternehmen repräsentiert. Dazu gehören Ihr Logo, Ihre Farbpalette, Ihre Typografie, Ihre Tonalität, Ihre Botschaften und die Gefühle, die Menschen mit Ihrem Namen verbinden.

Denken Sie an die wertvollsten Marken der Welt. Sie erkennen sie sofort, nicht nur am Logo, sondern an ihrer gesamten visuellen Sprache und an dem Gefühl, das sie auslösen.

## Warum sie für Wachstum entscheidend ist

**1. Vertrauen auf den ersten Blick.** Forschung von Google zeigt, dass Menschen die visuelle Attraktivität einer Website innerhalb von 50 Millisekunden beurteilen. Das Web Credibility Project der Stanford University, gestützt auf Studien mit über 4.500 Teilnehmern, fand heraus, dass Menschen Glaubwürdigkeit vor allem am visuellen Design festmachen. Eine saubere, stimmige Marke signalisiert Professionalität, bevor jemand ein Wort gelesen hat.

**2. Höhere Preise.** Kantar misst Markenstärke unter anderem als Preissetzungsmacht: die Fähigkeit, mehr zu verlangen als die Konkurrenz, ohne Nachfrage zu verlieren. Diese Preissetzungsmacht ist ein großer Teil des Grundes, warum der Wert der stärksten Marken der Welt weiter steigt, während schwächere Wettbewerber über den Preis kämpfen.

**3. Kundentreue.** Die Harvard Business Review hat dokumentiert, was passierte, als Unternehmen in die emotionale Bindung zu ihren Kunden investierten: Eine Bank steigerte die Produktnutzung in ihrem Zielsegment um 70 % und die Zahl neuer Konten um 40 %, und ein Modehändler hat das Umsatzwachstum seiner bestehenden Filialen mehr als verdreifacht. Menschen kaufen nicht nur Produkte, sie kaufen sich in Marken ein.

**4. Effizienteres Marketing.** Wenn Ihre Marke klar und konsistent ist, arbeitet jeder Marketing-Euro härter. Menschen erinnern sich an Sie. Sie erkennen Sie wieder. Sie kommen zurück.

## Anzeichen, dass Ihre Marke eine Auffrischung braucht

- Ihre visuelle Identität wirkt veraltet oder ist über die Plattformen hinweg uneinheitlich
- Kunden können nicht benennen, was Sie unterscheidet
- Sie konkurrieren vor allem über den Preis statt über den Wert
- Ihr Team ist unsicher, wie die Marke einheitlich dargestellt werden soll

## Wo Ihre Marke lebt: auf Ihrer Website

Sie brauchen kein Fortune-500-Budget, um diese Forschung für sich zu nutzen. Für die meisten Unternehmen ist die Website der Ort, an dem Markenidentität auf Kunden trifft. Dort passiert der erste Eindruck in 50 Millisekunden, dort wird Glaubwürdigkeit beurteilt, und dort kostet eine uneinheitliche Identität Sie stillschweigend Anfragen.

Wenn Ihre aktuelle Website nicht nach dem Unternehmen aussieht, das Sie tatsächlich aufgebaut haben, buchen Sie ein kostenloses Strategiegespräch. Wir zeigen Ihnen, wie eine Website aussehen könnte, die dieses Vertrauen verdient.

## Quellen

- **Kantar BrandZ Most Valuable Global Brands**: https://www.kantar.com/campaigns/brandz/global
- **Tuch et al., Studie zum ersten Eindruck (Google Research)**: https://research.google/pubs/the-role-of-visual-complexity-and-prototypicality-regarding-first-impression-of-websites-working-towards-understanding-aesthetic-judgments/
- **Stanford Web Credibility Project, Guidelines**: https://credibility.stanford.edu/guidelines/index.html
- **Harvard Business Review, The New Science of Customer Emotions**: https://hbr.org/2015/11/the-new-science-of-customer-emotions`,
    },
  },
  videos: {
    kofi: {
      name: 'Coach Kofi über die Zusammenarbeit mit Blok Blok Studio',
      description: 'Video-Kundenstimme von Coach Kofi, Nike-Athlet und Personal Trainer in Berlin, aufgenommen in seinem Gym. Blok Blok Studio hat coachkofi.de gebaut; die Beratungsanfragen stiegen nach dem Launch um 200 %.',
      transcript: `Ich habe mit Chase an meiner Website gearbeitet, und sie ist absolut der Wahnsinn geworden. Er hat mir diesen Apple-Look gegeben, dieses Apple-Design. Die Sachen poppen richtig schön auf. Die Website hat ein richtig sauberes Finish.

Ich persönlich mag One-Pager. Dafür haben wir uns entschieden. Die Kommunikation mit ihm ist wirklich einfach. Er ist ein guter Typ, Mann. Sehr zielstrebig.

Und ich glaube, man braucht jemanden, der mit einem an der äußeren Schicht arbeitet, an der Software. Man braucht jemanden, der schnell reagiert, der sein Handwerk versteht und sich auf Ihre Bedürfnisse einstellen kann.

Ja, also ich kann Chase, oder Blok Blok Studio, wirklich empfehlen. Die Zusammenarbeit mit ihnen hat mir wirklich geholfen. Ja, Mann. Probieren Sie es aus. Die sind richtig gut.`,
    },
    luki: {
      name: 'Coach Luki über die Zusammenarbeit mit Blok Blok Studio',
      description: 'Video-Kundenstimme von Coach Luki, Personal Trainer in Berlin. Blok Blok Studio hat coachluki.com gebaut, wo Buchungen und Zahlungen direkt über die Seite laufen statt über DMs und handgeschriebene Rechnungen.',
      transcript: `Ich bin Personal Trainer in Berlin, und ich bin über einen Freund auf Chase, also Blok Blok Studio, gestoßen, der schon vorher mit Chase gearbeitet hatte. Also habe ich mit ihm telefoniert, wir haben über meine Ziele gesprochen, über meine Vision für die Website, und ich habe mich vom ersten Moment an verstanden gefühlt. Es war auch eine sehr vertraute Atmosphäre, und das hat die Zusammenarbeit mit Chase auf jeden Fall deutlich entspannter gemacht.

Chase ist einfach ein rundum großartiger Typ, der sehr geduldig mit einem ist. Wir haben in einer Zeit zusammengearbeitet, in der bei mir privat viel los war, und er war sehr geduldig mit mir, hat dafür gesorgt, dass ich auf Kurs bleibe, und mich durch den ganzen Prozess geführt, ohne dass ich mich überfordert gefühlt habe. Das war für mich ein echtes Highlight.

Seine Kommunikation ist super, er antwortet sehr schnell, das ist ein großes Plus. Ich hatte viele Ideen, die ich auf der Website umsetzen wollte, und er ist diese Ideen, diese Vorstellungen, die ich für die Website hatte, alle durchgegangen, hat dafür gesorgt, dass sie zur Markenidentität passen, und hat eigentlich nie eine Idee abgetan. Das war für mich ein weiteres großes Highlight.

Während des ganzen Prozesses habe ich mich einfach gesehen gefühlt, gehört gefühlt, ich hatte das Gefühl, in den ganzen Prozess eingebunden zu sein, und vor allem habe ich mich wirklich gut aufgehoben gefühlt. Und das ist heutzutage nicht mehr die Norm, würde ich sagen.

Was ich an der Website am meisten liebe: Sie ist nicht einfach noch ein Template, das jeder zusammenklicken kann. Da steckt sehr viel Absicht drin. Wir haben uns auf die Customer Journey konzentriert, auf die User Experience, und dafür gesorgt, dass die Website, die Markenidentität, authentisch und einprägsam wirkt.

Also wenn Sie jemanden suchen, der sich um Sie kümmert, der auf die Details achtet, der für Sie da ist und schnell reagiert: Bei Chase, oder in diesem Fall Blok Blok Studio, sind Sie definitiv richtig.`,
    },
    founder: {
      name: 'Ein Wort vom Gründer von Blok Blok Studio',
      description: 'Chase Haynes zeigt, wo Dienstleistungsunternehmen online unbemerkt Kunden verlieren und wie Blok Blok Studio das behebt, als Bildschirmaufnahme über der Studio-Website.',
      transcript: `Mein Name ist Chase, ich bin der Gründer von Blok Blok Studio. Ich kann Ihnen alle Fallstudien der Welt über unser Unternehmen erzählen, aber wenn Sie mich nicht als Person kennen, spielt das keine Rolle. Also stelle ich mich kurz vor.

Mein Name ist Chase. Ich komme aus San Diego, Kalifornien. Ich bin an vielen Orten in den USA aufgewachsen und schließlich an der Ostküste gelandet. Ich bin zum Marine Corps gegangen, fünf Jahre lang. Danach bin ich nach New York City gezogen, an die Parsons School of Design. Dort habe ich meinen Abschluss gemacht, einen Bachelor of Fine Arts in Design and Technology. Danach habe ich im Juni 2024 meine Agentur gegründet, Blok Blok Studio. Etwa ein Jahr später bin ich nach Berlin gezogen.

Seitdem bauen wir das Unternehmen Stück für Stück aus. Es wächst, alles nimmt Fahrt auf. Wir sind inzwischen ein Team von vier Leuten. Mein Creative Director sitzt in Virginia, meine Marketing-Strategin in L.A., und mein Full-Stack-Entwickler hier in Berlin. Es war eine großartige Reise, und wir sind jeden einzelnen Tag voll dabei.

Ich würde sehr gern mit Ihnen arbeiten. Weiter unten sehen Sie eine Reihe von Fallstudien. Sie sehen vier Beispiele unserer Arbeit. Gehen Sie sie durch, schauen Sie sie sich an. Wenn Sie Fragen haben, schreiben Sie mir auf Instagram oder per E-Mail, was immer Ihnen lieber ist.

Darunter finden Sie ein Kontaktformular. Tragen Sie einfach Ihre Daten ein. Die Anfrage landet direkt bei mir, ich schaue sie mir an, wir telefonieren und sehen, ob es passt. Wenn ja, super. Wenn nicht, ist es eben so. Aber ich freue mich wirklich darauf, Sie kennenzulernen. Haben Sie einen schönen Tag. Bis bald.`,
    },
  },
  specialties: {
    'webdesign-berlin': {
      metaTitle: 'Webdesign Berlin | Blok Blok Studio',
      metaDescription: 'Webdesign Agentur in Berlin. Individuelle Next.js Websites, die Kunden gewinnen. Keine Templates, keine Baukästen. Kostenloses Erstgespräch.',
      kicker: 'Webdesign Agentur Berlin',
      h1: 'Webdesign aus Berlin, das Kunden bringt',
      intro: 'Wir entwerfen und entwickeln individuelle Websites für Unternehmen in Berlin und weltweit. Jede Seite wird von Grund auf gebaut: schnell, suchmaschinenoptimiert und auf ein Ziel ausgerichtet, nämlich aus Besuchern Kunden zu machen.',
      stats: [
        {
          value: '15+',
          label: 'Projekte umgesetzt',
        },
        {
          value: '100 %',
          label: 'Individuell entwickelt, keine Templates',
        },
        {
          value: '2',
          label: 'Berliner Coaches mit laufenden Buchungen über ihre Website',
        },
      ],
      featuresHeading: 'Was Sie bekommen',
      features: [
        {
          title: 'Individuelles Design, kein Baukasten',
          desc: 'Jede Website wird in Next.js von Hand entwickelt. Das bedeutet: bessere Ladezeiten, besseres Google-Ranking und ein Design, das kein zweites Mal existiert.',
        },
        {
          title: 'SEO ab dem ersten Tag',
          desc: 'Saubere Struktur, lokale Suchbegriffe, strukturierte Daten und Performance-Werte, die Google belohnt. Ihre Website soll gefunden werden, nicht nur gut aussehen.',
        },
        {
          title: 'Buchungen und Zahlungen direkt auf der Seite',
          desc: 'Terminbuchung, Stripe-Zahlungen, Kontaktformulare mit sofortiger Benachrichtigung. Ihre Website arbeitet, auch wenn Sie es nicht tun.',
        },
        {
          title: 'Sichtbar in der KI-Suche (AEO)',
          desc: 'Immer mehr Kunden fragen ChatGPT, Perplexity oder die Google KI-Übersicht statt klassisch zu googeln. Wir bauen strukturierte Daten, Antwortformate und llms.txt ein, damit Ihre Website in KI-Antworten zitiert wird.',
        },
        {
          title: 'Betreuung aus Berlin',
          desc: 'Direkter Kontakt, schnelle Antworten, persönliche Übergabe. Kein Ticketsystem, keine Agentur-Warteschleife.',
        },
      ],
      caseStudy: {
        heading: 'Aus der Praxis',
        name: 'Coach Luki, Personal Trainer in Berlin',
        result: 'Buchungen und Zahlungen laufen komplett über die Website',
        body: 'Luke Satterly trainiert Klienten bei Holmes Place und John Reed. Seine Website nimmt Buchungen an und wickelt Zahlungen über Stripe ab, ohne Direktnachrichten und ohne Rechnungen per Hand. Dazu lokale Suchmaschinenoptimierung für Begriffe wie „Personal Trainer Berlin“.',
        linkLabel: 'Zur Fallstudie',
      },
      faqHeading: 'Häufige Fragen',
      faqs: [
        {
          q: 'Was kostet eine Website bei Blok Blok Studio?',
          a: 'Jedes Projekt wird individuell kalkuliert, abhängig von Umfang und Funktionen. Nach einem kostenlosen Erstgespräch erhalten Sie ein Festpreisangebot mit klar definierten Leistungen. Eine Übersicht finden Sie auf unserer Preisseite.',
        },
        {
          q: 'Wie lange dauert die Entwicklung?',
          a: 'Eine typische Unternehmenswebsite ist in 2 bis 4 Wochen live. Größere Projekte mit Buchungssystem oder Shop dauern entsprechend länger. Den genauen Zeitplan legen wir vor Projektstart fest.',
        },
        {
          q: 'Arbeiten Sie nur mit Berliner Unternehmen?',
          a: 'Nein. Wir sitzen in Berlin und betreuen Kunden vor Ort persönlich, arbeiten aber mit Unternehmen weltweit, unter anderem in den USA.',
        },
        {
          q: 'Warum keine KI-Website oder ein Baukasten wie Wix?',
          a: 'KI-Baukästen liefern in Minuten eine Website, die aussieht wie tausend andere, langsam lädt und weder in Google noch in der KI-Suche zuverlässig gefunden wird. Eine individuell entwickelte Website kostet mehr, gewinnt dafür aber messbar Kunden. Unsere Fallstudien zeigen die Zahlen.',
        },
        {
          q: 'Warum Next.js statt WordPress oder Wix?',
          a: 'Next.js Websites laden schneller, sind sicherer und ranken besser, weil kein Ballast aus Plugins und Themes mitgeliefert wird. Sie bekommen genau das, was Ihr Unternehmen braucht, und nichts, was es ausbremst.',
        },
      ],
      ctaHeading: 'Lassen Sie uns über Ihr Projekt sprechen',
      ctaBody: 'Kostenloses Erstgespräch, 15 Minuten. Sie erzählen uns, was Sie brauchen, wir sagen Ihnen ehrlich, wie wir es umsetzen würden.',
      ctaButton: 'Kostenloses Erstgespräch buchen',
    },
    'plumber-website-design': {
      metaTitle: 'Websites für Sanitärbetriebe | Blok Blok Studio',
      metaDescription: 'Websites für Klempner und Handwerksbetriebe, die Google- und KI-Suchen in gebuchte Aufträge verwandeln. Unser Sanitärkunde überschritt in seinem ersten Jahr 300.000 $ Umsatz.',
      kicker: 'Handwerk und Haustechnik',
      h1: 'Websites für Sanitärbetriebe, die aus Suchanfragen Aufträge machen',
      intro: 'Wenn bei einem Hausbesitzer ein Rohr platzt, sucht er, ruft das erste vertrauenswürdige Ergebnis an und scrollt nie wieder zurück. Wir bauen Websites für Klempner und Handwerksbetriebe, die genau diesen Moment gewinnen: schnell, bereit für lokales SEO und um den Anruf-Button herum gebaut.',
      stats: [
        {
          value: '300.000+ $',
          label: 'Umsatz unseres Sanitärkunden in seinem ersten Jahr',
        },
        {
          value: '5,0',
          label: 'Sterne bei 66 Google-Bewertungen, live in die Website eingebunden',
        },
        {
          value: '8.000+',
          label: 'Google-Suchimpressionen in den ersten 3 Monaten der Messung',
        },
      ],
      featuresHeading: 'Was eine Handwerker-Website braucht, um wirklich Aufträge zu bringen',
      features: [
        {
          title: 'Eine fixierte Anrufleiste auf dem Smartphone',
          desc: 'Die meisten Notfallsuchen passieren am Handy. Die Nummer bleibt die ganze Zeit sichtbar, und sobald sich der Hausbesitzer entscheidet, tippt er einmal und das Telefon klingelt.',
        },
        {
          title: 'Lokales SEO von Tag eins an',
          desc: 'Leistungsseiten pro Auftragsart, Ausrichtung auf Ihre Städte, Bewertungs-Schema und Abstimmung mit dem Google Unternehmensprofil. Das Ziel ist simpel: auftauchen, wenn Ihre Region nach „Klempner in der Nähe“ sucht.',
        },
        {
          title: 'Echte Bewertungen, live eingebunden',
          desc: 'Ihre Google-Bewertungen erscheinen automatisch auf der Website. Frische Belege, ohne dass Sie etwas anfassen müssen, und genau die Vertrauenssignale, die Google belohnt.',
        },
        {
          title: 'Sichtbar in der KI-Suche, nicht nur bei Google',
          desc: 'Hausbesitzer fragen immer öfter ChatGPT und die Google KI-Übersicht: „Wer ist der beste Klempner in meiner Nähe?“ Wir bauen die strukturierten Daten und antwortorientierten Inhalte (AEO), mit denen Ihr Betrieb in diesen KI-Antworten genannt wird.',
        },
        {
          title: 'Anfragen direkt in Ihren Arbeitsablauf',
          desc: 'Anfragen für Kostenvoranschläge landen auf Ihrem Handy und in der Auftragssoftware, mit der Sie Ihren Betrieb bereits führen, markiert mit ihrer Herkunft. Kein neues System, das Sie lernen müssen, und im Handwerk bekommt den Auftrag, wer zuerst reagiert.',
        },
      ],
      caseStudy: {
        heading: 'Fallstudie',
        name: 'Bronco Plumbing, Dallas-Fort Worth',
        result: 'Über 300.000 $ Bruttoumsatz im ersten Geschäftsjahr',
        body: 'Colton Staley startete Bronco Plumbing ohne Website und ohne Online-Präsenz. Wir haben eine conversion-orientierte Seite rund um ihn gebaut: Inhaber bei jedem Einsatz, ehrliche Kostenvoranschläge, Google-Bewertungen live, und eine fixierte Anrufleiste für Suchen mitten im Notfall. Die Seite rangiert für ihre Suchbegriffe im Schnitt auf Position 5,2.',
        linkLabel: 'Zur vollständigen Fallstudie',
      },
      faqHeading: 'Häufige Fragen',
      faqs: [
        {
          q: 'Was kostet eine Website für einen Sanitärbetrieb?',
          a: 'Jedes Projekt wird nach einem kostenlosen 15-minütigen Gespräch individuell kalkuliert. Sie erhalten vor dem Start einen Festpreis mit klar definierten Leistungen. Wie unsere Zusammenarbeit aufgebaut ist, sehen Sie auf unserer Preisseite.',
        },
        {
          q: 'Wie lange dauert es, bis die Website Anfragen bringt?',
          a: 'Die Website selbst ist in der Regel in 2 bis 4 Wochen live. Lokales SEO baut sich über die folgenden Monate auf; unser Sanitärkunde verzeichnete in den ersten 3 Monaten der Messung über 8.000 Suchimpressionen.',
        },
        {
          q: 'Arbeiten Sie auch mit anderen Gewerken als Sanitär?',
          a: 'Ja. Dasselbe Konzept funktioniert für Elektriker, Heizung und Klima, Dachdecker und jeden Handwerksbetrieb, dessen Kunden lokal suchen und anrufen: lokales SEO, Bewertungen live und eine Website, die auf den Anruf ausgerichtet ist.',
        },
        {
          q: 'Warum nicht einfach einen KI-Website-Baukasten nutzen?',
          a: 'KI-Baukästen liefern in Minuten eine beliebige Website, aber sie können nicht das, was Sanitäraufträge bringt: lokales SEO pro Einsatzgebiet, Google-Bewertungen live, ein mobiles Layout mit dem Anruf im Mittelpunkt und Anfragen, die direkt in Ihren Arbeitsablauf laufen. Unser Sanitärkunde überschritt in seinem ersten Jahr 300.000 $ Umsatz mit einer Website, die für seinen Markt gebaut wurde, nicht aus einem Template.',
        },
        {
          q: 'Können Sie die Website mit meinen bestehenden Tools verbinden?',
          a: 'Ja. Anfrageformulare können Ihr CRM, Ihre Auftragssoftware oder eine einfache Pipeline speisen, die wir für Sie einrichten. Bei Bronco laufen die Anfragen direkt in den Auftragsablauf des Inhabers.',
        },
      ],
      ctaHeading: 'Sie wollen eine Website, die Aufträge bucht?',
      ctaBody: 'Kostenloses 15-minütiges Gespräch. Erzählen Sie uns von Ihrem Einsatzgebiet, und wir sagen Ihnen genau, was wir bauen würden.',
      ctaButton: 'Kostenloses Gespräch buchen',
    },
    'personal-trainer-website-design': {
      metaTitle: 'Websites für Personal Trainer | Blok Blok Studio',
      metaDescription: 'Websites für Personal Trainer und Coaches mit integrierter Buchung und Zahlung. Unsere Kunden werden direkt über ihre Website gebucht und bezahlt. Echte Beispiele ansehen.',
      kicker: 'Coaches und Trainer',
      h1: 'Personal-Trainer-Websites, die Kunden buchen, während Sie trainieren',
      intro: 'Wer Anfragen über DMs hinterherläuft und Rechnungen von Hand schreibt, begrenzt die Zahl seiner Kunden. Wir bauen Websites für Personal Trainer und Coaches, auf denen Besucher Einheiten buchen und direkt bezahlen, damit sich Ihr Kalender von selbst füllt.',
      stats: [
        {
          value: '200 %',
          label: 'Mehr Beratungsanfragen nach dem Launch (Coach Kofi)',
        },
        {
          value: '0',
          label: 'Rechnungen von Hand seit dem Launch, Zahlungen laufen über Stripe (Coach Luki)',
        },
        {
          value: '2',
          label: 'Berliner Coaches, deren Buchungen komplett über ihre Website laufen',
        },
      ],
      featuresHeading: 'Was eine Coaching-Website braucht, um zu konvertieren',
      features: [
        {
          title: 'Buchung und Zahlung auf der Website',
          desc: 'Kunden wählen einen Termin und bezahlen in einem Schritt über Stripe. Kein Hin und Her per DM, kein Hinterherlaufen bei Zahlungen, keine Ausfälle durch unbestätigte Buchungen.',
        },
        {
          title: 'Eine Seite, die Ihre Methode verkauft',
          desc: 'Ihre Philosophie, Ihre Ergebnisse, Ihre Belege, so strukturiert, dass ein Besucher in Sekunden versteht, was Sie tun, und bucht, bevor er die Seite verlässt.',
        },
        {
          title: 'Lokales SEO für Ihre Stadt',
          desc: 'Wenn jemand „Personal Trainer“ plus Ihre Stadt sucht, wollen Sie die Antwort sein. Wir bauen die lokale Ausrichtung von Tag eins an ein.',
        },
        {
          title: 'Auffindbar in der KI-Suche (AEO)',
          desc: 'Interessenten fragen inzwischen ChatGPT und Perplexity nach Trainer-Empfehlungen. Strukturierte Daten, antwortorientierte FAQs und llms.txt machen Ihre Website für KI-Suchmaschinen zitierbar, nicht nur für Google rankbar.',
        },
        {
          title: 'Social Proof, der sich aufbaut',
          desc: 'Kundenzahlen, Transformationsergebnisse, Video-Kundenstimmen. Echte Zahlen auf der Seite übernehmen das Verkaufen, das Sie nicht in den DMs erledigen sollten.',
        },
      ],
      caseStudy: {
        heading: 'Fallstudie',
        name: 'Coach Luki, Berlin',
        result: 'Buchungen und Zahlungen laufen direkt über die Website',
        body: '„Was ich an der Website am meisten mag: Sie ist nicht einfach ein weiteres Template, das jeder zusammenklicken kann. Da steckt viel Absicht drin.“ Luke Satterly trainiert Klienten bei Holmes Place und John Reed in Berlin. Seine Website übernimmt Buchung, Stripe-Zahlungen und lokales SEO für Suchen wie „Personal Trainer Berlin“.',
        linkLabel: 'Zur vollständigen Fallstudie',
      },
      faqHeading: 'Häufige Fragen',
      faqs: [
        {
          q: 'Was kostet eine Website für Personal Trainer?',
          a: 'Jedes Projekt wird nach einem kostenlosen 15-minütigen Gespräch individuell kalkuliert, mit Festpreis und klar definierten Leistungen vor dem Start. Wie unsere Zusammenarbeit aufgebaut ist, sehen Sie auf unserer Preisseite.',
        },
        {
          q: 'Können Kunden wirklich über die Website bezahlen?',
          a: 'Ja. Wir integrieren Stripe, sodass Kunden Trainingspakete direkt kaufen. Das Geld landet auf Ihrem Konto, Belege gehen automatisch raus, und Sie schreiben nie wieder eine Rechnung von Hand.',
        },
        {
          q: 'Die meisten Kunden kommen über Instagram. Brauche ich trotzdem eine Website?',
          a: 'Instagram erzeugt Aufmerksamkeit; die Website macht daraus Kunden. Ein Link in der Bio, der auf einer Seite mit Belegen, Preisen und sofortiger Buchung landet, gewinnt Kunden, die in den DMs verloren gehen. Die Beratungsanfragen von Coach Kofi stiegen nach dem Launch um über 200 %.',
        },
        {
          q: 'Warum nicht einfach einen KI-Website-Baukasten nutzen?',
          a: 'Ein KI-Baukasten kann Ihr Coaching beschreiben. Er kann keine Buchung annehmen, keine Stripe-Zahlung abwickeln und nicht für „Personal Trainer“ in Ihrer Stadt ranken. Die Website zahlt sich aus, wenn sie Kunden bucht, während Sie trainieren, und dafür braucht es echte Entwicklung, kein generiertes Template.',
        },
        {
          q: 'Arbeiten Sie nur mit Fitness-Coaches?',
          a: 'Nein. Dieselbe Struktur funktioniert für jeden Coach oder Berater, der Termine bucht: Ernährung, Leistungscoaching, Business-Coaching. Wenn Ihr Geschäft von gebuchten Gesprächen lebt, ist das der richtige Ansatz.',
        },
      ],
      ctaHeading: 'Bereit, Ihren Kalender zu füllen?',
      ctaBody: 'Kostenloses 15-minütiges Gespräch. Erzählen Sie uns, wie Sie heute Kunden gewinnen, und wir zeigen Ihnen, was die Website leisten sollte.',
      ctaButton: 'Kostenloses Gespräch buchen',
    },
    'ecommerce-website-design': {
      metaTitle: 'E-Commerce Webdesign | Blok Blok Studio',
      metaDescription: 'E-Commerce- und Shopify-Shops, die verkaufen. Wir haben einen Sammelkarten-Shop gebaut, der 191.000 $ bei 1.790 Bestellungen erzielte. Conversion-orientierte Storefronts, bereit für die KI-Suche.',
      kicker: 'E-Commerce und Shopify',
      h1: 'Online-Shops, die verkaufen und nicht nur existieren',
      intro: 'Ein Shop ist kein Katalog. Jede Entscheidung, vom Produktraster über den Checkout bis zur E-Mail-Erfassung, bringt einen Besucher entweder näher an den Kauf oder verliert ihn. Wir gestalten und bauen E-Commerce-Storefronts, bei denen die Zahlen das Design belegen.',
      stats: [
        {
          value: '191.000 $',
          label: 'Umsatz des Sammelkarten-Shops, den wir gebaut und ausgeliefert haben',
        },
        {
          value: '1.790',
          label: 'Bestellungen über diese Storefront',
        },
        {
          value: '400 %',
          label: 'Wachstum der E-Mail-Liste im ersten Monat durch smarte Erfassung',
        },
      ],
      featuresHeading: 'Was im E-Commerce konvertiert',
      features: [
        {
          title: 'Conversion-orientiertes Storefront-Design',
          desc: 'Produktseiten, die auf die Kaufentscheidung ausgerichtet sind: klare Preise, Dringlichkeit nur dort, wo sie ehrlich ist, und ein Checkout, dem nichts im Weg steht.',
        },
        {
          title: 'E-Mail-Erfassung, die die Liste wirklich wachsen lässt',
          desc: 'Rabatt gegen E-Mail-Adresse, platziert dort, wo es konvertiert. Die Liste unseres Kunden wuchs im ersten Monat um 400 %, und E-Mail ist der Kanal, der Ihnen gehört.',
        },
        {
          title: 'Drops, Nachschub und Community',
          desc: 'Produkt-Drops, die ausverkaufen, brauchen Countdowns, Benachrichtigungen bei Verfügbarkeit und eine Community-Anbindung (Discord, Social Media), die in den Shop integriert ist, nicht angeflanscht.',
        },
        {
          title: 'Bereit für KI-Suche und Answer Engines',
          desc: 'Käufer fragen KI-Assistenten, was sie kaufen sollen, bevor sie überhaupt bei Google landen. Produkt-Schema, saubere Feeds und antwortorientierte Inhalte (AEO) machen Ihre Produkte in ChatGPT, Perplexity und der Google KI-Übersicht zitierbar.',
        },
        {
          title: 'Shopify oder komplett individuell',
          desc: 'Wir bauen auf Shopify, wenn es passt, und komplett individuell in Next.js, wenn nicht. Die Entscheidung folgt aus Ihrem Sortiment und Ihren Margen, nicht aus unseren Vorlieben.',
        },
      ],
      caseStudy: {
        heading: 'Fallstudie',
        name: 'Exotic Ripz, Sammelkarten',
        result: '191.042 $ Umsatz bei 1.790 Bestellungen',
        body: 'Eine komplette Shopify-Storefront für eine Community-Marke rund um Sammelkarten: markantes animiertes Branding, Discord- und Multi-Plattform-Anbindung, smarte Produktkategorisierung und conversion-optimierte E-Mail-Erfassung. Booster-Pack-Drops waren regelmäßig innerhalb von Stunden nach Veröffentlichung ausverkauft, und das Versand-Backend wurde komplett eingerichtet.',
        linkLabel: 'Zur vollständigen Fallstudie',
      },
      faqHeading: 'Häufige Fragen',
      faqs: [
        {
          q: 'Bauen Sie auf Shopify oder individuell?',
          a: 'Beides. Shopify ist für die meisten Produktunternehmen die richtige Wahl; komplett individuelle Next.js-Storefronts lohnen sich bei ungewöhnlichen Sortimenten, Abonnements oder wenn die Plattformgebühren den Komfort übersteigen. Wir empfehlen auf Basis Ihrer Zahlen.',
        },
        {
          q: 'Was kostet ein Online-Shop?',
          a: 'Individuell kalkuliert nach einem kostenlosen 15-minütigen Gespräch, mit Festpreis und klar definierten Leistungen vor dem Start. Shop-Größe, Integrationen und Migrationsbedarf bestimmen den Preis.',
        },
        {
          q: 'Können Sie meinen bestehenden Shop migrieren?',
          a: 'Ja. Produkte, Kunden und Bestellhistorie lassen sich von den meisten Plattformen übernehmen. Wir planen die Migration so, dass der Shop während des Wechsels nie offline geht.',
        },
        {
          q: 'Warum nicht einfach einen KI-Shop-Baukasten nutzen?',
          a: 'Generierte Shops sehen in Ordnung aus und konvertieren schlecht, weil Conversion in den Details steckt: Platzierung der E-Mail-Erfassung, Drop-Mechanik, Reibung im Checkout, Produkt-Schema für die KI-Suche. Der 191.000-$-Shop, den wir gebaut haben, verkaufte Drops in Stunden aus, weil jedes dieser Details entwickelt wurde, nicht generiert.',
        },
        {
          q: 'Richten Sie auch Versand und Zahlungen ein?',
          a: 'Ja. Beim Exotic-Ripz-Projekt gehörte das komplett eingerichtete Versand-Backend dazu, plus Zahlungen, Steuern und die operativen Teile, die die meisten Designer Ihnen überlassen.',
        },
      ],
      ctaHeading: 'Sie wollen einen Shop, der verkauft?',
      ctaBody: 'Kostenloses 15-minütiges Gespräch. Bringen Sie Ihre Zahlen mit, und wir sagen Ihnen, wo der Shop Umsatz verliert.',
      ctaButton: 'Kostenloses Gespräch buchen',
    },
  },
  consent: 'Ja, Blok Blok Studio darf mir praktische Wachstumstipps und gelegentliche Angebote per E-Mail senden. Wir senden eine E-Mail zur Bestätigung; erst mit dem Klick auf den Link darin sind Sie angemeldet. Jederzeit abbestellbar.',
};
