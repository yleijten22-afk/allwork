/* ============================================
   All-Work Services — Site Data
   ============================================ */

const SITE_DATA = {

  projects: {
    1: {
      tag: 'Badkamer Renovatie',
      title: 'Luxe Badkamer — Rotterdam Amerikalaan',
      description: 'Voor dit project in Rotterdam mochten wij een complete badkamer renovatie uitvoeren. De klant had een duidelijke wens: een moderne, luxe badkamer met een eigen karakter. Van begin tot eind hebben wij het volledige traject begeleid — van het 3D ontwerp en de materiaalkeuze tot de uiteindelijke oplevering.',
      images: {
        after:  'assets/images/project-1-foto1.jpeg',
        extra1: 'assets/images/project-1-foto2.jpeg',
        extra2: 'assets/images/project-1-foto3.jpeg',
      },
      details: [
        { label: 'Locatie',  value: 'Rotterdam'       },
        { label: 'Type',     value: 'Badkamer renovatie' },
        { label: 'Duur',     value: '12 werkdagen'    },
        { label: 'Stijl',    value: 'Modern & luxe'   },
      ],
      work: 'De badkamer is volledig gestript en opnieuw opgebouwd. Wij hebben twee losse wastafels met meubel geplaatst, een ruime inloopdouche met nissen aangelegd, een nieuw ingebouwd toilet geïnstalleerd en een modern verlicht spiegelkastje gemonteerd. Het verlaagde plafond geeft de ruimte een hotelachtige sfeer. De tegelkeuze — een combinatie van formaten en texturen — is samen met de klant bepaald tijdens ons adviesgesprek.',
      onlyAfter: true,
    },
    2: {
      tag: 'Complete Renovatie',
      title: 'Badkamer & Toilet Renovatie — Rotterdam Zuid',
      description: 'In Rotterdam Zuid hebben wij zowel de badkamer als het toilet volledig gerenoveerd. De klant zocht een moderne, jonge en unieke uitstraling. Wij hebben het sanitair via ons netwerk besteld, meegedacht over de stijl en de materiaalkeuze, en het complete werk van begin tot eind uitgevoerd.',
      images: {
        after:  'assets/images/project-2-foto2.jpeg',
        extra1: 'assets/images/project-2-foto1.jpg',
        extra2: 'assets/images/project-2-foto3.jpeg',
      },
      details: [
        { label: 'Locatie',  value: 'Rotterdam Zuid'  },
        { label: 'Type',     value: 'Badkamer + toilet' },
        { label: 'Duur',     value: '14 werkdagen'    },
        { label: 'Stijl',    value: 'Modern & uniek'  },
      ],
      work: 'De complete bad- en toiletruimte is volledig gestript. Sanitair is door ons geselecteerd en besteld op basis van de wensen van de klant. Nieuwe tegels zijn aangebracht, leidingwerk is verlegd, en zowel de badkamer als het toilet zijn tot in de details afgewerkt. Het resultaat is een samenhangende, frisse ruimte die precies aansluit bij de stijl die de klant voor ogen had.',
      onlyAfter: true,
    },
    3: {
      tag: 'Toilet Renovatie',
      title: 'Toilet Renovatie — Dordrecht',
      description: 'Voor dit project in Dordrecht hebben wij een volledige toilet renovatie uitgevoerd. De beginsituatie was verouderd en functioneel niet meer optimaal. De klant wilde volledig ontzorgd worden — van het advies over het sanitair tot de uiteindelijke oplevering.',
      images: {
        before: 'assets/images/project-3-voor.jpeg',
        after:  'assets/images/project-3-na.jpeg',
      },
      details: [
        { label: 'Locatie',  value: 'Dordrecht'        },
        { label: 'Type',     value: 'Toilet renovatie' },
        { label: 'Duur',     value: '3 werkdagen'      },
        { label: 'Stijl',    value: 'Modern & tijdloos'},
      ],
      work: 'Het oude toilet is volledig gesloopt en afgevoerd. Wij hebben een nieuw inbouwreservoir geplaatst, een niche in de wand aangebracht voor extra opbergruimte, en de wanden en vloer opnieuw betegeld. Het sanitair is door ons geadviseerd en besteld. Het eindresultaat: een volledig vernieuwd toilet dat er fris, modern en netjes uitziet.',
      onlyAfter: false,
    },
  },

  reviews: [
    {
      name:   'Marco van den Berg',
      avatar: 'MV',
      date:   '2 weken geleden',
      rating: 5,
      text:   '"All-Work heeft onze badkamer volledig gerenoveerd. Ze hebben ons echt ontzorgd — van het 3D ontwerp tot de laatste tegel. Precies zoals afgesproken opgeleverd, binnen de tijd en het budget."',
    },
    {
      name:   'Sandra de Vries',
      avatar: 'SV',
      date:   '1 maand geleden',
      rating: 5,
      text:   '"Wat een fijn bedrijf! Ze denken actief mee, geven eerlijk advies en werken netjes. Onze badkamer is prachtig geworden. We zijn er elke ochtend blij mee."',
    },
    {
      name:   'Pieter Janssen',
      avatar: 'PJ',
      date:   '1 maand geleden',
      rating: 5,
      text:   '"De 3D ontwerpen vooraf gaven ons direct een goed beeld van het eindresultaat. Alles is nog mooier geworden dan we hadden verwacht. Echt een aanrader."',
    },
    {
      name:   'Fatima El Amrani',
      avatar: 'FE',
      date:   '2 maanden geleden',
      rating: 5,
      text:   '"Wij wisten niet goed wat we wilden. All-Work heeft ons prachtig geholpen met de materiaalkeuze en heeft zelf ook leuke suggesties gedaan. Heel tevreden met het resultaat!"',
    },
    {
      name:   'Rob Kusters',
      avatar: 'RK',
      date:   '2 maanden geleden',
      rating: 5,
      text:   '"Badkamer én toilet gerenoveerd. Heldere communicatie, nette werkplek en een eindresultaat om trots op te zijn. Ze doen precies wat ze beloven."',
    },
    {
      name:   'Anke Willemsen',
      avatar: 'AW',
      date:   '3 maanden geleden',
      rating: 5,
      text:   '"Al in een vroeg stadium hadden we een 3D visualisatie van hoe de badkamer eruit zou komen te zien. Dat gaf zo veel vertrouwen. Het resultaat is fantastisch."',
    },
    {
      name:   'Tom Hoogendijk',
      avatar: 'TH',
      date:   '3 maanden geleden',
      rating: 5,
      text:   '"Professioneel, punctueel en eerlijk. De complete renovatie is vlekkeloos verlopen. Eén aanspreekpunt voor het hele traject — dat maakt het heel prettig werken."',
    },
    {
      name:   'Lisa Bogaard',
      avatar: 'LB',
      date:   '4 maanden geleden',
      rating: 5,
      text:   '"Ik was even huiverig voor de rompslomp van een renovatie, maar All-Work regelt echt alles. Van sloopwerk tot oplevering — ik hoefde nergens naar om te kijken."',
    },
  ],

  team: [],
};
