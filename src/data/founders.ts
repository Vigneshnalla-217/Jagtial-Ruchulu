import { FounderProfile } from '../types/restaurant';
import { SITE_MEDIA_DIMENSIONS } from './photos';

export const FOUNDERS: FounderProfile[] = [
  {
    id: 'vignesh-nalla',
    index: 'Founder 01',
    indexTe: 'వ్యవస్థాపకులు 01',
    name: 'Vignesh Nalla',
    nameTe: 'విగ్నేష్ నల్ల',
    position: 'Co-Founder',
    positionTe: 'సహ వ్యవస్థాపకులు',
    photo: '/assets/aistudio/vignesh_photo_6157f590.png',
    photoWidth: SITE_MEDIA_DIMENSIONS.vigneshPortrait.width,
    photoHeight: SITE_MEDIA_DIMENSIONS.vigneshPortrait.height,
    photoAlt: 'Portrait of Vignesh Nalla, Co-Founder of Jagtial Ruchulu',
    bio: 'Co-Founder guiding the culinary direction, regional authenticity, and thoughtful guest hospitality of Jagtial Ruchulu.',
    bioTe: 'జగిత్యాల రుచులు వంటకాల నాణ్యత, ప్రాంతీయ అసలైన రుచులు మరియు అతిథి మర్యాదలను పర్యవేక్షిస్తున్న సహ వ్యవస్థాపకులు.',
  },
  {
    id: 'sunil-ratnam',
    index: 'Founder 02',
    indexTe: 'వ్యవస్థాపకులు 02',
    name: 'Sunil Ratnam',
    nameTe: 'సునీల్ రత్నం',
    position: 'Co-Founder',
    positionTe: 'సహ వ్యవస్థాపకులు',
    photo: '/assets/aistudio/Sunil_1__83a4938a.jpeg',
    photoWidth: SITE_MEDIA_DIMENSIONS.sunilPortrait.width,
    photoHeight: SITE_MEDIA_DIMENSIONS.sunilPortrait.height,
    photoAlt: 'Portrait of Sunil Ratnam, Co-Founder of Jagtial Ruchulu',
    bio: 'Co-Founder overseeing dining room operations, guest relations, and community hospitality in Jagtial.',
    bioTe: 'జగిత్యాలలో డైనింగ్ నిర్వహణ, అతిథుల సౌకర్యం మరియు కుటుంబ విందు అనుభవాలను తీర్చిదిద్దుతున్న సహ వ్యవస్థాపకులు.',
    instagramUrl: 'https://www.instagram.com/mr_sunil_c4x/',
    instagramHandle: '@mr_sunil_c4x',
    phone: '+91 8008049829',
    email: 'sunilratnam201@gamil.com',
  },
];
