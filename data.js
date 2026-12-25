// 2027 關西廣域 9 日行程資料（已依隱私規範排除私人訂位代號、姓名、聯絡方式、eSIM 代碼與舊行程範本殘留）
const SEED_LINKS={};

const HOTELS=[
 {
  "id": "h1",
  "nights": "D1（01/21 四）· 1 晚",
  "name": "Dormy Inn Premium 和歌山",
  "jp": "天然温泉 紀州の湯 ドーミーインPREMIUM和歌山",
  "ciDate": "2027/01/21（四）",
  "coDate": "2027/01/22（五）",
  "defaultCi": "15:00",
  "defaultCo": "11:00",
  "addr": "〒640-8331 和歌山県和歌山市美園町3-36",
  "map": "https://maps.app.goo.gl/2jjbEeUxF3X9FaPWA",
  "station": "JR 和歌山站，步行約 5–6 分",
  "perk": "有溫泉大浴場（紀州之湯）"
 },
 {
  "id": "h2",
  "nights": "D2–D3（01/22 五–01/24 日）· 2 晚",
  "name": "岡山站前 APA 飯店",
  "jp": "アパホテル〈岡山駅前〉",
  "ciDate": "2027/01/22（五）",
  "coDate": "2027/01/24（日）",
  "defaultCi": "15:00",
  "defaultCo": "10:00",
  "addr": "〒700-0907 岡山県岡山市北区下石井1-3-12",
  "map": "https://maps.app.goo.gl/wpm5o6ZHzhyyGFxT7",
  "station": "JR 岡山站，步行約 6–10 分",
  "perk": "有溫泉大浴場（玄要之湯）"
 },
 {
  "id": "h3",
  "nights": "D4（01/24 日）· 1 晚",
  "name": "東橫 INN 神戶三宮站前",
  "jp": "東横INN神戸三宮駅前",
  "ciDate": "2027/01/24（日）",
  "coDate": "2027/01/25（一）",
  "defaultCi": "15:00",
  "defaultCo": "10:00",
  "addr": "〒651-0097 兵庫県神戸市中央区布引町4-3-8",
  "map": "https://www.google.com/maps/search/?api=1&query=%E6%9D%B1%E6%A8%AAINN%E7%A5%9E%E6%88%B8%E4%B8%89%E5%AE%AE%E9%A7%85%E5%89%8D",
  "station": "JR 三ノ宮站，步行約 5 分",
  "perk": "含免費自助早餐（06:30–09:00）"
 },
 {
  "id": "h4",
  "nights": "D5–D6（01/25 一–01/27 三）· 2 晚",
  "name": "APA 飯店〈京都站堀川通〉",
  "jp": "アパホテル〈京都駅堀川通〉",
  "ciDate": "2027/01/25（一）",
  "coDate": "2027/01/27（三）",
  "defaultCi": "15:00",
  "defaultCo": "10:00",
  "addr": "〒600-8236 京都府京都市下京区油小路通塩小路西油小路町1番地",
  "map": "https://maps.app.goo.gl/haHgaTVKrJ8A92hg9",
  "station": "JR 京都站，步行約 7–10 分",
  "perk": "有溫泉大浴場"
 },
 {
  "id": "h5",
  "nights": "D7（01/27 三）· 1 晚",
  "name": "近江八幡 Comfort Inn",
  "jp": "コンフォートイン近江八幡",
  "ciDate": "2027/01/27（三）",
  "coDate": "2027/01/28（四）",
  "defaultCi": "15:00",
  "defaultCo": "10:00",
  "addr": "〒523-0891 滋賀県近江八幡市鷹飼町514-1",
  "map": "https://www.google.com/maps/search/?api=1&query=%E3%82%B3%E3%83%B3%E3%83%95%E3%82%A9%E3%83%BC%E3%83%88%E3%82%A4%E3%83%B3%E8%BF%91%E6%B1%9F%E5%85%AB%E5%B9%A1",
  "station": "JR 近江八幡站，步行約 2 分",
  "perk": "含隔日早餐"
 },
 {
  "id": "h6",
  "nights": "D8（01/28 四）· 1 晚",
  "name": "VIA INN 阿倍野天王寺",
  "jp": "JR西日本グループ ヴィアインあべの天王寺",
  "ciDate": "2027/01/28（四）",
  "coDate": "2027/01/29（五）",
  "defaultCi": "15:00",
  "defaultCo": "10:00",
  "addr": "〒545-0051 大阪府大阪市阿倍野区旭町1丁目1番7号",
  "map": "https://www.google.com/maps/search/?api=1&query=%E3%83%B4%E3%82%A3%E3%82%A2%E3%82%A4%E3%83%B3%E3%81%82%E3%81%B9%E3%81%AE%E5%A4%A9%E7%8E%8B%E5%AF%BA",
  "station": "JR 天王寺站，步行約 3 分",
  "perk": "JR 西日本集團・隔日搭車直達關西機場"
 }
];

const JR_SEATS=[
 {
  "id": "jr_1",
  "date": "2027/01/22",
  "day": "D2",
  "t": "11:50–12:08",
  "train": "JR特急 くろしお 16号（黑潮 16 號）",
  "route": "JR 和歌山 → JR 日根野",
  "seat": "指定席（需劃位）",
  "cost": "¥0（JR Pass）",
  "note": "抵日根野轉 12:19 往臨空城"
 },
 {
  "id": "jr_2",
  "date": "2027/01/22",
  "day": "D2",
  "t": "17:08–17:51",
  "train": "JR特急 くろしお 26号（新大阪行）",
  "route": "JR 日根野 → JR 新大阪",
  "seat": "指定席（需劃位）",
  "cost": "¥0（JR Pass）",
  "note": "抵新大阪轉 18:17 山陽新幹線往岡山"
 },
 {
  "id": "jr_3",
  "date": "2027/01/22",
  "day": "D2",
  "t": "18:17–19:05",
  "train": "山陽新幹線（往岡山）",
  "route": "JR 新大阪 → JR 岡山",
  "seat": "指定席／自由席",
  "cost": "¥0（JR Pass）",
  "note": "關西廣域周遊券涵蓋新大阪–岡山段山陽新幹線"
 },
 {
  "id": "jr_4",
  "date": "2027/01/24",
  "day": "D4",
  "t": "07:44–08:15",
  "train": "山陽新幹線（往新神戶）",
  "route": "JR 岡山 → JR 新神戶",
  "seat": "指定席／自由席",
  "cost": "¥0（JR Pass）",
  "note": "關西廣域周遊券涵蓋岡山–新神戶段山陽新幹線"
 },
 {
  "id": "jr_5",
  "date": "2027/01/26",
  "day": "D6",
  "t": "07:32–08:47",
  "train": "JR特急 きのさき 1号（城崎 1 號）",
  "route": "JR 京都 → JR 福知山",
  "seat": "全車指定席（必劃位）",
  "cost": "¥0（JR Pass）",
  "note": "D6 天橋立・伊根一日遊去程，需提前劃位"
 },
 {
  "id": "jr_6",
  "date": "2027/01/26",
  "day": "D6",
  "t": "08:55–09:33",
  "train": "丹後接力 1 号（京都丹後鐵道）",
  "route": "丹鐵 福知山 → 丹鐵 天橋立",
  "seat": "指定席／自由席",
  "cost": "¥0（JR Pass）",
  "note": "關西廣域周遊券適用丹後鐵道；劃位依現場確認"
 },
 {
  "id": "jr_7",
  "date": "2027/01/26",
  "day": "D6",
  "t": "18:09–20:21",
  "train": "特急 はしだて（丹鐵＋JR 直通）",
  "route": "丹鐵 天橋立 → JR 京都",
  "seat": "指定席（必劃位）",
  "cost": "¥0（JR Pass）",
  "note": "D6 回程直通京都，需提前劃位"
 }
];

const DAYS=[
 {
  "id": "D1",
  "date": "01/21",
  "wd": "四",
  "theme": "出發抵關西 → 換 JR Pass → 和歌山溫泉夜",
  "stay": "Dormy Inn Premium 和歌山（紀州之湯）",
  "stops": [
   {
    "id": "s_D1_0",
    "t": "05:20–09:03",
    "title": "彰化出發 → 桃園國際機場第一航廈",
    "mode": "JR電車",
    "move": 1,
    "dur": "約 3h40m",
    "detail": "家 05:20–05:50 → 台鐵彰化 05:58 → 08:12 台鐵中壢 → 08:15–08:22 機捷老街溪 08:33 → 09:03 桃機一航廈（或機場接送）",
    "note": "建議 11:40 開始排隊辦理登機報到；行動電源須隨身",
    "imgs": [
     {
      "id": "nt_ebfdfdae",
      "url": "img-a/n_002_ebfdfdae.jpg"
     },
     {
      "id": "nt_4f731cbf",
      "url": "img-a/n_003_4f731cbf.jpg"
     },
     {
      "id": "nt_3691a18b",
      "url": "img-a/n_004_3691a18b.jpg"
     }
    ]
   },
   {
    "id": "s_D1_1",
    "t": "14:40–17:55",
    "title": "台灣虎航 IT 212 桃園 T1 → 關西機場 T1",
    "mode": "飛機",
    "move": 1,
    "dur": "2h15m",
    "detail": "TPE 桃園第一航廈 14:40 起飛 → KIX 關西國際機場第一航廈 17:55 抵達",
    "note": "下機依序過檢疫、入境審查（各自掃護照＋VJW QR）、領行李、海關電子申報；抵達後開通 eSIM（代碼可登入後存於私人備註）"
   },
   {
    "id": "s_D1_2",
    "t": "18:10–18:45",
    "title": "JR 綠色窗口換 JR 關西廣域周遊券 & 劃位指定席",
    "mode": "參觀",
    "dur": "約 35 分",
    "detail": "兌換 JR Pass 並一次劃好 D2 黑潮號（くろしお 16号／26号）及 D6 天橋立特急指定席",
    "note": "請留意關西廣域周遊券為連續 5 日有效，確認啟用起始日；涵蓋和歌山電鐵貴志線與京都丹後鐵道全線\n⚠️ 重大省錢提醒：關西廣域周遊券「僅連續 5 天有效」！本趟最貴的是 D2–D6（黑潮＋岡山新幹線＋天橋立來回），建議 D1 機場→和歌山先刷 ICOCA（¥910），指定「01/22（D2）」起用 Pass，D6 天橋立就能全包！另 17:55 落地後綠色窗口傍晚易排隊，可改用綠色自動售票機掃護照換票；免費指定席上限 6 次，優先留給全車指定席的黑潮／城崎／橋立號。",
    "links": [
     {
      "url": "https://www.westjr.co.jp/global/tc/ticket/pass/kansai_wide/",
      "title": "JR 西日本 關西廣域鐵路周遊券官方路線圖與說明",
      "desc": "查詢適用區間、在來線特急與 PDF 路線圖",
      "img": "",
      "site": "westjr.co.jp"
     }
    ],
    "imgs": [
     {
      "id": "nt_4941ca55",
      "url": "img-a/n_005_4941ca55.jpg"
     },
     {
      "id": "nt_7de34c84",
      "url": "img-a/n_006_7de34c84.jpg"
     },
     {
      "id": "nt_ff21cd75",
      "url": "img-a/n_007_ff21cd75.jpg"
     }
    ]
   },
   {
    "id": "s_D1_3",
    "t": "18:48–19:44",
    "title": "JR 關西空港 → 日根野 → JR 和歌山",
    "mode": "JR電車",
    "move": 1,
    "dur": "56 分",
    "detail": "JR 関西空港 18:48 発 → 18:58 JR 日根野（轉車）19:13 発 → 19:44 JR 和歌山",
    "imgs": [
     {
      "id": "nt_737ae0fa",
      "url": "img-a/n_008_737ae0fa.jpg"
     }
    ]
   },
   {
    "id": "s_D1_4",
    "t": "19:44–20:00",
    "title": "步行至 Dormy Inn Premium 和歌山 Check-in",
    "mode": "步行",
    "move": 1,
    "dur": "約 6 分",
    "detail": "JR 和歌山站步行至飯店辦理入住、放行李",
    "note": "館內有天然溫泉大浴場「紀州之湯」與免費夜鳴拉麵",
    "links": [
     {
      "url": "https://maps.app.goo.gl/2jjbEeUxF3X9FaPWA",
      "title": "Dormy Inn Premium 和歌山（Google 地圖）",
      "desc": "〒640-8331 和歌山県和歌山市美園町3-36",
      "img": "",
      "site": "maps.app.goo.gl"
     }
    ],
    "imgs": [
     {
      "id": "nt_a4552fbc",
      "url": "img-a/n_009_a4552fbc.jpg"
     },
     {
      "id": "nt_2e4e07a3",
      "url": "img-a/n_010_2e4e07a3.jpg"
     },
     {
      "id": "nt_3c74cc78",
      "url": "img-a/n_011_3c74cc78.jpg"
     },
     {
      "id": "nt_092e0fa8",
      "url": "img-a/n_012_092e0fa8.jpg"
     },
     {
      "id": "nt_2aae3d78",
      "url": "img-a/n_013_2aae3d78.jpg"
     },
     {
      "id": "nt_291db91a",
      "url": "img-a/n_014_291db91a.jpg"
     }
    ]
   },
   {
    "id": "s_D1_5",
    "t": "20:00–21:30",
    "title": "晚餐：サンキョー 和歌山駅前店（Sankyo）",
    "mode": "用餐",
    "dur": "約 1.5 小時",
    "detail": "〒640-8342 和歌山県和歌山市友田町4-130 1階",
    "note": "飯店步行可達；飯後回飯店泡紀州之湯休息",
    "links": [
     {
      "url": "https://maps.app.goo.gl/v8V3hcvT8XcfoRQe9",
      "title": "Sankyo Wakayama-Ekimae branch（Google 地圖）",
      "desc": "サンキョー和歌山駅前店",
      "img": "",
      "site": "maps.app.goo.gl"
     }
    ],
    "imgs": [
     {
      "id": "nt_f4f870e7",
      "url": "img-a/n_015_f4f870e7.jpg"
     },
     {
      "id": "nt_35998dab",
      "url": "img-a/n_016_35998dab.jpg"
     },
     {
      "id": "nt_f5d04918",
      "url": "img-a/n_017_f5d04918.jpg"
     }
    ]
   }
  ]
 },
 {
  "id": "D2",
  "date": "01/22",
  "wd": "五",
  "theme": "和歌山電鐵貓站長 → 臨空城 Outlet → 岡山",
  "stay": "岡山站前 APA 飯店（玄要之湯）",
  "stops": [
   {
    "id": "s_D2_0",
    "t": "06:20–07:20",
    "title": "晨間泡湯、自費早餐 → 步行至 JR 和歌山站",
    "mode": "溫泉",
    "dur": "1 小時",
    "detail": "06:20–06:50 泡溫泉｜07:00–07:15 早餐｜07:15–07:20 步行至車站寄行李／搭車"
   },
   {
    "id": "s_D2_1",
    "t": "07:30–07:52",
    "title": "和歌山電鐵 貴志川線：和歌山 → 伊太祈曾",
    "mode": "和歌山電鐵",
    "move": 1,
    "dur": "22 分",
    "detail": "6 款特色列車代碼與亮點：\n① ミュ/M 小玉博物館號★★★★★：耗資約 7,000 萬日圓黑漆器外觀、木製相框、貓咪木雕、扭蛋機\n② たま/T 小玉電車★★★★★：經典白車身 101 隻小玉、貓鬍鬚貓耳朵、貓咪圖書室\n③ うめ/U 梅星電車★★★★☆：水戶岡銳治設計，紀州梅紅色與木造格柵高級茶室質感\n④ いちご/I 草莓電車★★★★☆：2006 年首款觀光列車，白底紅草莓與溫馨木質地板\n⑤ チャ/C 查金頓玩具電車★★★☆☆：聯名彩繪車廂\n⑥ 動物/D 動物愛護電車★☆☆☆☆：彩繪外觀普通車",
    "note": "持 JR 關西廣域周遊券可直接搭乘和歌山電鐵貴志川線（或於車站購一日券）",
    "imgs": [
     {
      "id": "nt_de568717",
      "url": "img-a/n_018_de568717.jpg"
     },
     {
      "id": "nt_39ed888e",
      "url": "img-a/n_019_39ed888e.jpg"
     }
    ]
   },
   {
    "id": "s_D2_2",
    "t": "07:52–08:35",
    "title": "伊太祈曾車庫 & 伊太祈曾神社",
    "mode": "參觀",
    "dur": "43 分",
    "detail": "拍攝全線唯一特色電車車庫；步行 5 分鐘參拜伊太祈曾神社（供奉「木之神」，有獨特木製御守）",
    "note": "四代玉貓站長通常週一、週五公休（由二代玉或實習站長代理）",
    "imgs": [
     {
      "id": "nt_67c9d78a",
      "url": "img-a/n_020_67c9d78a.jpg"
     },
     {
      "id": "nt_e4601862",
      "url": "img-a/n_021_e4601862.jpg"
     }
    ]
   },
   {
    "id": "s_D2_3",
    "t": "08:37–09:54",
    "title": "伊太祈曾 → 和歌山 → 貴志站",
    "mode": "和歌山電鐵",
    "move": 1,
    "dur": "1h17m",
    "detail": "08:37 伊太祈曾 → 08:56 和歌山｜轉乘 09:21 和歌山 → 09:54 貴志",
    "imgs": [
     {
      "id": "nt_6669771d",
      "url": "img-a/n_022_6669771d.jpg"
     },
     {
      "id": "nt_2ffea044",
      "url": "img-a/n_023_2ffea044.jpg"
     },
     {
      "id": "nt_09844ff0",
      "url": "img-a/n_024_09844ff0.jpg"
     }
    ]
   },
   {
    "id": "s_D2_4",
    "t": "09:54–10:25",
    "title": "貴志站：貓站長拜訪・小玉神社・小玉咖啡廳",
    "mode": "參觀",
    "dur": "約 30 分",
    "detail": "檜木皮貓耳屋頂車站、月台「小玉神社」、站內「たまカフェ」貓掌拉花拿鐵與貓臉甜點",
    "note": "二代玉貓站長值勤時間 10:00–16:00（通常週三、四公休）"
   },
   {
    "id": "s_D2_5",
    "t": "10:30–11:02",
    "title": "和歌山電鐵：貴志 → 和歌山",
    "mode": "和歌山電鐵",
    "move": 1,
    "dur": "32 分",
    "detail": "回到 JR 和歌山站取行李、準備搭指定席特急",
    "imgs": [
     {
      "id": "nt_7e909496",
      "url": "img-a/n_025_7e909496.jpg"
     },
     {
      "id": "nt_1b02a0e3",
      "url": "img-a/n_026_1b02a0e3.jpg"
     }
    ]
   },
   {
    "id": "s_D2_6",
    "t": "11:50–12:35",
    "title": "JR特急くろしお 16号（指定席）→ 日根野 → 臨空城",
    "mode": "JR特急",
    "move": 1,
    "dur": "45 分",
    "detail": "JR 和歌山 11:50（くろしお 16号 指定席）→ 12:08 JR 日根野｜轉 12:19 → 12:24 りんくうタウン → 步行約 10 分至餐廳",
    "links": [
     {
      "url": "https://maps.app.goo.gl/CUkBCDx3mJF51y3r6",
      "title": "大起水産回転寿司 りんくうシークル店（Google 地圖）",
      "desc": "臨空城站步行直達",
      "img": "",
      "site": "maps.app.goo.gl"
     }
    ],
    "imgs": [
     {
      "id": "nt_9386e3e6",
      "url": "img-a/n_027_9386e3e6.jpg"
     }
    ],
    "note": "⚠️ JR 特急「黑潮號（くろしお）」為全車指定席（無自由席），務必先劃位再上車；臨空城站與 Outlet 置物櫃尖峰易滿，下車先寄行李。"
   },
   {
    "id": "s_D2_7",
    "t": "12:35–13:30",
    "title": "午餐：大起水産回転寿司 りんくうシークル店",
    "mode": "用餐",
    "dur": "55 分",
    "detail": "營業時間 11:00–22:00；飯後步行 10 分前往 Outlet",
    "imgs": [
     {
      "id": "nt_c4b57ddc",
      "url": "img-a/n_028_c4b57ddc.jpg"
     },
     {
      "id": "nt_922b7283",
      "url": "img-a/n_029_922b7283.jpg"
     },
     {
      "id": "nt_5f289286",
      "url": "img-a/n_030_5f289286.jpg"
     },
     {
      "id": "nt_3044b916",
      "url": "img-a/n_031_3044b916.jpg"
     },
     {
      "id": "nt_685e2c0f",
      "url": "img-a/n_032_685e2c0f.jpg"
     },
     {
      "id": "nt_b21091c9",
      "url": "img-a/n_033_b21091c9.jpg"
     }
    ]
   },
   {
    "id": "s_D2_8",
    "t": "13:40–16:20",
    "title": "臨空城 Rinku Premium Outlets 逛街",
    "mode": "購物",
    "dur": "2h40m",
    "detail": "16:20 結束逛街，步行 10 分回りんくうタウン車站",
    "links": [
     {
      "url": "https://platinumaps.jp/d/premiumoutlets-rinku?culture=en&category=all&floor=2F",
      "title": "Rinku Premium Outlets 樓層互動地圖",
      "desc": "2F 品牌與餐飲分佈",
      "img": "",
      "site": "platinumaps.jp"
     }
    ],
    "imgs": [
     {
      "id": "nt_e470cca0",
      "url": "img-a/n_034_e470cca0.jpg"
     },
     {
      "id": "nt_4af99c19",
      "url": "img-a/n_035_4af99c19.jpg"
     }
    ]
   },
   {
    "id": "s_D2_9",
    "t": "16:53–19:05",
    "title": "臨空城 → 日根野（黑潮 26 號）→ 新大阪（新幹線）→ 岡山",
    "mode": "新幹線",
    "move": 1,
    "dur": "2h12m",
    "detail": "16:53 りんくうタウン → 16:57 日根野｜17:08 くろしお 26号（指定席）→ 17:51 新大阪｜18:17 山陽新幹線 → 19:05 JR 岡山",
    "note": "抵達 JR 岡山後步行約 10 分至岡山站前 APA 飯店 Check-in",
    "imgs": [
     {
      "id": "nt_d7e6afa9",
      "url": "img-a/n_036_d7e6afa9.jpg"
     },
     {
      "id": "nt_2451c40f",
      "url": "img-a/n_037_2451c40f.jpg"
     },
     {
      "id": "nt_018b5322",
      "url": "img-a/n_038_018b5322.jpg"
     },
     {
      "id": "nt_8faffa58",
      "url": "img-a/n_039_8faffa58.jpg"
     }
    ]
   },
   {
    "id": "s_D2_10",
    "t": "19:30–21:00",
    "title": "晚餐＆採買：AEON MALL 岡山 ＋ 唐吉訶德岡山駅前店",
    "mode": "購物",
    "dur": "1.5 小時",
    "detail": "1F AEON STYLE 超市熟食與生魚片近 20 排，晚間常有生魚片大打折與岡山晴王點心；唐吉訶德營業至 02:00",
    "links": [
     {
      "url": "https://maps.app.goo.gl/wpm5o6ZHzhyyGFxT7",
      "title": "岡山站前 APA 飯店（Google 地圖）",
      "desc": "〒700-0907 岡山県岡山市北区下石井1-3-12",
      "img": "",
      "site": "maps.app.goo.gl"
     },
     {
      "url": "https://share.google/YgH89rOQdVK320TYv",
      "title": "AEON MALL 岡山 永旺夢樂城",
      "desc": "イオンモール岡山",
      "img": "",
      "site": "share.google"
     },
     {
      "url": "https://maps.app.goo.gl/A77S19VZ3siSWCup7",
      "title": "ドン・キホーテ 岡山駅前店（Google 地圖）",
      "desc": "營業至凌晨 02:00",
      "img": "",
      "site": "maps.app.goo.gl"
     }
    ],
    "imgs": [
     {
      "id": "nt_4ad2541a",
      "url": "img-a/n_040_4ad2541a.jpg"
     },
     {
      "id": "nt_8cdec2eb",
      "url": "img-a/n_041_8cdec2eb.jpg"
     }
    ]
   }
  ]
 },
 {
  "id": "D3",
  "date": "01/23",
  "wd": "六",
  "theme": "倉敷美觀地區一日散策 → 三井 Outlet 倉敷",
  "stay": "岡山站前 APA 飯店（玄要之湯）",
  "stops": [
   {
    "id": "s_D3_0",
    "t": "06:40–07:40",
    "title": "晨間泡湯、自費早餐 → 步行至 JR 岡山站",
    "mode": "溫泉",
    "dur": "1 小時",
    "detail": "06:40–07:10 玄要之湯｜07:20–07:30 早餐｜07:30–07:40 步行至 JR 岡山站",
    "imgs": [
     {
      "id": "nt_f09d9777",
      "url": "img-a/n_042_f09d9777.jpg"
     }
    ]
   },
   {
    "id": "s_D3_1",
    "t": "07:49–08:06",
    "title": "JR 山陽本線：岡山 → 倉敷",
    "mode": "JR電車",
    "move": 1,
    "dur": "17 分",
    "detail": "抵達倉敷站南口，步行 5 分鐘至大橋家住宅",
    "imgs": [
     {
      "id": "nt_287619fb",
      "url": "img-a/n_043_287619fb.jpg"
     }
    ]
   },
   {
    "id": "s_D3_2",
    "t": "08:20–11:00",
    "title": "倉敷美觀上半場：大橋家住宅 → 阿智神社 → 白壁老街倉敷川畔",
    "mode": "步行",
    "dur": "2h40m",
    "detail": "08:20–09:00 大橋家住宅（1793 年倉敷格子）｜09:05–10:00 阿智神社（鶴形山居高臨下）｜10:00–11:00 白壁老街・倉敷川手搖木船",
    "note": "順路可逛丹寧街、林源十郎商店、えびす商店街、星野仙一記念館",
    "links": [
     {
      "url": "https://maps.app.goo.gl/nEu266gxw4RmwUok8",
      "title": "倉敷丹寧街（Google 地圖）",
      "desc": "牛仔丹寧特色街區",
      "img": "",
      "site": "maps.app.goo.gl"
     },
     {
      "url": "https://maps.app.goo.gl/xYRKsmdSbKjeptcZ7",
      "title": "林源十郎商店（Google 地圖）",
      "desc": "生活設計選物聚落",
      "img": "",
      "site": "maps.app.goo.gl"
     },
     {
      "url": "https://maps.app.goo.gl/qDDQMF8q1krHhbxa8",
      "title": "えびす商店街（Google 地圖）",
      "desc": "倉敷在地商店街",
      "img": "",
      "site": "maps.app.goo.gl"
     },
     {
      "url": "https://maps.app.goo.gl/pN9ZnUgipbMXjLym7",
      "title": "星野仙一記念館（Google 地圖）",
      "desc": "倉敷美觀區域",
      "img": "",
      "site": "maps.app.goo.gl"
     }
    ],
    "imgs": [
     {
      "id": "nt_404eccdf",
      "url": "img-a/n_044_404eccdf.jpg"
     },
     {
      "id": "nt_5c7de359",
      "url": "img-a/n_045_5c7de359.jpg"
     },
     {
      "id": "nt_eca94326",
      "url": "img-a/n_046_eca94326.jpg"
     },
     {
      "id": "nt_7e9ca2fc",
      "url": "img-a/n_047_7e9ca2fc.jpg"
     },
     {
      "id": "nt_b393b876",
      "url": "img-a/n_048_b393b876.jpg"
     }
    ]
   },
   {
    "id": "s_D3_3",
    "t": "11:00–12:00",
    "title": "午餐：有鄰庵 岡山希少和牛店",
    "mode": "用餐",
    "dur": "1 小時",
    "detail": "主打岡山千屋牛、朝日米、倉敷雞蛋與黃韭特製醬油：肉山雲海烤牛肉丼（乾冰白煙）、炙燒牛排丼、千屋牛烤牛肉三吃、黑毛和牛拉麵、烤牛肉握壽司拼盤",
    "links": [
     {
      "url": "https://maps.app.goo.gl/ZLAwroupux8jnyzm6",
      "title": "有鄰庵 岡山希少和牛店（Google 地圖）",
      "desc": "倉敷美觀千屋牛料理",
      "img": "",
      "site": "maps.app.goo.gl"
     },
     {
      "url": "https://tabelog.com/tw/okayama/A3302/A330201/33019117/dtlmenu/",
      "title": "有鄰庵 Tabelog 菜單",
      "desc": "餐點價位參考",
      "img": "",
      "site": "tabelog.com"
     },
     {
      "url": "https://www.walkerland.com.tw/article/view/383126",
      "title": "有鄰庵 岡山希少和牛店 食記介紹（WalkerLand）",
      "desc": "千屋牛肉山雲海烤牛肉丼介紹",
      "img": "",
      "site": "walkerland.com.tw"
     },
     {
      "url": "https://autoreserve.com/zh-tw/restaurants/vKqSLsxKzPcBVCkzwcqj",
      "title": "有鄰庵 AutoReserve 訂位參考",
      "desc": "餐廳資訊與線上預約",
      "img": "",
      "site": "autoreserve.com"
     }
    ],
    "imgs": [
     {
      "id": "nt_5b9ee319",
      "url": "img-a/n_049_5b9ee319.jpg"
     },
     {
      "id": "nt_a717258b",
      "url": "img-a/n_050_a717258b.jpg"
     },
     {
      "id": "nt_64821e23",
      "url": "img-a/n_051_64821e23.jpg"
     },
     {
      "id": "nt_ea4389a0",
      "url": "img-a/n_052_ea4389a0.jpg"
     },
     {
      "id": "nt_e9744fbc",
      "url": "img-a/n_053_e9744fbc.jpg"
     }
    ]
   },
   {
    "id": "s_D3_4",
    "t": "12:00–14:00",
    "title": "倉敷美觀下半場：舊大原家住宅（語らい座）→ 大原美術館",
    "mode": "參觀",
    "dur": "2 小時",
    "detail": "舊大原家住宅（倉敷海參壁）約 45 分 → 大原美術館（埃爾·格列柯《受胎告知》、莫內、畢卡索真跡）約 1.5 小時",
    "note": "⚠️ 大原美術館最後入館 16:30（17:00 閉館）；若想搭倉敷川遊船，建議早上先至倉敷館觀光案內所現場購票。"
   },
   {
    "id": "s_D3_5",
    "t": "14:10–17:00",
    "title": "Ario 倉敷 ＋ 三井 OUTLET PARK 倉敷",
    "mode": "購物",
    "dur": "約 2h50m",
    "detail": "走天橋約 10 分直通倉敷站北口，連逛 Ario 倉敷與三井 Outlet 倉敷"
   },
   {
    "id": "s_D3_6",
    "t": "17:00–17:35",
    "title": "晚餐：梅之木味噌豬排（みそかつ梅の木）",
    "mode": "用餐",
    "dur": "約 35–50 分",
    "detail": "晚間營業 17:00–20:20；若用餐時間拉長可搭下班 JR 回岡山",
    "links": [
     {
      "url": "https://maps.app.goo.gl/ezvvvwHkBVccpgrb6",
      "title": "みそかつ梅の木（Google 地圖）",
      "desc": "倉敷人氣味噌豬排老店",
      "img": "",
      "site": "maps.app.goo.gl"
     }
    ],
    "imgs": [
     {
      "id": "nt_fec2b180",
      "url": "img-a/n_054_fec2b180.jpg"
     },
     {
      "id": "nt_99e2307c",
      "url": "img-a/n_055_99e2307c.jpg"
     },
     {
      "id": "nt_995c81b2",
      "url": "img-a/n_056_995c81b2.jpg"
     }
    ]
   },
   {
    "id": "s_D3_7",
    "t": "17:39–17:57",
    "title": "JR 山陽本線：倉敷 → 岡山",
    "mode": "JR電車",
    "move": 1,
    "dur": "18 分",
    "detail": "返回岡山站前 APA 飯店，泡玄要之湯休息",
    "imgs": [
     {
      "id": "nt_656e4fd6",
      "url": "img-a/n_057_656e4fd6.jpg"
     },
     {
      "id": "nt_9f8f108d",
      "url": "img-a/n_058_9f8f108d.jpg"
     },
     {
      "id": "nt_0b972b50",
      "url": "img-a/n_059_0b972b50.jpg"
     },
     {
      "id": "nt_08fe1f9a",
      "url": "img-a/n_060_08fe1f9a.jpg"
     },
     {
      "id": "nt_1fbf2955",
      "url": "img-a/n_061_1fbf2955.jpg"
     }
    ]
   },
   {
    "id": "s_D3_b1",
    "t": "18:00–19:30",
    "title": "晚餐備案：岡山そだち（JA 全農千屋牛黑毛和牛燒肉）",
    "mode": "用餐",
    "backup": 1,
    "dur": "1.5 小時",
    "detail": "位於岡山站附近，JA 全農直營正宗千屋牛燒肉（若不在倉敷吃梅之木可改吃這間）"
   }
  ]
 },
 {
  "id": "D4",
  "date": "01/24",
  "wd": "日",
  "theme": "神戶一日：北野異人館 → 神戶牛 → 三宮＆神戶港夜景",
  "stay": "東橫 INN 神戶三宮站前",
  "stops": [
   {
    "id": "s_D4_0",
    "t": "06:20–07:30",
    "title": "晨間泡湯、退房 → 步行至 JR 岡山站",
    "mode": "溫泉",
    "dur": "1h10m",
    "detail": "06:20–07:10 溫泉與整裝｜07:20–07:30 步行至 JR 岡山站"
   },
   {
    "id": "s_D4_1",
    "t": "07:44–08:15",
    "title": "山陽新幹線：JR 岡山 → JR 新神戶",
    "mode": "新幹線",
    "move": 1,
    "dur": "31 分",
    "detail": "關西廣域周遊券可搭乘岡山–新神戶段山陽新幹線；可先至車站或飯店寄放行李",
    "imgs": [
     {
      "id": "nt_27ccd408",
      "url": "img-a/n_062_27ccd408.jpg"
     }
    ]
   },
   {
    "id": "s_D4_2",
    "t": "08:40–11:00",
    "title": "北野異人館街散策 ＋ 星巴克神戶北野異人館店",
    "mode": "步行",
    "dur": "約 2h20m",
    "detail": "新神戶站西口步行 8 分鐘；免費入場「萊茵館」、2 館券「風見雞之館＋萌黃之館」¥800；百年木造洋房星巴克拍照打卡",
    "note": "順路先到東橫 INN 神戶三宮站前寄放行李\n⚠️ 動線防呆：新神戶站就在北野異人館旁（步行 8 分），先拖行李下山去三宮放再爬坡上來會走回頭路！建議直接寄放新神戶站置物櫃，或先放飯店再搭 City Loop 巴士上北野。",
    "imgs": [
     {
      "id": "nt_39a2c25d",
      "url": "img-a/n_063_39a2c25d.jpg"
     },
     {
      "id": "nt_4906c1b9",
      "url": "img-a/n_064_4906c1b9.jpg"
     },
     {
      "id": "nt_cff88c71",
      "url": "img-a/n_065_cff88c71.jpg"
     },
     {
      "id": "nt_4d5401b9",
      "url": "img-a/n_066_4d5401b9.jpg"
     },
     {
      "id": "nt_cdbdf531",
      "url": "img-a/n_067_cdbdf531.jpg"
     },
     {
      "id": "nt_3c7f6e3a",
      "url": "img-a/n_068_3c7f6e3a.jpg"
     },
     {
      "id": "nt_aed934c3",
      "url": "img-a/n_069_aed934c3.jpg"
     },
     {
      "id": "nt_9ee9288d",
      "url": "img-a/n_070_9ee9288d.jpg"
     }
    ]
   },
   {
    "id": "s_D4_3",
    "t": "11:00–12:00",
    "title": "北野坂下坡散策 → 生田神社（生田之森）",
    "mode": "參觀",
    "dur": "1 小時",
    "detail": "沿北野坂下坡步行約 12 分鐘，參拜 1,800 年歷史的生田神社與後方治癒系森林「生田之森」"
   },
   {
    "id": "s_D4_4",
    "t": "12:00–13:30",
    "title": "午餐：神戶牛排 Ishida. 本店",
    "mode": "用餐",
    "dur": "1.5 小時",
    "detail": "Kobe Beef Steak Ishida. Main-Shop（神戶牛鐵板燒）",
    "links": [
     {
      "url": "https://tabelog.com/tw/hyogo/A2801/A280101/28032718/party/",
      "title": "神戶牛排 Ishida. 本店 Tabelog 套餐清單",
      "desc": "午間／晚間套餐參考",
      "img": "",
      "site": "tabelog.com"
     }
    ],
    "imgs": [
     {
      "id": "nt_3c5dd13a",
      "url": "img-a/n_071_3c5dd13a.jpg"
     }
    ],
    "note": "⚠️ 週日中午極易客滿，強烈建議出發前先線上預約神戶牛排 Ishida. 本店。"
   },
   {
    "id": "s_D4_5",
    "t": "13:30–16:30",
    "title": "三宮駅前商店街 → 舊居留地十五番館 → 元町・南京町中華街",
    "mode": "購物",
    "dur": "3 小時",
    "detail": "4 大商店街：三宮中心街（20:00 打烊）、高架商店街 Piazza Kobe（逾 120 間個性小店）、三宮本通（近大丸有 HARBS、歇斯底里果醬可麗餅）、Sankita 通；南京町必吃「老祥記」豚饅頭（3 個約 ¥300）",
    "links": [
     {
      "url": "https://maps.app.goo.gl/E1uxtq9Y25bdSMg7A",
      "title": "神戶三宮中心街（Google 地圖）",
      "desc": "Sannomiya Center Gai",
      "img": "",
      "site": "maps.app.goo.gl"
     },
     {
      "url": "https://maps.app.goo.gl/TAxdPFLS7JEFB4UH7",
      "title": "神戶三宮高架商店街 Piazza Kobe（Google 地圖）",
      "desc": "全長 400 公尺高架下商店街",
      "img": "",
      "site": "maps.app.goo.gl"
     },
     {
      "url": "https://www.bring-you.info/zh-tw/kobe",
      "title": "神戶景點與行程參考攻略",
      "desc": "Bring You 神戶旅遊指南",
      "img": "",
      "site": "bring-you.info"
     },
     {
      "url": "https://www.feel-kobe.jp/en/attractions/detail_1047.html",
      "title": "Feel KOBE 官方景點介紹",
      "desc": "神戶官方觀光指南",
      "img": "",
      "site": "feel-kobe.jp"
     }
    ],
    "imgs": [
     {
      "id": "nt_7016f303",
      "url": "img-a/n_072_7016f303.jpg"
     },
     {
      "id": "nt_fa79ec73",
      "url": "img-a/n_073_fa79ec73.jpg"
     }
    ]
   },
   {
    "id": "s_D4_6",
    "t": "16:30–18:30",
    "title": "美利堅公園・神戶港塔・Harborland 港灣夜景",
    "mode": "步行",
    "dur": "2 小時",
    "detail": "冬季約 17:15 天黑，一次收神戶港塔、BE KOBE 地標與 Mosaic 廣場摩天輪千萬夜景"
   },
   {
    "id": "s_D4_7",
    "t": "18:30–20:15",
    "title": "晚餐：Kobe Cook World Buffet 港灣店",
    "mode": "用餐",
    "dur": "1h45m",
    "detail": "科比庫克世界自助餐 Harborland 店（飯後步行前往 JR 神戶站）",
    "links": [
     {
      "url": "https://www.kobecook-wb.jp/shop/detail.php?harborland#epark",
      "title": "Kobe Cook World Buffet Harborland 官網",
      "desc": "營業資訊與候位",
      "img": "",
      "site": "kobecook-wb.jp"
     }
    ],
    "imgs": [
     {
      "id": "nt_86c5f201",
      "url": "img-a/n_074_86c5f201.jpg"
     },
     {
      "id": "nt_f86ae813",
      "url": "img-a/n_075_f86ae813.jpg"
     }
    ]
   },
   {
    "id": "s_D4_8",
    "t": "20:33–20:50",
    "title": "JR 神戶 → JR 三宮 → 東橫 INN 神戶三宮站前",
    "mode": "JR電車",
    "move": 1,
    "dur": "約 15 分",
    "detail": "JR 神戸 20:33 発 → 20:36 JR 三ノ宮 → 步行回飯店休息",
    "imgs": [
     {
      "id": "nt_d13ef24b",
      "url": "img-a/n_076_d13ef24b.jpg"
     },
     {
      "id": "nt_4d203092",
      "url": "img-a/n_080_4d203092.jpg"
     },
     {
      "id": "nt_21b2b0ac",
      "url": "img-a/n_081_21b2b0ac.jpg"
     }
    ]
   },
   {
    "id": "s_D4_b1",
    "t": "12:00–13:00",
    "title": "午餐備案：吉兵衛 豬排丼 三宮總店",
    "mode": "用餐",
    "backup": 1,
    "dur": "1 小時",
    "detail": "三宮地下街元祖平價豬排丼（約 ¥800）"
   },
   {
    "id": "s_D4_b2",
    "t": "20:45–21:30",
    "title": "宵夜備案：一蘭拉麵 三宮店",
    "mode": "用餐",
    "backup": 1,
    "dur": "45 分",
    "links": [
     {
      "url": "https://maps.app.goo.gl/kTGvSoT4EjcKcKhY9",
      "title": "一蘭 三宮店（Google 地圖）",
      "desc": "三宮站周邊",
      "img": "",
      "site": "maps.app.goo.gl"
     }
    ],
    "imgs": [
     {
      "id": "nt_1a794f90",
      "url": "img-a/n_077_1a794f90.jpg"
     },
     {
      "id": "nt_75bf7424",
      "url": "img-a/n_078_75bf7424.jpg"
     },
     {
      "id": "nt_aaefb133",
      "url": "img-a/n_079_aaefb133.jpg"
     }
    ]
   }
  ]
 },
 {
  "id": "D5",
  "date": "01/25",
  "wd": "一",
  "theme": "有馬溫泉「太閤之湯」一日慢旅 → 移動至京都",
  "stay": "APA 飯店〈京都駅堀川通〉",
  "stops": [
   {
    "id": "s_D5_0",
    "t": "07:30–08:30",
    "title": "東橫 INN 免費自助早餐 → 步行至三宮地鐵站",
    "mode": "用餐",
    "dur": "1 小時",
    "detail": "免費早餐供應時間 06:30–09:00；08:20 退房出發至三宮站，早上進站前再啟用數位套票 QR Code",
    "note": "⚠️ 切勿提前誤按「開始使用」神戶市營地鐵太閤之湯 ¥2,700 數位套票！平日全含不需補價差或入湯稅",
    "links": [
     {
      "url": "https://app.surutto-qrtto.com/tabs/home/merchandises/select-ticket?agency-id=KB&item=SA_KB_000006",
      "title": "神戶市營地下鐵版・有馬溫泉太閤之湯數位套票（¥2,700）",
      "desc": "Surutto QRtto 購票頁面",
      "img": "",
      "site": "app.surutto-qrtto.com"
     },
     {
      "url": "https://surutto-qrtto.com/",
      "title": "Surutto QRtto 官方網站",
      "desc": "數位票券使用教學與管理",
      "img": "",
      "site": "surutto-qrtto.com"
     },
     {
      "url": "https://www.toyoko-inn.com/china/campaign/breakfast_style/",
      "title": "東橫 INN 免費自助早餐說明",
      "desc": "提供時間 06:30–09:00",
      "img": "",
      "site": "toyoko-inn.com"
     }
    ],
    "imgs": [
     {
      "id": "nt_a535161b",
      "url": "img-b/n_082_a535161b.jpg"
     }
    ]
   },
   {
    "id": "s_D5_1",
    "t": "08:36–09:07",
    "title": "神戶市營地鐵＋神戶電鐵：三宮 → 谷上 → 有馬口 → 有馬溫泉",
    "mode": "私鐵／地鐵",
    "move": 1,
    "dur": "31 分",
    "detail": "三宮 08:36 → 08:47 谷上（對面月台免出站轉車）08:51 → 09:02 有馬口 09:04 → 09:07 有馬溫泉",
    "note": "抵達有馬溫泉站可先寄物、泡太閤之足湯、吃竹中肉店（09:30 開門）黑毛和牛可樂餅\n⚠️ 有馬溫泉站置物櫃數量很少，可直接搭免費接駁車把大行李帶到太閤之湯櫃檯免費寄放最省事！",
    "imgs": [
     {
      "id": "nt_0dd9047b",
      "url": "img-b/n_083_0dd9047b.jpg"
     }
    ]
   },
   {
    "id": "s_D5_2",
    "t": "09:42–14:00",
    "title": "有馬溫泉「太閤之湯」＋ 免費接駁車完整時刻表",
    "mode": "溫泉",
    "dur": "約 4 小時",
    "detail": "營業 10:00–22:00（最終入館 21:00）；加購「太閤夢蒸樂」岩盤浴憑套票半價 ¥275\n\n【免費接駁車：有馬溫泉站前 → 太閤之湯】\n09時：09:42、09:56\n10時：10:12、10:27、10:42、10:56\n11時：11:12、11:42、11:56\n12時：12:12（僅 1 班）\n13時：13:11、13:28、13:48\n14時：14:11、14:28、14:48\n15時：15:10、15:25、15:40\n\n【免費接駁車：太閤之湯玄關 → 有馬溫泉站】\n09時：09:33、09:49\n10時：10:03、10:19、10:33、10:49\n11時：11:03、11:30、11:49\n12時：12:03（僅 1 班）\n13時：13:00、13:20、13:38\n14時：14:00、14:20、14:38\n15時：15:00、15:15、15:30",
    "note": "預計搭 09:42 免費接駁小巴上山、14:00 搭回車站（車程約 3–5 分鐘）",
    "links": [
     {
      "url": "https://maps.app.goo.gl/aozBMRQPfCGE7xfj8",
      "title": "有馬溫泉 太閤之湯（Google 地圖）",
      "desc": "金湯・銀湯・碳酸泉一次滿足",
      "img": "",
      "site": "maps.app.goo.gl"
     },
     {
      "url": "https://harimap.com/arima-taiko-no-yu-guide/",
      "title": "太閤之湯完整攻略與接駁車時刻表",
      "desc": "harimap 參考指南",
      "img": "",
      "site": "harimap.com"
     }
    ]
   },
   {
    "id": "s_D5_3",
    "t": "14:00–16:00",
    "title": "午餐（鰻 おおやま）＋ 有馬溫泉湯本坂散策",
    "mode": "步行",
    "dur": "2 小時",
    "detail": "午餐：Unagi Ōyama 鰻 おおやま（11:00–18:00）\n散策：金之湯、有馬本街道（湯本坂）、有馬の工房、Stagione 義式冰淇淋、神戶市立太閤之湯殿館、湯泉神社",
    "links": [
     {
      "url": "https://maps.app.goo.gl/jN847q9czr3WCXJM7",
      "title": "Unagi Ōyama 鰻 おおやま（Google 地圖）",
      "desc": "11:00–18:00",
      "img": "",
      "site": "maps.app.goo.gl"
     },
     {
      "url": "https://maps.app.goo.gl/ENqWw8i39naVhurN9",
      "title": "金の湯（Google 地圖）",
      "desc": "有馬溫泉名湯",
      "img": "",
      "site": "maps.app.goo.gl"
     },
     {
      "url": "https://maps.app.goo.gl/JgQpud2XTyVHcpqJ6",
      "title": "有馬本街道 湯本坂（Google 地圖）",
      "desc": "老街逛街吃甜點",
      "img": "",
      "site": "maps.app.goo.gl"
     },
     {
      "url": "https://maps.app.goo.gl/ngsfZjBLJLWWxU5n9",
      "title": "arima gelateria Stagione（Google 地圖）",
      "desc": "有馬人氣義式冰淇淋",
      "img": "",
      "site": "maps.app.goo.gl"
     },
     {
      "url": "https://maps.app.goo.gl/ArCQLdmTavrxMMdF9",
      "title": "神戶市立太閤の湯殿館（Google 地圖）",
      "desc": "豐臣秀吉湯殿遺跡資料館",
      "img": "",
      "site": "maps.app.goo.gl"
     },
     {
      "url": "https://maps.app.goo.gl/SB55hAE2xzHkbt2bA",
      "title": "湯泉神社（Google 地圖）",
      "desc": "有馬溫泉守護神社",
      "img": "",
      "site": "maps.app.goo.gl"
     }
    ],
    "imgs": [
     {
      "id": "nt_626ad2b1",
      "url": "img-b/n_084_626ad2b1.jpg"
     },
     {
      "id": "nt_232bc920",
      "url": "img-b/n_085_232bc920.jpg"
     },
     {
      "id": "nt_b88c848d",
      "url": "img-b/n_086_b88c848d.jpg"
     },
     {
      "id": "nt_adf6e514",
      "url": "img-b/n_087_adf6e514.jpg"
     },
     {
      "id": "nt_4b117b6d",
      "url": "img-b/n_088_4b117b6d.jpg"
     },
     {
      "id": "nt_cdafddd8",
      "url": "img-b/n_089_cdafddd8.jpg"
     },
     {
      "id": "nt_73833d68",
      "url": "img-b/n_090_73833d68.jpg"
     },
     {
      "id": "nt_18332f6d",
      "url": "img-b/n_091_18332f6d.jpg"
     },
     {
      "id": "nt_ed67933a",
      "url": "img-b/n_092_ed67933a.jpg"
     },
     {
      "id": "nt_61ab17e2",
      "url": "img-b/n_093_61ab17e2.jpg"
     },
     {
      "id": "nt_6c7f695e",
      "url": "img-b/n_094_6c7f695e.jpg"
     },
     {
      "id": "nt_494206db",
      "url": "img-b/n_095_494206db.jpg"
     },
     {
      "id": "nt_62321279",
      "url": "img-b/n_096_62321279.jpg"
     },
     {
      "id": "nt_1774dfcc",
      "url": "img-b/n_097_1774dfcc.jpg"
     },
     {
      "id": "nt_58b6cbdd",
      "url": "img-b/n_098_58b6cbdd.jpg"
     },
     {
      "id": "nt_754c3f77",
      "url": "img-b/n_099_754c3f77.jpg"
     },
     {
      "id": "nt_2cf943d4",
      "url": "img-b/n_100_2cf943d4.jpg"
     },
     {
      "id": "nt_98707cab",
      "url": "img-b/n_101_98707cab.jpg"
     },
     {
      "id": "nt_c483106c",
      "url": "img-b/n_102_c483106c.jpg"
     }
    ]
   },
   {
    "id": "s_D5_4",
    "t": "16:39–17:52",
    "title": "有馬溫泉 → 谷上 → 新神戶 → JR 京都",
    "mode": "新幹線",
    "move": 1,
    "dur": "1h13m",
    "detail": "有馬溫泉 16:39 → 16:43 有馬口 16:44 → 16:55 谷上 16:59 → 17:07 新神戶（掃 QR 出站）｜17:24 新神戶 → 17:52 京都",
    "note": "⚠️ 注意：JR 關西廣域周遊券不可搭「新大阪–京都」東海道新幹線！若使用 Pass 須於新大阪改搭 JR 在來線新快速往京都，或另購該段新幹線票",
    "imgs": [
     {
      "id": "nt_f6e7d99f",
      "url": "img-b/n_103_f6e7d99f.jpg"
     },
     {
      "id": "nt_b5751f53",
      "url": "img-b/n_104_b5751f53.jpg"
     },
     {
      "id": "nt_8b30f5af",
      "url": "img-b/n_105_8b30f5af.jpg"
     },
     {
      "id": "nt_f453c336",
      "url": "img-b/n_106_f453c336.jpg"
     },
     {
      "id": "nt_8cc6d84c",
      "url": "img-b/n_107_8cc6d84c.jpg"
     },
     {
      "id": "nt_97fe8879",
      "url": "img-b/n_108_97fe8879.jpg"
     },
     {
      "id": "nt_34a8ace0",
      "url": "img-b/n_109_34a8ace0.jpg"
     }
    ]
   },
   {
    "id": "s_D5_5",
    "t": "18:00–18:30",
    "title": "步行至 APA 飯店〈京都駅堀川通〉Check-in",
    "mode": "步行",
    "move": 1,
    "dur": "約 10 分",
    "detail": "JR 京都站步行約 7–10 分至飯店放行李",
    "links": [
     {
      "url": "https://maps.app.goo.gl/haHgaTVKrJ8A92hg9",
      "title": "APA 飯店〈京都駅堀川通〉（Google 地圖）",
      "desc": "〒600-8236 京都府京都市下京区油小路通塩小路西油小路町1番地",
      "img": "",
      "site": "maps.app.goo.gl"
     }
    ],
    "imgs": [
     {
      "id": "nt_3d3209fe",
      "url": "img-b/n_110_3d3209fe.jpg"
     },
     {
      "id": "nt_a1484d1b",
      "url": "img-b/n_117_a1484d1b.jpg"
     },
     {
      "id": "nt_c47cd77f",
      "url": "img-b/n_118_c47cd77f.jpg"
     }
    ]
   },
   {
    "id": "s_D5_6",
    "t": "19:00–20:30",
    "title": "晚餐：牛カツ京都勝牛（京都駅前店／京都ヨドバシ店）",
    "mode": "用餐",
    "dur": "1.5 小時",
    "detail": "飯後可順逛京都 Yodobashi，回飯店泡大浴場",
    "links": [
     {
      "url": "https://maps.app.goo.gl/pkWw4duvSmr3QEK9A",
      "title": "牛カツ京都勝牛 京都ヨドバシ店（Google 地圖）",
      "desc": "炸牛排人氣名店",
      "img": "",
      "site": "maps.app.goo.gl"
     },
     {
      "url": "https://maps.app.goo.gl/X6aeM8a3UviWGxEUA",
      "title": "京都ヨドバシ（Google 地圖）",
      "desc": "京都站前電器與商場",
      "img": "",
      "site": "maps.app.goo.gl"
     }
    ],
    "imgs": [
     {
      "id": "nt_8e8c854c",
      "url": "img-b/n_111_8e8c854c.jpg"
     },
     {
      "id": "nt_44ca2758",
      "url": "img-b/n_112_44ca2758.jpg"
     },
     {
      "id": "nt_d5ec09a6",
      "url": "img-b/n_113_d5ec09a6.jpg"
     },
     {
      "id": "nt_1b79faea",
      "url": "img-b/n_114_1b79faea.jpg"
     },
     {
      "id": "nt_3f04cbfa",
      "url": "img-b/n_115_3f04cbfa.jpg"
     },
     {
      "id": "nt_ebd6ec25",
      "url": "img-b/n_116_ebd6ec25.jpg"
     }
    ]
   },
   {
    "id": "s_D5_b1",
    "t": "19:00–20:30",
    "title": "晚餐備案：すし酒場 さしす ／ 拉麵小路 ／ がんこ迴轉壽司",
    "mode": "用餐",
    "backup": 1,
    "dur": "1.5 小時",
    "detail": "京都站周邊替代美食：すし酒場 さしす、京都拉麵小路、海鮮回転寿司がんこ 京都ヨドバシ店",
    "links": [
     {
      "url": "https://maps.app.goo.gl/NE5DN5xbQxZKtWPs6",
      "title": "すし酒場 さしす（Google 地圖）",
      "desc": "京都人氣壽司酒場",
      "img": "",
      "site": "maps.app.goo.gl"
     }
    ]
   }
  ]
 },
 {
  "id": "D6",
  "date": "01/26",
  "wd": "二",
  "theme": "海之京都：天橋立・傘松公園・成相寺・伊根舟屋",
  "stay": "APA 飯店〈京都駅堀川通〉",
  "stops": [
   {
    "id": "s_D6_0",
    "t": "06:10–07:10",
    "title": "晨間泡湯 → 步行至 JR 京都站",
    "mode": "溫泉",
    "dur": "1 小時",
    "detail": "06:10–06:50 溫泉整裝｜07:00–07:10 步行至 JR 京都站準備搭特急"
   },
   {
    "id": "s_D6_1",
    "t": "07:32–09:33",
    "title": "JR特急城崎 1 號 → 福知山 → 丹鐵丹後接力 1 號 → 天橋立",
    "mode": "JR特急",
    "move": 1,
    "dur": "2h01m",
    "detail": "JR 京都 07:32（きのさき 1号 全車指定席）→ 08:47 福知山｜丹鐵福知山 08:55（丹後接力 1 号）→ 09:33 天橋立",
    "note": "抵站後至天橋立觀光協會（09:00–16:45）或天橋立碼頭買「海的京都 天橋立・伊根周遊券 1Day」\n⚠️ 「城崎 1 號」為全車指定席！福知山轉丹鐵僅 8 分鐘，須先出 JR 改札再進丹鐵月台（照藍色「京都丹後鉄道」指標快步移動）；丹後接力號自由席憑 Pass 免費，指定席須另加價。",
    "imgs": [
     {
      "id": "nt_cfb9fb57",
      "url": "img-b/n_119_cfb9fb57.jpg"
     },
     {
      "id": "nt_353d3c33",
      "url": "img-b/n_120_353d3c33.jpg"
     },
     {
      "id": "nt_d0a4baef",
      "url": "img-b/n_121_d0a4baef.jpg"
     },
     {
      "id": "nt_099fcdb7",
      "url": "img-b/n_122_099fcdb7.jpg"
     }
    ]
   },
   {
    "id": "s_D6_2",
    "t": "09:40–10:12",
    "title": "智恩寺・迴旋橋 → 天橋立觀光船（天橋立棧橋 → 一之宮棧橋）",
    "mode": "觀光船／纜車",
    "move": 1,
    "dur": "32 分",
    "detail": "09:50 抵智恩寺與天橋立棧橋｜10:00–10:12 搭天橋立觀光船至一之宮棧橋",
    "links": [
     {
      "url": "https://maps.app.goo.gl/S3hQ9sJCgkyG8kmA8",
      "title": "智恩寺・迴旋橋・天橋立棧橋（Google 地圖）",
      "desc": "出站步行約 5 分鐘",
      "img": "",
      "site": "maps.app.goo.gl"
     }
    ],
    "imgs": [
     {
      "id": "nt_705ea8aa",
      "url": "img-b/n_123_705ea8aa.jpg"
     },
     {
      "id": "nt_4729fe46",
      "url": "img-b/n_124_4729fe46.jpg"
     },
     {
      "id": "nt_85788d65",
      "url": "img-b/n_125_85788d65.jpg"
     },
     {
      "id": "nt_be7edced",
      "url": "img-b/n_126_be7edced.jpg"
     },
     {
      "id": "nt_eafe204c",
      "url": "img-b/n_127_eafe204c.jpg"
     }
    ]
   },
   {
    "id": "s_D6_3",
    "t": "10:15–13:10",
    "title": "元伊勢籠神社 → 傘松公園纜車 → 成相寺登山巴士往返",
    "mode": "觀光船／纜車",
    "dur": "2h55m",
    "detail": "10:15–10:40 にしがき府中店｜10:45–11:00 元伊勢籠神社｜11:00–11:10 府中駅→笠松駅纜車｜11:10–11:25 傘松公園（股のぞき發祥地）｜11:30–11:36 登山巴士→成相寺（11:40–12:00 參拜）｜12:10–12:16 或 12:40–12:46 登山巴士下山｜13:00–13:10 纜車回府中駅",
    "note": "平日登山巴士：傘松公園每小時 :00、:30 發車；成相寺回程每小時 :10、:40 發車",
    "links": [
     {
      "url": "https://www.tankai.jp/tw/bus/nariai-mountain-bus/",
      "title": "成相寺登山巴士時刻表（丹海官網）",
      "desc": "平日 09:30–16:00 每半小時一班",
      "img": "",
      "site": "tankai.jp"
     }
    ],
    "imgs": [
     {
      "id": "nt_52680201",
      "url": "img-b/n_128_52680201.jpg"
     },
     {
      "id": "nt_d41291f8",
      "url": "img-b/n_129_d41291f8.jpg"
     },
     {
      "id": "nt_64f259a3",
      "url": "img-b/n_130_64f259a3.jpg"
     },
     {
      "id": "nt_d7f27aba",
      "url": "img-b/n_131_d7f27aba.jpg"
     },
     {
      "id": "nt_f5944f97",
      "url": "img-b/n_132_f5944f97.jpg"
     },
     {
      "id": "nt_27a3a7b1",
      "url": "img-b/n_133_27a3a7b1.jpg"
     },
     {
      "id": "nt_deca1f0c",
      "url": "img-b/n_134_deca1f0c.jpg"
     },
     {
      "id": "nt_1c46d1c1",
      "url": "img-b/n_135_1c46d1c1.jpg"
     },
     {
      "id": "nt_0793c57a",
      "url": "img-b/n_136_0793c57a.jpg"
     }
    ]
   },
   {
    "id": "s_D6_4",
    "t": "13:15–14:10",
    "title": "午餐：籠屋 mizunoto オーベルジュ",
    "mode": "用餐",
    "dur": "55 分",
    "detail": "籠神社旁用餐，準備銜接 14:26 丹海巴士前往伊根",
    "links": [
     {
      "url": "https://maps.app.goo.gl/2PvCChzAUeQNUXio8",
      "title": "籠屋 mizunoto オーベルジュ（Google 地圖）",
      "desc": "元伊勢籠神社周邊餐廳",
      "img": "",
      "site": "maps.app.goo.gl"
     }
    ],
    "imgs": [
     {
      "id": "nt_23f1d016",
      "url": "img-b/n_137_23f1d016.jpg"
     },
     {
      "id": "nt_50efe922",
      "url": "img-b/n_138_50efe922.jpg"
     },
     {
      "id": "nt_78c5b1dd",
      "url": "img-b/n_139_78c5b1dd.jpg"
     },
     {
      "id": "nt_34edc8e1",
      "url": "img-b/n_140_34edc8e1.jpg"
     },
     {
      "id": "nt_7ed6931f",
      "url": "img-b/n_141_7ed6931f.jpg"
     }
    ]
   },
   {
    "id": "s_D6_5",
    "t": "14:26–15:35",
    "title": "丹海巴士往伊根 → 伊根灣遊覽船 → 巴士至平田",
    "mode": "巴士",
    "move": 1,
    "dur": "1h09m",
    "detail": "14:26 元伊勢籠神社 → 14:53 伊根湾めぐり・日出｜15:00–15:25 伊根灣遊覽船｜15:32 日出 → 15:35 平田",
    "note": "元伊勢籠神社往伊根參考班次：12:10、13:31、14:26",
    "links": [
     {
      "url": "https://www.tankai.jp/routebus/timetable/",
      "title": "丹後海陸交通 路線巴士時刻表",
      "desc": "天橋立・伊根巴士即時查詢",
      "img": "",
      "site": "tankai.jp"
     }
    ],
    "imgs": [
     {
      "id": "nt_15ce598a",
      "url": "img-b/n_142_15ce598a.jpg"
     },
     {
      "id": "nt_400f628c",
      "url": "img-b/n_143_400f628c.jpg"
     },
     {
      "id": "nt_1c9d2073",
      "url": "img-b/n_144_1c9d2073.jpg"
     },
     {
      "id": "nt_e9d48552",
      "url": "img-b/n_145_e9d48552.jpg"
     },
     {
      "id": "nt_9234e5c7",
      "url": "img-b/n_146_9234e5c7.jpg"
     },
     {
      "id": "nt_c40bdab6",
      "url": "img-b/n_147_c40bdab6.jpg"
     },
     {
      "id": "nt_6402c08b",
      "url": "img-b/n_148_6402c08b.jpg"
     },
     {
      "id": "nt_c77cc9e1",
      "url": "img-b/n_149_c77cc9e1.jpg"
     }
    ]
   },
   {
    "id": "s_D6_6",
    "t": "15:35–16:40",
    "title": "伊根舟屋精華不回頭散步（平田 → 向井酒造 → 伊根浦公園）",
    "mode": "步行",
    "dur": "約 1 小時",
    "detail": "1. 向井酒造（平田站走 1 分，免費試飲伊根滿開）\n2. 伊根浦公園（往北走 2 分，海邊平視舟屋群）\n3. ともぶと屋 Tomobuto-Ya（¥300 參觀或 ¥1,000 關東煮暖身）\n4. 幸洋丸（¥200 拍船庫望向青島）",
    "links": [
     {
      "url": "https://maps.app.goo.gl/opsbzAJJR8aakCPq9",
      "title": "平田 巴士站（Google 地圖）",
      "desc": "伊根散步起點",
      "img": "",
      "site": "maps.app.goo.gl"
     },
     {
      "url": "https://maps.app.goo.gl/4d9pRu1xbny3gHt99",
      "title": "向井酒造（Google 地圖）",
      "desc": "伊根滿開名酒試飲",
      "img": "",
      "site": "maps.app.goo.gl"
     },
     {
      "url": "https://maps.app.goo.gl/8KbUu5q9sgc8TWxT7",
      "title": "伊根浦公園（Google 地圖）",
      "desc": "舟屋群海景視角",
      "img": "",
      "site": "maps.app.goo.gl"
     },
     {
      "url": "https://maps.app.goo.gl/YR7KcACNXQpJXqT9A",
      "title": "ともぶと屋 Tomobuto-Ya（Google 地圖）",
      "desc": "舟屋參觀與關東煮",
      "img": "",
      "site": "maps.app.goo.gl"
     },
     {
      "url": "https://maps.app.goo.gl/U8E2EW6KjrkV3erk8",
      "title": "幸洋丸（Google 地圖）",
      "desc": "船庫內部參觀拍照",
      "img": "",
      "site": "maps.app.goo.gl"
     }
    ],
    "note": "⚠️ 天橋立・伊根 1 日券不含成相寺登山巴士（須另付現金）；伊根巴士班次極少，16:47 錯過會趕不上 18:09 回京都特急，務必提早 10 分鐘到站牌候車且注意海邊強風保暖。"
   },
   {
    "id": "s_D6_7",
    "t": "16:47–20:21",
    "title": "丹海巴士回天橋立 → 特急はしだて（指定席）直通 JR 京都",
    "mode": "JR特急",
    "move": 1,
    "dur": "3h34m",
    "detail": "16:47 伊根 → 17:47 天橋立駅｜18:09 天橋立（特急はしだて 指定席）→ 20:21 JR 京都",
    "note": "此段特急直通京都，務必提前劃位",
    "imgs": [
     {
      "id": "nt_8b88912b",
      "url": "img-b/n_150_8b88912b.jpg"
     },
     {
      "id": "nt_d0c85f3a",
      "url": "img-b/n_151_d0c85f3a.jpg"
     },
     {
      "id": "nt_cb23f0b1",
      "url": "img-b/n_152_cb23f0b1.jpg"
     }
    ]
   },
   {
    "id": "s_D6_8",
    "t": "20:30–21:45",
    "title": "京都 AVANTI（B1F GEO Mobile）＋ 晚餐 AEON MALL KYOTO",
    "mode": "購物",
    "dur": "1h15m",
    "detail": "Market Garden KOHYO AEON MALL KYOTO Store 晚餐與採買，隨後回 APA 飯店京都駅堀川通",
    "links": [
     {
      "url": "https://maps.app.goo.gl/oVm76Gx479JFpArr8",
      "title": "京都 AVANTI B1F GEO Mobile（Google 地圖）",
      "desc": "京都站八條口對面",
      "img": "",
      "site": "maps.app.goo.gl"
     },
     {
      "url": "https://maps.app.goo.gl/zqnvri3ZkSq4zZRk9",
      "title": "Market Garden KOHYO AEON MALL KYOTO（Google 地圖）",
      "desc": "生鮮熟食與晚餐",
      "img": "",
      "site": "maps.app.goo.gl"
     }
    ],
    "imgs": [
     {
      "id": "nt_8c7840a5",
      "url": "img-b/n_153_8c7840a5.jpg"
     },
     {
      "id": "nt_5f2b9395",
      "url": "img-b/n_154_5f2b9395.jpg"
     }
    ]
   },
   {
    "id": "s_D6_b1",
    "t": "21:30–22:15",
    "title": "備案：飯店附近 2nd STREET",
    "mode": "購物",
    "backup": 1,
    "dur": "45 分",
    "note": "體力還行再順路逛，先不強排",
    "links": [
     {
      "url": "https://maps.app.goo.gl/Ka92F66nP7vRc9Zd7",
      "title": "2nd STREET（Google 地圖）",
      "desc": "京都站飯店周邊二手選物店",
      "img": "",
      "site": "maps.app.goo.gl"
     }
    ],
    "imgs": [
     {
      "id": "nt_1c08e18a",
      "url": "img-b/n_155_1c08e18a.jpg"
     },
     {
      "id": "nt_03777888",
      "url": "img-b/n_156_03777888.jpg"
     }
    ]
   },
   {
    "id": "s_D6_b2",
    "t": "15:56–19:07",
    "title": "彈性備案：提早 1 小時從伊根返抵京都班次",
    "mode": "JR特急",
    "move": 1,
    "backup": 1,
    "dur": "3h11m",
    "detail": "若天候寒冷或想提早回京都吃晚餐：\n• 15:56–16:45 丹海巴士（伊根 → 天橋立站）\n• 16:53–17:32 丹後接力 4 號（天橋立 → 福知山）\n• 17:49–19:07 JR特急「城崎 20 號」（福知山 → JR 京都）",
    "note": "若改搭此組合，需於綠色窗口或機台更改回程指定席"
   }
  ]
 },
 {
  "id": "D7",
  "date": "01/27",
  "wd": "三",
  "theme": "琵琶湖鐵道巡禮：彥根城 → 長濱黑壁 → 雄琴溫泉 → 近江八幡",
  "stay": "近江八幡 Comfort Inn",
  "stops": [
   {
    "id": "s_D7_0",
    "t": "06:10–07:20",
    "title": "晨間泡湯、退房 → 步行至 JR 京都站",
    "mode": "溫泉",
    "dur": "1h10m",
    "detail": "06:10–06:50 溫泉｜07:10–07:20 步行至 JR 京都站",
    "imgs": [
     {
      "id": "nt_332e4877",
      "url": "img-c/n_157_332e4877.jpg"
     },
     {
      "id": "nt_6edac5e1",
      "url": "img-c/n_158_6edac5e1.jpg"
     },
     {
      "id": "nt_ab37b79e",
      "url": "img-c/n_159_ab37b79e.jpg"
     }
    ]
   },
   {
    "id": "s_D7_1",
    "t": "07:33–08:45",
    "title": "JR 琵琶湖線：京都 → 彥根 → 步行至彥根城",
    "mode": "JR電車",
    "move": 1,
    "dur": "1h12m",
    "detail": "JR 京都 07:33 → 08:24 JR 彥根（車站寄放行李）→ 08:30–08:45 步行至彥根城",
    "imgs": [
     {
      "id": "nt_55f0b0e6",
      "url": "img-c/n_160_55f0b0e6.jpg"
     }
    ],
    "note": "⚠️ 若 Pass 自 D2（01/22）起用，D7 起 5 日券已到期，今日起請改刷 ICOCA／Suica！彥根城天守閣須脫鞋爬約 60 度陡峭木梯，1 月地板極冰建議穿厚襪。"
   },
   {
    "id": "s_D7_2",
    "t": "08:50–10:40",
    "title": "國寶彥根城（08:50–09:50）→ 夢京橋城堡大道（09:50–10:40）",
    "mode": "參觀",
    "dur": "1h50m",
    "detail": "國寶彥根城＆玄宮園共通券 ¥1,000（若晚一班車可看 10:30 彥根貓登場）；夢京橋全長約 350 公尺，東側緊鄰「四番町廣場」",
    "links": [
     {
      "url": "https://maps.app.goo.gl/xyPS5r8HWu37bhCt7",
      "title": "夢京橋 キャッスルロード（Google 地圖）",
      "desc": "彥根城下町江戶風情老街",
      "img": "",
      "site": "maps.app.goo.gl"
     },
     {
      "url": "https://www.biwako-visitors.jp/spot/detail/913/",
      "title": "夢京橋城堡大道官方介紹",
      "desc": "滋賀琵琶湖觀光資訊",
      "img": "",
      "site": "biwako-visitors.jp"
     },
     {
      "url": "https://www.gltjp.com/zh-hant/directory/item/15833/",
      "title": "夢京橋城堡大道 繁中景點指南（好運日本行）",
      "desc": "交通、逛街與必吃推薦",
      "img": "",
      "site": "gltjp.com"
     },
     {
      "url": "https://www.bigfang.tw/blog/post/yumekyobashi-hikone",
      "title": "彥根 夢京橋城堡大道 散步食記（大方）",
      "desc": "老街實拍與順遊參考",
      "img": "",
      "site": "bigfang.tw"
     }
    ],
    "imgs": [
     {
      "id": "nt_96a7bc09",
      "url": "img-c/n_161_96a7bc09.jpg"
     },
     {
      "id": "nt_0ab067b4",
      "url": "img-c/n_162_0ab067b4.jpg"
     },
     {
      "id": "nt_1e2e37ff",
      "url": "img-c/n_163_1e2e37ff.jpg"
     },
     {
      "id": "nt_d8176256",
      "url": "img-c/n_164_d8176256.jpg"
     },
     {
      "id": "nt_53bd623b",
      "url": "img-c/n_165_53bd623b.jpg"
     },
     {
      "id": "nt_bab33683",
      "url": "img-c/n_166_bab33683.jpg"
     },
     {
      "id": "nt_0cb344d2",
      "url": "img-c/n_167_0cb344d2.jpg"
     },
     {
      "id": "nt_8fda4f73",
      "url": "img-c/n_168_8fda4f73.jpg"
     },
     {
      "id": "nt_2897b216",
      "url": "img-c/n_169_2897b216.jpg"
     },
     {
      "id": "nt_d3d679d9",
      "url": "img-c/n_170_d3d679d9.jpg"
     },
     {
      "id": "nt_87fe8ec2",
      "url": "img-c/n_171_87fe8ec2.jpg"
     },
     {
      "id": "nt_0ea61498",
      "url": "img-c/n_172_0ea61498.jpg"
     },
     {
      "id": "nt_b6d84503",
      "url": "img-c/n_173_b6d84503.jpg"
     }
    ]
   },
   {
    "id": "s_D7_3",
    "t": "10:50–11:15",
    "title": "JR 琵琶湖線：彥根 → 長濱 → 步行至餐廳",
    "mode": "JR電車",
    "move": 1,
    "dur": "25 分",
    "detail": "JR 彥根 10:50 → 11:10 JR 長濱 → 步行 5 分鐘至せんなり亭 橙",
    "imgs": [
     {
      "id": "nt_c858cc9f",
      "url": "img-c/n_174_c858cc9f.jpg"
     },
     {
      "id": "nt_667308d8",
      "url": "img-c/n_175_667308d8.jpg"
     },
     {
      "id": "nt_56ad12a7",
      "url": "img-c/n_176_56ad12a7.jpg"
     }
    ]
   },
   {
    "id": "s_D7_4",
    "t": "11:30–12:10",
    "title": "午餐：近江肉料理 せんなり亭 橙",
    "mode": "用餐",
    "dur": "40 分",
    "detail": "品嚐滋賀名產「近江牛」料理",
    "links": [
     {
      "url": "https://maps.app.goo.gl/gzpFcWbu4CJxnUMH7",
      "title": "近江肉料理 せんなり亭 橙（Google 地圖）",
      "desc": "長濱人氣近江牛餐廳",
      "img": "",
      "site": "maps.app.goo.gl"
     },
     {
      "url": "https://www.sennaritei.jp/site/daidai/",
      "title": "せんなり亭 橙 官網",
      "desc": "菜單與營業資訊",
      "img": "",
      "site": "sennaritei.jp"
     }
    ],
    "imgs": [
     {
      "id": "nt_f0cc4b94",
      "url": "img-c/n_177_f0cc4b94.jpg"
     },
     {
      "id": "nt_f9ecd605",
      "url": "img-c/n_178_f9ecd605.jpg"
     },
     {
      "id": "nt_f1225784",
      "url": "img-c/n_179_f1225784.jpg"
     },
     {
      "id": "nt_01a21823",
      "url": "img-c/n_180_01a21823.jpg"
     },
     {
      "id": "nt_e93a6d40",
      "url": "img-c/n_181_e93a6d40.jpg"
     },
     {
      "id": "nt_5b279d3a",
      "url": "img-c/n_182_5b279d3a.jpg"
     },
     {
      "id": "nt_d6de104a",
      "url": "img-c/n_183_d6de104a.jpg"
     },
     {
      "id": "nt_d175bd18",
      "url": "img-c/n_184_d175bd18.jpg"
     },
     {
      "id": "nt_9704ccae",
      "url": "img-c/n_185_9704ccae.jpg"
     },
     {
      "id": "nt_d5f4fe41",
      "url": "img-c/n_186_d5f4fe41.jpg"
     },
     {
      "id": "nt_c9f248dc",
      "url": "img-c/n_187_c9f248dc.jpg"
     }
    ]
   },
   {
    "id": "s_D7_5",
    "t": "12:10–13:00",
    "title": "長濱黑壁廣場散策",
    "mode": "步行",
    "dur": "50 分",
    "detail": "黑壁一號館（黑壁玻璃館，10:00–17:00 免費入館）、黑壁五號館（在地特產與甜點）、黑壁音樂盒館（免費入館）",
    "links": [
     {
      "url": "https://www.kurokabe.co.jp/",
      "title": "黑壁廣場 Kurokabe Square 官網",
      "desc": "玻璃工藝與歷史老街",
      "img": "",
      "site": "kurokabe.co.jp"
     }
    ],
    "imgs": [
     {
      "id": "nt_575b6146",
      "url": "img-c/n_188_575b6146.jpg"
     },
     {
      "id": "nt_d808ce5c",
      "url": "img-c/n_189_d808ce5c.jpg"
     }
    ]
   },
   {
    "id": "s_D7_6",
    "t": "13:11–14:45",
    "title": "繞琵琶湖北岸：長濱 → 近江塩津 → 堅田 → 雄琴溫泉",
    "mode": "JR電車",
    "move": 1,
    "dur": "1h34m",
    "detail": "JR 長浜 13:11 → 13:34 近江塩津（黃金 3 分鐘轉乘）13:37 → 14:38 堅田 14:42 → 14:45 JR おごと温泉",
    "note": "近江塩津轉車時間僅 3 分鐘，請提前移往車門準備換月台\n⚠️ 1 月琵琶湖西岸（湖西線）偶因強風延誤或停駛，出發前先查 JR 西日本運行情報。",
    "imgs": [
     {
      "id": "nt_c0d332ae",
      "url": "img-c/n_190_c0d332ae.jpg"
     },
     {
      "id": "nt_b4a01f1b",
      "url": "img-c/n_191_b4a01f1b.jpg"
     },
     {
      "id": "nt_3a8abc7c",
      "url": "img-c/n_192_3a8abc7c.jpg"
     }
    ]
   },
   {
    "id": "s_D7_7",
    "t": "15:10–18:15",
    "title": "雄琴溫泉渡假村 Agaryanse（あがりゃんせ）",
    "mode": "溫泉",
    "dur": "約 3 小時",
    "detail": "琵琶湖畔大型日歸溫泉與岩盤浴（從雄琴溫泉站搭免費接駁車前往）",
    "note": "⚠️ 若搭 18:27 JR 回程，請最晚 18:05 前搭免費接駁車回雄琴溫泉站（原筆記寫到 18:55，建議出發前確認接駁時刻）",
    "links": [
     {
      "url": "https://www.agaryanse.co.jp/",
      "title": "スパリゾート雄琴 あがりゃんせ 官網",
      "desc": "接駁車時刻與入館資訊",
      "img": "",
      "site": "agaryanse.co.jp"
     }
    ],
    "imgs": [
     {
      "id": "nt_362542e3",
      "url": "img-c/n_193_362542e3.jpg"
     }
    ]
   },
   {
    "id": "s_D7_8",
    "t": "18:27–19:25",
    "title": "JR 湖西線→琵琶湖線：雄琴溫泉 → 山科 → 野洲 → 近江八幡",
    "mode": "JR電車",
    "move": 1,
    "dur": "58 分",
    "detail": "おごと温泉 18:27 → 18:41 山科 18:51 → 19:16 野洲 19:17 → 19:25 JR 近江八幡 → 步行至 Comfort Inn Check-in",
    "imgs": [
     {
      "id": "nt_05e09ba5",
      "url": "img-c/n_194_05e09ba5.jpg"
     },
     {
      "id": "nt_65ca434f",
      "url": "img-c/n_195_65ca434f.jpg"
     },
     {
      "id": "nt_6a0f2fa6",
      "url": "img-c/n_196_6a0f2fa6.jpg"
     }
    ]
   },
   {
    "id": "s_D7_9",
    "t": "19:45–21:15",
    "title": "晚餐＆採買：AEON 近江八幡店 1F 食品賣場",
    "mode": "購物",
    "dur": "1.5 小時",
    "detail": "營業至 22:00；熟食生鮮晚間折扣參考：19:00–20:00 約 7–8 折，20:30–21:15 常見半額（5 折）！",
    "links": [
     {
      "url": "https://takamap.hatenablog.jp/entry/2025/05/03/175524",
      "title": "AEON 晚間熟食折扣時段參考文章",
      "desc": "日本超市貼標時段經驗分享",
      "img": "",
      "site": "takamap.hatenablog.jp"
     }
    ]
   },
   {
    "id": "s_D7_b1",
    "t": "08:21–20:55",
    "title": "彈性備案：晚 1 小時出發看 10:30 彥根貓表演時間軸",
    "mode": "JR電車",
    "backup": 1,
    "dur": "全日替代班次",
    "detail": "若前一天天橋立較累想多睡 1 小時：\n• 08:21–09:11 JR 京都（新快速往米原）→ JR 彥根\n• 09:15–11:25 國寶彥根城＆玄宮園（共通券 ¥1,000，看 10:30 彥根貓表演）\n• 11:48–12:10 彥根 → 長濱\n• 12:15–14:00 黑壁廣場（午餐備案：鳥喜多親子丼）\n• 14:11–14:34 長濱 → 近江塩津（黃金 3 分鐘轉乘）14:37 → 15:18 堅田 15:25 → 15:31 雄琴溫泉\n• 16:10 免費接駁車 → 16:15–19:45 雄琴 Agaryanse → 19:55 接駁車回站\n• 20:08–20:55 雄琴溫泉 → 山科 → 近江八幡"
   }
  ]
 },
 {
  "id": "D8",
  "date": "01/28",
  "wd": "四",
  "theme": "近江八幡（La Collina・八幡堀）→ 大阪難波古著巡禮 → 天王寺",
  "stay": "VIA INN 阿倍野天王寺",
  "stops": [
   {
    "id": "s_D8_0",
    "t": "06:30–08:15",
    "title": "Comfort Inn 近江八幡 飯店早餐＆退房",
    "mode": "用餐",
    "dur": "1.5 小時",
    "detail": "免費早餐 06:00–09:00，享用早餐並整理寄放行李",
    "imgs": [
     {
      "id": "nt_557f84c0",
      "url": "img-c/n_197_557f84c0.jpg"
     }
    ]
   },
   {
    "id": "s_D8_0b",
    "t": "08:25–10:45",
    "title": "La Collina 近江八幡（草屋根甜點）→ 八幡堀めぐり",
    "mode": "巴士",
    "dur": "2h20m",
    "detail": "08:25–08:34 湖國巴士長命寺線（近江八幡→北之庄 La Collina）｜09:00–10:30 ラコリーナ近江八幡｜10:30–10:45 步行至八幡堀めぐり",
    "imgs": [
     {
      "id": "nt_c22bc158",
      "url": "img-c/n_198_c22bc158.jpg"
     },
     {
      "id": "nt_6462752e",
      "url": "img-c/n_199_6462752e.jpg"
     },
     {
      "id": "nt_96bf5e54",
      "url": "img-c/n_200_96bf5e54.jpg"
     },
     {
      "id": "nt_d6343542",
      "url": "img-c/n_201_d6343542.jpg"
     }
    ],
    "note": "⚠️ 08:34 抵達時 La Collina 尚未開門（09:00 營業），可先在草屋根庭園拍照等開門搶第一批現烤年輪蛋糕；離開前先看好湖國巴士回站班次。"
   },
   {
    "id": "s_D8_1",
    "t": "11:00–12:35",
    "title": "JR 近江八幡 → JR 天王寺（移動與寄放行李）",
    "mode": "JR電車",
    "move": 1,
    "dur": "約 1h20m",
    "detail": "近江八幡搭 JR 新快速往大阪轉大阪環狀線至 JR 天王寺，先至 VIA INN 阿倍野天王寺寄放行李",
    "note": "待出發前確認 JR 近江八幡往大阪／天王寺確切班次，可點右上角「✏️ 編輯」填入"
   },
   {
    "id": "s_D8_2",
    "t": "12:44–12:50",
    "title": "JR 大和路線：JR 天王寺 → JR 難波",
    "mode": "JR電車",
    "move": 1,
    "dur": "6 分",
    "detail": "直達 JR 難波站，開始市區午餐與購物",
    "imgs": [
     {
      "id": "nt_2769c8df",
      "url": "img-c/n_202_2769c8df.jpg"
     }
    ]
   },
   {
    "id": "s_D8_3",
    "t": "13:00–14:00",
    "title": "午餐：一蘭拉麵 難波御堂筋店",
    "mode": "用餐",
    "dur": "1 小時",
    "detail": "位於難波御堂筋商圈",
    "imgs": [
     {
      "id": "nt_b28b3529",
      "url": "img-c/n_211_b28b3529.jpg"
     }
    ]
   },
   {
    "id": "s_D8_4",
    "t": "14:00–19:00",
    "title": "難波・心齋橋・美國村 二手古著商店吃到飽",
    "mode": "購物",
    "dur": "約 5 小時",
    "detail": "清單：Kindal、KINJI、Thank You Mart（サンキューマート）、WEGO 等二手與古著選物店",
    "imgs": [
     {
      "id": "nt_565eab6a",
      "url": "img-c/n_203_565eab6a.jpg"
     },
     {
      "id": "nt_2e4ac3b9",
      "url": "img-c/n_204_2e4ac3b9.jpg"
     },
     {
      "id": "nt_a861026e",
      "url": "img-c/n_205_a861026e.jpg"
     },
     {
      "id": "nt_42770e2d",
      "url": "img-c/n_206_42770e2d.jpg"
     },
     {
      "id": "nt_0faeced0",
      "url": "img-c/n_207_0faeced0.jpg"
     }
    ]
   },
   {
    "id": "s_D8_5",
    "t": "19:00–20:45",
    "title": "晚餐：難波／道頓堀周邊（待決定）",
    "mode": "用餐",
    "dur": "1h45m",
    "detail": "可依當日體力於難波或回天王寺阿倍野周邊用餐"
   },
   {
    "id": "s_D8_6",
    "t": "21:01–21:15",
    "title": "JR 難波 → JR 天王寺 → VIA INN 阿倍野天王寺",
    "mode": "JR電車",
    "move": 1,
    "dur": "14 分",
    "detail": "JR 難波 21:01 → 21:08 JR 天王寺 → 步行 3 分回飯店整理最後行李（準備隔日早班搭車往機場）",
    "imgs": [
     {
      "id": "nt_f6f0d257",
      "url": "img-c/n_208_f6f0d257.jpg"
     },
     {
      "id": "nt_8178df28",
      "url": "img-c/n_209_8178df28.jpg"
     },
     {
      "id": "nt_44224b7a",
      "url": "img-c/n_210_44224b7a.jpg"
     },
     {
      "id": "nt_bfc634e1",
      "url": "img-c/n_212_bfc634e1.jpg"
     }
    ]
   },
   {
    "id": "s_D8_b1",
    "t": "16:50–18:30",
    "title": "備案：JR 新今宮 → 通天閣・新世界",
    "mode": "步行",
    "backup": 1,
    "dur": "1h40m",
    "detail": "JR 新今宮 16:50–17:00 步行至通天閣、新世界吃串炸與拍夜景",
    "imgs": [
     {
      "id": "nt_f809e699",
      "url": "img-c/n_213_f809e699.jpg"
     },
     {
      "id": "nt_101e0078",
      "url": "img-c/n_214_101e0078.jpg"
     }
    ]
   }
  ]
 },
 {
  "id": "D9",
  "date": "01/29",
  "wd": "五",
  "theme": "天王寺直達關西機場 → 平安返台",
  "stay": "—（回台）",
  "stops": [
   {
    "id": "s_D9_0",
    "t": "05:00–07:15",
    "title": "起床整理行李、退房 → 步行至 JR 天王寺站",
    "mode": "步行",
    "dur": "2h15m",
    "detail": "檢查護照、免稅液體超過 100ml 須放托運、行動電源與鋰電池務必隨身攜帶"
   },
   {
    "id": "s_D9_1",
    "t": "07:29–08:17",
    "title": "JR 天王寺 → JR 關西空港（關空快速／HARUKA）",
    "mode": "JR特急",
    "move": 1,
    "dur": "48 分",
    "detail": "JR 天王寺 07:29 発 → 08:17 JR 関西空港（距離起飛約 3 小時 13 分，時間非常充裕）",
    "imgs": [
     {
      "id": "nt_e69048aa",
      "url": "img-c/n_215_e69048aa.jpg"
     },
     {
      "id": "nt_1736cf28",
      "url": "img-c/n_216_1736cf28.jpg"
     },
     {
      "id": "nt_fe48939f",
      "url": "img-c/n_217_fe48939f.jpg"
     }
    ],
    "note": "⚠️ 超重要踩雷點：搭「JR 關空快速」務必坐「前 4 節車廂（1–4 號車）」！後 4 節（5–8 號車）會在日根野拆開改往和歌山；搭 HARUKA 則全車直達機場（須另購特急券）。"
   },
   {
    "id": "s_D9_2",
    "t": "08:30–11:30",
    "title": "關西機場 T1 報到、托運、安檢、免稅補貨與出境",
    "mode": "參觀",
    "dur": "3 小時",
    "detail": "1. 虎航櫃檯報到托運（現場看行李過 X 光再離開）\n2. 隨身安檢（行動電源隨身）\n3. 海關確認\n4. 出境審查：台灣晶片護照直接走人臉辨識自動通關，完全不需開啟 VJW"
   },
   {
    "id": "s_D9_3",
    "t": "11:30–13:50",
    "title": "台灣虎航 IT 211 關西機場 T1 → 桃園 T1",
    "mode": "飛機",
    "move": 1,
    "dur": "3h20m",
    "detail": "KIX 關西國際機場第一航廈 11:30 起飛 → TPE 桃園國際機場第一航廈 13:50 抵達",
    "note": "航班編號已依虎航訂位確認為 IT 211（更正原筆記誤植 IT221）"
   },
   {
    "id": "s_D9_4",
    "t": "14:30–17:55",
    "title": "桃園機場 → 返回彰化溫暖的家",
    "mode": "JR電車",
    "move": 1,
    "dur": "約 3h25m",
    "detail": "入境領行李後搭車返回彰化，預計 17:55 返抵"
   }
  ]
 }
];

// === NOTION_GALLERY ===
const SEED_EXP=[
 {"id":"exp_f1","date":"行前","item":"台灣虎航去程機票（IT 212，含稅）","cat":"交通","amt":24198,"cur":"TWD","payer":"共同"},
 {"id":"exp_f2","date":"行前","item":"台灣虎航回程機票（IT 211，含稅）","cat":"交通","amt":12168,"cur":"TWD","payer":"共同"},
 {"id":"exp_jr","date":"行前","item":"JR 關西廣域周遊券（JR PASS）","cat":"交通","amt":10779,"cur":"TWD","payer":"共同"},
 {"id":"exp_d1m","date":"01/21","item":"麥當勞","cat":"餐飲","amt":3270,"cur":"JPY","payer":"共同"},
 {"id":"exp_d2l","date":"01/22","item":"早餐 Lawson","cat":"餐飲","amt":1082,"cur":"JPY","payer":"共同"},
 {"id":"exp_d2s","date":"01/22","item":"早餐 7-11","cat":"餐飲","amt":1388,"cur":"JPY","payer":"共同"},
 {"id":"exp_d9t","date":"01/29","item":"桃園機場 → 彰化火車站","cat":"交通","amt":600,"cur":"TWD","payer":"共同"}
];
const JR_GALLERY=[{"src": "img-a/n_005_4941ca55.jpg", "cap": "關西機場 JR 綠色窗口／售票機位置"}, {"src": "img-a/n_006_7de34c84.jpg", "cap": "JR 關西廣域周遊券使用範圍路線圖"}, {"src": "img-a/n_007_ff21cd75.jpg", "cap": "關西廣域鐵道路線對照圖"}, {"src": "img-c/n_218_4ccdd161.jpg", "cap": "JR 關西廣域周遊券可搭在來線特急一覽"}];
