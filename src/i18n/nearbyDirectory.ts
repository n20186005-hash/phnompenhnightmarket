import { nearbyPlaces, nearbySlugs, nearbyTranslations } from './nearbyPlaces';
import { nearbyReferences, nearbyVerified } from './nearbyVerified';
import newPlaces from './nearbyNew.json';
import { nearbyVisit, type PlaceLanguage, type VisitType } from './nearbyVisit';

export const placeSlugs = [...nearbySlugs, ...Object.keys(newPlaces)];
const entries: Record<string, (typeof newPlaces)[keyof typeof newPlaces]> = newPlaces;

const visitLabels = {
  en: { walk: 'From the night market, use the place link below to find the visitor entrance. Follow pavements and marked crossings, or use a tuk-tuk if crossing town.', drive: 'Arrange a tuk-tuk or a car from the night market area. Save the exact destination and agree on the return pickup before setting out.', photo: 'Photo source', location: 'Address / area', review: 'See ratings and reviews on Google Maps', name: 'Place', region: 'Cambodia', stay: 'Stay near the night market if this is one stop on a longer Phnom Penh visit. Arrange return transport before leaving for an outlying site.' },
  zh: { walk: '从金边夜市出发，用下方专属地图定位入口。就近步行时走人行道和标示过街点，跨街区可搭嘟嘟车。', drive: '从夜市一带搭嘟嘟车或汽车出发。先保存准确地点，并与司机约好回程上车点。', photo: '照片来源', location: '地址或所在区域', review: '在 Google 地图查看评分和游客评价', name: '景点名称', region: '柬埔寨', stay: '若还要游览市中心，可住夜市附近。去较远的景点前，先安排回程交通。' },
  km: { walk: 'ចេញពីផ្សាររាត្រី ប្រើផែនទីទីតាំងខាងក្រោមដើម្បីរកច្រកចូល។ ដើរតាមចិញ្ចើមផ្លូវ និងគំនូសឆ្លង ឬជិះតុកតុកបើឆ្ងាយ។', drive: 'ជិះតុកតុក ឬរថយន្តពីតំបន់ផ្សាររាត្រី។ រក្សាទុកទីតាំងជាក់លាក់ និងកំណត់កន្លែងទទួលត្រឡប់ជាមុន។', photo: 'ប្រភពរូបថត', location: 'អាសយដ្ឋាន ឬតំបន់', review: 'មើលពិន្ទុ និងមតិអ្នកទស្សនានៅ Google Maps', name: 'ឈ្មោះទីតាំង', region: 'កម្ពុជា', stay: 'ស្នាក់នៅក្បែរផ្សាររាត្រីបើមានគម្រោងទស្សនាកណ្ដាលក្រុងផង។ សម្រាប់ទីតាំងឆ្ងាយ រៀបចំយានត្រឡប់ជាមុន។' },
};

export function getPlace(slug: string, locale: string) {
  const lang = locale as PlaceLanguage;
  const labels = visitLabels[lang];
  const entry = entries[slug];
  const verified = nearbyVerified[slug]?.[lang];
  if (!entry) {
    return {
      ...nearbyPlaces[slug], ...nearbyTranslations[lang]?.[slug],
      pictures: [1, 2].map((n) => `/nearby/${slug}-${n}.jpg`),
      locality: 'Phnom Penh', labels, transport: labels.walk, added: false, photoSource: null,
    };
  }
  const { content, locality, kind, area, photo } = entry;
  const local = content[lang];
  const [type, hours, price, duration, route, tips] = nearbyVisit[lang][kind as VisitType];
  const query = `${content.en.name}, ${area}, Cambodia`;
  return {
    ...local, type, duration, address: `${area}, ${labels.region}`, locality,
    map: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`,
    history: local.body, route: [route], tips, photos: tips, stay: labels.stay,
    source: verified?.source ?? nearbyReferences[slug] ?? photo?.[1],
    pictures: photo ? [photo[0]] : [], photoSource: photo?.[1], added: true, labels,
    transport: verified?.transport ?? (kind === 'outing' || locality !== 'Phnom Penh' || ['venue', 'memorial'].includes(kind) ? labels.drive : labels.walk),
    hours: verified?.hours ?? hours,
    price: verified?.price ?? price,
  };
}

export function placeMeta(slug: string, lang: string) {
  const p = getPlace(slug, lang);
  const suffix = {
    en: 'Visitor Guide, Transport & Map',
    zh: '游览指南、交通与地图',
    km: 'មគ្គុទ្ទេសក៍ទស្សនា ការធ្វើដំណើរ និងផែនទី',
  }[lang];
  return { title: `${p.name} | ${suffix}`, description: p.history, image: p.pictures[0], imageAlt: p.name, showMarketSchema: false };
}
