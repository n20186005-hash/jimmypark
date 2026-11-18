/** 使用者提供的地圖地點；不把設施入口誤當作主要景點入口。 */
export type StationPlace = {
  name: string;
  type: '親子服務' | '停車與充電' | '公共藝術' | '鐵道交通' | '公共設施' | '歷史建築';
  mapsUrl: string;
  description: string;
  advice: string;
  nearbySlug?: string;
};

export const stationPlaces: StationPlace[] = [
  { name: '宜蘭童樂親子館', type: '親子服務', mapsUrl: 'https://maps.app.goo.gl/DmaeMyqh6vaBp16G9', description: '適合帶孩童安排室內活動的親子服務場域，與戶外幾米裝置可搭配規劃。', advice: '是否預約、適用年齡、入場規則和開放時段請在出發前向場館核實。' },
  { name: '宜蘭停七停車場 充電站', type: '停車與充電', mapsUrl: 'https://maps.app.goo.gl/119F57qcuBPD8h9U8', description: '停七停車場內的電動車充電設施定位；與一般停車入口分開導航。', advice: '先確認車型與充電接頭相容性、設備狀態、計價及停車費。' },
  { name: '宜蘭停七停車場', type: '停車與充電', mapsUrl: 'https://maps.app.goo.gl/65UAtARYPfsUFkks8', description: '供開車前往宜蘭站前區域的旅客查詢停車位置及步行接駁。', advice: '停車場出入口、車位和收費可能變更，請依現場標示；此連結不是充電樁定位。' },
  { name: '丟丟銅廣場', type: '公共藝術', mapsUrl: 'https://maps.app.goo.gl/dHayYHt6fJmT1Wxk7', description: '宜蘭火車站前藝術廣場的另一個地圖地點，適合規劃近距離拍照與集合。', advice: '請依地圖標示及現場名稱辨識，勿直接視作丟丟噹森林同一個入口。', nearbySlug: 'diu-diu-dang-forest' },
  { name: '𠲍𠲍噹森林', type: '公共藝術', mapsUrl: 'https://maps.app.goo.gl/KooaxsUMAT5NwbyA8', description: '站前樹形鋼構與懸掛列車裝置的專屬地圖定位，常見寫法為「丟丟噹森林」。', advice: '在廣場步行區觀景，勿攀爬藝術裝置或進入車道拍攝。', nearbySlug: 'diu-diu-dang-forest' },
  { name: '幾米星空車站', type: '公共藝術', mapsUrl: 'https://maps.app.goo.gl/fJTEuUQZeV3inFwd7', description: '與站前幾米作品及鐵道旅行意象相關的獨立定位，方便旅客按名稱尋找。', advice: '以地圖標出的實際點位為準，避免只輸入「幾米公園」而導航到其他作品。' },
  { name: '宜蘭火車站(光復路)', type: '鐵道交通', mapsUrl: 'https://maps.app.goo.gl/3BSP6gWnx4nsWjGTA', description: '宜蘭站光復路一側的交通定位，供步行或接送旅客區分站前道路。', advice: '接送與臨停遵守現場交通標誌，進站搭車請以臺鐵公告動線為準。', nearbySlug: 'yilan-station' },
  { name: '國營臺灣鐵路股份有限公司宜蘭職場互助教保服務中心', type: '親子服務', mapsUrl: 'https://maps.app.goo.gl/t8o4sufSVBVsJaw46', description: '臺鐵職場互助教保服務設施，列於區域定位供辨識周邊建築，不等同一般觀光親子館。', advice: '此為特定服務性質的設施，請勿假設可自由參觀或臨時入園。' },
  { name: '幾米廣場', type: '公共藝術', mapsUrl: 'https://maps.app.goo.gl/PdSPBnMQuU99KSGi6', description: '幾米繪本角色與行李箱裝置所在的站前公共藝術廣場定位。', advice: '適合步行欣賞與拍照；裝置不是遊具，維持通行空間。', nearbySlug: 'jimmy-plaza' },
  { name: '宜蘭幾米公園', type: '公共藝術', mapsUrl: 'https://maps.app.goo.gl/hhRHtAVbpyai8Niw9', description: '本站主題景區的 Google 地圖地點，供旅客直接開啟主要目的地導航。', advice: '周邊作品分布於數個站前街區，抵達後仍需步行探索。' },
  { name: '宜蘭工務段(歷史建築)', type: '歷史建築', mapsUrl: 'https://maps.app.goo.gl/KYAAkzQJdXE8Rws26', description: '鐵路工程相關歷史建築地點，可在站前散步途中辨識宜蘭鐵道記憶。', advice: '歷史建築不代表對外開放；僅在合法公共空間觀察外觀，勿擅入工作區。' },
  { name: '宜蘭車站廣場', type: '鐵道交通', mapsUrl: 'https://maps.app.goo.gl/cTdXeChrhAVrEJ3MA', description: '站前集合、轉乘與公共藝術漫步的廣場定位。', advice: '人潮較多時以不妨礙通勤動線的位置集合或拍照。', nearbySlug: 'yilan-station' },
  { name: '宜蘭車站公廁', type: '公共設施', mapsUrl: 'https://maps.app.goo.gl/1weCzRVVnA7hSTtFA', description: '車站周邊公共廁所的專用地圖定位，適合出發散步前先查找。', advice: '實際開放、清潔維護和無障礙設施依現場標示。' },
  { name: '宜蘭市火車站', type: '鐵道交通', mapsUrl: 'https://maps.app.goo.gl/FzJuqHS1bxE24jeg8', description: '宜蘭火車站的另一個名稱定位，可與光復路站前點位交叉辨識。', advice: '搭車時仍應以臺鐵的正式站名、班次和出口資訊為準。', nearbySlug: 'yilan-station' },
];
