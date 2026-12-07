const en = {
  museum: ['Museum or archive', 'Visit during published opening hours', 'Check admission at reception', '60–90 minutes', 'Start at the visitor desk, then follow the featured displays before circling back to the entrance.', 'Ask at reception which displays allow photography.'],
  exterior: ['Architectural landmark', 'Daylight for exterior views; check venue access separately', 'Public street view is free; venue access follows house rules', '20–40 minutes', 'Begin from the opposite pavement, then approach via the marked entrance if you have business or a booking.', 'Use a public pavement and keep doorways clear.'],
  temple: ['Place of worship', 'Visit in daylight outside services; follow the entrance notices', 'Follow the entrance guidance on visitor fees or donations', '30–45 minutes', 'Pause at the gate, then follow public paths to the main building and return along the edge of the compound.', 'Dress modestly and ask before photographing worshippers.'],
  market: ['Local shopping and food', 'Individual traders set their own hours', 'Pay for purchases at individual stalls or venues', '45–90 minutes', 'Note the entrance, browse one aisle or frontage at a time, then return to the busiest stalls once you have compared prices.', 'Ask before photographing a stall and keep the passage open.'],
  memorial: ['Historical memorial', 'Plan a daytime visit and consult the visitor desk for last entry', 'Check the posted ticket and audio-guide options', '90–120 minutes', 'Start with the historical introduction and follow the marked route at your own pace. Allow a quiet pause before departing.', 'Observe the site’s photography rules and keep voices low.'],
  public: ['Public landmark', 'Daylight for orientation; observe temporary barriers', 'Free to view from public approaches', '25–60 minutes', 'Begin from a public approach, find a clear view of the landmark, then use the public path back to your pickup point.', 'Stay on public paths and use marked crossings.'],
  venue: ['Visitor venue', 'Check the venue’s programme before leaving', 'Check the tariff for the activities you plan to use', '1–3 hours', 'Start at the reception point, choose the relevant activity area and confirm when to return for pickup.', 'Follow the venue’s rules around activity areas and photography.'],
  outing: ['Excursion from Phnom Penh', 'Leave in the morning and check the return arrangements', 'Budget separately for transport, entry and any local services', 'Half a day including transport', 'Confirm the destination and return pickup before setting out, then follow the visitor route with time between stops.', 'Bring water and keep to the paths open to visitors.'],
};
const zh: typeof en = {
  museum: ['博物馆或档案馆', '按场馆公布的时间入场', '在接待处查看入场安排', '60–90 分钟', '先到接待台了解展线，沿重点展区走一圈再返回入口。', '先问工作人员哪些展区允许拍照。'],
  exterior: ['建筑地标', '白天适合看外观，入内另查场馆安排', '从公共街道观看免费，入内遵守场馆规定', '20–40 分钟', '先从对面人行道看全貌。有预约或办事需求时再从标示入口进入。', '站在公共人行道取景，给出入口留出通道。'],
  temple: ['宗教场所', '白天避开礼拜时段，遵循入口公告', '按入口指引了解费用或捐赠安排', '30–45 分钟', '先在山门停一下，沿开放步道看主殿，再从庭院边缘折返。', '衣着端庄，拍摄礼拜者前先征得同意。'],
  market: ['市集与餐饮', '各摊位及店铺自行安排营业时间', '按各摊位或店铺的价格消费', '45–90 分钟', '记下入口，逐条逛通道或沿街店面，比过价再回到想买的摊位。', '拍摊位前先询问，留出行人通道。'],
  memorial: ['历史纪念场馆', '白天参观，向接待台确认最后入场时间', '查看现场门票及语音导览选项', '90–120 分钟', '先读历史导言，再循标示路线慢慢参观，离开前留一点安静停留的时间。', '遵守场馆拍摄规定，轻声交谈。'],
  public: ['公共地标', '白天便于辨认方向，留意临时围栏', '从公共区域观看免费', '25–60 分钟', '从公共入口接近，找到视野开阔的位置，再沿公共步道回到上车点。', '走公共步道，从标示路口过街。'],
  venue: ['休闲与活动场馆', '出门前查看场馆日程', '查询所选项目的价格', '1–3 小时', '先到接待处，再前往选定的活动区，并确认返程接送的时间。', '遵守各活动区的通行和摄影规定。'],
  outing: ['金边出发的短途游', '建议上午出发，提前安排返程', '分开预算交通、门票和当地服务', '含交通约半天', '出发前约好目的地与回程接送，按开放路线走，每站之间留出余量。', '带水，只走已开放的步道。'],
};
const km: typeof en = {
  museum: ['សារមន្ទីរ ឬបណ្ណសារ', 'ចូលតាមម៉ោងដែលបានប្រកាស', 'សួរអំពីការចូលនៅកន្លែងទទួលភ្ញៀវ', '៦០–៩០ នាទី', 'ចាប់ផ្ដើមពីកន្លែងទទួលភ្ញៀវ មើលផ្នែកតាំងសំខាន់ៗ រួចត្រឡប់ទៅច្រកចូល។', 'សួរបុគ្គលិកអំពីផ្នែកដែលអនុញ្ញាតឱ្យថតរូប។'],
  exterior: ['អគារសម្គាល់ទីក្រុង', 'មើលខាងក្រៅពេលថ្ងៃ ហើយពិនិត្យការចូលដាច់ដោយឡែក', 'មើលពីផ្លូវសាធារណៈដោយឥតគិតថ្លៃ', '២០–៤០ នាទី', 'ចាប់ពីចិញ្ចើមផ្លូវម្ខាងទៀត រួចចូលតាមច្រកសម្គាល់បើមានការណាត់។', 'ថតពីចិញ្ចើមផ្លូវ ហើយទុកច្រកទ្វារឱ្យទំនេរ។'],
  temple: ['ទីសក្ការៈបូជា', 'មកពេលថ្ងៃក្រៅម៉ោងពិធី និងអានសេចក្ដីជូនដំណឹង', 'អនុវត្តតាមការណែនាំស្ដីពីថ្លៃចូល ឬការបរិច្ចាគ', '៣០–៤៥ នាទី', 'ឈប់នៅច្រកសិន រួចដើរតាមផ្លូវបើកចំហទៅអគារសំខាន់ ហើយត្រឡប់តាមគែមទីធ្លា។', 'ស្លៀកពាក់សមរម្យ និងសុំការអនុញ្ញាតមុនថតអ្នកថ្វាយបង្គំ។'],
  market: ['ផ្សារ និងអាហារ', 'ម៉ោងខុសគ្នាតាមតូប និងហាង', 'ទិញតាមតម្លៃរបស់តូប ឬហាងនីមួយៗ', '៤៥–៩០ នាទី', 'ចាំច្រកចូល ដើរមើលម្ដងមួយច្រក ហើយប្រៀបធៀបតម្លៃមុនត្រឡប់ទៅតូបដែលចង់ទិញ។', 'សុំការអនុញ្ញាតមុនថតតូប និងទុកផ្លូវឱ្យគេដើរ។'],
  memorial: ['ទីរំឭកប្រវត្តិសាស្ត្រ', 'មកពេលថ្ងៃ ហើយសួរម៉ោងចូលចុងក្រោយ', 'ពិនិត្យជម្រើសសំបុត្រ និងមគ្គុទ្ទេសក៍សំឡេង', '៩០–១២០ នាទី', 'អានសេចក្ដីផ្ដើមប្រវត្តិសាស្ត្រ រួចដើរតាមស្លាកដោយស្ងប់ស្ងាត់ និងទុកពេលឈប់សម្រាក។', 'អនុវត្តតាមវិធានថតរូប និងនិយាយសំឡេងតិចៗ។'],
  public: ['ទីតាំងសាធារណៈ', 'ពេលថ្ងៃងាយរកទិស សង្កេតរបាំងបណ្ដោះអាសន្ន', 'មើលពីផ្លូវសាធារណៈដោយឥតគិតថ្លៃ', '២៥–៦០ នាទី', 'ចាប់ផ្ដើមពីច្រកសាធារណៈ រកកន្លែងមើលឃើញច្បាស់ រួចដើរតាមផ្លូវសាធារណៈទៅកន្លែងឡើងយាន។', 'ដើរតាមផ្លូវសាធារណៈ និងឆ្លងត្រង់គំនូស។'],
  venue: ['ទីតាំងកម្សាន្ត និងសកម្មភាព', 'ពិនិត្យកម្មវិធីមុនចេញដំណើរ', 'ពិនិត្យតម្លៃសកម្មភាពដែលចង់ចូលរួម', '១–៣ ម៉ោង', 'ទៅកន្លែងទទួលភ្ញៀវសិន រួចជ្រើសតំបន់សកម្មភាព និងកំណត់ម៉ោងយានមកទទួលវិញ។', 'អនុវត្តតាមការណែនាំអំពីការចូល និងការថតរូប។'],
  outing: ['ដំណើរខ្លីចេញពីភ្នំពេញ', 'ចេញពេលព្រឹក និងរៀបចំដំណើរត្រឡប់ជាមុន', 'គិតថ្លៃធ្វើដំណើរ សំបុត្រ និងសេវាក្នុងតំបន់ដាច់ដោយឡែក', 'កន្លះថ្ងៃរួមទាំងការធ្វើដំណើរ', 'កំណត់គោលដៅ និងកន្លែងទទួលត្រឡប់មុនចេញដំណើរ ហើយទុកពេលរវាងចំណតនីមួយៗ។', 'យកទឹកទៅ និងដើរតាមផ្លូវបើកចំហ។'],
};

export const nearbyVisit = { en, zh, km };
export type VisitType = keyof typeof en;
export type PlaceLanguage = keyof typeof nearbyVisit;

export const visitDetailLabels = {
  en: {
    about: (name: string) => `About ${name}`,
    manager: 'Site management', tips: 'Planning your visit', highlights: 'What to look for',
    arrive: 'Where should I get off or start walking?', next: 'Where can I go afterward?',
    maps: (name: string) => `Directions to ${name}`,
    pair: (name: string) => `See the guide to ${name} for onward travel, opening details and a separate map.`,
    public: 'Use the public approaches and follow local signs during ceremonies, events or road works.',
    outing: 'Follow the visitor route at the site. Arrange drivers, boats or independently run visits directly with local providers.',
    temple: 'The place of worship takes its own decisions on visitor access. Follow the guidance at the gate and allow space for worship.',
    market: 'Individual vendors handle their own hours and sales. Use the visitor entrances and keep delivery lanes clear.',
    managed: (name: string) => `Managed or operated by ${name}.`,
  },
  zh: {
    about: (name: string) => `关于${name}`,
    manager: '管理主体', tips: '游览建议', highlights: '特色与观察重点',
    arrive: '从哪里下车或开始步行？', next: '参观完可以接着去哪？',
    maps: (name: string) => `导航至${name}`,
    pair: (name: string) => `接着可安排${name}。下一站的交通、开放安排和地图可在专页查看。`,
    public: '这里的参观范围以开放的公共通道为主。遇仪式、活动或道路施工，按现场标识通行。',
    outing: '景点内按现场开放路线参观，车辆、渡船或作坊参观分别向当地经营方安排。',
    temple: '寺方安排日常宗教活动和开放范围。到门口先看访客指引，给宗教活动留出空间。',
    market: '各摊商自行安排营业和销售。走游客入口，把装卸通道留给经营者。',
    managed: (name: string) => `这里由${name}负责管理或运营。`,
  },
  km: {
    about: (name: string) => `អំពី ${name}`,
    manager: 'អ្នកគ្រប់គ្រងទីតាំង', tips: 'ការរៀបចំដំណើរទស្សនា', highlights: 'ចំណុចគួរសង្កេត',
    arrive: 'គួរចុះពីយាន ឬចាប់ផ្ដើមដើរនៅឯណា?', next: 'អាចទៅកន្លែងណាបន្តទៀត?',
    maps: (name: string) => `ផ្លូវទៅ ${name}`,
    pair: (name: string) => `អាចទៅ ${name} បន្ត។ មើលមគ្គុទ្ទេសក៍ទីតាំងនោះសម្រាប់ការធ្វើដំណើរ ម៉ោងបើក និងផែនទី។`,
    public: 'ប្រើច្រកសាធារណៈ ហើយតាមស្លាកពេលមានពិធី កម្មវិធី ឬការដ្ឋានផ្លូវ។',
    outing: 'ដើរតាមផ្លូវទស្សនាបើកចំហ។ សម្រាប់យាន សាឡាង ឬសិប្បកម្ម សូមរៀបចំផ្ទាល់ជាមួយអ្នកផ្ដល់សេវាក្នុងស្រុក។',
    temple: 'អ្នកថែទាំកំណត់កម្មវិធីសាសនា និងតំបន់ចូលទស្សនា។ អានស្លាកនៅច្រក ហើយទុកកន្លែងសម្រាប់ពិធី។',
    market: 'អ្នកលក់នីមួយៗរៀបចំម៉ោង និងការលក់។ ប្រើច្រកសម្រាប់ភ្ញៀវ ហើយទុកផ្លូវដឹកទំនិញ។',
    managed: (name: string) => `ទីតាំងនេះគ្រប់គ្រង ឬដំណើរការដោយ ${name}។`,
  },
};
