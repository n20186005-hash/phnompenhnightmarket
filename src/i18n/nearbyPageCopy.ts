import type { PlaceLanguage } from './nearbyVisit';

export const nearbyPageCopy = {
  en: {
    discover: 'Explore the attraction', charm: 'History, architecture and local culture', culture: 'Continue exploring',
    arriving: 'Address and Google Maps', type: 'Attraction type', duration: 'Suggested visit length',
    ratings: 'Google Maps ratings', tickets: 'Visitor information and tickets', nearby: 'More nearby guides',
    photoQuestion: 'Where should I stand to take a photograph?', visitQuestion: 'How should I plan this stop?',
    feeQuestion: 'How do tickets or purchases work?', timeQuestion: 'When should I arrive?',
    mapQuestion: 'Which entrance or side should I approach?', nextQuestion: 'What can I visit next?',
    durationQuestion: 'How much time should I set aside?', cultureQuestion: 'What should I look for on site?',
    nextStep: 'Continue to',
  },
  zh: {
    discover: '探索景点', charm: '发现魅力', culture: '延伸游览',
    arriving: '交通指南与地图', type: '景点类型', duration: '建议停留',
    ratings: '查看 Google Maps 评分', tickets: '场馆开放与购票信息', nearby: '更多周边专页',
    photoQuestion: '从哪个位置拍照比较好？', visitQuestion: '这一站怎样安排最顺路？',
    feeQuestion: '入场或消费怎样收费？', timeQuestion: '什么时段适合到达？',
    mapQuestion: '从哪个入口或方向走？', nextQuestion: '看完这里可以接着去哪？',
    durationQuestion: '这一站要留多长时间？', cultureQuestion: '到现场先看哪些细节？',
    nextStep: '下一站',
  },
  km: {
    discover: 'ស្វែងយល់ពីទីតាំង', charm: 'ប្រវត្តិ ស្ថាបត្យកម្ម និងវប្បធម៌', culture: 'កន្លែងដែលអាចទស្សនាបន្ត',
    arriving: 'អាសយដ្ឋាន និងផែនទី Google', type: 'ប្រភេទទីតាំង', duration: 'រយៈពេលទស្សនាណែនាំ',
    ratings: 'មើលពិន្ទុនៅផែនទី Google', tickets: 'ព័ត៌មានម៉ោងបើក និងសំបុត្រ', nearby: 'មគ្គុទ្ទេសក៍កន្លែងក្បែរៗ',
    photoQuestion: 'គួរឈរថតរូបនៅកន្លែងណា?', visitQuestion: 'គួររៀបចំចំណតនេះយ៉ាងណា?',
    feeQuestion: 'ថ្លៃចូល ឬថ្លៃទិញគិតយ៉ាងណា?', timeQuestion: 'គួរមកដល់ពេលណា?',
    mapQuestion: 'គួរចូលពីច្រក ឬពីទិសណា?', nextQuestion: 'អាចទៅទស្សនាកន្លែងណាបន្ទាប់?',
    durationQuestion: 'គួរទុកពេលប៉ុន្មានសម្រាប់ចំណតនេះ?', cultureQuestion: 'គួរសង្កេតអ្វីខ្លះនៅទីតាំង?',
    nextStep: 'ចំណតបន្ទាប់',
  },
};

type VisitFacts = { hours: string; price: string; source: string; transport?: string; photos?: string };
export const visitFacts: Record<string, Record<PlaceLanguage, VisitFacts>> = {
  'wat-phnom': {
    en: { hours: 'Daily visitor hours are 07:00–18:00. Start at the east stairs for the hilltop visit.', price: 'Budget US$1 in cash for international admission to the hilltop. The paths at the foot of the hill are free to walk.', source: 'https://cambodia-travel.com/phnompenh/wat-phnom.htm', transport: 'From the night market, walk northwest toward the wooded hill. Use the eastern staircase facing Norodom Boulevard.' },
    zh: { hours: '日间游览时段为 07:00–18:00，登顶从东侧台阶开始。', price: '国际游客登山参观可准备 1 美元现金，山脚步道可免费游览。', source: 'https://cambodia-travel.com/phnompenh/wat-phnom.htm', transport: '从夜市往西北方向走向树木覆盖的山丘，找面向诺罗敦大道的东侧台阶。' },
    km: { hours: 'ម៉ោងទស្សនារៀងរាល់ថ្ងៃ ០៧:០០–១៨:០០។ ឡើងតាមជណ្ដើរខាងកើត។', price: 'ភ្ញៀវអន្តរជាតិគួរត្រៀមសាច់ប្រាក់ ១ ដុល្លារសម្រាប់ឡើងកំពូល។ ផ្លូវជុំវិញជើងភ្នំដើរបានឥតគិតថ្លៃ។', source: 'https://cambodia-travel.com/phnompenh/wat-phnom.htm', transport: 'ពីផ្សាររាត្រី ដើរទៅទិសពាយ័ព្យរកភ្នំមានដើមឈើ។ ប្រើជណ្ដើរខាងកើតបែរទៅមហាវិថីព្រះនរោត្តម។' },
  },
  'national-museum': {
    en: { hours: 'Daily 08:00–17:00. Last ticket sale at 16:30.', price: 'International visitors: US$10 from age 18, US$5 ages 10–17. Cambodian admission: 500 riel. The museum lists free entry for children and school groups.', source: 'https://www.cambodiamuseum.info/en_information_visitors.html', transport: 'Use the visitor entrance and ticket booth at the corner of Streets 13 and 178, next to the Royal Palace.', photos: 'Photograph the red roofline from the entrance or the verandas from the central courtyard. The museum keeps the galleries photography-free.' },
    zh: { hours: '每日 08:00–17:00，16:30 停止售票。', price: '国际游客满 18 岁 10 美元，10–17 岁 5 美元。柬埔寨游客 500 瑞尔。馆方列明儿童和学校团体免费。', source: 'https://www.cambodiamuseum.info/en_information_visitors.html', transport: '国家博物馆的游客入口和售票处在王宫旁，位于 13 街与 178 街交会处。', photos: '在入口拍红色屋顶，在中央庭院拍回廊。馆方开放外观及庭院摄影，展厅内请收起相机。' },
    km: { hours: 'រៀងរាល់ថ្ងៃ ម៉ោង ០៨:០០–១៧:០០។ ឈប់លក់សំបុត្រនៅម៉ោង ១៦:៣០។', price: 'ភ្ញៀវអន្តរជាតិអាយុចាប់ពី ១៨ ឆ្នាំ ១០ ដុល្លារ និងអាយុ ១០–១៧ ឆ្នាំ ៥ ដុល្លារ។ ភ្ញៀវកម្ពុជា ៥០០ រៀល។ កុមារ និងក្រុមសិស្សចូលឥតគិតថ្លៃតាមការណែនាំរបស់សារមន្ទីរ។', source: 'https://www.cambodiamuseum.info/en_information_visitors.html', transport: 'ចូល និងទិញសំបុត្រនៅផ្លូវលេខ ១៣ កែងផ្លូវលេខ ១៧៨ ជាប់ព្រះបរមរាជវាំង។', photos: 'ថតដំបូលក្រហមពីច្រកចូល ឬរានហាលពីទីធ្លាកណ្ដាល។ សូមទុកកាមេរ៉ាពេលចូលសាលតាំង។' },
  },
  'garden-city-water-park': {
    en: { hours: 'December 2026: Wed–Fri 11:00–16:30, Sat–Sun 10:00–17:30. Regular closures on Mondays and Tuesdays this month; see the park calendar for public holidays.', price: 'Choose a dated admission ticket on the park’s booking page. Child pricing uses height; the zipline is billed separately.', source: 'https://gardencitywaterpark.com/en/faq/' },
    zh: { hours: '2026 年 12 月周三至周五 11:00–16:30，周六、周日 10:00–17:30。本月常规休园日为周一、周二，公众假期看场馆日历。', price: '在园方购票页选游览日期。儿童票按身高分档，高空滑索另计费用。', source: 'https://gardencitywaterpark.com/en/faq/' },
    km: { hours: 'ខែធ្នូ ២០២៦៖ ពុធ–សុក្រ ១១:០០–១៦:៣០ និងសៅរ៍–អាទិត្យ ១០:០០–១៧:៣០។ ខែនេះបិទតាមធម្មតាថ្ងៃចន្ទ និងអង្គារ។ មើលប្រតិទិនសួនសម្រាប់ថ្ងៃបុណ្យជាតិ។', price: 'ជ្រើសថ្ងៃទស្សនានៅទំព័រកក់សំបុត្ររបស់សួន។ សំបុត្រកុមារគិតតាមកម្ពស់ ហើយខ្សែរ៉កមានថ្លៃដាច់ដោយឡែក។', source: 'https://gardencitywaterpark.com/faq/' },
  },
};

export const placeQuestions: Record<string, Record<PlaceLanguage, [string, string]>> = {
  'national-museum': {
    en: ['Can I take photos in the sculpture galleries?', 'Use the courtyard or exterior for photos. Inside the galleries, put your camera away and leave large bags at the entrance cloakroom.'],
    zh: ['雕塑展厅里能拍照吗？', '在庭院和建筑外观处拍摄。进展厅收起相机，大件行李可寄放在入口衣帽间。'],
    km: ['អាចថតរូបក្នុងសាលចម្លាក់បានទេ?', 'ថតនៅទីធ្លា ឬខាងក្រៅអគារ។ ទុកកាមេរ៉ាពេលចូលសាលតាំង និងឥវ៉ាន់ធំនៅកន្លែងផ្ញើជិតច្រក។'],
  },
  'garden-city-water-park': {
    en: ['Do children need an adult, and what equipment is included?', 'Children under 15 stay with a responsible adult. The park supplies tubes and life jackets free of charge.'],
    zh: ['孩子要由大人陪同吗？泳圈和救生衣另收费吗？', '未满 15 岁须由负责照看的成年人全程陪同。园方免费提供滑道泳圈和救生衣。'],
    km: ['កុមារត្រូវមានមនុស្សពេញវ័យអមទេ? តើឧបករណ៍ណាឥតគិតថ្លៃ?', 'កុមារអាយុក្រោម ១៥ ឆ្នាំត្រូវមានមនុស្សពេញវ័យទទួលខុសត្រូវអមគ្រប់ពេល។ សួនផ្ដល់ពោង និងអាវពោងឥតគិតថ្លៃ។'],
  },
  sosoro: {
    en: ['Should I choose an audio guide at the door?', 'Choose the ticket with audio if you want narration while moving through the monetary history displays. The ticket desk prices audio separately from basic admission.'],
    zh: ['入场时要选语音导览吗？', '想边走边听柬埔寨货币史，可以在入口买含语音导览的票；普通票与导览票分开定价。'],
    km: ['គួរជ្រើសមគ្គុទ្ទេសក៍សំឡេងនៅច្រកទេ?', 'បើចង់ស្ដាប់ប្រវត្តិរូបិយវត្ថុពេលដើរមើល ជ្រើសសំបុត្រដែលរួមបញ្ចូលសំឡេង។ តម្លៃខុសពីសំបុត្រចូលធម្មតា។'],
  },
  'tuol-sleng': {
    en: ['Can I buy a ticket online or pay by card?', 'Buy your ticket at the museum entrance. The ticket desk takes Cambodian riel and US dollars in cash.'],
    zh: ['可以买线上票或刷卡吗？', '在博物馆入口买票。售票处收现金，可用柬埔寨瑞尔或美元。'],
    km: ['អាចទិញសំបុត្រតាមអនឡាញ ឬបង់កាតបានទេ?', 'ទិញសំបុត្រត្រង់ច្រកសារមន្ទីរ។ កន្លែងលក់ទទួលប្រាក់រៀល និងដុល្លារជាសាច់ប្រាក់។'],
  },
};
