import { Language } from '../types/restaurant';

export interface TranslationContent {
  brandName: string;
  brandSubtitle: string;
  tagline: string;
  cityRegion: string;
  nav: {
    home: string;
    story: string;
    menu: string;
    experiences: string;
    gallery: string;
    founders: string;
    contact: string;
    reserveTable: string;
    openMenuAria: string;
    closeMenuAria: string;
    reserveYourTable: string;
  };
  hero: {
    heading: string;
    description: string;
    exploreMenu: string;
    reserveTable: string;
    scroll: string;
  };
  story: {
    kicker: string;
    heading: string;
    p1: string;
    p2: string;
    pillars: {
      number: string;
      title: string;
      detail: string;
    }[];
    imageCaption: string;
  };
  menu: {
    kicker: string;
    heading: string;
    intro: string;
    searchPlaceholder: string;
    searchLabel: string;
    clearSearch: string;
    allDishes: string;
    dietAll: string;
    dietVeg: string;
    dietNonVeg: string;
    vegLabel: string;
    nonVegLabel: string;
    featuredOnly: string;
    priceAsk: string;
    photoComingSoon: string;
    emptyTitle: string;
    emptyBody: string;
    resetFilters: string;
    seeMore: string;
    showLess: string;
  };
  experiences: {
    kicker: string;
    heading: string;
    intro: string;
  };
  gallery: {
    kicker: string;
    heading: string;
    intro: string;
    filters: {
      all: string;
      food: string;
      interior: string;
      events: string;
    };
    viewFullScreen: string;
    closeLightbox: string;
    prevImage: string;
    nextImage: string;
  };
  founders: {
    kicker: string;
    heading: string;
    intro: string;
    instagramLabel: string;
  };
  reservation: {
    kicker: string;
    heading: string;
    intro: string;
    deskLabel: string;
    timingsLabel: string;
    timingsValue: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    dateLabel: string;
    timeLabel: string;
    guestsLabel: string;
    notesLabel: string;
    notesPlaceholder: string;
    submitBtn: string;
    whatsappBtn: string;
    callBtn: string;
    timeSlots: { value: string; label: string }[];
    errors: {
      name: string;
      phone: string;
      dateMissing: string;
      datePast: string;
      guests: string;
    };
    submittedTitle: string;
    submittedSummaryPrefix: string;
    submittedSummaryGuests: string;
    submittedSummaryOn: string;
    submittedSummaryAt: string;
    submittedSummarySuffix: string;
    sendWhatsappBtn: string;
    newRequestBtn: string;
  };
  contact: {
    kicker: string;
    heading: string;
    intro: string;
    locationLabel: string;
    locationValue: string;
    deskLabel: string;
    hoursLabel: string;
    hoursValue: string;
    instagramLabel: string;
    directionsBtn: string;
    whatsappBtn: string;
    mapTitle: string;
    mapNote: string;
  };
  footer: {
    explore: string;
    desk: string;
    note: string;
    copyright: string;
    callBar: string;
    whatsappBar: string;
  };
  notFound: {
    kicker: string;
    body: string;
    returnHome: string;
  };
  backToTop: string;
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  en: {
    brandName: 'Jagtial Ruchulu',
    brandSubtitle: 'Telangana Kitchen & Fine Dining',
    tagline: 'The Taste of Telangana. The Experience of Luxury.',
    cityRegion: 'Jagtial, Telangana, India',
    nav: {
      home: 'Home',
      story: 'Our Story',
      menu: 'Menu',
      experiences: 'Experiences',
      gallery: 'Gallery',
      founders: 'Founders',
      contact: 'Contact',
      reserveTable: 'Reserve Table',
      openMenuAria: 'Open navigation menu',
      closeMenuAria: 'Close navigation menu',
      reserveYourTable: 'Reserve Your Table',
    },
    hero: {
      heading: 'A Taste of Telangana, Crafted with Tradition.',
      description:
        'An elevated culinary house in Jagtial celebrating regional Telangana heritage, slow-simmered spices, brass-plated hospitality, and unhurried family dining.',
      exploreMenu: 'Explore Our Menu',
      reserveTable: 'Reserve Your Table',
      scroll: 'Scroll',
    },
    story: {
      kicker: 'Our Story · Telangana Culinary Heritage',
      heading: 'Rooted in Telangana. Created for Every Generation.',
      p1: 'Jagtial Ruchulu is conceived as a quiet celebration of Telangana’s kitchen traditions in the heart of Jagtial. Our culinary direction brings together regional staples—crisp Sarva Pindi, stone-griddled Jonna Rotte, tangy Pachi Pulusu, and slow-braised country curries—served within a serene dining setting.',
      p2: 'Rather than hurrying meals or masking flavours, our kitchen focuses on thoughtful preparation, warm brassware presentation, and a welcoming atmosphere built for shared family tables across generations.',
      pillars: [
        {
          number: '01',
          title: 'Telangana Food Heritage',
          detail:
            'Honouring time-tested regional recipes—from hand-patted sorghum and millet rotis to toasted sesame, tamarind, and slow-roasted spice blends.',
        },
        {
          number: '02',
          title: 'Traditional Cooking Philosophy',
          detail:
            'Patient earthen-pot simmering, stone-ground masalas, and balanced heat so every grain of Bagara rice and every broth carries honest depth.',
        },
        {
          number: '03',
          title: 'Family Dining & Atmosphere',
          detail:
            'Warm teakwood tables, soft brass lighting, and attentive hospitality crafted so elders, families, and guests gather without rush.',
        },
      ],
      imageCaption: 'Traditional Brass Bhojanam Presentation · Jagtial Ruchulu',
    },
    menu: {
      kicker: 'Culinary Repertoire',
      heading: 'Authentic Telangana Flavours',
      intro:
        'Curated around Telangana’s heirloom breads, clay-pot curries, aromatic biryanis, Bagara rice, and festive savouries.',
      searchPlaceholder: 'Search Biryani, Sarva Pindi, Natu Kodi...',
      searchLabel: 'Search menu dishes',
      clearSearch: 'Clear search',
      allDishes: 'All Dishes',
      dietAll: 'All',
      dietVeg: 'Veg',
      dietNonVeg: 'Non-Veg',
      vegLabel: 'Vegetarian',
      nonVegLabel: 'Non-Veg',
      featuredOnly: 'Chef Signatures',
      priceAsk: 'Seasonal Kitchen Tariff',
      photoComingSoon: 'Kitchen Photography Coming Soon',
      emptyTitle: 'No dishes match your current filters.',
      emptyBody: 'Try clearing your search term or selecting all categories.',
      resetFilters: 'Reset Menu Filters',
      seeMore: 'See More',
      showLess: 'Show Less',
    },
    experiences: {
      kicker: 'The Dining Experience',
      heading: 'Crafted for Unhurried Gatherings',
      intro:
        'Every detail—from clay-pot preparation and hand-patted millets to warm brassware and spacious family tables—honours Telangana hospitality.',
    },
    gallery: {
      kicker: 'Visual Showcase · Gallery',
      heading: 'Inside the Kitchen & Hall',
      intro:
        'Selected regional dish photography and dining room visuals showcasing the spirit of Jagtial Ruchulu.',
      filters: {
        all: 'All Photographs',
        food: 'Food',
        interior: 'Interior',
        events: 'Gatherings',
      },
      viewFullScreen: 'View full screen',
      closeLightbox: 'Close gallery lightbox',
      prevImage: 'Previous image',
      nextImage: 'Next image',
    },
    founders: {
      kicker: 'Leadership · The Co-Founders',
      heading: 'Stewards of Jagtial Ruchulu',
      intro:
        'Guided by a shared dedication to Telangana’s culinary heritage and warm family hospitality in Jagtial.',
      instagramLabel: 'Instagram',
    },
    reservation: {
      kicker: 'Table Reservations',
      heading: 'Reserve Your Family Table',
      intro:
        'Planning an evening meal, a Sunday Telangana feast, or a family celebration in Jagtial? Share your preferred date and party size below and connect directly with our hospitality desk.',
      deskLabel: 'Hospitality Desk',
      timingsLabel: 'Service Hours',
      timingsValue: 'Call or message our desk for today’s lunch & dinner timings.',
      nameLabel: 'Customer Name *',
      namePlaceholder: 'e.g., Ramesh Rao',
      phoneLabel: 'Phone Number *',
      phonePlaceholder: '+91 98XXX XXXXX',
      dateLabel: 'Date *',
      timeLabel: 'Preferred Time *',
      guestsLabel: 'Guests *',
      notesLabel: 'Special Requests (Optional)',
      notesPlaceholder: 'Family celebration seating, spice preference, elders accessibility...',
      submitBtn: 'Send Table Request',
      whatsappBtn: 'WhatsApp Desk',
      callBtn: 'Call Desk',
      timeSlots: [
        { value: '12:30 PM', label: '12:30 PM (Lunch)' },
        { value: '01:30 PM', label: '01:30 PM (Lunch)' },
        { value: '02:30 PM', label: '02:30 PM (Lunch)' },
        { value: '07:00 PM', label: '07:00 PM (Dinner)' },
        { value: '07:30 PM', label: '07:30 PM (Dinner)' },
        { value: '08:30 PM', label: '08:30 PM (Dinner)' },
        { value: '09:30 PM', label: '09:30 PM (Dinner)' },
      ],
      errors: {
        name: 'Please enter your full name.',
        phone: 'Please enter a valid 10-digit mobile number.',
        dateMissing: 'Please choose a dining date.',
        datePast: 'Please select today or an upcoming date.',
        guests: 'Enter between 1 and 30 guests.',
      },
      submittedTitle: 'Request Prepared — Confirm Directly with Our Desk',
      submittedSummaryPrefix: 'Thank you,',
      submittedSummaryGuests: 'guest(s) on',
      submittedSummaryOn: 'for',
      submittedSummaryAt: 'at',
      submittedSummarySuffix:
        'Your request is ready. Tap WhatsApp below or call our desk to confirm your table.',
      sendWhatsappBtn: 'Send via WhatsApp',
      newRequestBtn: 'New Request',
    },
    contact: {
      kicker: 'Location & Contact',
      heading: 'Visit Us in Jagtial',
      intro:
        'Connect with our Jagtial hospitality team for family reservations, group feasts, and directions.',
      locationLabel: 'City & Region',
      locationValue: 'Jagtial, Telangana 505327, India',
      deskLabel: 'Hospitality Desk',
      hoursLabel: 'Opening Hours',
      hoursValue: 'Call or WhatsApp our desk for current lunch and dinner service hours.',
      instagramLabel: 'Instagram',
      directionsBtn: 'Get Directions',
      whatsappBtn: 'WhatsApp Contact',
      mapTitle: 'Jagtial, Telangana Regional Map',
      mapNote: 'Map centered on Jagtial, Telangana, India.',
    },
    footer: {
      explore: 'Explore',
      desk: 'Hospitality Desk',
      note: 'Authentic Telangana kitchen and fine family dining in Jagtial.',
      copyright: 'Jagtial Ruchulu. All rights reserved.',
      callBar: 'Call Desk',
      whatsappBar: 'WhatsApp',
    },
    notFound: {
      kicker: 'Jagtial Ruchulu · Page Not Found',
      body: 'The page you are looking for does not exist or may have moved. Return to our homepage to explore the Telangana menu and table reservations.',
      returnHome: 'Return to Homepage',
    },
    backToTop: 'Back to top',
  },

  te: {
    brandName: 'జగిత్యాల రుచులు',
    brandSubtitle: 'తెలంగాణ వంటశాల & కుటుంబ విందు',
    tagline: 'తెలంగాణ అసలైన రుచి. రాజసమైన ఆతిథ్య అనుభవం.',
    cityRegion: 'జగిత్యాల, తెలంగాణ, భారతదేశం',
    nav: {
      home: 'హోమ్',
      story: 'మన కథ',
      menu: 'మెనూ',
      experiences: 'విందు అనుభవాలు',
      gallery: 'చిత్రమాలిక',
      founders: 'వ్యవస్థాపకులు',
      contact: 'సంప్రదించండి',
      reserveTable: 'టేబుల్ బుక్ చేయండి',
      openMenuAria: 'మెనూ తెరవండి',
      closeMenuAria: 'మెనూ మూసివేయండి',
      reserveYourTable: 'మీ టేబుల్ రిజర్వ్ చేసుకోండి',
    },
    hero: {
      heading: 'సంప్రదాయంతో అల్లిన అచ్చమైన తెలంగాణ రుచులు.',
      description:
        'జగిత్యాలలో తెలంగాణ పల్లె వంటల ఘుమఘుమలు, మట్టికుండలో నెమ్మదిగా ఉడికిన మసాలాలు, ఇత్తడి కంచాల ఆతిథ్యంతో కుటుంబమంతా హాయిగా కూర్చుని భోజనం చేసే విందు వేదిక.',
      exploreMenu: 'మెనూ చూడండి',
      reserveTable: 'టేబుల్ బుక్ చేయండి',
      scroll: 'క్రిందికి వెళ్లండి',
    },
    story: {
      kicker: 'మన కథ · తెలంగాణ వంటల వారసత్వం',
      heading: 'తెలంగాణ నేల నుంచి… తరతరాల కోసం.',
      p1: 'జగిత్యాల నడిబొడ్డున తెలంగాణ సంప్రదాయ వంటకాలకు గౌరవప్రదమైన వేదికగా జగిత్యాల రుచులు రూపుదిద్దుకుంది. కరకరలాడే సర్వపిండి, రొట్టెల బండపై కాల్చిన జొన్న రొట్టె, ఘాటైన పచ్చి పులుసు, నాటుకోడి కూర వంటి అచ్చమైన రుచులను ప్రశాంతమైన వాతావరణంలో అందిస్తున్నాము.',
      p2: 'తొందరలేని వంట, రుచిని దాచని స్వచ్ఛమైన మసాలాలు, పెద్దల నుండి పిల్లల దాకా అందరూ కలసి భోజనం చేసే ఆత్మీయ వాతావరణమే మా వంటశాల ప్రాణం.',
      pillars: [
        {
          number: '01',
          title: 'తెలంగాణ వంటల వారసత్వం',
          detail:
            'చేత్తో తట్టిన జొన్న, సజ్జ రొట్టెల నుండి వేయించిన నువ్వులు, చింతపండు పులుసు, నాటు మసాలాల దాకా తరతరాల పల్లె రుచులకు పెద్దపీట.',
        },
        {
          number: '02',
          title: 'సంప్రదాయ వంట పద్ధతి',
          detail:
            'మట్టికుండల్లో నెమ్మదిగా ఉడికించడం, రోట్లో నూరిన మసాలాలు, సరిగ్గా కుదిరిన కారం—ప్రతి బగారా మెతుకులోనూ, ప్రతి పులుసులోనూ అసలైన రుచి నిలుస్తుంది.',
        },
        {
          number: '03',
          title: 'కుటుంబ ఆతిథ్యం & వాతావరణం',
          detail:
            'టెకు చెక్క బల్లలు, వెచ్చని ఇత్తడి దీపాల వెలుగులో కుటుంబ సభ్యులంతా నింపాదిగా గడిపే ఆత్మీయ డైనింగ్ అనుభవం.',
        },
      ],
      imageCaption: 'సంప్రదాయ ఇత్తడి కంచంలో తెలంగాణ భోజనం · జగిత్యాల రుచులు',
    },
    menu: {
      kicker: 'మా వంటకాలు',
      heading: 'అచ్చమైన తెలంగాణ రుచులు',
      intro:
        'తెలంగాణ పల్లె రొట్టెలు, మట్టికుండ కూరలు, గుమగుమలాడే బిర్యానీలు, బగారా అన్నం మరియు పండుగ పిండివంటలతో ప్రత్యేకమైన మెనూ.',
      searchPlaceholder: 'బిర్యానీ, సర్వపిండి, నాటుకోడి వెతకండి...',
      searchLabel: 'వంటకాలను వెతకండి',
      clearSearch: 'వెతుకులాట తీసివేయండి',
      allDishes: 'అన్ని వంటకాలు',
      dietAll: 'అన్నీ',
      dietVeg: 'శాకాహారం',
      dietNonVeg: 'మాంసాహారం',
      vegLabel: 'శాకాహారం',
      nonVegLabel: 'మాంసాహారం',
      featuredOnly: 'ప్రత్యేక వంటకాలు',
      priceAsk: 'డెస్క్ వద్ద ధర తెలుసుకోండి',
      photoComingSoon: 'వంటకం ఫోటో త్వరలో చేర్చబడుతుంది',
      emptyTitle: 'మీరు ఎంచుకున్న వడపోతకు వంటకాలు లేవు.',
      emptyBody: 'దయచేసి వెతుకులాట పదం మార్చండి లేదా అన్ని వర్గాలను ఎంచుకోండి.',
      resetFilters: 'అన్నీ చూపించు',
      seeMore: 'మరిన్ని వంటకాలు చూడండి',
      showLess: 'తక్కువ చూపించండి',
    },
    experiences: {
      kicker: 'విందు అనుభవం',
      heading: 'నింపాదిగా గడిపే విందు వేదిక',
      intro:
        'మట్టికుండ వంటకాల నుండి ఇత్తడి వడ్డన, విశాలమైన కుటుంబ బల్లల దాకా ప్రతి అంశంలోనూ తెలంగాణ ఆతిథ్యం కనిపిస్తుంది.',
    },
    gallery: {
      kicker: 'చిత్రమాలిక',
      heading: 'వంటశాల & డైనింగ్ దృశ్యాలు',
      intro: 'జగిత్యాల రుచులు వంటకాల స్వరూపాన్ని, డైనింగ్ శైలిని చూపే చిత్రాలు.',
      filters: {
        all: 'అన్ని చిత్రాలు',
        food: 'వంటకాలు',
        interior: 'లోపలి దృశ్యాలు',
        events: 'విందు వేడుకలు',
      },
      viewFullScreen: 'పెద్దగా చూడండి',
      closeLightbox: 'చిత్రం మూసివేయండి',
      prevImage: 'ముందు చిత్రం',
      nextImage: 'తరువాతి చిత్రం',
    },
    founders: {
      kicker: 'నాయకత్వం · సహ వ్యవస్థాపకులు',
      heading: 'జగిత్యాల రుచులు సారథులు',
      intro:
        'తెలంగాణ వంటల సంప్రదాయాన్ని, జగిత్యాలలో ఆత్మీయ కుటుంబ ఆతిథ్యాన్ని ముందుకు తీసుకెళ్తున్న సహ వ్యవస్థాపకులు.',
      instagramLabel: 'ఇన్‌స్టాగ్రామ్',
    },
    reservation: {
      kicker: 'టేబుల్ రిజర్వేషన్',
      heading: 'మీ కుటుంబ టేబుల్ బుక్ చేసుకోండి',
      intro:
        'జగిత్యాలలో సాయంత్రపు విందు, ఆదివారం ప్రత్యేక భోజనం లేదా కుటుంబ వేడుక కోసం మీ తేదీ, సమయాన్ని నమోదు చేసి నేరుగా మా డెస్క్‌తో మాట్లాడండి.',
      deskLabel: 'బుకింగ్ డెస్క్',
      timingsLabel: 'భోజన సమయాలు',
      timingsValue: 'నేటి మధ్యాహ్నం & రాత్రి భోజన సమయాల కోసం కాల్ లేదా వాట్సాప్ చేయండి.',
      nameLabel: 'మీ పేరు *',
      namePlaceholder: 'ఉదా: రమేష్ రావు',
      phoneLabel: 'ఫోన్ నంబర్ *',
      phonePlaceholder: '+91 98XXX XXXXX',
      dateLabel: 'తేదీ *',
      timeLabel: 'సమయం *',
      guestsLabel: 'మంది సంఖ్య *',
      notesLabel: 'ప్రత్యేక సూచనలు (ఐచ్ఛికం)',
      notesPlaceholder: 'కుటుంబ వేడుక, కారం స్థాయి, పెద్దల సౌకర్యం...',
      submitBtn: 'రిజర్వేషన్ అభ్యర్థన పంపండి',
      whatsappBtn: 'వాట్సాప్ డెస్క్',
      callBtn: 'ఫోన్ చేయండి',
      timeSlots: [
        { value: '12:30 PM', label: '12:30 PM (మధ్యాహ్న భోజనం)' },
        { value: '01:30 PM', label: '01:30 PM (మధ్యాహ్న భోజనం)' },
        { value: '02:30 PM', label: '02:30 PM (మధ్యాహ్న భోజనం)' },
        { value: '07:00 PM', label: '07:00 PM (రాత్రి భోజనం)' },
        { value: '07:30 PM', label: '07:30 PM (రాత్రి భోజనం)' },
        { value: '08:30 PM', label: '08:30 PM (రాత్రి భోజనం)' },
        { value: '09:30 PM', label: '09:30 PM (రాత్రి భోజనం)' },
      ],
      errors: {
        name: 'దయచేసి మీ పూర్తి పేరు నమోదు చేయండి.',
        phone: 'దయచేసి సరైన 10 అంకెల మొబైల్ నంబర్ ఇవ్వండి.',
        dateMissing: 'దయచేసి తేదీ ఎంచుకోండి.',
        datePast: 'దయచేసి ఈ రోజు లేదా రాబోయే తేదీ ఎంచుకోండి.',
        guests: '1 నుండి 30 మంది మధ్య సంఖ్య నమోదు చేయండి.',
      },
      submittedTitle: 'అభ్యర్థన సిద్ధమైంది — డెస్క్ వద్ద నిర్ధారించండి',
      submittedSummaryPrefix: 'ధన్యవాదాలు,',
      submittedSummaryGuests: 'మంది అతిథుల కోసం',
      submittedSummaryOn: 'తేదీ',
      submittedSummaryAt: 'సమయం',
      submittedSummarySuffix:
        'మీ వివరాలు సిద్ధంగా ఉన్నాయి. టేబుల్ నిర్ధారణ కోసం క్రింది వాట్సాప్ బటన్ నొక్కండి లేదా కాల్ చేయండి.',
      sendWhatsappBtn: 'వాట్సాప్‌లో పంపండి',
      newRequestBtn: 'కొత్త అభ్యర్థన',
    },
    contact: {
      kicker: 'చిరునామా & సంప్రదింపు',
      heading: 'జగిత్యాలలో మమ్మల్ని కలవండి',
      intro: 'కుటుంబ విందులు, గ్రూప్ బుకింగ్స్ మరియు దారి వివరాల కోసం మా జగిత్యాల బృందాన్ని సంప్రదించండి.',
      locationLabel: 'ప్రాంతం',
      locationValue: 'జగిత్యాల, తెలంగాణ 505327, భారతదేశం',
      deskLabel: 'బుకింగ్ డెస్క్',
      hoursLabel: 'వేళలు',
      hoursValue: 'నేటి భోజన సమయాల కోసం కాల్ లేదా వాట్సాప్ ద్వారా సంప్రదించండి.',
      instagramLabel: 'ఇన్‌స్టాగ్రామ్',
      directionsBtn: 'దారి చూడండి',
      whatsappBtn: 'వాట్సాప్ చేయండి',
      mapTitle: 'జగిత్యాల, తెలంగాణ ప్రాంతీయ మ్యాప్',
      mapNote: 'జగిత్యాల, తెలంగాణ ప్రాంతాన్ని చూపుతున్న మ్యాప్.',
    },
    footer: {
      explore: 'విభాగాలు',
      desk: 'బుకింగ్ డెస్క్',
      note: 'జగిత్యాలలో అచ్చమైన తెలంగాణ వంటశాల & కుటుంబ విందు.',
      copyright: 'జగిత్యాల రుచులు. సర్వ హక్కులు ప్రత్యేకించబడినవి.',
      callBar: 'కాల్ చేయండి',
      whatsappBar: 'వాట్సాప్',
    },
    notFound: {
      kicker: 'జగిత్యాల రుచులు · పేజీ దొరకలేదు',
      body: 'మీరు వెతుకుతున్న పేజీ అందుబాటులో లేదు. మా తెలంగాణ మెనూ మరియు టేబుల్ బుకింగ్ కోసం హోమ్‌పేజీకి తిరిగి వెళ్లండి.',
      returnHome: 'హోమ్‌పేజీకి వెళ్లండి',
    },
    backToTop: 'పైకి వెళ్లండి',
  },
};
