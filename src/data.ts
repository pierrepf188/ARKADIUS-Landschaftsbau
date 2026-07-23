import { ColorTheme, WebsiteBlock, LandscapingService, LandscapingProject, CustomerReview } from './types';

// Import comparison images to ensure Vite bundles and hashes them correctly for production
import poolgestaltungAfter from './assets/images/regenerated_image_1783675952073.png';
import poolgestaltungBefore from './assets/images/regenerated_image_1783676186193.png';

import vorgartengestaltungAfter from './assets/images/regenerated_image_1783676896520.png';
import vorgartengestaltungBefore from './assets/images/regenerated_image_1783676415585.png';

import aussenanlagenAfter from './assets/images/regenerated_image_1783676637485.png';
import aussenanlagenBefore from './assets/images/regenerated_image_1783676636758.png';

export const DE_THEMES: ColorTheme[] = [
  {
    id: 'clean-minimalism',
    name: 'Clean Minimalism',
    vibe: 'Edles Schiefergrau, feiner Alabaster-Hintergrund & dunkles Kohlegrau. Zeitlose Gartenästhetik pur.',
    primary: '#5C6B73',       // Elegant Slate Steel Gray
    secondary: '#2D2D2D',     // Charcoal Dark
    accent: '#C4B59D',        // Sand-Beige Accent
    bgLight: '#FCFAF7',       // Alabaster/Off-white
    bgDark: '#2D2D2D',        // Dark card background
    textDark: '#2D2D2D',      // Dark charcoal text
    textLight: '#FCFAF7',     // Off-white text
    borderCol: '#E8E6DF',     // Warm sandstone border
  },
  {
    id: 'natur-eleganz',
    name: 'Natur & Eleganz',
    vibe: 'Modernes Waldgrün & sanfte Erdtöne. Perfekt für naturnahe Gärten mit edler Note.',
    primary: '#2E4F32',       // Forest Moss Green
    secondary: '#1C251D',     // Deep Spruce Black
    accent: '#D4A373',        // Warm Sand / Terracotta
    bgLight: '#F7F8F6',       // Off-White/Sage Touch
    bgDark: '#222E23',        // Elegant dark green-black
    textDark: '#1E2922',      // Deep forest charcoal
    textLight: '#F3F4F1',     // Soft chalk white
    borderCol: '#E3E6E1',     // Soft grayish borders
  },
  {
    id: 'modern-anthrazit',
    name: 'Steinkante & Purismus',
    vibe: 'Dezentes Schiefergrau & weiches Salbei. Ideal für moderne, architektonische Gärten.',
    primary: '#4D6151',       // Soft Sage
    secondary: '#1A1D20',     // Deep Slate Anthracite
    accent: '#CD853F',        // Peru Ochre Earth
    bgLight: '#F5F5F5',       // Cool Grey
    bgDark: '#2C302E',        // Slate Card
    textDark: '#212529',      // Dark slate text
    textLight: '#FAFAFA',     // Crisp white
    borderCol: '#E0E0E0',     // Light grey border
  },
  {
    id: 'sommer-traum',
    name: 'Sonne & Sandstein',
    vibe: 'Warme, mediterrane Gelb- & Brauntöne mit sattem Oliven-Akzent für pure Lebenslust.',
    primary: '#4B5E26',       // Olive Green
    secondary: '#362C21',     // Walnut Brown
    accent: '#E29578',        // Terracotta Pink
    bgLight: '#FAF7F2',       // Warm Sandstone
    bgDark: '#3A3229',        // Deep Espresso
    textDark: '#2C221E',      // Dark chocolate text
    textLight: '#FAF9F6',     // Chalk cream
    borderCol: '#EDE5DA',     // Warm cream border
  },
  {
    id: 'alpin-minimalismus',
    name: 'Alpiner Granit',
    vibe: 'Tiefes Tannenblau-Grün gepaart mit kühlem Granitgrau und kräftigem Lehm-Akzent.',
    primary: '#1F3F3E',       // Alpine pine green
    secondary: '#252D32',     // Slate granite
    accent: '#D07A54',        // Clay brown
    bgLight: '#F0F4F4',       // Snowy glacier off-white
    bgDark: '#1E2B2A',        // Deep alpine dark
    textDark: '#1B2423',      // Coal
    textLight: '#F4F7F7',     // Cold white
    borderCol: '#D3DFDF',     // Alpine grey border
  }
];

export const DE_BLOCKS: WebsiteBlock[] = [
  {
    id: 'hero',
    label: 'Block 1: Hero-Bereich (Blickfang)',
    title: 'Trockenlegung oder Landschaftsbau - Wir schaffen Werte für Ihr Zuhause',
    subtitle: 'Moderner Garten- und Landschaftsbau.',
    description: '',
    ctaText: 'Jetzt kostenfreies Erstgespräch sichern',
    ctaTextSec: 'Unsere Referenzen ansehen'
  },
  {
    id: 'intro',
    label: 'Block 2: Vertrauens-Block (Kurzvorstellung / Über uns)',
    title: 'Über uns: Werte schaffen, Gärten leben.',
    subtitle: 'Wer wir sind & was uns auszeichnet',
    description: 'Arkadius Landschaftsbau & Planung ist Ihr zuverlässiger Partner in NRW & Umgebung. Wir vereinen fundiertes Handwerk mit kreativer Gestaltung, um anspruchsvolle Außenanlagen für Ihr Zuhause zu schaffen.'
  },
  {
    id: 'services',
    label: 'Block 3: Fokus-Leistungen',
    title: 'Unsere Kernkompetenzen für Ihren Garten.',
    subtitle: 'Präzises Handwerk aus einer Hand',
    description: 'Wir decken alle Disziplinen ab, die ein moderner Außenbereich erfordert. Spezialisiert auf Langlebigkeit und anspruchsvolle Architektur.'
  },
  {
    id: 'projects',
    label: 'Block 4: Referenzen & Meisterwerke',
    title: 'Ein kleiner Auszug unserer fertigen Gärten.',
    subtitle: 'Lassen Sie sich von echten Projekten inspirieren',
    description: 'Jeder Garten erzählt eine eigene Geschichte. Werfen Sie einen Blick auf unsere Vorher-Nachher-Meilensteine und die glücklichen Gesichter unserer Auftraggeber.'
  },
  {
    id: 'reviews',
    label: 'Block 5: Kundenstimmen & Bewertungen',
    title: 'Das sagen unsere zufriedenen Kunden.',
    subtitle: 'Ausgezeichnete Qualität & echte Erfahrungen',
    description: 'Überzeugen Sie sich von den Erfahrungen unserer Auftraggeber. Höchste Präzision, Verlässlichkeit und Sauberkeit stehen bei ARKADIUS® an erster Stelle.'
  },
  {
    id: 'contact',
    label: 'Block 6: Smart-Kontakt (Kundenanfrage)',
    title: 'Ihr Weg zum neuen Garten.',
    subtitle: 'Schnell, unkompliziert und unverbindlich',
    description: 'Beantworten Sie uns 3 kurze Fragen zu Ihrem Vorhaben. Sie erhalten innerhalb von 24 Stunden einen kostenfreien Rückruf und ein erstes unverbindliches Angebot.'
  }
];

export const GOOGLE_REVIEWS_URL = 'https://www.google.com/search?client=opera-gx&hs=taZ&sca_esv=37d9874a1f73b5fd&sxsrf=APpeQnvsrFNNoL0IlmfjSfjeRmAhoWFueQ:1784796795838&q=ARKADIUS%C2%AE+Landschaftsbau+%26+Planung+-+Au%C3%9Fenanlagengestaltung,+Trockenlegung+von+feuchten+Kellern+Rezensionen&rflfq=1&num=20&stick=H4sIAAAAAAAAAONgkxI2tzA2NDAwsDA2MDK0MDQwNzQw3sDI-Iox1zHI29HFMzT40DoFn8S8lOLkjMS0kuKkxFIFNYWAnMS80rx0BV0Fx9LD81PzEvNyEtNT89JTi0sSc0qAMjoKIUX5ydmpeTmp6SCFZfl5CmmppckZJal5Ct6pOTmpRXkKQalVqXnFmfl5qXmLWOlrHwDuLvP8-gAAAA&rldimm=7831000830218107103&tbm=lcl&hl=de-DE&sa=X&ved=2ahUKEwij9IuYtuiVAxXiQvEDHd2cI4QQ9fQKegQIMRAG&biw=1878&bih=931&dpr=1#lkt=LocalPoiReviews';

export const DE_REVIEWS: CustomerReview[] = [
  {
    id: 'review-1',
    author: 'Sebastian „Dharzjinion“ Kühn',
    locationOrProject: 'Fundamentbau & Speziallösung (Schiefergestein)',
    rating: 5,
    dateTag: 'Vor 2 Monaten • Verifizierte Google-Rezension',
    text: 'Flexibel, zuverlässig, ein Team mit Alternativen! Herr Arkadius hat sich sofort bereit erklärt kurzfristig Fundamente zu bauen. Als die oberste Schicht weg war hatten wir die Herausforderung: Schiefergestein. Es wurde dann mit alternativen Methoden Ruck zuck gelöst, besonders erwähnenswert: es hat kein Mitarbeiter irgendwie gemeckert, Stimmung war gut und die Arbeit war nach kurzer Zeit erledigt!',
    reviewUrl: GOOGLE_REVIEWS_URL
  },
  {
    id: 'review-2',
    author: 'Nenad Arsenijevic',
    locationOrProject: 'Gartenplanung & Professionelle Durchführung',
    rating: 5,
    dateTag: 'Vor 4 Monaten • Verifizierte Google-Rezension',
    text: 'Die Planung war durchweg professionell, die Kompetenz des Teams beeindruckend und die Durchführung lief absolut reibungslos. Das gesamte Team war äußerst freundlich, das Auftreten war professionell, und die Baustelle wurde immer sauber hinterlassen. Danke, und ich freue mich auf zukünftige Projekte mit euch.',
    reviewUrl: GOOGLE_REVIEWS_URL
  },
  {
    id: 'review-3',
    author: 'Sebastian L.',
    locationOrProject: 'Pflasterarbeiten Auffahrt & Parkplatz (~120 qm)',
    rating: 5,
    dateTag: 'Vor 3 Jahren • Verifizierte Google-Rezension',
    text: 'Endlich wieder ordentlich parken. Danke dir und deinem Team für die tolle Arbeit. In nicht mal einer Woche war die komplette Fläche (ca. 120qm) gepflastert. Top! Jetzt können wir und unsere Gäste zu jederzeit top parken! Freue mich schon, wenn die nächsten gemeinsamen Themen kommen ;) klare Empfehlung!',
    reviewUrl: GOOGLE_REVIEWS_URL
  }
];

export const DE_SERVICES: LandscapingService[] = [
  {
    id: 'trockenlegung',
    title: 'Trockenlegung in ganz NRW',
    description: 'Feuchte Kellerwände rauben Ihnen Lebensqualität und gefährden Ihre Immobilie – das muss nicht sein! ARKADIUS® steht für professionelle Trockenlegung, Isolierung und Dämmung, die nachhaltig schützt und neuen Wohnraum schafft.\n\nMit modernster Technik, jahrzehntelanger Erfahrung und einem unerschütterlichen Qualitätsanspruch sorgen wir dafür, dass Feuchtigkeit endgültig verschwindet. Wir bieten professionelle Ausschachtung, kompetente Isolierung und Dämmung sowie sorgfältige Verfüllung komplett aus einer Hand.',
    iconName: 'Shield'
  },
  {
    id: 'baggerarbeiten',
    title: 'Baggerarbeiten',
    description: 'Wir schaffen für Sie Nutzfläche! Ob Parkplätze oder Begradigung Ihres Grundstücks für mehr Netto-Fläche. Entfernung von Brombeeren, Knöterich, Baumwurzeln und vieles mehr – wir finden gemeinsam eine sinnvolle Lösung für Sie, ganz unkompliziert.',
    iconName: 'Wrench'
  },
  {
    id: 'ausschachtung',
    title: 'Ausschachtung',
    description: 'Ausschachtungen für Haus, Garagen, Fundamente, Parkplätze, Kanalarbeiten, Baggerarbeiten und vieles mehr – wir haben die Maschinen und die Möglichkeiten, damit es bei Ihnen auf der Baustelle voran geht und schnell fertig wird.',
    iconName: 'Hammer'
  },
  {
    id: 'fundamente',
    title: 'Fundamente',
    description: 'Fundamente und Betonbodenplatten: wir schachten aus, gründen die Sohle, bauen die Stahlbewehrung nach Vorgabe, und gießen nach dem Schalungsbau den Beton ordnungsgemäß in die passende Form. Je nach Bedarf glätten wir die Bodenplatte so, dass sie am Ende aussieht, wie eine große glatte Fliese. Ideal für Garagen und Firmenflächen. Ihre Tiefbaufirma ARKADIUS® steht Ihnen jederzeit zur Verfügung!',
    iconName: 'Layers'
  },
  {
    id: 'zaunbau',
    title: 'Zaunbau',
    description: 'Stabile Doppelstabmatten-Zäune mit spezieller Verstärkung: das neue System für mehr Sicherheit. Feuerverzinkt und pulverbeschichtet! Für Sichtschutz, Sicherheit, Abgrenzung und Ästhetik. Wir bauen Ihre individuelle Zaunanlage – schnell, unkompliziert, stabil und individuell.',
    iconName: 'Grid'
  },
  {
    id: 'kanalbau',
    title: 'Kanal- und Rohrleitungsbau',
    description: 'Kanal-, Abwasser- und Regenwasserleitungen: Umbau von Abwasserleitungen, Neuanschluss und viele andere Möglichkeiten mit pfiffigen Extras und Know-how. Wir helfen Ihnen gerne von der Beratung und Planung bis zur Umsetzung. Hochwasserprävention gehört ebenfalls in dieses Thema – wir können helfen! In diesem Bauabschnitt ist eine gute und intelligente Planung ein großer wirtschaftlicher Faktor.',
    iconName: 'Droplet'
  },
  {
    id: 'kanalinstandsetzung',
    title: 'Kanalinstandsetzung / Rohr frei',
    description: 'Rohr frei! Kanal, Abwasser und Regenwasserleitungen: Umbau von Abwasserleitungen, Neuanschluss und viele andere Möglichkeiten mit pfiffigen Extras und Know-how. Wir helfen Ihnen gerne von der Beratung und Planung bis zur Umsetzung. Hochwasserprävention gehört ebenfalls in dieses Thema – wir können helfen! In diesem Bauabschnitt ist eine gute und intelligente Planung ein großer wirtschaftlicher Faktor, um unnötige Folgearbeiten zu vermeiden.',
    iconName: 'Droplet'
  },
  {
    id: 'versorgungsleitung',
    title: 'Versorgungsleitungsbau',
    description: 'Telekom, Glasfaser, Strom, Wasser, Abwasser, Gas. Das sind die Hauptversorgungsleitungen, die in Ihr Gebäude gehen. Neue Leitungen legen oder austauschen – auch hier sind wir kompetent und haben die nötigen Zertifikate, um den Auftrag störungsfrei, schnell und unkompliziert zu erledigen. Durch ein eingespieltes und kompetentes Team können wir auch an Wochenenden und Feiertagen Notfälle problemlos in den Griff bekommen. Alle formellen Arbeitsgänge mit Behörden und Ämtern erledigen wir ebenfalls für Sie!',
    iconName: 'Zap'
  }
];

export const DE_PROJECTS: LandscapingProject[] = [
  {
    id: 'poolgestaltung',
    title: 'Poolgestaltung',
    category: 'Pool & Wellness',
    description: '',
    imageUrl: poolgestaltungAfter,
    beforeImageUrl: poolgestaltungBefore,
    afterImageUrl: poolgestaltungAfter
  },
  {
    id: 'vorgartengestaltung',
    title: 'Vorgartengestaltung',
    category: 'Eingangsbereich',
    description: '',
    imageUrl: vorgartengestaltungAfter,
    beforeImageUrl: vorgartengestaltungBefore,
    afterImageUrl: vorgartengestaltungAfter
  },
  {
    id: 'aussenanlagen',
    title: 'Außenanlagen',
    category: 'Tiefbau & Pflasterarbeiten',
    description: '',
    imageUrl: aussenanlagenAfter,
    beforeImageUrl: aussenanlagenBefore,
    afterImageUrl: aussenanlagenAfter
  }
];
