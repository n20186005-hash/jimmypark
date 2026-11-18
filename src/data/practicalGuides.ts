/** 實用專題以不同旅客問題為中心，不複製景點頁。費用與交通動態資料以來源公告為準。 */
export type PracticalGuide = {
  slug: string; name: string; tagline: string; intro: string; updated: string;
  highlights: { title: string; body: string }[];
  steps: string[]; faq: { question: string; answer: string }[];
  links: { label: string; href: string }[]; source: { label: string; href: string }[];
};

export const practicalGuides: PracticalGuide[] = [
  {
    slug: 'parking', name: '幾米公園停車場指南', tagline: '開車到宜蘭站前：先找合法停車場，再步行欣賞公共藝術', updated: '2026-11-18',
    intro: '幾米公園與幾米主題廣場在宜蘭火車站旁，核心區不是大型封閉式停車場。開車旅人應以官方停車資訊與實際路邊標誌為準，避免直接導航到藝術裝置旁的行人空間。',
    highlights: [
      { title: '先確認停車資訊', body: '以「宜蘭火車站前站停車場」、「宜蘭市區停車場」及目的地所在街道為搜尋起點，查看現場入口、收費牌與剩餘車位。停車場可能因工程或活動調整，不把任何單一場地寫成保證有位。' },
      { title: '人車分流', body: '站前有列車、接送車輛、行人和遊客。停妥車後沿有號誌的路口走向宜興路一段幾米主題廣場；不要在車站出入口或公車停靠處臨停拍照。' },
      { title: '親子與雨天', body: '帶嬰兒車或雨具者，優先選擇有連續人行動線的停車位置。夏日大雨時先確認排水、地面濕滑與停車場開放狀態。' },
      { title: '費用與限時', body: '停車費、計時方式、假日費率、夜間停放及身障車位依各停車場公告；此頁不提供沒有可核對來源的固定價格。' },
    ],
    steps: ['出發前查詢宜蘭市區合法停車場與當日交通資訊。', '導航至選定停車場的實際車輛入口，而非幾米公園裝置座標。', '停車後沿人行道和行人穿越道前往宜蘭站前廣場。', '先玩幾米主題廣場，再視體力走到丟丟噹森林和幸福轉運站。'],
    faq: [{ question: '幾米公園有專屬免費停車位嗎？', answer: '不應假定有保留給所有遊客的免費車位。請查官方停車資料與現場收費標誌。' }, { question: '停在宜蘭車站附近能走到嗎？', answer: '可以。公園位於站前步行範圍，但須依合法人行動線過馬路。' }, { question: '遊覽車能臨停嗎？', answer: '應依現場大客車格位與道路標誌，不占用接送區或人行道。' }],
    links: [{ label: '宜蘭火車站景點指南', href: '/nearby/yilan-station' }, { label: '幾米主題廣場', href: '/nearby/jimmy-plaza' }, { label: '交通完整指南', href: '/guide/transport' }],
    source: [{ label: '宜蘭縣官方旅遊網', href: 'https://travel.yilan.gov.tw/' }, { label: '宜蘭縣政府', href: 'https://www.e-land.gov.tw/' }],
  },
  {
    slug: 'transport', name: '幾米公園交通指南', tagline: '火車、客運與步行串遊：把正確下車點和觀光景點分清楚', updated: '2026-11-18',
    intro: '以臺鐵宜蘭站為起點，幾米公園最容易步行抵達。要特別分清「宜蘭火車站」、「宜蘭轉運站」與已轉為公共藝術空間的「幸福轉運站」，三者不是同一個上下車地點。',
    highlights: [
      { title: '臺鐵', body: '搭東部幹線至宜蘭站，從前站出口依行人動線前往宜興路一段，數分鐘內即可到達幾米主題廣場。班次、票價與運行狀態以臺鐵即時資訊為準。' },
      { title: '國道客運', body: '客運下車地點依路線和業者而異，請確認實際站名。部分路線抵達宜蘭轉運站後還需步行或轉乘，不能以「幸福轉運站」作為通用客運終點。' },
      { title: '開車', body: '由國道五號及宜蘭市區道路前往時，先安排合法停車場。站前道路存在接送與交通管制，導航景點後請不要直接駛入行人廣場。' },
      { title: '步行與無障礙', body: '站前到廣場路程短，但仍需經過街口。攜帶輪椅、推車、行李者，應確認無障礙坡道與人行路徑，雨天留意地面。' },
    ],
    steps: ['先決定搭臺鐵、客運或自行開車。', '確認「宜蘭站前站」或實際客運下車站名。', '在地圖選擇幾米主題廣場的獨立地點，不使用任意附近座標。', '依次走幾米主題廣場、丟丟噹森林及幸福轉運站。'],
    faq: [{ question: '宜蘭站下車要搭計程車嗎？', answer: '通常不必，幾米公園就在站前步行範圍。' }, { question: '幸福轉運站可以搭國道客運嗎？', answer: '它主要是舊客運站活化的公共藝術場所，請以客運業者公布的現役站名和地址搭車。' }, { question: '回程要預留時間嗎？', answer: '建議預留站前路口通行、購票與月台候車時間。' }],
    links: [{ label: '宜蘭火車站', href: '/nearby/yilan-station' }, { label: '幸福轉運站', href: '/nearby/happy-transfer-station' }, { label: '停車指南', href: '/guide/parking' }],
    source: [{ label: '臺鐵官方車站資訊', href: 'https://www.railway.gov.tw/tra-tip-web/tip/tip00H/tipH41/viewStaInfo/7190' }, { label: '宜蘭官方交通資訊', href: 'https://travel.yilan.gov.tw/zh-tw/go-to-yilan/' }],
  },
  {
    slug: 'hours-tickets', name: '幾米公園門票與開放時間', tagline: '戶外廣場免費，但鄰近館舍、遊具和展覽不一定全天開放', updated: '2026-11-18',
    intro: '幾米主題廣場屬戶外公共藝術空間，通常可免費參觀。附近的文學館、設治紀念館、美術館與幸福轉運站有不同時段與規定，不能套用幾米公園的 24 小時資訊。',
    highlights: [
      { title: '幾米主題廣場', body: '戶外開放空間一般全天可步行、免收門票；設備維護、活動或夜間照明可能調整。' },
      { title: '丟丟噹森林', body: '站前戶外鋼構和列車藝術裝置通常可在公共空間觀賞，不等同可以攀爬或進入裝置本身。' },
      { title: '幸福轉運站', body: '部分室內與親子服務設有冬夏季開放時間及週三休館，依現場及主管公告安排。' },
      { title: '文化館舍與付費項目', body: '設治紀念館可能需購票，文學館、美術館的展覽和活動另有規範；請查看各館專頁與當期公告。' },
    ],
    steps: ['先確認要去的是幾米主題廣場還是鄰近室內館舍。', '免費戶外拍照安排在早晨或傍晚，注意照明與天氣。', '若安排館舍，把休館日、最後入館時間與售票放在行程前段。', '出發當天再次打開管理單位公告，確認臨時休館與活動。'],
    faq: [{ question: '幾米公園一定要買票嗎？', answer: '幾米主題廣場戶外公共藝術參觀免費。' }, { question: '半夜可以進去嗎？', answer: '戶外場域一般全天可通行，但照明、施工與管制依現場標示，晚間請注意安全。' }, { question: '附近的設治紀念館也免費嗎？', answer: '不一定，設治紀念館有票價規定，請查館方當日公告。' }],
    links: [{ label: '幾米主題廣場介紹', href: '/nearby/jimmy-plaza' }, { label: '幸福轉運站介紹', href: '/nearby/happy-transfer-station' }, { label: '設治紀念館', href: '/nearby/yilan-administration-museum' }],
    source: [{ label: '宜蘭官方景點資訊', href: 'https://travel.yilan.gov.tw/zh-tw/attraction/232/' }, { label: '宜蘭設治紀念館官網', href: 'https://memorial.e-land.gov.tw/' }],
  },
  {
    slug: 'station-walk', name: '宜蘭火車站附近景點步行攻略', tagline: '下車就能玩的宜蘭舊城：30 分鐘、1 小時與半日三種選擇', updated: '2026-11-18',
    intro: '不開車也能從宜蘭站前站一路探訪幾米公共藝術、舊城歷史館舍和夜市。重點是依時段分流：白天看藝術與文化，傍晚再去東門夜市，不必在車站來回折返。',
    highlights: [
      { title: '30 分鐘｜站前藝術', body: '宜蘭站正面長頸鹿與彩繪 → 丟丟噹森林 → 幾米主題廣場。適合轉車和快速拍照。' },
      { title: '60–90 分鐘｜繪本親子', body: '在 30 分鐘路線後加幸福轉運站，先核對室內活動和遊具當天開放時段。' },
      { title: '半日｜舊城文化', body: '由站前走到宜蘭美術館、宜蘭文學館、設治紀念館，再依開放時間延伸酒廠。' },
      { title: '傍晚｜小吃與信仰', body: '選擇昭應宮或城隍廟（依廟方開放），最後到東門夜市；下雨時優先室內館舍並避免長時間河岸散步。' },
    ],
    steps: ['從宜蘭站前站出口出發，先看彩繪和長頸鹿。', '站前走訪丟丟噹森林、幾米主題廣場與幸福轉運站。', '有半天時間再往舊城館舍，留意週一休館。', '傍晚走回東門夜市，並為回程列車預留緩衝。'],
    faq: [{ question: '宜蘭站附近不用開車可以玩多久？', answer: '站前藝術約半小時至一小時；加上舊城館舍與夜市可安排半日。' }, { question: '帶大件行李方便嗎？', answer: '站前短距離步行可行，但先確認行李寄放，避免拖行李進入狹窄館舍。' }, { question: '雨天怎麼排？', answer: '以已確認開館的室內美術館、文學館等為主，戶外拍照縮短停留。' }],
    links: [{ label: '全部周邊景點', href: '/nearby' }, { label: '散步路線', href: '/route' }, { label: '東門夜市', href: '/nearby/dongmen-night-market' }],
    source: [{ label: '宜蘭市官方旅遊介紹', href: 'https://travel.yilan.gov.tw/zh-tw/district-fun/6/' }, { label: '臺鐵宜蘭站', href: 'https://www.railway.gov.tw/tra-tip-web/tip/tip00H/tipH41/viewStaInfo/7190' }],
  },
];
