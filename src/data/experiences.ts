import { ExperienceItem } from '../types/restaurant';
import { SITE_MEDIA_DIMENSIONS } from './photos';

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'family-dining',
    number: '01',
    title: 'Unhurried Family Dining',
    titleTe: 'కుటుంబమంతా కలిసి భోజనం చేసే ప్రశాంత వేదిక',
    kicker: 'Warm Hospitality · All Generations',
    kickerTe: 'ఆత్మీయ ఆతిథ్యం · అన్ని తరాల కోసం',
    description:
      'Designed around spacious teak tables where parents, elders, and children gather comfortably over shared brass platters and attentive service.',
    descriptionTe:
      'పెద్దలు, తల్లిదండ్రులు, పిల్లలు అందరూ హాయిగా కూర్చుని ఇత్తడి పళ్లెంలో భోజనాన్ని ఆస్వాదించేలా విశాలమైన టేకు బల్లలతో కూడిన వాతావరణం.',
    image: '/src/assets/images/ambience_dining_concept_1797489391016.jpg',
    imageWidth: SITE_MEDIA_DIMENSIONS.ambienceHall.width,
    imageHeight: SITE_MEDIA_DIMENSIONS.ambienceHall.height,
    imageAlt: 'Intimate fine dining hall with warm timber tables, forest green walls, and brass lanterns',
  },
  {
    id: 'traditional-cuisine',
    number: '02',
    title: 'Honest Telangana Craft',
    titleTe: 'అసలైన తెలంగాణ వంటల నైపుణ్యం',
    kicker: 'Clay Vessels · Stone-Ground Spices',
    kickerTe: 'మట్టికుండ వంటలు · రోటి మసాలాలు',
    description:
      'From hand-patted Jonna Rotte and crisp Sarva Pindi to slow-simmered Natu Kodi Pulusu, every dish honours regional ingredients and patient cooking.',
    descriptionTe:
      'చేత్తో తట్టిన జొన్న రొట్టె, సర్వపిండి నుండి మట్టికుండలో ఉడికించిన నాటుకోడి పులుసు దాకా ప్రతి వంటకం స్వచ్ఛమైన పల్లె పద్ధతిలో తయారవుతుంది.',
    image: '/src/assets/images/dish_natu_kodi_mutton_1797489388976.jpg',
    imageWidth: SITE_MEDIA_DIMENSIONS.natuKodiMutton.width,
    imageHeight: SITE_MEDIA_DIMENSIONS.natuKodiMutton.height,
    imageAlt: 'Natu Kodi Pulusu and Telangana mutton fry served in traditional black clay vessels',
  },
  {
    id: 'special-occasions',
    number: '03',
    title: 'Celebrations & Group Gatherings',
    titleTe: 'విందులు & శుభకార్యాల విడిది',
    kicker: 'Festive Feasts · Custom Group Tables',
    kickerTe: 'పండుగ విందులు · గ్రూప్ డైనింగ్',
    description:
      'Host milestone family dinners, festive Bhojanam spreads, and cultural food evenings tailored around authentic Telangana sweets, savouries, and mains.',
    descriptionTe:
      'ఇంట్లో శుభకార్యాలు, ఆదివారం విందులు, స్నేహితుల కలయికల కోసం ప్రత్యేక తెలంగాణ భోజనాలు మరియు పిండివంటల ఏర్పాట్లు.',
    image: '/src/assets/images/hero_telangana_feast_1797489388235.jpg',
    imageWidth: SITE_MEDIA_DIMENSIONS.heroFeast.width,
    imageHeight: SITE_MEDIA_DIMENSIONS.heroFeast.height,
    imageAlt: 'Candlelit Telangana feast spread with brass tableware and clay pots',
  },
];
