type VisitorInformation = {
  source: string;
  hours?: string;
  price?: string;
  transport?: string;
};

export const nearbyVerified: Record<string, Record<string, VisitorInformation>> = {
  sosoro: {
    en: { source: 'https://sosoro.nbc.gov.kh/', hours: 'Tuesday to Sunday, 9:00–18:00', price: 'International visitors 20,000 riel; Cambodian visitors 4,000 riel; student/child 2,000 riel. Audio guide costs extra.', transport: 'From the night market, walk inland toward Wat Phnom. Use the museum’s entrance at 16 Preah Moha Ksatreiyani Kossamak Avenue.' },
    zh: { source: 'https://sosoro.nbc.gov.kh/', hours: '周二至周日 09:00–18:00', price: '国际游客 20,000 瑞尔，柬埔寨游客 4,000 瑞尔，学生或儿童 2,000 瑞尔。语音导览另收费。', transport: '从夜市往塔山寺方向走，博物馆入口在 Preah Moha Ksatreiyani Kossamak 大道 16 号。' },
    km: { source: 'https://sosoro.nbc.gov.kh/', hours: 'ថ្ងៃអង្គារ ដល់ថ្ងៃអាទិត្យ ម៉ោង ៩:០០–១៨:០០', price: 'ជនបរទេស ២០,០០០ រៀល ជនជាតិខ្មែរ ៤,០០០ រៀល សិស្ស ឬកុមារ ២,០០០ រៀល។ មគ្គុទ្ទេសក៍សំឡេងគិតថ្លៃបន្ថែម។', transport: 'ពីផ្សាររាត្រី ដើរចូលទៅទិសវត្តភ្នំ។ ច្រកចូលនៅផ្ទះលេខ ១៦ មហាវិថីព្រះមហាក្សត្រិយានីកុសុមៈ។' },
  },
  'tuol-sleng': {
    en: { source: 'https://tuolsleng.gov.kh/en/museum/', hours: 'Daily, 8:00–17:00', price: 'Cambodian visitors free. International visitors: adults $5, ages 10–17 $3, under 10 free. Bring ID for child tickets and pay in cash.', transport: 'Take a tuk-tuk from the riverfront to Street 113 at the corner of Street 350, the museum’s visitor entrance.' },
    zh: { source: 'https://tuolsleng.gov.kh/en/museum/', hours: '每天 08:00–17:00', price: '柬埔寨游客免费。国际游客成人 5 美元，10–17 岁 3 美元，10 岁以下免费。儿童票带证件，现场付现金。', transport: '从河滨搭嘟嘟车，告诉司机在 113 街与 350 街转角的博物馆入口下车。' },
    km: { source: 'https://tuolsleng.gov.kh/', hours: 'រៀងរាល់ថ្ងៃ ម៉ោង ៨:០០–១៧:០០', price: 'ភ្ញៀវជាតិចូលឥតគិតថ្លៃ។ ភ្ញៀវអន្តរជាតិអាយុ ១៨ ឆ្នាំឡើង ៥ ដុល្លារ អាយុ ១០–១៧ ឆ្នាំ ៣ ដុល្លារ ក្រោម ១០ ឆ្នាំឥតគិតថ្លៃ។ យកឯកសារបញ្ជាក់អាយុ និងសាច់ប្រាក់ទៅ។', transport: 'ជិះតុកតុកពីមាត់ទន្លេទៅច្រកចូលសារមន្ទីរនៅផ្លូវលេខ ១១៣ កែងផ្លូវលេខ ៣៥០។' },
  },
};

export const nearbyReferences: Record<string, string> = {
  'post-office': 'https://cambodiamuseum.info/en_information_visitors/streetscapes.html',
  'royal-railway-station': 'https://cambodiamuseum.info/en_information_visitors/streetscapes.html',
  'chaktomuk-hall': 'https://www.tourismcambodia.com/travelguides/provinces/phnom-penh/what-to-see/327_chaktomuk-conference-hall.htm',
  'bophana-center': 'https://bophana.org/',
  'garden-city-water-park': 'https://gardencitywaterpark.com/',
  'phnom-tamao': 'https://www.wildlifealliance.org/phnom-tamao-wildlife-rescue-center/',
  'phnom-oudong': 'https://www.tourismcambodia.com/travelguides/provinces/kandal/what-to-see/124_oudong-mountain.htm',
  'tonle-bati': 'https://www.angkor-travels.com/html/tonlebati.php',
  'raffles-le-royal': 'https://www.raffles.com/phnom-penh/',
};
