
/* ===================================================================== */
// config.js／Supabase SDK 改成「動態載入＋逾時保護」，不用靜態 <script src>。
// 靜態 script 標籤會擋住 HTML 解析：只要 CDN 慢一點（或某些地區/網路連不穩），
// 整頁（包含下面的優惠卡片）都要等它載完才畫得出來，LCP 就會被拖到好幾秒甚至
// 更久。改成這樣之後，畫面用內建種子資料立刻畫出來，完全不等網路；
// Supabase 端則背景非同步接上，最多等 5 秒，逾時就直接視為離線模式繼續運作。
const SEED = {"meta":{"version":"4.0","lastBuild":"2026-08-04","note":"優惠內容以各品牌官方公告為準。本資料由公開懶人包與品牌官網彙整，欄位 verified 標示是否經人工複查。"},"offers":[{"brand":"麥當勞","category":"速食","offer":"生日券三選一（隨機發送）：10塊麥克雞塊+中飲$110／大麥克或勁辣雞腿堡+小薯$85／大麥克或勁辣雞腿堡+中飲$79","membership":"麥當勞 APP 會員","advanceDays":30,"advanceNote":"建議生日前一個月完成註冊，生日月才會發券","window":"當月","conditions":"每券限兌換一次","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["全台"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"app","membershipCost":"free","freeTier":"discount","timing":"當月","valueTwd":60,"groupName":"","transferable":"unknown"},{"brand":"摩斯漢堡","category":"速食","offer":"冰紅茶(L)買一送一$40／指定早餐漢堡3選1套餐$99／摩斯咖啡6折$36／超級大麥燒肉珍珠堡套餐$135","membership":"摩斯 APP 會員","advanceDays":3,"advanceNote":"新會員需於生日前 3 天完成註冊，優惠券於生日前一天發送","window":"當月","conditions":"無低消","validity":"生日當日起 60 天內","verified":true,"lastChecked":"2026-08-04","regions":["全台"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"app","membershipCost":"free","freeTier":"bogo","timing":"當月","valueTwd":40,"groupName":"","transferable":"unknown"},{"brand":"肯德基","category":"速食","offer":"PK雙饗卡會員生日禮：肯德基 $50 折價券","membership":"雙饗卡 APP 會員","advanceDays":30,"advanceNote":"建議提前一個月加入，部分用戶回報券面額有分眾差異（$40/$50）","window":"當月","conditions":"低消 $79；部分門市不適用（必勝客南港/信陽、肯德基桃園台茂/新竹湖口/內湖金龍/屏東潮州）","validity":"生日當日起 60 天內","verified":true,"lastChecked":"2026-08-04","regions":["全台"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"app","membershipCost":"free","freeTier":"discount","timing":"當月","valueTwd":50,"groupName":"","transferable":"unknown"},{"brand":"必勝客","category":"速食","offer":"PK雙饗卡會員生日禮：必勝客 $50 折價券","membership":"雙饗卡 APP 會員","advanceDays":30,"advanceNote":"建議提前一個月加入，部分用戶回報券面額有分眾差異（$40/$50）","window":"當月","conditions":"低消 $79；部分門市不適用（必勝客南港/信陽、肯德基桃園台茂/新竹湖口/內湖金龍/屏東潮州）","validity":"生日當日起 60 天內","verified":true,"lastChecked":"2026-08-04","regions":["全台"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"app","membershipCost":"free","freeTier":"discount","timing":"當月","valueTwd":50,"groupName":"","transferable":"unknown"},{"brand":"三商巧福","category":"速食","offer":"買「原汁牛肉麵＋燙青菜＋杯裝飲料」送原汁牛肉麵一份","membership":"三商i美食 APP 會員","advanceDays":30,"advanceNote":"需提前加入 APP 並完成會員註冊","window":"當月","conditions":"依各品牌指定套餐組合","validity":"生日該月份至隔月月底","verified":true,"lastChecked":"2026-08-04","regions":["全台"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"app","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":140,"groupName":"三商集團","transferable":"unknown"},{"brand":"巧福PLUS","category":"速食","offer":"買「紅燒牛肉麵＋時蔬肉燥＋經典紅茶」送紅燒牛肉麵一份","membership":"三商i美食 APP 會員","advanceDays":30,"advanceNote":"需提前加入 APP 並完成會員註冊","window":"當月","conditions":"依各品牌指定套餐組合","validity":"生日該月份至隔月月底","verified":true,"lastChecked":"2026-08-04","regions":["台北市","新北市"],"regionNote":"三商巧福升級版新品牌，目前全台僅2家門市","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"app","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":160,"groupName":"三商集團","transferable":"unknown"},{"brand":"鮮五丼","category":"速食","offer":"買「招牌牛丼＋蒜香時蔬＋杯裝飲料」送招牌牛丼一份","membership":"三商i美食 APP 會員","advanceDays":30,"advanceNote":"需提前加入 APP 並完成會員註冊","window":"當月","conditions":"依各品牌指定套餐組合","validity":"生日該月份至隔月月底","verified":true,"lastChecked":"2026-08-04","regions":["台北市","高雄市"],"regionNote":"主要開在北部，南部只有高雄鳳山一家分店","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"app","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":130,"groupName":"三商集團","transferable":"unknown"},{"brand":"品川蘭","category":"速食","offer":"雪花牛肉麵買一送一","membership":"三商i美食 APP 會員","advanceDays":30,"advanceNote":"需提前加入 APP 並完成會員註冊","window":"當月","conditions":"依各品牌指定套餐組合","validity":"生日該月份至隔月月底","verified":true,"lastChecked":"2026-08-04","regions":["台北市","新北市","桃園市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"app","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":200,"groupName":"三商集團","transferable":"unknown"},{"brand":"福勝亭","category":"速食","offer":"炸雞柳定食買一送一","membership":"三商i美食 APP 會員","advanceDays":30,"advanceNote":"需提前加入 APP 並完成會員註冊","window":"當月","conditions":"依各品牌指定套餐組合","validity":"生日該月份至隔月月底","verified":true,"lastChecked":"2026-08-04","regions":["基隆市","台北市","新北市","桃園市","新竹市","新竹縣","台中市","南投縣","雲林縣","嘉義市","台南市","高雄市","屏東縣","宜蘭縣"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"app","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":220,"groupName":"三商集團","transferable":"unknown"},{"brand":"三商炸雞","category":"速食","offer":"買唐揚雞腿送原味胡椒脆雞塊","membership":"三商i美食 APP 會員","advanceDays":30,"advanceNote":"需提前加入 APP 並完成會員註冊","window":"當月","conditions":"依各品牌指定套餐組合","validity":"生日該月份至隔月月底","verified":true,"lastChecked":"2026-08-04","regions":["全台"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"app","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":60,"groupName":"三商集團","transferable":"unknown"},{"brand":"拿坡里","category":"速食","offer":"重乳酪蛋糕外帶 $250","membership":"三商i美食 APP 會員","advanceDays":30,"advanceNote":"需提前加入 APP 並完成會員註冊","window":"當月","conditions":"依各品牌指定套餐組合","validity":"生日該月份至隔月月底","verified":true,"lastChecked":"2026-08-04","regions":["全台"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"app","membershipCost":"free","freeTier":"discount","timing":"當月","valueTwd":100,"groupName":"三商集團","transferable":"unknown"},{"brand":"德克士","category":"速食","offer":"炸雞桶 5 折優惠券 2 張（5 塊雞原味/辣味，$188，原價 $375）","membership":"Ocard APP 會員","advanceDays":7,"advanceNote":"須於生日當月前七個工作日完成加入綁定","window":"當月","conditions":"—","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["全台"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"discount","timing":"當月","valueTwd":187,"groupName":"","transferable":"unknown"},{"brand":"Popeyes","category":"速食","offer":"生日禮「私房秘製比司吉」；新會員另可領「香炸布朗尼」","membership":"Ocard APP 會員","advanceDays":30,"advanceNote":"建議提前入會，新客券注意使用期限","window":"當月","conditions":"—","validity":"依券面標示","verified":true,"lastChecked":"2026-08-04","regions":["台北市"],"regionNote":"2024年才引進台灣，目前僅台北市有分店，尚未拓展至台中、台南、高雄","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_no_min","timing":"當月","valueTwd":45,"groupName":"","transferable":"unknown"},{"brand":"樂漢堡","category":"速食","offer":"幾歲送幾塊卡滋炸雞","membership":"無需會員，需預約","advanceDays":null,"advanceNote":"須提前預約，4 人同行","window":"當月","conditions":"每人低消 NT$350；國小以下兒童不列入 4 人計算。限板橋、新莊、台北大安、高雄三多店","validity":"—","verified":true,"lastChecked":"2026-08-04","regions":["新北市","台北市","高雄市"],"regionNote":"限板橋店、新莊店、台北大安店、高雄三多店","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"none","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":300,"groupName":"","transferable":"unknown"},{"brand":"丸亀製麵","category":"速食","offer":"買炸物即享中碗豆皮烏龍麵買 1 碗送 1 碗（素食可換中碗素湯烏龍麵 $74 買一送一）","membership":"Ocard APP 會員","advanceDays":30,"advanceNote":"建議提前一個月入會","window":"當月","conditions":"需出示身分證明、需先買炸物","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["全台"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":74,"groupName":"","transferable":"unknown"},{"brand":"爭鮮","category":"速食","offer":"生日當月送鮭魚三味","membership":"Ocard APP 會員","advanceDays":30,"advanceNote":"需先加入爭鮮 APP 成為會員","window":"當月","conditions":"不限消費金額，僅限內用/外帶，不適用外送平台","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["全台"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":60,"groupName":"爭鮮集團","transferable":"unknown"},{"brand":"爭鮮PLUS","category":"速食","offer":"生日當月送香酥鮭魚邊鰭","membership":"Ocard APP 會員","advanceDays":30,"advanceNote":"需先加入爭鮮 APP 成為會員","window":"當月","conditions":"不限消費金額，僅限內用/外帶，不適用外送平台","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["全台"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":60,"groupName":"爭鮮集團","transferable":"unknown"},{"brand":"爭鮮gogo","category":"速食","offer":"生日當月送多多君","membership":"Ocard APP 會員","advanceDays":30,"advanceNote":"需先加入爭鮮 APP 成為會員","window":"當月","conditions":"不限消費金額，僅限內用/外帶，不適用外送平台","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["全台"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":40,"groupName":"爭鮮集團","transferable":"unknown"},{"brand":"定食8","category":"速食","offer":"生日當月送黃金脆薯","membership":"Ocard APP 會員","advanceDays":30,"advanceNote":"需先加入爭鮮 APP 成為會員","window":"當月","conditions":"不限消費金額，僅限內用/外帶，不適用外送平台","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["全台"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":50,"groupName":"爭鮮集團","transferable":"unknown"},{"brand":"MAGIC TOUCH","category":"速食","offer":"生日當月送海洋茶碗蒸","membership":"Ocard APP 會員","advanceDays":30,"advanceNote":"需先加入爭鮮 APP 成為會員","window":"當月","conditions":"不限消費金額，僅限內用/外帶，不適用外送平台","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["台北市","新北市","桃園市","新竹市","新竹縣","台中市","彰化縣","嘉義市","台南市","高雄市","屏東縣"],"regionNote":"爭鮮集團旗下品牌","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":60,"groupName":"爭鮮集團","transferable":"unknown"},{"brand":"31冰淇淋 Baskin-Robbins","category":"速食","offer":"免費標準單球兌換券 1 張，口味任選","membership":"Ocard APP 會員","advanceDays":30,"advanceNote":"建議生日前一個月完成註冊","window":"當月","conditions":"須現場出示會員條碼核銷，恕不接受截圖；須出示含照片之有效身分證件核對生日","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["全台"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_no_min","timing":"當月","valueTwd":95,"groupName":"","transferable":"unknown"},{"brand":"原燒","category":"餐廳","offer":"生日當天憑券內用消費 1 客多人套餐（雙人／三人）85 折；非生日當天贈「松阪豬玫瑰花」乙份","membership":"瘋美食 APP 會員","advanceDays":0,"advanceNote":"生日月前一個月月底自動派券至「我的票匣」；當月新註冊會員即時發送","window":"當月＋當日","conditions":"需憑券、原價 10% 服務費另計、每桌每次限兌換乙張","validity":"派券日至生日當月月底","verified":true,"lastChecked":"2026-08-04","regions":["全台"],"regionNote":"","validityType":"fixed","validFrom":"2026-07-25","validUntil":"2026-08-31","sources":[{"url":"https://wowfms.com/content/202607birthdaygift","title":"王品瘋美食 8月壽星專屬生日禮","tier":1,"tierLabel":"品牌官方","checked":"2026-08-04"},{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"app","membershipCost":"free","freeTier":"discount","timing":"當月＋當日","valueTwd":200,"groupName":"王品集團","transferable":"unknown"},{"brand":"王品牛排","category":"餐廳","offer":"憑券（內用／外帶）消費單客個人饗宴套餐 9 折","membership":"瘋美食 APP 會員","advanceDays":0,"advanceNote":"生日月前一個月月底自動派券至「我的票匣」；當月新註冊會員即時發送","window":"當月＋當日","conditions":"需憑券、原價 10% 服務費另計、每桌每次限兌換乙張","validity":"派券日至生日當月月底","verified":true,"lastChecked":"2026-08-04","regions":["全台"],"regionNote":"","validityType":"fixed","validFrom":"2026-07-25","validUntil":"2026-08-31","sources":[{"url":"https://wowfms.com/content/202607birthdaygift","title":"王品瘋美食 8月壽星專屬生日禮","tier":1,"tierLabel":"品牌官方","checked":"2026-08-04"},{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"app","membershipCost":"free","freeTier":"discount","timing":"當月＋當日","valueTwd":150,"groupName":"王品集團","transferable":"unknown"},{"brand":"藝奇","category":"餐廳","offer":"憑券內用消費享單客套餐 9 折（主餐升級加價亦適用）","membership":"瘋美食 APP 會員","advanceDays":0,"advanceNote":"生日月前一個月月底自動派券至「我的票匣」；當月新註冊會員即時發送","window":"當月＋當日","conditions":"需憑券、原價 10% 服務費另計、每桌每次限兌換乙張","validity":"派券日至生日當月月底","verified":true,"lastChecked":"2026-08-04","regions":["全台"],"regionNote":"","validityType":"fixed","validFrom":"2026-07-25","validUntil":"2026-08-31","sources":[{"url":"https://wowfms.com/content/202607birthdaygift","title":"王品瘋美食 8月壽星專屬生日禮","tier":1,"tierLabel":"品牌官方","checked":"2026-08-04"},{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"app","membershipCost":"free","freeTier":"discount","timing":"當月＋當日","valueTwd":100,"groupName":"王品集團","transferable":"unknown"},{"brand":"夏慕尼","category":"餐廳","offer":"憑券內用消費單客套餐 88 折","membership":"瘋美食 APP 會員","advanceDays":0,"advanceNote":"生日月前一個月月底自動派券至「我的票匣」；當月新註冊會員即時發送","window":"當月＋當日","conditions":"需憑券、原價 10% 服務費另計、每桌每次限兌換乙張","validity":"派券日至生日當月月底","verified":true,"lastChecked":"2026-08-04","regions":["台北市","新北市","桃園市","新竹市","台中市","台南市","高雄市"],"regionNote":"王品集團旗下，全台14家分店","validityType":"fixed","validFrom":"2026-07-25","validUntil":"2026-08-31","sources":[{"url":"https://wowfms.com/content/202607birthdaygift","title":"王品瘋美食 8月壽星專屬生日禮","tier":1,"tierLabel":"品牌官方","checked":"2026-08-04"},{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"app","membershipCost":"free","freeTier":"discount","timing":"當月＋當日","valueTwd":170,"groupName":"王品集團","transferable":"unknown"},{"brand":"西堤","category":"餐廳","offer":"憑券內用消費獨享單客經典套餐 9 折","membership":"瘋美食 APP 會員","advanceDays":0,"advanceNote":"生日月前一個月月底自動派券至「我的票匣」；當月新註冊會員即時發送","window":"當月＋當日","conditions":"需憑券、原價 10% 服務費另計、每桌每次限兌換乙張","validity":"派券日至生日當月月底","verified":true,"lastChecked":"2026-08-04","regions":["全台"],"regionNote":"","validityType":"fixed","validFrom":"2026-07-25","validUntil":"2026-08-31","sources":[{"url":"https://wowfms.com/content/202607birthdaygift","title":"王品瘋美食 8月壽星專屬生日禮","tier":1,"tierLabel":"品牌官方","checked":"2026-08-04"},{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"app","membershipCost":"free","freeTier":"discount","timing":"當月＋當日","valueTwd":70,"groupName":"王品集團","transferable":"unknown"},{"brand":"陶板屋","category":"餐廳","offer":"憑券內用消費享單客和風洋食套餐 9 折（主餐升級亦適用）","membership":"瘋美食 APP 會員","advanceDays":0,"advanceNote":"生日月前一個月月底自動派券至「我的票匣」；當月新註冊會員即時發送","window":"當月＋當日","conditions":"需憑券、原價 10% 服務費另計、每桌每次限兌換乙張","validity":"派券日至生日當月月底","verified":true,"lastChecked":"2026-08-04","regions":["全台"],"regionNote":"","validityType":"fixed","validFrom":"2026-07-25","validUntil":"2026-08-31","sources":[{"url":"https://wowfms.com/content/202607birthdaygift","title":"王品瘋美食 8月壽星專屬生日禮","tier":1,"tierLabel":"品牌官方","checked":"2026-08-04"},{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"app","membershipCost":"free","freeTier":"discount","timing":"當月＋當日","valueTwd":70,"groupName":"王品集團","transferable":"unknown"},{"brand":"品田牧場","category":"餐廳","offer":"憑券內用消費享任一套餐 88 折","membership":"瘋美食 APP 會員","advanceDays":0,"advanceNote":"生日月前一個月月底自動派券至「我的票匣」；當月新註冊會員即時發送","window":"當月＋當日","conditions":"需憑券、原價 10% 服務費另計、每桌每次限兌換乙張","validity":"派券日至生日當月月底","verified":true,"lastChecked":"2026-08-04","regions":["台北市","新北市","桃園市","新竹市","新竹縣","苗栗縣","台中市","彰化縣","雲林縣","嘉義市","台南市","高雄市","屏東縣","宜蘭縣","台東縣"],"regionNote":"","validityType":"fixed","validFrom":"2026-07-25","validUntil":"2026-08-31","sources":[{"url":"https://wowfms.com/content/202607birthdaygift","title":"王品瘋美食 8月壽星專屬生日禮","tier":1,"tierLabel":"品牌官方","checked":"2026-08-04"},{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"app","membershipCost":"free","freeTier":"discount","timing":"當月＋當日","valueTwd":50,"groupName":"王品集團","transferable":"unknown"},{"brand":"莆田","category":"餐廳","offer":"憑券消費滿 $500 即贈「手作瑪德蓮花束」乙份","membership":"瘋美食 APP 會員","advanceDays":0,"advanceNote":"生日月前一個月月底自動派券至「我的票匣」；當月新註冊會員即時發送","window":"當月＋當日","conditions":"需憑券、原價 10% 服務費另計、每桌每次限兌換乙張","validity":"派券日至生日當月月底","verified":true,"lastChecked":"2026-08-04","regions":["台北市","桃園市","台中市","高雄市"],"regionNote":"王品集團旗下，全台約4家分店","validityType":"fixed","validFrom":"2026-07-25","validUntil":"2026-08-31","sources":[{"url":"https://wowfms.com/content/202607birthdaygift","title":"王品瘋美食 8月壽星專屬生日禮","tier":1,"tierLabel":"品牌官方","checked":"2026-08-04"},{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"app","membershipCost":"free","freeTier":"free_min","timing":"當月＋當日","valueTwd":150,"groupName":"王品集團","transferable":"unknown"},{"brand":"青花驕","category":"餐廳","offer":"消費憑券贈「青花椒冰淇淋」乙份","membership":"瘋美食 APP 會員","advanceDays":0,"advanceNote":"生日月前一個月月底自動派券至「我的票匣」；當月新註冊會員即時發送","window":"當月＋當日","conditions":"需憑券、原價 10% 服務費另計、每桌每次限兌換乙張","validity":"派券日至生日當月月底","verified":true,"lastChecked":"2026-08-04","regions":["台北市","新北市","桃園市"],"regionNote":"此為已確認縣市，可能還有其他分店待查","validityType":"fixed","validFrom":"2026-07-25","validUntil":"2026-08-31","sources":[{"url":"https://wowfms.com/content/202607birthdaygift","title":"王品瘋美食 8月壽星專屬生日禮","tier":1,"tierLabel":"品牌官方","checked":"2026-08-04"},{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"app","membershipCost":"free","freeTier":"free_min","timing":"當月＋當日","valueTwd":80,"groupName":"王品集團","transferable":"unknown"},{"brand":"享鴨","category":"餐廳","offer":"憑券消費即贈「冰糖醬香鴨翅」乙份","membership":"瘋美食 APP 會員","advanceDays":0,"advanceNote":"生日月前一個月月底自動派券至「我的票匣」；當月新註冊會員即時發送","window":"當月＋當日","conditions":"需憑券、原價 10% 服務費另計、每桌每次限兌換乙張","validity":"派券日至生日當月月底","verified":true,"lastChecked":"2026-08-04","regions":["台北市","新北市","桃園市","台中市","新竹市"],"regionNote":"王品集團旗下，全台7家分店","validityType":"fixed","validFrom":"2026-07-25","validUntil":"2026-08-31","sources":[{"url":"https://wowfms.com/content/202607birthdaygift","title":"王品瘋美食 8月壽星專屬生日禮","tier":1,"tierLabel":"品牌官方","checked":"2026-08-04"},{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"app","membershipCost":"free","freeTier":"free_min","timing":"當月＋當日","valueTwd":150,"groupName":"王品集團","transferable":"unknown"},{"brand":"丰禾","category":"餐廳","offer":"憑券消費滿 $500 元即贈「豬腳麵線」乙份","membership":"瘋美食 APP 會員","advanceDays":0,"advanceNote":"生日月前一個月月底自動派券至「我的票匣」；當月新註冊會員即時發送","window":"當月＋當日","conditions":"需憑券、原價 10% 服務費另計、每桌每次限兌換乙張","validity":"派券日至生日當月月底","verified":true,"lastChecked":"2026-08-04","regions":["台北市","台中市"],"regionNote":"王品集團旗下，全台4家分店","validityType":"fixed","validFrom":"2026-07-25","validUntil":"2026-08-31","sources":[{"url":"https://wowfms.com/content/202607birthdaygift","title":"王品瘋美食 8月壽星專屬生日禮","tier":1,"tierLabel":"品牌官方","checked":"2026-08-04"},{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"app","membershipCost":"free","freeTier":"free_min","timing":"當月＋當日","valueTwd":180,"groupName":"王品集團","transferable":"unknown"},{"brand":"和牛涮","category":"餐廳","offer":"內用消費憑券頂級和牛套餐享單客 9 折","membership":"瘋美食 APP 會員","advanceDays":0,"advanceNote":"生日月前一個月月底自動派券至「我的票匣」；當月新註冊會員即時發送","window":"當月＋當日","conditions":"需憑券、原價 10% 服務費另計、每桌每次限兌換乙張","validity":"派券日至生日當月月底","verified":true,"lastChecked":"2026-08-04","regions":["台北市","新北市","台中市","台南市","高雄市"],"regionNote":"王品集團旗下","validityType":"fixed","validFrom":"2026-07-25","validUntil":"2026-08-31","sources":[{"url":"https://wowfms.com/content/202607birthdaygift","title":"王品瘋美食 8月壽星專屬生日禮","tier":1,"tierLabel":"品牌官方","checked":"2026-08-04"},{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"app","membershipCost":"free","freeTier":"discount","timing":"當月＋當日","valueTwd":120,"groupName":"王品集團","transferable":"unknown"},{"brand":"肉次方","category":"餐廳","offer":"憑券內用消費享指定套餐單客 9 折","membership":"瘋美食 APP 會員","advanceDays":0,"advanceNote":"生日月前一個月月底自動派券至「我的票匣」；當月新註冊會員即時發送","window":"當月＋當日","conditions":"需憑券、原價 10% 服務費另計、每桌每次限兌換乙張","validity":"派券日至生日當月月底","verified":true,"lastChecked":"2026-08-04","regions":["台北市","新北市","台中市","台南市"],"regionNote":"","validityType":"fixed","validFrom":"2026-07-25","validUntil":"2026-08-31","sources":[{"url":"https://wowfms.com/content/202607birthdaygift","title":"王品瘋美食 8月壽星專屬生日禮","tier":1,"tierLabel":"品牌官方","checked":"2026-08-04"},{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"app","membershipCost":"free","freeTier":"discount","timing":"當月＋當日","valueTwd":80,"groupName":"王品集團","transferable":"unknown"},{"brand":"尬鍋","category":"餐廳","offer":"憑券內用消費即贈「現蒸壽桃」乙份","membership":"瘋美食 APP 會員","advanceDays":0,"advanceNote":"生日月前一個月月底自動派券至「我的票匣」；當月新註冊會員即時發送","window":"當月＋當日","conditions":"需憑券、原價 10% 服務費另計、每桌每次限兌換乙張","validity":"派券日至生日當月月底","verified":true,"lastChecked":"2026-08-04","regions":["台北市","桃園市"],"regionNote":"","validityType":"fixed","validFrom":"2026-07-25","validUntil":"2026-08-31","sources":[{"url":"https://wowfms.com/content/202607birthdaygift","title":"王品瘋美食 8月壽星專屬生日禮","tier":1,"tierLabel":"品牌官方","checked":"2026-08-04"},{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"app","membershipCost":"free","freeTier":"free_min","timing":"當月＋當日","valueTwd":80,"groupName":"王品集團","transferable":"unknown"},{"brand":"阪前","category":"餐廳","offer":"憑券內用消費 $1,880 套餐乙客即贈「水果寶石生乳捲」乙份","membership":"瘋美食 APP 會員","advanceDays":0,"advanceNote":"生日月前一個月月底自動派券至「我的票匣」；當月新註冊會員即時發送","window":"當月＋當日","conditions":"需憑券、原價 10% 服務費另計、每桌每次限兌換乙張","validity":"派券日至生日當月月底","verified":true,"lastChecked":"2026-08-04","regions":["台北市","台中市","桃園市"],"regionNote":"","validityType":"fixed","validFrom":"2026-07-25","validUntil":"2026-08-31","sources":[{"url":"https://wowfms.com/content/202607birthdaygift","title":"王品瘋美食 8月壽星專屬生日禮","tier":1,"tierLabel":"品牌官方","checked":"2026-08-04"},{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"app","membershipCost":"free","freeTier":"free_min","timing":"當月＋當日","valueTwd":200,"groupName":"王品集團","transferable":"unknown"},{"brand":"就饗","category":"餐廳","offer":"依王品瘋美食 APP 當月公告的壽星禮為準","membership":"瘋美食 APP 會員","advanceDays":0,"advanceNote":"生日月前一個月月底自動派券至「我的票匣」；當月新註冊會員即時發送","window":"當月＋當日","conditions":"需憑券、原價 10% 服務費另計、每桌每次限兌換乙張","validity":"派券日至生日當月月底","verified":true,"lastChecked":"2026-08-04","regions":["台北市","新北市","高雄市"],"regionNote":"","validityType":"fixed","validFrom":"2026-07-25","validUntil":"2026-08-31","sources":[{"url":"https://wowfms.com/content/202607birthdaygift","title":"王品瘋美食 8月壽星專屬生日禮","tier":1,"tierLabel":"品牌官方","checked":"2026-08-04"},{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"app","membershipCost":"free","freeTier":"unknown","timing":"當月＋當日","valueTwd":null,"groupName":"王品集團","transferable":"unknown"},{"brand":"金咕","category":"餐廳","offer":"依王品瘋美食 APP 當月公告的壽星禮為準","membership":"瘋美食 APP 會員","advanceDays":0,"advanceNote":"生日月前一個月月底自動派券至「我的票匣」；當月新註冊會員即時發送","window":"當月＋當日","conditions":"需憑券、原價 10% 服務費另計、每桌每次限兌換乙張","validity":"派券日至生日當月月底","verified":true,"lastChecked":"2026-08-04","regions":["台北市"],"regionNote":"王品集團2023年底推出的新品牌，目前僅台北西門一家門市","validityType":"fixed","validFrom":"2026-07-25","validUntil":"2026-08-31","sources":[{"url":"https://wowfms.com/content/202607birthdaygift","title":"王品瘋美食 8月壽星專屬生日禮","tier":1,"tierLabel":"品牌官方","checked":"2026-08-04"},{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"app","membershipCost":"free","freeTier":"unknown","timing":"當月＋當日","valueTwd":null,"groupName":"王品集團","transferable":"unknown"},{"brand":"築間幸福鍋物","category":"火鍋燒肉","offer":"肉與海鮮 5 選 1 兌換券（美國牛五花／梅花豚／特選羊肉／鮮蝦／蛤蜊大份擇一）","membership":"築間會員","advanceDays":30,"advanceNote":"建議提前一個月入會","window":"當月","conditions":"乙份套餐限兌換乙次票券","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["台北市","新北市","基隆市","宜蘭縣","新竹市","桃園市","苗栗縣","台中市","彰化縣","雲林縣","南投縣","嘉義市","台南市","高雄市","屏東縣"],"regionNote":"官網列出適用縣市，全台45家分店","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"brand","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":180,"groupName":"","transferable":"unknown"},{"brand":"肉多多","category":"火鍋燒肉","offer":"生日肉蛋糕一顆","membership":"樂多多 APP 會員","advanceDays":30,"advanceNote":"需先加入樂多多 APP 會員","window":"當月","conditions":"限內用","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["全台"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"app","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":150,"groupName":"","transferable":"unknown"},{"brand":"泰滾 Rolling Thai","category":"火鍋燒肉","offer":"今年幾歲，送你幾隻蝦","membership":"無需會員","advanceDays":null,"advanceNote":"建議提前訂位","window":"當月","conditions":"壽星本人到場並攜帶證件；單點消費滿 $2,000（不含加價費用）","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["台北市","桃園市","台中市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"none","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":400,"groupName":"","transferable":"unknown"},{"brand":"薄多義 BoDeGi","category":"餐廳","offer":"幾歲送幾隻雞翅","membership":"無需會員，需電話或門市預約","advanceDays":3,"advanceNote":"只接受電話或至門市預約，需提前 3 天完成","window":"當月","conditions":"訂位需 4 人以上（或點滿 4 人低消），每人低消 $500 含服務費；每桌限兌換乙次；訂位時需提供壽星生日及歲數，現場不可更改","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["宜蘭縣","台北市","新北市","桃園市","新竹縣","台中市","台南市","高雄市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"none","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":350,"groupName":"","transferable":"unknown"},{"brand":"鍋泰暖","category":"火鍋燒肉","offer":"幾歲送幾片肉","membership":"無需會員","advanceDays":null,"advanceNote":"建議提前訂位","window":"當月","conditions":"出示證件並點選一份套餐；每鍋限一位壽星。限員林／台中崇德／大里／豐原／中壢／土城店","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["彰化縣","台中市","桃園市","新北市"],"regionNote":"限員林／台中崇德／大里／豐原／中壢／土城店","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"none","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":200,"groupName":"","transferable":"unknown"},{"brand":"蔬鍋藝","category":"火鍋燒肉","offer":"當週壽星：每多一歲送一隻白蝦或蛤蠣（或每兩歲送一顆帶殼盤鮑）／每歲送 25g 梅花豬或雞腿；當月壽星：小蛋糕乙份","membership":"無需會員","advanceDays":null,"advanceNote":"建議提前訂位","window":"當週","conditions":"四人以下（含 4 人）消費金額需滿 $1,799","validity":"—","verified":true,"lastChecked":"2026-08-04","regions":["新北市","彰化縣","桃園市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"none","membershipCost":"free","freeTier":"free_min","timing":"當週","valueTwd":250,"groupName":"","transferable":"unknown"},{"brand":"五鮮級","category":"火鍋燒肉","offer":"小海拼或小蔬拼二擇一，天天來天天送","membership":"無需會員","advanceDays":null,"advanceNote":"—","window":"當月","conditions":"限內用，無金額限制，不限兌換次數","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["高雄市","彰化縣"],"regionNote":"門市多集中中南部，此為已確認縣市，其餘中南部縣市待查","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"none","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":150,"groupName":"","transferable":"unknown"},{"brand":"京都勝牛","category":"餐廳","offer":"全單 8 折乙次；兩人以上同行任選 2 客主餐再贈「四格甜點」乙份（依此類推）","membership":"京都勝牛 APP 會員","advanceDays":2,"advanceNote":"新會員完成註冊後 2 個工作天發送電子生日券至 APP 票券夾","window":"當月","conditions":"需出示 APP 生日券","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["台北市","新北市","新竹市","台中市","台南市","高雄市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"app","membershipCost":"free","freeTier":"discount","timing":"當月","valueTwd":200,"groupName":"","transferable":"unknown"},{"brand":"小時厚牛排","category":"餐廳","offer":"當月：排餐 10 選 1；當日：招待 $40 輕食小點乙份","membership":"小時厚會員","advanceDays":null,"advanceNote":"需在生日之前加入會員，且帳戶需有消費紀錄","window":"當月＋當日","conditions":"會員生日禮需搭配低消 $100；當日禮需出示身分證明","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["宜蘭縣","桃園市","新竹縣","新北市","台中市","苗栗縣","彰化縣","高雄市","屏東縣"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"brand","membershipCost":"spend","freeTier":"free_min","timing":"當月＋當日","valueTwd":300,"groupName":"","transferable":"unknown"},{"brand":"鬥牛士二鍋","category":"火鍋燒肉","offer":"當日壽星本人 5 折","membership":"無需會員","advanceDays":null,"advanceNote":"建議提前訂位","window":"當日","conditions":"出示有效證件","validity":"生日當日","verified":true,"lastChecked":"2026-08-04","regions":["台南市","高雄市","桃園市","台中市","新竹市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://rachel.tw/birthday/","title":"rachel.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"none","membershipCost":"free","freeTier":"discount","timing":"當日","valueTwd":400,"groupName":"","transferable":"unknown"},{"brand":"聚 北海道昆布鍋","category":"火鍋燒肉","offer":"當月單人套餐 88 折（10% 服務費另計）；當日贈富士肉肉山","membership":"王品瘋美食 APP","advanceDays":0,"advanceNote":"生日月自動派券","window":"當月＋當日","conditions":"須出示身分證件","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["台北市","新北市","桃園市","新竹市","新竹縣","苗栗縣","台中市","雲林縣","嘉義市","台南市","高雄市","屏東縣","宜蘭縣","台東縣"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://rachel.tw/birthday/","title":"rachel.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"app","membershipCost":"free","freeTier":"discount","timing":"當月＋當日","valueTwd":150,"groupName":"","transferable":"unknown"},{"brand":"木村堂燒肉","category":"火鍋燒肉","offer":"當日壽星 5 折","membership":"無需會員","advanceDays":null,"advanceNote":"建議提前訂位","window":"當日","conditions":"出示證件","validity":"生日當日","verified":true,"lastChecked":"2026-08-04","regions":[],"regionNote":"門市分布未確認","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"none","membershipCost":"free","freeTier":"discount","timing":"當日","valueTwd":500,"groupName":"","transferable":"unknown"},{"brand":"傑克兄弟牛排","category":"餐廳","offer":"帳單上最高價單點餐點 69 折（2026 年由半價調整）","membership":"無需會員","advanceDays":null,"advanceNote":"建議提前訂位","window":"前後3天","conditions":"出示身分證；桌低消實際消費 $600；服務費依原價 10% 計","validity":"生日前後 3 天","verified":true,"lastChecked":"2026-08-04","regions":["台中市"],"regionNote":"門市分布以官網為準，資料來源為台中在地部落格","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://rachel.tw/birthday/","title":"rachel.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"none","membershipCost":"free","freeTier":"discount","timing":"前後3天","valueTwd":300,"groupName":"","transferable":"unknown"},{"brand":"瓦庫燒肉","category":"火鍋燒肉","offer":"用餐 8 折優惠；當月壽星另送壽桃一顆","membership":"無需會員","advanceDays":null,"advanceNote":"建議提前訂位","window":"前後3天","conditions":"憑證件用餐","validity":"生日前後 3 天","verified":true,"lastChecked":"2026-08-04","regions":["台中市"],"regionNote":"台中在地品牌","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://rachel.tw/birthday/","title":"rachel.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"none","membershipCost":"free","freeTier":"discount","timing":"前後3天","valueTwd":200,"groupName":"","transferable":"unknown"},{"brand":"玉豆腐","category":"餐廳","offer":"壽星贈蝦活動（最多 50 隻）","membership":"無需會員","advanceDays":null,"advanceNote":"建議提前訂位確認","window":"當日","conditions":"詳細低消請洽門市","validity":"—","verified":false,"lastChecked":"2026-08-04","regions":["高雄市"],"regionNote":"目前分店都集中在高雄","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/2/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"none","membershipCost":"free","freeTier":"free_min","timing":"當日","valueTwd":300,"groupName":"","transferable":"unknown"},{"brand":"春囍打邊爐","category":"火鍋燒肉","offer":"壽星贈 50 隻蝦 + 蛋糕","membership":"無需會員","advanceDays":null,"advanceNote":"建議提前訂位確認","window":"當日","conditions":"詳細低消請洽門市","validity":"—","verified":false,"lastChecked":"2026-08-04","regions":["台北市","台中市","高雄市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/2/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"none","membershipCost":"free","freeTier":"free_min","timing":"當日","valueTwd":600,"groupName":"","transferable":"unknown"},{"brand":"養鍋 Yang Guo","category":"火鍋燒肉","offer":"壽星任選主鍋 66 折","membership":"無需會員","advanceDays":null,"advanceNote":"建議提前訂位確認","window":"當日","conditions":"詳細條件請洽門市","validity":"—","verified":false,"lastChecked":"2026-08-04","regions":["全台"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/2/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"none","membershipCost":"free","freeTier":"discount","timing":"當日","valueTwd":250,"groupName":"","transferable":"unknown"},{"brand":"TGI FRIDAYS","category":"餐廳","offer":"內用消費滿 $1,200 贈「田納西威士忌雙拼組合」乙份","membership":"開展餐飲集團會員","advanceDays":30,"advanceNote":"建議提前入會取得電子優惠券","window":"當月","conditions":"僅限內用；點餐前先出示電子券；限會員本人、單桌單筆限用乙張；贈品需加收原價 10% 服務費","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["台北市","新北市","桃園市","台中市","台南市","高雄市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"brand","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":400,"groupName":"","transferable":"unknown"},{"brand":"大師兄銷魂麵舖","category":"餐廳","offer":"$298 內套餐買一送一 + 免費送一包乾拌麵","membership":"Ocard 會員","advanceDays":1,"advanceNote":"領券後需隔天才能使用，建議前往前先加好會員","window":"當月","conditions":"限內用","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["台北市","新北市","桃園市","台中市","台南市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://rachel.tw/birthday/","title":"rachel.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"bogo","timing":"當月","valueTwd":298,"groupName":"","transferable":"unknown"},{"brand":"法大炸雞","category":"速食","offer":"個人飽足餐（$279）買一送一券","membership":"Ocard 會員","advanceDays":0,"advanceNote":"當月加入即可獲得","window":"當月","conditions":"—","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["台中市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://rachel.tw/birthday/","title":"rachel.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"bogo","timing":"當月","valueTwd":279,"groupName":"","transferable":"unknown"},{"brand":"IKEA 宜家家居","category":"餐廳","offer":"$100 優惠券（滿 $200 可抵用）+ 瑞典餐廳主餐第二件 5 折；卡友新增寶貝資料另有兒童肉丸套餐","membership":"IKEA Family 宜家卡 / LINE@","advanceDays":30,"advanceNote":"建議提前加入宜家卡並串聯 LINE；生日券需於生日當月底前領取","window":"當月","conditions":"主餐需 $120 以上；第二份以價低者計 5 折","validity":"生日當月月底止","verified":true,"lastChecked":"2026-08-04","regions":["台北市","新北市","桃園市","台中市","高雄市"],"regionNote":"全台僅6家店","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"card","membershipCost":"free","freeTier":"discount","timing":"當月","valueTwd":150,"groupName":"","transferable":"unknown"},{"brand":"鮮茶道","category":"飲料","offer":"免費琥珀紅茶一杯（現場自取）","membership":"Ocard APP 會員","advanceDays":30,"advanceNote":"建議提前一個月加入 LINE 官方帳號會員","window":"當月","conditions":"不限消費金額","validity":"生日當月使用完畢","verified":true,"lastChecked":"2026-08-04","regions":["全台"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_no_min","timing":"當月","valueTwd":45,"groupName":"","transferable":"unknown"},{"brand":"UG TEA","category":"飲料","offer":"三窨十五茉 UG 奶茶(L) 第二杯 0 元券（每月指定飲品可能不同）","membership":"UG TEA LINE@ 會員","advanceDays":30,"advanceNote":"建議提前一個月加入","window":"當月","conditions":"需點 2 杯同品項；甜度冰塊需相同","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["台北市","新北市","台中市"],"regionNote":"分店分布以官網為準","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"line","membershipCost":"free","freeTier":"discount","timing":"當月","valueTwd":65,"groupName":"","transferable":"unknown"},{"brand":"天仁茗茶","category":"飲料","offer":"大杯相同茶飲買一送一券乙張","membership":"Ocard APP 會員","advanceDays":30,"advanceNote":"建議提前下載 APP 註冊","window":"當月","conditions":"同品項且冷/熱需相同，甜度冰塊可自由調整","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["全台"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://rachel.tw/birthday/","title":"rachel.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"bogo","timing":"當月","valueTwd":65,"groupName":"","transferable":"unknown"},{"brand":"茶聚","category":"飲料","offer":"指定飲品買一送一（每月指定品項不同）","membership":"茶聚 LINE 會員","advanceDays":30,"advanceNote":"從 LINE 加入會員，建議提前一個月","window":"當月","conditions":"憑電子票券兌換","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["台北市","新北市","桃園市","台中市","宜蘭縣"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://rachel.tw/birthday/","title":"rachel.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"line","membershipCost":"free","freeTier":"bogo","timing":"當月","valueTwd":60,"groupName":"","transferable":"unknown"},{"brand":"珍煮丹","category":"飲料","offer":"同品項買一送一","membership":"Ocard 會員","advanceDays":0,"advanceNote":"領券當下即可使用","window":"當月","conditions":"需同品項，僅限線下點餐；加料需另加錢","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["全台"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://rachel.tw/birthday/","title":"rachel.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"bogo","timing":"當月","valueTwd":65,"groupName":"","transferable":"unknown"},{"brand":"季緣","category":"飲料","offer":"同品項買一送一","membership":"Ocard 會員","advanceDays":0,"advanceNote":"領券當下即可使用","window":"當月","conditions":"需同品項；來店、外送皆適用","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["台中市","高雄市"],"regionNote":"南部起家，近年北擴，分店以官網為準","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://rachel.tw/birthday/","title":"rachel.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"bogo","timing":"當月","valueTwd":60,"groupName":"","transferable":"unknown"},{"brand":"吳家紅茶冰","category":"飲料","offer":"$30 飲品折抵券一張","membership":"Ocard 會員","advanceDays":30,"advanceNote":"每月 1 日自動發放，建議提前一個月入會","window":"當月","conditions":"—","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["全台"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://rachel.tw/birthday/","title":"rachel.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_no_min","timing":"當月","valueTwd":30,"groupName":"","transferable":"unknown"},{"brand":"顏太煮","category":"飲料","offer":"買任一飲品即送一杯太煮厚奶茶","membership":"Ocard 會員","advanceDays":0,"advanceNote":"領券即可使用","window":"當月","conditions":"贈品加料需另加錢","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["台中市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://rachel.tw/birthday/","title":"rachel.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":60,"groupName":"","transferable":"unknown"},{"brand":"再睡5分鐘","category":"飲料","offer":"飲品買一送一券","membership":"Ocard 會員","advanceDays":10,"advanceNote":"生日禮於生日前 10 天發送，需在此之前完成註冊","window":"當月","conditions":"品項需相同","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["台北市","新北市","台中市","高雄市"],"regionNote":"近期有數家分店歇業，信心度較低，建議之後再核實","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://rachel.tw/birthday/","title":"rachel.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"bogo","timing":"當月","valueTwd":65,"groupName":"","transferable":"unknown"},{"brand":"星巴克 Starbucks","category":"飲料","offer":"點購中杯以上飲料贈切片蛋糕乙片；指定商品 85 折一次；行動預點專屬好友分享回饋一張","membership":"星巴克「綠星級」以上會員","advanceDays":30,"advanceNote":"需先達綠星級門檻，建議提前累積星星","window":"當月","conditions":"需綠星級以上等級；蛋糕需搭配中杯以上飲料","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["全台"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://dailyview.tw/popular/detail/33231","title":"dailyview.tw","tier":2,"tierLabel":"新聞媒體","checked":"2026-08-04"}],"membershipType":"tier","membershipCost":"tier","freeTier":"free_min","timing":"當月","valueTwd":120,"groupName":"","transferable":"unknown"},{"brand":"Lady M","category":"甜點烘焙","offer":"當月：一片蛋糕 + 一杯飲料 85 折；當日：消費點數 2 倍計算","membership":"Lady M 會員（當日禮）／當月禮持身分證即可","advanceDays":null,"advanceNote":"當月優惠僅需持身分證，無需提前入會","window":"當月＋當日","conditions":"每次消費限購乙組，當月不限次數。限台北旗艦店、遠百信義店、台中 LaLaport 店、台中誠品 480 店","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["台北市","台中市"],"regionNote":"限台北旗艦店、遠百信義店、台中 LaLaport 店、台中誠品 480 店","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"none","membershipCost":"free","freeTier":"discount","timing":"當月＋當日","valueTwd":100,"groupName":"","transferable":"unknown"},{"brand":"好丘 Good Cho's","category":"甜點烘焙","offer":"免費兌換任選貝果或司康乙顆","membership":"好丘 LINE 會員卡","advanceDays":60,"advanceNote":"須於生日月份「前 2 個月」加入會員；並須於生日月前 18 個月至前一個月 15 號止，於門市或官網完成任一筆消費","window":"當月","conditions":"門市出示 LINE 會員卡生日優惠券條碼","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["台北市","新北市","台中市","高雄市"],"regionNote":"主要門市：台北信義／內湖、新北、台中、高雄，出發前請確認分店","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"line","membershipCost":"spend","freeTier":"free_no_min","timing":"當月","valueTwd":65,"groupName":"","transferable":"unknown"},{"brand":"PAUL","category":"甜點烘焙","offer":"單筆消費滿 $500，憑生日禮物券免費獲得甜點乙份","membership":"PAUL 會員","advanceDays":30,"advanceNote":"建議提前一個月入會","window":"當月","conditions":"不包含現做甜點；當月每天可兌換乙次","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["台北市","新北市","新竹市","台中市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"brand","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":150,"groupName":"","transferable":"unknown"},{"brand":"bread's papa","category":"甜點烘焙","offer":"泡芙類商品買二送一（送的口味不限）","membership":"Ocard 會員","advanceDays":0,"advanceNote":"領券即可使用","window":"當月","conditions":"限每日 12:00–19:00 使用","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["台北市","新北市","台中市"],"regionNote":"分店分布以官網為準","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://rachel.tw/birthday/","title":"rachel.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"discount","timing":"當月","valueTwd":60,"groupName":"","transferable":"unknown"},{"brand":"順成蛋糕","category":"甜點烘焙","offer":"生日當月消費滿 $399 贈水果核桃（8 月限定）","membership":"順成會員","advanceDays":3,"advanceNote":"需 3 天前預訂，於指定日期至門市領取（8 月最後預定日 8/28）","window":"當月","conditions":"每位會員限領一次；忠一、南港 Lalaport、士林、信義、忠誠、雙連、永和門市不參加","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["台北市","新北市"],"regionNote":"忠一、南港 Lalaport、士林、信義、忠誠、雙連、永和門市不參加","validityType":"fixed","validFrom":"2026-08-01","validUntil":"2026-08-28","sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"brand","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":200,"groupName":"","transferable":"unknown"},{"brand":"自己做 Zi Ji Zuo","category":"甜點烘焙","offer":"免費 4 吋生日蛋糕","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 當月加入多半即可領券，部分品牌需隔天才能使用","window":"當日","conditions":"詳細條件請洽門市","validity":"—","verified":false,"lastChecked":"2026-08-04","regions":["台北市","新北市","台中市","高雄市"],"regionNote":"烘焙教室，各分店規則可能不同","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/2/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_no_min","timing":"當日","valueTwd":350,"groupName":"","transferable":"unknown"},{"brand":"阿仁牛軋糖","category":"甜點烘焙","offer":"超值包買一送一（乙組），贈品限常規口味","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"完成新會員註冊（資料完整填寫）即可領取","window":"當月","conditions":"限本人攜帶身分證或健保卡；限直營門市現場領取（快閃櫃不開放）；不與入會禮、刮刮卡併用","validity":"生日當月領取完畢","verified":true,"lastChecked":"2026-08-04","regions":["桃園市"],"regionNote":"固定門市僅3家皆在桃園，其餘多為快閃櫃，非常態門市","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"bogo","timing":"當月","valueTwd":150,"groupName":"","transferable":"unknown"},{"brand":"山崎咖啡所","category":"甜點烘焙","offer":"來店用餐贈招牌手工司康一顆，當月不限次數","membership":"無需會員","advanceDays":null,"advanceNote":"—","window":"當月","conditions":"需來店用餐。地址：新北市板橋區長江路二段 126 號","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["新北市"],"regionNote":"單店：新北市板橋區長江路二段 126 號","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"none","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":70,"groupName":"","transferable":"unknown"},{"brand":"屈臣氏 Watsons","category":"零售美妝","offer":"生日當月 9 折電子折價券（單筆最高折抵 $300）","membership":"寵i會員","advanceDays":30,"advanceNote":"建議提前一個月成為寵i會員，券發至 APP 電子錢包","window":"當月","conditions":"折抵上限 $300；部分商品可能排除","validity":"生日當月","verified":true,"lastChecked":"2026-08-04","regions":["全台"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://dailyview.tw/popular/detail/33231","title":"dailyview.tw","tier":2,"tierLabel":"新聞媒體","checked":"2026-08-04"}],"membershipType":"app","membershipCost":"free","freeTier":"discount","timing":"當月","valueTwd":300,"groupName":"","transferable":"unknown"},{"brand":"劍湖山世界","category":"娛樂樂園","offer":"當日壽星入園 $100","membership":"無需會員","advanceDays":null,"advanceNote":"現場出示證件","window":"當日","conditions":"需出示身分證件核對生日","validity":"生日當日","verified":true,"lastChecked":"2026-08-04","regions":["雲林縣"],"regionNote":"雲林縣古坑鄉","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/2/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"none","membershipCost":"free","freeTier":"discount","timing":"當日","valueTwd":899,"groupName":"","transferable":"unknown"},{"brand":"六福村主題遊樂園","category":"娛樂樂園","offer":"指定月份壽星免費入園（隨月活動變動）；生日為 5/15/25 日者可 $555 入園；同行親友每人 $799（最多 4 位）","membership":"無需會員","advanceDays":null,"advanceNote":"活動逐月公告，出發前務必確認當月是否適用","window":"當月","conditions":"需出示身分證件；優惠內容每月不同","validity":"依當月活動公告","verified":false,"lastChecked":"2026-08-04","regions":["新竹縣"],"regionNote":"新竹縣關西鎮","validityType":"fixed","validFrom":null,"validUntil":null,"sources":[{"url":"https://dailyview.tw/popular/detail/33321","title":"dailyview.tw","tier":2,"tierLabel":"新聞媒體","checked":"2026-08-04"}],"membershipType":"none","membershipCost":"free","freeTier":"free_no_min","timing":"當月","valueTwd":999,"groupName":"","transferable":"unknown"},{"brand":"Pizza Rock","category":"餐廳","offer":"當日壽星消費 $100 贈 8 吋披薩","membership":"無需會員","advanceDays":null,"advanceNote":"建議提前訂位確認","window":"當日","conditions":"消費滿 $100","validity":"生日當日","verified":false,"lastChecked":"2026-08-04","regions":["台中市"],"regionNote":"分店分布以官網為準","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/2/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"none","membershipCost":"free","freeTier":"free_min","timing":"當日","valueTwd":300,"groupName":"","transferable":"unknown"},{"brand":"阿薄郎薄皮餃子","category":"餐廳","offer":"幾歲送幾顆餃子（2026 年改為會員領券模式）","membership":"Ocard APP 會員","advanceDays":30,"advanceNote":"2026 年改為會員領券制，建議提前入會","window":"當日","conditions":"詳細條件依官方公告","validity":"—","verified":false,"lastChecked":"2026-08-04","regions":["台北市"],"regionNote":"目前3家分店都在台北市","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/2/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_min","timing":"當日","valueTwd":150,"groupName":"","transferable":"unknown"},{"brand":"22:02","category":"火鍋燒肉","offer":"壽星幾歲切幾片肉","membership":"無需會員","advanceDays":null,"advanceNote":"建議提前訂位確認","window":"當日","conditions":"詳細低消請洽門市","validity":"—","verified":false,"lastChecked":"2026-08-04","regions":[],"regionNote":"門市分布未確認","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/2/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"none","membershipCost":"free","freeTier":"free_min","timing":"當日","valueTwd":300,"groupName":"","transferable":"unknown"},{"brand":"久違石頭火鍋","category":"火鍋燒肉","offer":"幾歲生日送幾片肉","membership":"無需會員","advanceDays":null,"advanceNote":"建議提前訂位確認","window":"當日","conditions":"詳細低消請洽門市","validity":"—","verified":false,"lastChecked":"2026-08-04","regions":[],"regionNote":"門市分布未確認","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/2/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"none","membershipCost":"free","freeTier":"free_min","timing":"當日","valueTwd":250,"groupName":"","transferable":"unknown"},{"brand":"微兜 Vino Vino","category":"餐廳","offer":"蛋糕 3 選 1","membership":"無需會員","advanceDays":null,"advanceNote":"建議提前訂位確認","window":"當日","conditions":"詳細條件請洽門市","validity":"—","verified":false,"lastChecked":"2026-08-04","regions":["台北市","台中市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://info.talk.tw/2026birthday/2/","title":"info.talk.tw","tier":3,"tierLabel":"部落格懶人包","checked":"2026-08-04"}],"membershipType":"none","membershipCost":"free","freeTier":"free_min","timing":"當日","valueTwd":180,"groupName":"","transferable":"unknown"},{"brand":"gonna EAT","category":"飲料","offer":"gonnaEAT 與 gonnaPLUS 可各兌換咖啡一杯（美式／拿鐵）","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"直接送，無低消","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台北市","新竹縣","桃園市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"網友實際使用心得（脆貼文）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_no_min","timing":"當月","valueTwd":60,"groupName":"","transferable":"unknown"},{"brand":"HABIBI Pâtisserie","category":"甜點烘焙","offer":"馬卡龍一入","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"無低消","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台北市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"網友實際使用心得（脆貼文）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_no_min","timing":"當月","valueTwd":90,"groupName":"","transferable":"unknown"},{"brand":"忠泰樂 Lè Cafe","category":"甜點烘焙","offer":"免費下午茶一份","membership":"品牌會員（管道未明）","advanceDays":null,"advanceNote":"建議提前一個月準備","window":"當月","conditions":"無低消","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台北市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"網友實際使用心得（脆貼文）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"brand","membershipCost":"free","freeTier":"free_no_min","timing":"當月","valueTwd":null,"groupName":"","transferable":"unknown"},{"brand":"橡木桶洋酒","category":"零售美妝","offer":"小紅酒一瓶","membership":"品牌會員（管道未明）","advanceDays":null,"advanceNote":"建議提前一個月準備","window":"當月","conditions":"無低消，需年滿 18 歲","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["全台"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"網友實際使用心得（脆貼文）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"brand","membershipCost":"free","freeTier":"free_no_min","timing":"當月","valueTwd":null,"groupName":"","transferable":"unknown"},{"brand":"天成飯店集團","category":"甜點烘焙","offer":"單片蛋糕一份","membership":"品牌會員（管道未明）","advanceDays":null,"advanceNote":"建議提前一個月準備","window":"當月","conditions":"無低消","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台北市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"網友實際使用心得（脆貼文）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"brand","membershipCost":"free","freeTier":"free_no_min","timing":"當月","valueTwd":150,"groupName":"","transferable":"unknown"},{"brand":"洪瑞珍","category":"甜點烘焙","offer":"三明治一份（入會禮可一併兌換）","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"無低消","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["彰化縣","台中市","台北市","台南市"],"regionNote":"各地分店多為獨立加盟經營，優惠內容可能因店而異，建議先致電門市確認","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"網友實際使用心得（脆貼文）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_no_min","timing":"當月","valueTwd":45,"groupName":"","transferable":"unknown"},{"brand":"聖娜 Semeur","category":"飲料","offer":"大杯冰美式咖啡一杯；另有壽星滿百折 50","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"咖啡券無低消；折抵券需滿 $100","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台北市","新北市"],"regionNote":"此為已確認縣市，可能還有其他分店待查","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"網友實際使用心得（脆貼文）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_no_min","timing":"當月","valueTwd":60,"groupName":"","transferable":"unknown"},{"brand":"椰糖","category":"飲料","offer":"泰奶冰酥乙份（入會禮可一併兌換）","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"低消 $150／人","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台北市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"網友實際使用心得（脆貼文）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":120,"groupName":"","transferable":"unknown"},{"brand":"粥大福 CONGEE BOSS","category":"餐廳","offer":"粥品買一送一","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"需購買同等或較高價粥品","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台北市","新北市","基隆市","桃園市","台中市"],"regionNote":"官網另列宜花東及高屏地區分類，但確切分店地址未查到，信心度較低，建議之後再核實","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"網友實際使用心得（脆貼文）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"bogo","timing":"當月","valueTwd":null,"groupName":"","transferable":"unknown"},{"brand":"一幻拉麵 ICHIGEN","category":"餐廳","offer":"蝦湯拉麵買一送一","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"橘焱集團會員；需點兩碗","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台北市","高雄市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"網友實際使用心得（脆貼文）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"bogo","timing":"當月","valueTwd":280,"groupName":"","transferable":"unknown"},{"brand":"這味泰泰","category":"餐廳","offer":"指定餐點買一送一","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"需點兩份","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台北市","新北市"],"regionNote":"此為已確認縣市，可能還有其他分店待查","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"網友實際使用心得（脆貼文）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"bogo","timing":"當月","valueTwd":null,"groupName":"","transferable":"unknown"},{"brand":"本格燒肉","category":"火鍋燒肉","offer":"用餐 88 折","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"服務費另計","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["新北市","台中市","台南市","高雄市"],"regionNote":"築間集團旗下品牌，宜蘭爾本店已歇業","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"網友實際使用心得（脆貼文）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"discount","timing":"當月","valueTwd":null,"groupName":"","transferable":"unknown"},{"brand":"GLÖ FROYO","category":"甜點烘焙","offer":"優格冰乙份","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"需完成 2 次消費才可兌換","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台北市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"網友實際使用心得（脆貼文）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":31,"groupName":"","transferable":"unknown"},{"brand":"莫凡彼 Mövenpick","category":"甜點烘焙","offer":"飲品半價 + 生日餐盤","membership":"品牌會員（管道未明）","advanceDays":null,"advanceNote":"建議提前一個月準備","window":"當月","conditions":"需內用","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台北市","新北市","台中市","台南市","高雄市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"網友實際使用心得（脆貼文）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"brand","membershipCost":"free","freeTier":"discount","timing":"當月","valueTwd":84,"groupName":"","transferable":"unknown"},{"brand":"Gelato Pique Cafe","category":"甜點烘焙","offer":"整單 7 折","membership":"品牌會員（管道未明）","advanceDays":null,"advanceNote":"建議提前一個月準備","window":"當月","conditions":"需內用","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台北市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"網友實際使用心得（脆貼文）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"brand","membershipCost":"free","freeTier":"discount","timing":"當月","valueTwd":null,"groupName":"","transferable":"unknown"},{"brand":"裕珍馨","category":"甜點烘焙","offer":"生日禮 $100 抵用金","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"可折抵奶油酥餅等商品","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台中市","台北市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"網友實際使用心得（脆貼文）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"discount","timing":"當月","valueTwd":100,"groupName":"","transferable":"unknown"},{"brand":"硬咖啡","category":"飲料","offer":"香草霜淇淋購買折 $50","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"需購買 2 支","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台北市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"網友實際使用心得（脆貼文）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"discount","timing":"當月","valueTwd":50,"groupName":"","transferable":"unknown"},{"brand":"大茗","category":"飲料","offer":"買一杯送一杯","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"需先消費 1 杯","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台北市","新北市","台中市","新竹市","高雄市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"網友實際使用心得（脆貼文）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":40,"groupName":"","transferable":"unknown"},{"brand":"御前上茶","category":"飲料","offer":"買飲品送抹茶生乳捲","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"需購買任一飲品","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台北市","新北市","桃園市","台中市","台南市","高雄市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"網友實際使用心得（脆貼文）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":65,"groupName":"","transferable":"unknown"},{"brand":"Global Mall 環球購物中心","category":"零售美妝","offer":"$100 抵用金","membership":"品牌會員（管道未明）","advanceDays":null,"advanceNote":"建議提前一個月準備","window":"當月","conditions":"依櫃位規定使用","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台北市","新北市","桃園市","屏東縣"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"網友實際使用心得（脆貼文）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"brand","membershipCost":"free","freeTier":"discount","timing":"當月","valueTwd":100,"groupName":"","transferable":"unknown"},{"brand":"天母盛鑫餐廳","category":"餐廳","offer":"當日壽星 5 折，同行 9 折（附沙拉吧）","membership":"免加入會員","advanceDays":null,"advanceNote":"建議提前一個月準備","window":"當日","conditions":"折後客單價約 $395 起；建議提前訂位","validity":"生日當日","verified":false,"lastChecked":"2026-08-04","regions":["台北市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"網友實際使用心得（脆貼文）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"none","membershipCost":"free","freeTier":"discount","timing":"當日","valueTwd":395,"groupName":"","transferable":"unknown"},{"brand":"Mr. May 牛排館","category":"餐廳","offer":"當日壽星 5 折","membership":"免加入會員","advanceDays":null,"advanceNote":"建議提前一個月準備","window":"當日","conditions":"折後客單價約 $249 起；建議提前訂位","validity":"生日當日","verified":false,"lastChecked":"2026-08-04","regions":["台北市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"網友實際使用心得（脆貼文）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"none","membershipCost":"free","freeTier":"discount","timing":"當日","valueTwd":249,"groupName":"","transferable":"unknown"},{"brand":"繼光香香雞 J&G","category":"速食","offer":"全品項 8 折","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"—","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["全台"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"7月壽星優惠整理圖卡（社群流傳）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"discount","timing":"當月","valueTwd":null,"groupName":"","transferable":"unknown"},{"brand":"茶湯會 TP TEA","category":"飲料","offer":"單杯 85 折／單杯折 $10／免費加料 1 份","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"三選一","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["全台"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"7月壽星優惠整理圖卡（社群流傳）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"discount","timing":"當月","valueTwd":20,"groupName":"","transferable":"unknown"},{"brand":"Bolo Pan 菠蘿包專門店","category":"甜點烘焙","offer":"冰火菠蘿油 1 個","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"低消 $50","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台北市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"7月壽星優惠整理圖卡（社群流傳）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":65,"groupName":"","transferable":"unknown"},{"brand":"波記 BO KEE","category":"甜點烘焙","offer":"楊枝甘露 1 份","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"—","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台北市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"7月壽星優惠整理圖卡（社群流傳）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_no_min","timing":"當月","valueTwd":100,"groupName":"","transferable":"unknown"},{"brand":"唐吉訶德 DON DON DONKI","category":"零售美妝","offer":"單筆消費滿 $500 折 $100","membership":"品牌會員（管道未明）","advanceDays":null,"advanceNote":"建議提前一個月準備","window":"當月","conditions":"滿 $500","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台北市","新北市","台中市","高雄市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"7月壽星優惠整理圖卡（社群流傳）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"brand","membershipCost":"free","freeTier":"discount","timing":"當月","valueTwd":100,"groupName":"","transferable":"unknown"},{"brand":"8% ice","category":"甜點烘焙","offer":"內用符合低消可兌換 $180 蛋糕","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"需達內用低消","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台北市","台南市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"7月壽星優惠整理圖卡（社群流傳）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":180,"groupName":"","transferable":"unknown"},{"brand":"漢來美食","category":"餐廳","offer":"當日壽星平日 8 折、假日 85 折","membership":"品牌會員（管道未明）","advanceDays":null,"advanceNote":"建議提前一個月準備","window":"當日","conditions":"需出示證件；服務費另計","validity":"生日當日","verified":false,"lastChecked":"2026-08-04","regions":["高雄市","台北市","桃園市","台中市","台南市"],"regionNote":"漢來美食集團旗下品牌，已確認的餐廳所在縣市","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"7月壽星優惠整理圖卡（社群流傳）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"brand","membershipCost":"free","freeTier":"discount","timing":"當日","valueTwd":null,"groupName":"","transferable":"unknown"},{"brand":"雞湯大叔","category":"餐廳","offer":"全單 9 折","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"—","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台北市","新北市","台中市","桃園市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"7月壽星優惠整理圖卡（社群流傳）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"discount","timing":"當月","valueTwd":null,"groupName":"","transferable":"unknown"},{"brand":"老子鍋","category":"火鍋燒肉","offer":"指定套餐 88 折","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"—","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台北市","新北市","桃園市","新竹市"],"regionNote":"即「荖子鍋」餐飲集團（老/荖同音字，官網 lzpot.com），從淡水發跡，目前台北3家、新北1家、桃園2家、新竹1家","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"7月壽星優惠整理圖卡（社群流傳）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"discount","timing":"當月","valueTwd":null,"groupName":"","transferable":"unknown"},{"brand":"吉野家","category":"速食","offer":"單筆消費 9 折","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"—","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["全台"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"7月壽星優惠整理圖卡（社群流傳）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"discount","timing":"當月","valueTwd":null,"groupName":"","transferable":"unknown"},{"brand":"喜多酸菜魚","category":"餐廳","offer":"95 折；入會另送黑糖豆花 1 碗","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"—","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台北市","新北市"],"regionNote":"共6家分店都在雙北","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"7月壽星優惠整理圖卡（社群流傳）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"discount","timing":"當月","valueTwd":null,"groupName":"","transferable":"unknown"},{"brand":"添好運 Tim Ho Wan","category":"餐廳","offer":"$100 抵用金 + 甜心紅豆包","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"—","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台北市","新北市","桃園市","新竹市","台中市","台南市","高雄市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"7月壽星優惠整理圖卡（社群流傳）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"discount","timing":"當月","valueTwd":100,"groupName":"","transferable":"unknown"},{"brand":"長田本庄軒","category":"餐廳","offer":"豚骨叉燒炒麵買一送一","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"需點兩份","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台北市"],"regionNote":"台灣首波僅信義A11一家分店，日本引進品牌","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"7月壽星優惠整理圖卡（社群流傳）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"bogo","timing":"當月","valueTwd":null,"groupName":"","transferable":"unknown"},{"brand":"燒肉 LIKE","category":"火鍋燒肉","offer":"100g 肉盤免費送（牛五花／豬五花／雞腿肉擇一）","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"需點餐","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台北市","新北市","新竹市","台中市","高雄市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"7月壽星優惠整理圖卡（社群流傳）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":120,"groupName":"","transferable":"unknown"},{"brand":"萬客什鍋","category":"火鍋燒肉","offer":"套餐肉品六選一（極上板腱牛／雪紋梅花豬／特選五花羊等）","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"需點套餐","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台中市","台北市","新北市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"7月壽星優惠整理圖卡（社群流傳）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":150,"groupName":"","transferable":"unknown"},{"brand":"涓豆腐 DUBU HOUSE","category":"餐廳","offer":"原味韓式炸雞免費送","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"需點餐","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台北市","新北市","桃園市","新竹市","苗栗縣","台中市","台南市","宜蘭縣","高雄市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"7月壽星優惠整理圖卡（社群流傳）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":200,"groupName":"","transferable":"unknown"},{"brand":"大河屋","category":"餐廳","offer":"點套餐送唐揚雞","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"需點套餐","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台北市","新北市","桃園市","新竹縣","台中市","嘉義市","台南市","高雄市","屏東縣","宜蘭縣"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"7月壽星優惠整理圖卡（社群流傳）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":120,"groupName":"","transferable":"unknown"},{"brand":"森森燒肉","category":"火鍋燒肉","offer":"永森花肉免費送","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"需點餐","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["桃園市","新竹縣","台中市","高雄市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"7月壽星優惠整理圖卡（社群流傳）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":150,"groupName":"","transferable":"unknown"},{"brand":"錢都日式涮涮鍋","category":"火鍋燒肉","offer":"肉品三選一（牛／豬／雞擇一）免費送","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"需點餐","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台北市","新北市","桃園市","新竹市"],"regionNote":"34家分店全集中北北桃竹，中南部目前沒有分店","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"7月壽星優惠整理圖卡（社群流傳）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":100,"groupName":"","transferable":"unknown"},{"brand":"Cafe!N","category":"飲料","offer":"$50 折價券","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"—","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台北市","台中市","高雄市"],"regionNote":"已知新竹門市已歇業","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"7月壽星優惠整理圖卡（社群流傳）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"discount","timing":"當月","valueTwd":50,"groupName":"","transferable":"unknown"},{"brand":"貳樓 Second Floor Cafe","category":"甜點烘焙","offer":"蛋糕 1 份","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"需內用消費","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台北市","新北市","桃園市","新竹市","台中市","嘉義市","台南市","高雄市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"7月壽星優惠整理圖卡（社群流傳）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":180,"groupName":"","transferable":"unknown"},{"brand":"喬義思 Choice","category":"甜點烘焙","offer":"生日蛋糕 1 個","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"需內用消費","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台北市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"7月壽星優惠整理圖卡（社群流傳）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":300,"groupName":"","transferable":"unknown"},{"brand":"beard papa's","category":"甜點烘焙","offer":"泡芙買 2 送 1","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"需購買 2 顆","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台北市","新北市","桃園市","新竹市","台中市","台南市","高雄市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"7月壽星優惠整理圖卡（社群流傳）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"discount","timing":"當月","valueTwd":60,"groupName":"","transferable":"unknown"},{"brand":"SUNMERRY 聖瑪莉","category":"甜點烘焙","offer":"指定商品買 1 送 1；生日蛋糕 85 折","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"—","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台北市","新北市","新竹市","新竹縣"],"regionNote":"約40家門市，集中大台北及新竹地區","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"7月壽星優惠整理圖卡（社群流傳）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"bogo","timing":"當月","valueTwd":null,"groupName":"","transferable":"unknown"},{"brand":"善菓屋 ARTISAN BAKERY","category":"甜點烘焙","offer":"焦糖達克瓦茲 1 個","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"需任意消費才能兌換","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["新北市"],"regionNote":"目前只查到一家門市（新莊宏匯店），信心度較低，建議之後再核實","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"7月壽星優惠整理圖卡（社群流傳）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":80,"groupName":"","transferable":"unknown"},{"brand":"玖仰 JIUYANG","category":"甜點烘焙","offer":"焦糖布丁 1 個","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"—","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台北市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"7月壽星優惠整理圖卡（社群流傳）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_no_min","timing":"當月","valueTwd":90,"groupName":"","transferable":"unknown"},{"brand":"老乾杯 KANPAI CLASSIC","category":"火鍋燒肉","offer":"特製甜點 1 份","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"需內用消費","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台中市","台南市","嘉義市","高雄市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"7月壽星優惠整理圖卡（社群流傳）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_min","timing":"當月","valueTwd":200,"groupName":"","transferable":"unknown"},{"brand":"TSUJIRI 辻利茶舖","category":"甜點烘焙","offer":"買 $160 切片蛋糕送 $160 飲品","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"需購買指定蛋糕","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["台北市"],"regionNote":"目前台灣僅台北遠百信義店一家實體門市","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"7月壽星優惠整理圖卡（社群流傳）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"discount","timing":"當月","valueTwd":160,"groupName":"","transferable":"unknown"},{"brand":"金色三麥","category":"餐廳","offer":"當日壽星送 6 吋蛋糕；當月壽星送切片蛋糕","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當日","conditions":"需提前預約；需內用消費","validity":"生日當日","verified":false,"lastChecked":"2026-08-04","regions":["全台"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"7月壽星優惠整理圖卡（社群流傳）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_min","timing":"當日","valueTwd":500,"groupName":"","transferable":"unknown"},{"brand":"遠傳 FET 心生活","category":"零售美妝","offer":"$100 購物金","membership":"品牌 APP","advanceDays":null,"advanceNote":"建議提前一個月準備","window":"當月","conditions":"遠傳心生活 APP 會員","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["全台"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"7月壽星優惠整理圖卡（社群流傳）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"app","membershipCost":"free","freeTier":"discount","timing":"當月","valueTwd":100,"groupName":"","transferable":"unknown"},{"brand":"蛋金固烘焙坊","category":"甜點烘焙","offer":"古早味現烤蛋糕整條","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當月","conditions":"—","validity":"生日當月","verified":false,"lastChecked":"2026-08-04","regions":["桃園市"],"regionNote":"目前僅一家店，位於桃園南門市場","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"7月壽星優惠整理圖卡（社群流傳）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_no_min","timing":"當月","valueTwd":200,"groupName":"","transferable":"unknown"},{"brand":"J.S. Foodies Tokyo","category":"甜點烘焙","offer":"鬆餅乙份","membership":"Ocard APP 會員","advanceDays":0,"advanceNote":"Ocard 多數品牌當月加入即可領券，但部分品牌需隔天才能使用，建議提前幾天加入","window":"當日","conditions":"需內用消費","validity":"生日當日","verified":false,"lastChecked":"2026-08-04","regions":["台北市"],"regionNote":"","validityType":"rolling","validFrom":null,"validUntil":null,"sources":[{"url":"https://www.threads.com/","title":"7月壽星優惠整理圖卡（社群流傳）","tier":4,"tierLabel":"社群貼文","checked":"2026-08-04"}],"membershipType":"ocard","membershipCost":"free","freeTier":"free_min","timing":"當日","valueTwd":280,"groupName":"","transferable":"unknown"}]};
const $  = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const TODAY = new Date(); TODAY.setHours(0,0,0,0);
// 注意：不能直接用 d.toISOString()，那個是轉成 UTC 時間再切字串——半夜 0~7 點
// （台灣 UTC+8）算出來的日期會整整早一天，回報「今天」會被卡在选不到今天。
// 這裡先扣掉時區偏移量，讓算出來的日期字串對應使用者「本地」的月曆日期。
const ISO = d => new Date(d.getTime() - d.getTimezoneOffset()*60000).toISOString().slice(0,10);
// ISO 週字串（例如 2026-W35，週一到週日算一週），格式跟 leaderboard_weekly
// 這張 view 用的 to_char(used_on,'IYYY-"W"IW') 完全一致，前端後端才會對得起來。
function isoWeekStr(d){
  const dt=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));
  const day=(dt.getUTCDay()+6)%7; // 週一=0…週日=6
  dt.setUTCDate(dt.getUTCDate()-day+3); // 移到當週的週四
  const firstThursday=new Date(Date.UTC(dt.getUTCFullYear(),0,4));
  const fDay=(firstThursday.getUTCDay()+6)%7;
  firstThursday.setUTCDate(firstThursday.getUTCDate()-fDay+3);
  const week=1+Math.round((dt-firstThursday)/604800000);
  return `${dt.getUTCFullYear()}-W${String(week).padStart(2,'0')}`;
}
function prevIsoWeekStr(wkStr){
  // 從 "2026-W35" 反推出當週週四，往前推 7 天，再重算一次 ISO 週字串。
  const m=/^(\d{4})-W(\d{2})$/.exec(wkStr);
  if(!m) return wkStr;
  const y=Number(m[1]), w=Number(m[2]);
  const jan4=new Date(Date.UTC(y,0,4));
  const jDay=(jan4.getUTCDay()+6)%7;
  const week1Mon=new Date(jan4); week1Mon.setUTCDate(jan4.getUTCDate()-jDay);
  const thisMon=new Date(week1Mon); thisMon.setUTCDate(week1Mon.getUTCDate()+(w-1)*7);
  const prevThu=new Date(thisMon); prevThu.setUTCDate(thisMon.getUTCDate()+3-7);
  return isoWeekStr(prevThu);
}
// 從 "YYYY-MM" 算出前一個月的 "YYYY-MM"——排行榜／貢獻度排行榜選了「本月」
// 時的月份選擇器都要用這個，而不是用 new Date()（今天的上個月）：使用者
// 選的可能是過去某個月，「上一期」名次比對也要跟著那個月往前推一個月，
// 不能永遠只跟系統當下的上個月比，不然挑過去月份時升降箭頭會比對錯月份。
function prevYmStr(ym){
  const m=/^(\d{4})-(\d{2})$/.exec(ym);
  if(!m) return ym;
  const y=Number(m[1]), mo=Number(m[2]);
  const d=new Date(y, mo-2, 1); // mo 是 1-indexed，mo-2 = 上一個月（0-indexed）
  return ISO(d).slice(0,7);
}
// Supabase 回來的 created_at 是 UTC ISO 字串（例如 2026-08-06T15:30:00+00:00）。
// 之前好幾個地方直接 slice(0,16).replace('T',' ') 秀出來，等於把 UTC 時間當成
// 本地時間顯示——台灣是 UTC+8，晚上 11 點做的動作會顯示成下午 3 點，甚至跨到
// 前一天，這就是「使用回報／留言／通知時間看起來不對」的真正原因。改成用
// Date 物件解析後，用瀏覽器當地時區（使用者在台灣看到的自然就是台灣時間）
// 重新组成 YYYY-MM-DD HH:mm。
function fmtDT(iso){
  if(!iso) return '';
  const d=new Date(iso);
  if(isNaN(d)) return '';
  const p=n=>String(n).padStart(2,'0');
  return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}
// 同樣道理，只顯示日期（不含時分）的地方，半夜 0~8 點（台灣時間）發生的動作
// 用 UTC 日期切也會早顯示一天，這裡一併轉成本地日期。
function fmtD(iso){ return fmtDT(iso).slice(0,10); }
// 「幾天前」用的輔助函式，專門吃完整 ISO 時間戳（例如 offer.createdAt／
// profiles.last_seen_at）。跟上面 dSince 不一樣：dSince 是給純日期字串用的
// （後面會補一段 'T00:00:00'），拿去用在完整時間戳上會拼出畸形字串，算出來
// 的天數會是錯的——這裡另外寫一個，不要共用。
function daysSinceIso(iso){
  if(!iso) return null;
  const d=new Date(iso);
  if(isNaN(d)) return null;
  return Math.floor((Date.now()-d.getTime())/864e5);
}

// header 用 position:sticky 黏在最上面，下面的 .searchbar 也黏著（在瀏覽分頁
// 往下滑會停在 header 正下方）——它的 top 值要等於 header 實際高度，不然兩個
// 黏住的東西會疊在一起。header 高度在手機/桌機、有沒有登入（暱稱長度）都不
// 完全一樣，用量出來的實際高度比寫死一個數字準，視窗尺寸改變（例如轉橫向）
// 也要重量一次。
function syncHeaderHeight(){
  const h=document.querySelector('header');
  if(h) document.documentElement.style.setProperty('--header-h', h.offsetHeight+'px');
}
syncHeaderHeight();
window.addEventListener('resize', syncHeaderHeight);

// 嵐回饋：手機版「新增」分頁（欄位很多，很容易點到輸入框跳出鍵盤）貼底的
// 導覽列會不見。根因是手機瀏覽器跳出虛擬鍵盤時，大多數情況下「layout
// viewport」（position:fixed 元素的定位基準）高度不會變，變的是「visual
// viewport」（畫面實際看得到的範圍）——鍵盤跳出來，visual viewport 縮短，
// 但 nav.tabs 這種 bottom:0 的元素還是釘在（沒縮短的）layout viewport
// 最底部，等於被鍵盤整個蓋住、擠到看不到的地方去，並不是真的從畫面上
// 消失，只是「肉眼看不到」而已，欄位越多的頁面（新增優惠表單）越容易
// 一直跳出鍵盤、一直遇到。用 visualViewport API 量出鍵盤佔掉的高度，讓
// nav.tabs／.toast／#btnToTop 這幾個貼底元素一起跟著往上補位，鍵盤收起
// 來又自動歸零。
function syncKeyboardOffset(){
  const vv=window.visualViewport;
  if(!vv) return;
  const offset=Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
  document.documentElement.style.setProperty('--kb-offset', offset+'px');
}
if(window.visualViewport){
  syncKeyboardOffset();
  window.visualViewport.addEventListener('resize', syncKeyboardOffset);
  window.visualViewport.addEventListener('scroll', syncKeyboardOffset);
}

let CFG = null, HAS_CFG = false, HAS_SDK = false;
const IS_FILE = location.protocol === 'file:';
/* 包成 App 在跑（Capacitor／Cordova 都會塞一個全域物件）。
   Capacitor 的 androidScheme 設成 https，所以 App 裡的網址是 https://localhost——
   不能用 hostname 判斷「是不是開發中」，會把 App 誤判成開發機。 */
const IN_APP = !!(window.Capacitor || window.cordova);
const IS_DEV = !IN_APP && (IS_FILE || ['localhost','127.0.0.1'].includes(location.hostname));
/* 連不到資料庫時給使用者看的話。

   使用者 tomoe_hot：「要我先用***（英文）啟動並設定***（英文），請問你看得懂我在
   說什麼問題嗎」——那兩個英文是 `python serve.py` 跟 `config.js`。那是寫給我自己
   看的除錯訊息，卻直接彈給一般使用者。開發機上還是照舊講實話，線上跟 App 裡
   改成「現在連不到，會自己重連」。 */
function offlineMsg(what){
  if(IS_DEV) return `離線模式${what}，請先用 python serve.py 啟動並設定 config.js。`;
  return `現在連不到資料庫，${what}。`
    + `網路恢復之後會自動重新連上，或把${IN_APP?'App 關掉再打開':'頁面重新整理'}一次。`;
}
let LIVE = false;

// 頁尾版權年份直接用當下年份算，不用每年手動改一次。
{ const cy=$('#copyYear'); if(cy) cy.textContent=new Date().getFullYear();
  const xy=$('#xsjYear'); if(xy) xy.textContent=new Date().getFullYear(); }

/* 底部分頁列的真實高度：CSS 裡寫死 64px，實際上是 72px，字級放大或有安全區時更高。
   凡是「幫分頁列留位置」的地方都吃這個變數，量錯就會有東西被蓋住。 */
function syncTabbarHeight(){
  const bar=document.querySelector('nav.tabs');
  if(!bar) return;
  const h=Math.round(bar.getBoundingClientRect().height);
  if(h>0) document.documentElement.style.setProperty('--tabbar-h', h+'px');
}
syncTabbarHeight();
window.addEventListener('resize', syncTabbarHeight, {passive:true});
window.addEventListener('orientationchange', ()=>setTimeout(syncTabbarHeight, 200));
// 字體載入完寬高會變，再量一次
if(document.fonts?.ready) document.fonts.ready.then(syncTabbarHeight).catch(()=>{});
let sb=null, me=null, myProfile=null, OFFERS=[];
let NEW_OFFER_IDS=new Set(), onlyNewActive=false;   // 「本週新上架／自上次來訪」入口用的狀態
let PREV_SEEN_AT=null;   // checkNewOffers() 覆蓋 last_seen_at 之前的舊值，留給「自上次來訪省了多少」用
let activeCat=new Set(), activeFree=new Set(), activeTiming=new Set();   // 篩選改多選：可以同時勾「當月」+「當週」
let activeRegion=new Set(), activeMemType=new Set();
let HOURS_F={mode:'', dow:null, min:null};   // v178 營業時間篩選 mode: '' | 'now' | 'at'（要在 loadFilters 之前宣告）
let activeCatEx=new Set();   // v180 不看的分類
let activeDistrict=new Set(), DIST_FOR=null;   // v202 行政區：DIST_FOR＝這組行政區是哪個縣市的
let activeSpend=new Set();   // v164 大家實際花多少（嵐：「統計花費金額，讓其他人有個概念這家會花多少」→「進到篩選」）   // 地區／會員也改多選，跟上面那組共用同一套 mkMulti chip 邏輯
let deferredInstall = null;
let WISH=new Set();          // 待辦清單（收藏的優惠 id，字串形式）
let MY_USED_OFFER_IDS=new Set();   // 我自己回報過「用過了」的優惠 id（字串形式）——
                                    // 跟卡片上「已用 N 次」的全站彙總數字是兩件事，
                                    // 這個是給本人看「我自己」有沒有回報過，卡片列表上要看得到。
let MY_REPORTS=[];           // 「我的使用回報」目前這批資料，點列表時查回原始物件用
let WL_REG=new Set();        // v165 待辦清單裡勾了「已註冊會員」的 offer_id——卡片開站就會讀，所以宣告在這裡
let MY_RATED=new Set();      // 我已經給過星等的 offer_id（字串），登入後才有
let MY_SCORES=new Map();     // 同一份資料，但連分數一起記——回報表單要帶回原本給的星等
// 開站時 render() 會連續被叫好幾次（種子資料→收藏清單回來→Supabase 真資料回來），
// 每次都整片重畫並重播卡片進場動畫的話，畫面會一直閃。進場動畫只在整個頁面
// 生命週期的第一次 render() 播放，之後不管是開站流程還是使用者切篩選/排序，
// 都直接換內容、不重播動畫。
let FIRST_PAINT_DONE=false;

// 篩選狀態存 localStorage：PWA 每天用，記住上次篩選比較有感
const FKEY='sxr_filters_v1';
function saveFilters(){
  try{ localStorage.setItem(FKEY, JSON.stringify({
    q:$('#q').value, region:[...activeRegion], memType:[...activeMemType],
    cat:[...activeCat], free:[...activeFree], timing:[...activeTiming],
    fVerified:$('#fVerified').checked, fLive:$('#fLive').checked,
    fReported:$('#fReported').checked, fHasComments:$('#fHasComments').checked,
    fNoCompanion:$('#fNoCompanion').checked, fTransferable:$('#fTransferable').checked,
    fNoAdvance:$('#fNoAdvance').checked, fNeedAdvance:$('#fNeedAdvance').checked, fNextMonth:$('#fNextMonth').checked, spend:[...activeSpend],
    monthFrom:$('#fMonthFrom').value, monthTo:$('#fMonthTo').value,
    hours:HOURS_F.mode?{...HOURS_F}:null,
    catEx:[...activeCatEx], fHideUsed:$('#fHideUsed').checked, fKeepUnknown:$('#fKeepUnknown').checked,
    fExactRegion:$('#fExactRegion').checked,
    district:DIST_FOR&&activeDistrict.size?{county:DIST_FOR, list:[...activeDistrict]}:null,
    sort:$('#sort').value
  })); }catch{}
}
function loadFilters(){
  let s; try{ s=JSON.parse(localStorage.getItem(FKEY)||'null'); }catch{ s=null; }
  if(!s) return;
  $('#q').value=s.q||'';
  (s.region||[]).forEach(v=>activeRegion.add(v)); (s.memType||[]).forEach(v=>activeMemType.add(v));
  if(s.district && typeof s.district.county==='string' && Array.isArray(s.district.list)){
    DIST_FOR=s.district.county; s.district.list.forEach(v=>activeDistrict.add(String(v)));
  }
  (s.cat||[]).forEach(v=>activeCat.add(v)); (s.free||[]).forEach(v=>activeFree.add(v));
  (s.timing||[]).forEach(v=>activeTiming.add(v));
  $('#fNoCompanion').checked=!!s.fNoCompanion;
  $('#fTransferable').checked=!!s.fTransferable;
  $('#fNoAdvance').checked=!!s.fNoAdvance;
  $('#fNeedAdvance').checked=!!s.fNeedAdvance && !s.fNoAdvance;
  $('#fNextMonth').checked=!!s.fNextMonth;
  { const ok=v=>/^(?:[1-9]|1[0-2])$/.test(String(v||''));
    $('#fMonthFrom').value=ok(s.monthFrom)?String(s.monthFrom):'';
    $('#fMonthTo').value=ok(s.monthTo)&&ok(s.monthFrom)?String(s.monthTo):''; }
  (s.spend||[]).filter(v=>SPEND_BUCKETS.includes(v)).forEach(v=>activeSpend.add(v));
  (s.catEx||[]).forEach(v=>activeCatEx.add(v));
  $('#fHideUsed').checked=!!s.fHideUsed; $('#fKeepUnknown').checked=!!s.fKeepUnknown;
  const h=s.hours;
  if(h && (h.mode==='now' || (h.mode==='at' && h.dow>=0 && h.dow<=6 && h.min>=0 && h.min<1440 && h.min%30===0)))
    HOURS_F={mode:h.mode, dow:h.mode==='at'?h.dow:null, min:h.mode==='at'?h.min:null};
  $('#fExactRegion').checked=!!s.fExactRegion;
  $('#fVerified').checked=!!s.fVerified; $('#fLive').checked=s.fLive!==false;
  $('#fReported').checked=!!s.fReported; $('#fHasComments').checked=!!s.fHasComments;
  if(s.sort) $('#sort').value=s.sort;
}

/* ---- 記住使用者挑過的顯示方式（celine：「設定類的都要讓使用者保留上次設定」）

   優惠分頁的篩選／排序本來就有在記（上面那組 sxr_filters_v1），這一支管的是
   其餘散在各處的下拉選單跟勾選框——排行榜的期間、洞察分析的區間、待辦清單的
   排序跟簡易版、場館的縣市。

   寫成一張清單而不是一個一個補：每加一個設定就要記得多寫一次「存起來」跟
   「讀回來」的話，早晚會漏掉一個，然後就又變成「怎麼每次都跳回預設」。
   要加新的就在 REMEMBER 裡加一行。

   不收的：優惠分頁那些 f* 篩選（已經有人管了）、附近的公里數（自己有一把
   鑰匙）、審核佇列的狀態篩選（記住它等於把待審的藏起來，那是會出事的）。 ---- */
const PREF_KEY='sxr_prefs_v1';
const REMEMBER=[
  // 排行榜
  'lbPeriod','lbSortBy','lbHideAnon','lbShowPr',
  'popSortBy','popRange','wishSortBy','contribPeriod','contribSortBy',
  // 洞察分析
  'hourDays','monthlyMetric','monthlyMonths','momUnit','trendMetric','trendDays',
  // 待辦清單
  'wlSort','wlYear','wlTagFilter','wlRegFilter','wlSinkDone','wlCompact',
  // 場館
  'venueCounty','venueSort',
  // 首頁的簡易版
  'optLeanHome',
  // 管理員看的那幾個區間
  'dashRange','svRange','coffeeRange','evRange',
];
function loadPrefs(){
  try{ const o=JSON.parse(localStorage.getItem(PREF_KEY)||'{}'); return (o&&typeof o==='object')?o:{}; }
  catch{ return {}; }
}
function savePref(id, val){
  const p=loadPrefs(); p[id]=val;
  try{ localStorage.setItem(PREF_KEY, JSON.stringify(p)); }catch{}
}
/* 套用一個控制項記住的值。選單的選項是後來才填的（標籤、年度、縣市都是
   看資料長出來的），所以這一支要能重複呼叫：填完選項再叫一次就好。
   記住的值已經不在選項裡（標籤被刪掉、那一年的清單清空了）就不套，
   讓它留在預設——不要選一個不存在的值，那會變成空白一片。 */
function applyPref(id){
  const el=$('#'+id); if(!el) return;
  const v=loadPrefs()[id];
  if(v===undefined) return;
  if(el.type==='checkbox'){ el.checked=!!v; return; }
  if(el.tagName==='SELECT' && ![...el.options].some(o=>o.value===String(v))) return;
  el.value=String(v);
}
function wirePrefs(){
  REMEMBER.forEach(id=>{
    const el=$('#'+id); if(!el) return;
    applyPref(id);
    /* 用 addEventListener 不用 onchange——各個控制項本來就有自己的 onchange
       （換了要重畫／重查），指定 onchange 會把那些整個蓋掉。 */
    el.addEventListener('change', ()=>savePref(id, el.type==='checkbox'?el.checked:el.value));
  });
}
// 使用者回饋：「折扣」跟「買一送一」優惠程度差很多，拆成兩類（schema_v69 加了 bogo）
const FREE_LABEL={free_no_min:'免費・無低消',free_min:'免費・需消費',bogo:'買一送一',discount:'折扣',unknown:'其他／待確認'};
const MEM_LABEL={none:'免會員',app:'品牌 APP',line:'LINE',ocard:'Ocard',
                 card:'會員卡',tier:'需達等級',brand:'品牌會員',other:'其他'};
const TIER_LABEL={1:'品牌官方',2:'新聞媒體',3:'部落格',4:'社群貼文',5:'其他'};
// 可轉讓：App／網路會員發放的票券常常只是帳號裡的一組序號/QR code，兌換時
// 店員只掃碼、不會另外核對是不是本人——這種「不用出示證件」的券形同可轉讓。
// 跟會員取得方式（membership_type）是兩件事：本人怎麼拿到券 vs 拿到券之後
// 可不可以轉手給別人用，所以獨立成一個欄位，不是塞進既有欄位裡。
// 使用者回饋：「可轉讓」不好懂，直接寫「要不要本人出示證件」
const TRANSFER_LABEL={yes:'不用本人出示證件',no:'需本人出示證件',unknown:'尚未確認'};
const TIMINGS=['當日','當月','當週','當月＋當日','前後3天','前後7天','其他'];
// celine回饋：「19to1鮮選牛排專賣店」這種單店牛排館，不屬於速食／火鍋燒肉，
// 卻也不太敢選「連鎖餐廳」（沒有很多分店，感覺不算「連鎖」），結果只能選
// 「其他」——但「其他」在篩選時常被當成非餐飲類直接跳過，這筆優惠等於變相
// 消失在飲食類篩選結果外。原本「連鎖餐廳」底下其實已經混了王品牛排、小時
// 厚牛排等不見得每個人都認得是「連鎖」的品牌，把類別名稱拿掉「連鎖」兩字
// 改成「餐廳」，泛指各種內用型餐廳（含單店），跟「速食」「火鍋燒肉」的
// 界線更清楚，也不會逼單店老闆為了避嫌選到「其他」去。
// 既有資料庫裡舊的 category='連鎖餐廳' 要記得跑 schema_v51_category_restaurant.sql
// 把它們一起改成'餐廳'，不然舊資料的類別篩選會對不起來。
// celine：「提議新增分類標籤：燒肉、飲料、甜點、火鍋」——飲料、甜點（甜點烘焙，
// 連麵包店一起收）本來就是獨立類別，真正要拆的是「火鍋燒肉」：站上 73 筆裡
// 50 筆是鍋物、22 筆是燒肉，混在同一格等於兩種都篩不乾淨。
// 既有資料要跑 schema_v77_split_hotpot_bbq.sql 把那 73 筆分開，沒跑之前舊資料
// 還是顯示成「火鍋燒肉」（篩選列是照資料長出來的，所以不會壞，只是會多一格）。
const CATEGORIES=['速食','餐廳','火鍋','燒肉','飲料','甜點烘焙','零售美妝','娛樂樂園','其他'];
const COUNTIES=['全台','基隆市','台北市','新北市','桃園市','新竹市','新竹縣','苗栗縣','台中市',
 '彰化縣','南投縣','雲林縣','嘉義市','嘉義縣','台南市','高雄市','屏東縣','宜蘭縣','花蓮縣',
 '台東縣','澎湖縣','金門縣','連江縣'];

// 卡片類別小圓點顏色（低調的可掃描性提示，避免用整條色邊造成視覺過重）
const CAT_COLOR={'速食':'#c9852c','餐廳':'#8f5216','火鍋':'#a63d24','燒肉':'#7d3b2e',
  '火鍋燒肉':'#a63d24',   // v77 還沒跑之前的舊資料
  '飲料':'#3d7a63','甜點烘焙':'#b5658a','零售美妝':'#5b6f94','娛樂樂園':'#6a8f3d'};
const ICONS={
  check:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:4px"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
  chat:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:4px"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
  chevron:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
};

const esc = s => String(s ?? '').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* v200（OWASP A03）：投稿、修改建議填的「來源網址」是使用者給的字串，直接放進 href 的話
   javascript:、data: 這種網址一點就會執行。esc() 只擋得住跳出屬性，擋不住網址本身。
   只放行 http／https，其他一律不畫成連結。 */
const safeHref = u => /^https?:\/\//i.test(String(u ?? '').trim()) ? String(u).trim() : '';
const nt  = n => (n==null?'—':'$'+Number(n).toLocaleString('en-US'));
const note=(el,cls,html)=>{el.innerHTML=`<div class="note ${cls}">${html}</div>`};
/* celine（2026-10-29）：「其他人不該看到這個」。公開的地方（優惠／排行榜／排行程／我的，
   還有誰都打得開的對話框）出錯時不講「要跑哪一支 SQL」——is_admin 擋著也不行，那個判斷
   哪天錯了就是全站都看得到，她自己在那些頁面也不想看到。要跑什麼只寫在審核頁跟 MIGRATIONS.md。
   re 對到（表／欄位／函式還沒建起來）：只說還沒開放；其他真的錯誤才帶原文。
   回傳純文字，放進 innerHTML 之前要 esc。 */
const PUB_NOT_OPEN='這個功能還沒開放，晚點再試試看。';
const PUB_NOT_READY='暫時讀不到，晚點再試。';
/* v171 celine：「記得各式各樣的 error 都盡量不要跳英文出來，都要有中文解釋」。
   錯誤**顯示**出來之前一律經過這一支：認得的換成一句中文＋怎麼辦；已經是中文的（資料庫 trigger
   自己丟的「最多 100 趟」那種）照原樣；認不得的英文不給人看，給一句通用的中文。
   原文寫進 console，要查問題時打開開發者工具看得到。
   **只管顯示**：程式裡拿 error.message 判斷要不要退回舊查詢（/does not exist/、/expected_spend/…）
   的地方照樣讀英文原文，不能在源頭就翻掉，不然那些退路會全部失效。 */
const ZH_ERR=[
  [/exceed_egress|restricted due to|payment required|SXR_MAINT|^402$/i, '系統更新中，這裡暫時看不到，造成不便敬請見諒🙏'],
  [/failed to fetch|networkerror|load failed|network request failed|fetch failed|ERR_NETWORK|internet/i,
    '連不上網路或伺服器，請確認網路之後再試一次'],
  [/timeout|timed out|aborterror|aborted|statement timeout|57014/i, '伺服器回應太慢，請稍等一下再試一次'],
  [/jwt expired|invalid jwt|refresh token|session.*(expired|missing|not found)|auth session missing|PGRST30[0-9]/i,
    '登入過期了，請重新登入一次'],
  [/row-level security|permission denied|not authorized|unauthorized|42501|forbidden|^401$|^403$/i,
    '沒有權限做這件事（可能還沒登入、登入過期，或這一筆不是你的）'],
  [/duplicate key|23505|already exists|already registered/i, '這一筆已經有了，不用再送一次'],
  [/check constraint|23514|out of range|22003|value too long|22001/i, '有欄位的內容不符合規定（例如數字太大、字數太多），請檢查之後再送'],
  [/foreign key|23503/i, '相關的資料已經不在了（可能剛被刪掉），重新整理之後再試'],
  [/not-null|null value in column|23502/i, '有必填的欄位沒有填'],
  [/does not exist|schema cache|could not find|PGRST20[0-9]|42P01|42883|42703|relation/i, '這個功能還沒開放（資料庫還在更新）'],
  [/rate limit|too many requests|^429$|over_request_rate/i, '動作太頻繁了，請稍等一下再試'],
  [/payload too large|^413$|entity too large|file size/i, '檔案或內容太大了，請縮小一點再試'],
  [/invalid input syntax|22P02|invalid format|malformed/i, '有欄位的格式不對，請檢查之後再送'],
  [/popup|cancel|closed by user|access_denied/i, '登入被取消了，要的話再按一次登入'],
  [/^5\d\d$|internal server error|bad gateway|service unavailable|gateway timeout/i, '伺服器暫時出了點問題，請稍後再試一次'],
];
const ZH_ERR_DEFAULT='發生了沒預期到的錯誤，請稍後再試；一直發生的話，請用「我的」→「回報網站問題」告訴我們';
function zhErr(e){
  const raw = e==null ? '' : (typeof e==='string' ? e : (e.message ?? e.error_description ?? e.msg ?? String(e)));
  const code = e && typeof e==='object' ? String(e.code ?? e.status ?? '') : '';
  const m=String(raw||'').trim();
  if(/[一-鿿]/.test(m)) return m;                // 已經是中文（trigger 自己寫的、或翻過的）
  try{ if(m||code) console.warn('[壽星日] 錯誤原文：', m, code); }catch{}
  for(const [re, zh] of ZH_ERR) if(re.test(m) || (code && re.test(code))) return zh;
  return ZH_ERR_DEFAULT;
}
function pubErrText(error, prefix, re=/relation|does not exist|schema cache/i, missing=PUB_NOT_OPEN){
  const m=String(error?.message ?? error ?? '');
  return re.test(m) ? missing : prefix+zhErr(error);
}
// 管理員在審核清單處理完一筆（核可/退回）之後，清單／上方的洞察圖表通常
// 會整段重建，筆數變少或圖表高度改變，畫面就變矮或變高，瀏覽器常常會把
// 捲動位置夾回新的頁面範圍內——體感就是「處理完一筆，畫面突然跳回最
// 上面」，要重新往下滑才找得到下一筆待審項目。這裡在重建前先記住目前
// 捲動位置，等所有重建都做完了再設回去，不用跳動。
async function withScrollRestore(tasks){
  const y=window.scrollY;
  await Promise.all(tasks);
  window.scrollTo({top:y});
}

/* ---- 品牌名稱去重比對：投稿表單打字時即時提示、送出時再擋一次都靠這個。
   跟「大家最近投稿了什麼」共用同一份待審清單（PENDING_PREVIEW），這樣不只擋得住
   「跟已上架的重複」，也擋得住「別人剛好也在投同一家、還在審核中」這種情況。---- */
let PENDING_PREVIEW=[];
/* 比對用的正規化：全形轉半形（ＭＯＳ→MOS）、中文數字轉阿拉伯數字（五十嵐→50嵐、
   再睡五分鐘→再睡5分鐘）、去掉空白與標點。只在「比對」時用，畫面上顯示的永遠
   是原本的店名。合併面板的 mergeNorm 也指到這一支——兩邊用不同規則的話，會出現
   「投稿時說沒有重複、合併面板卻把這兩張列成重複」這種自己打自己臉的情況。 */
const CJK_D={'零':0,'一':1,'二':2,'三':3,'四':4,'五':5,'六':6,'七':7,'八':8,'九':9};
function cjkNum(s){
  return String(s||'')
    // 先處理有「十」的：十→10、五十→50、十二→12、五十五→55
    .replace(/([零一二三四五六七八九])?十([零一二三四五六七八九])?/g,
      (m,a,b)=>String((a?CJK_D[a]:1)*10+(b?CJK_D[b]:0)))
    .replace(/[零一二三四五六七八九]/g,c=>String(CJK_D[c]));
}
const normBrand = s => cjkNum(String(s||'').toLowerCase().normalize('NFKC'))
  .replace(/[\s\-_.·・、,／/()!?'’"“”「」&]/g,'');
/* 找出「可能是同一家」的既有優惠。回傳全部符合的（最多給呼叫端自己切），
   不是只回第一筆——同一個品牌站上可能有好幾張（不同分店、不同年度檔期），
   只丟第一筆出去，投稿的人很容易被導到不相干的那一張。
   排序：完全一樣的排最前面，其次是回報次數多的（比較可能是主要那一張）。 */
function similarBrands(name, pool){
  const bn=normBrand(name);
  if(bn.length<2) return [];
  return (pool||[]).filter(o=>{
    const on=normBrand(o.brand);
    return on && (on===bn || on.includes(bn) || bn.includes(on));
  }).sort((a,b)=>(normBrand(a.brand)===bn?0:1)-(normBrand(b.brand)===bn?0:1)
    || (b.reportCount||0)-(a.reportCount||0));
}
function findSimilarBrand(name){
  const approved=similarBrands(name, OFFERS);
  if(approved.length) return {kind:'approved', item:approved[0], items:approved.slice(0,3)};
  const pending=similarBrands(name, PENDING_PREVIEW);
  if(pending.length) return {kind:'pending', item:pending[0], items:pending.slice(0,3)};
  return null;
}

/* ---- 從優惠內文讀出「幾折／折多少錢」 ----

   使用者陳（2026-10-09，問題回報）：「很多優惠層級是折扣但都被選錯成其他的，
   或許可以在折扣後面括號標示 (如：打9折、折100元) 之類的，讓篩選功能真正達到
   分類目的~」

   「折扣」那一格本來在卡片上**什麼都不顯示**（其他三種都有標籤，只有它沒有），
   所以 180 筆折扣長得一模一樣，篩出來也分不出哪個划算。

   讀 180 筆實測：81 筆讀得到折數、20 筆讀得到折抵金額，合計 101 筆（56%）。
   讀不出來的就只標「折扣」，不要亂猜。

   兩個踩過的坑：
     「96折優惠券」  只抓一位數會變成「6折」——所以是 \d{1,2}
     「$20 折價券」  「折價」「折扣」「折抵」是一般用詞不是折數，要排掉，
                     不然會變成「20折」（實際是折 20 元）
   一段文字裡出現好幾個不同折數（「4 位以下 85 折、4 位以上 65 折」）也不標，
   標任何一個都是在誤導。 */
const RE_ZHE=/(?<![0-9.])(\d{1,2}(?:\.\d)?)\s*折(?![價扣抵讓])(起)?/g;
const RE_OFF=/(?:折|減|現折|折抵|折價券?)\s*\$?\s*(\d{2,4})\s*元?/g;
/* 數字寫在前面的講法也很常見：「$20 折價券」「300元優惠券」「折抵 500 元」。
   只有在跟上面那條讀出同一個數字、或上面那條讀不到時才採用；兩條讀出不同數字
   就整個不標（例如「滿 $500 折 $100 優惠券」那種）。 */
const RE_OFF2=/\$?\s*(\d{2,4})\s*元?\s*(?:折價券|折抵券|抵用券|優惠券|購物金|禮金)/g;
function discountLabel(text){
  const t=String(text||'').replace(/\n/g,' ');
  const zs=[...t.matchAll(RE_ZHE)].filter(m=>{ const n=Number(m[1]); return n>0 && n<100; });
  const uniq=new Set(zs.map(m=>m[1]));
  if(uniq.size===1) return zs[0][1]+'折'+(zs[0][2]?'起':'');
  if(uniq.size>1) return '';                 // 好幾種折數，標哪個都不對
  if(/半價/.test(t)) return '半價';
  const offs=new Set([...t.matchAll(RE_OFF)].map(m=>m[1]));
  if(!offs.size) [...t.matchAll(RE_OFF2)].forEach(m=>offs.add(m[1]));
  if(offs.size===1) return '折 $'+[...offs][0];
  return '';
}

function fromRow(r){return{
  id:r.id, brand:r.brand, category:r.category, regions:r.regions||[], regionNote:r.region_note||'',
  offer:r.offer, membership:r.membership||'', membershipType:r.membership_type||'brand',
  membershipCost:r.membership_cost||'free', freeTier:r.free_tier||'discount',
  advanceDays:r.advance_days, advanceNote:r.advance_note||'',
  timing:r.timing||r.offer_window||'當月', valueTwd:r.value_twd, minSpend:r.min_spend,
  expectedSpend:r.expected_spend??null,
  hours:Array.isArray(r.hours)?r.hours:null, hoursNote:r.hours_note||'',
  conditions:r.conditions||'', validity:r.validity||'', validityType:r.validity_type||'rolling',
  validFrom:r.valid_from, validUntil:r.valid_until,
  sources:r.sources||[], bestSource:(r.sources||[])[0]||null,
  verified:r.verified, lastChecked:r.last_checked, status:r.status,
  submittedBy:r.submitted_by, reviewNote:r.review_note||'',
  reportCount:r.report_count||0, lastUsedOn:r.last_used_on,
  successRate:r.success_rate, commentCount:r.comment_count||0,
  groupName:r.group_name||'',
  ratingAvg:r.rating_avg==null?null:Number(r.rating_avg),
  ratingCount:r.rating_count||0, wishCount:r.wish_count||0,
  createdAt:r.created_at,
  adminEditDiff:r.admin_edit_diff||null, requiresCompanion:!!r.requires_companion,
  transferable:r.transferable||'unknown',
  submitterName:r.profiles?.display_name||null};}

// v44 把 profiles 本表收緊成「只能看自己那列，或你是管理員」之後，好幾個
// 管理員後台清單（待審／已退回／已通過／使用回報／留言）還是用舊寫法直接
// embed profiles(display_name) 撈「別人」的暱稱，全部悄悄變成查不到、
// 顯示成「匿名」——不是新 bug，是 v44 那次改動的後遺症一直沒清乾淨。
// 統一寫成一個工具：把每一列某個 uuid 欄位收集起來，查一次 profiles_public
// （本來就設計成公開讀，不受收緊影響），結果掛回每一列的 `.profiles`，
// 下游 `.profiles?.display_name` 的用法完全不用改。
async function mergeProfileNames(rows, idField){
  const uids=[...new Set((rows||[]).map(r=>r[idField]).filter(Boolean))];
  if(!uids.length) return rows;
  const {data:pp}=await sb.from('profiles_public').select('id,display_name').in('id',uids);
  const nameMap=Object.fromEntries((pp||[]).map(p=>[p.id,p]));
  (rows||[]).forEach(r=>{ r.profiles=nameMap[r[idField]]||null; });
  return rows;
}

/* ===================================================================== */
// 種子資料（build.py 打包進 SEED 常數的內建優惠）用來立刻畫出第一版畫面。
// 這是為了壓低 CLS（版面跳動分數）——以前是空白／「資料載入中」等 Supabase
// 回應完才整片畫面跳出來，跳動幅度非常大。現在先用種子資料畫一次（零延遲），
// Supabase 回來後再用最新資料重畫一次；因為筆數跟版面都跟種子資料差不多，
// 第二次重畫造成的跳動會小很多。代價是極少數情況下，使用者會有一兩秒看到
// 略舊的資料（例如剛被管理員核可/退回的項目），之後就會自動換成最新的。
// bestSource 不再放在種子資料裡（每筆都跟 sources[0] 一模一樣，白白重複
// 存了一份），這裡自己算，跟下面 loadOffers(true) 讀 Supabase 資料時的
// `bestSource:(r.sources||[])[0]||null` 是同一套邏輯，行為完全不變。
const seedOffers=()=>SEED.offers.map((o,i)=>({...o, id:'seed'+i, status:'approved',
  bestSource:(o.sources||[])[0]||null,
  reportCount:0,lastUsedOn:null,successRate:null,commentCount:0}));
function paintOffers(){
  setTimeout(()=>{ try{ hideSplash(); }catch{} }, 0);   // v213 真的資料畫上去了，loading 頁淡出
  buildControls();
  render();
  loadSpendSummary();
  /* v183：「有沒有分店營業時間」本來每個人開站都問（一小時 915 次＋OPTIONS），可是那一列
     只在篩選裡——打開篩選才問；上次有選營業時間（記住的篩選）的才一開站就問。 */
  if(HOURS_F.mode) loadHoursAvail();
  renderA2hsPanel();
}

// 「本週新上架／自上次來訪新增」入口。要在 loadOffers(true) 把真正的優惠資料
// 灌進 OFFERS 之後才能算（在那之前 OFFERS 還是種子資料，createdAt 沒意義）。
// 登入的人用 profiles.last_seen_at 記上次來訪時間；訪客沒有帳號存這個，
// 退而求其次存在 localStorage。無論哪一種，看過一次之後就把時間更新成現在，
// 下次來訪才會是「新的」。
function renderNewOffersBanner(weekCount, sinceCount, shownIds){
  const box=$('#newOffersBanner'), txt=$('#newOffersText');
  if(!box) return;
  // 「自上次來訪」比「本週新上架」更貼身，有得選就優先講這個；沒有上次
  // 來訪紀錄（sinceCount 是 null，例如第一次來、或訪客清過快取）就退回講整週。
  let msg='';
  if(sinceCount!=null && sinceCount>0) msg = `自從你上次來訪後，新增了 <b>${sinceCount}</b> 筆優惠`;
  else if(weekCount>0) msg = `本週新上架 <b>${weekCount}</b> 筆優惠`;
  if(!msg){ box.classList.add('hidden'); return; }
  // 新上架裡有沒有跟你收藏過的類別重疊——收藏過飲料類的人，這種「跟你有關」
  // 的新優惠比單純的總數更容易吸引人點進去看，順便帶出收藏功能。
  const wishCats = new Set(OFFERS.filter(o=>WISH.has(String(o.id))).map(o=>o.category).filter(Boolean));
  if(wishCats.size){
    const matches=(shownIds||[]).map(id=>OFFERS.find(o=>String(o.id)===String(id)))
      .filter(o=>o && wishCats.has(o.category));
    if(matches.length){
      const cats=[...new Set(matches.map(o=>o.category))];
      msg += `<br><span style="font-size:.8rem;opacity:.9">其中 <b>${matches.length}</b> 筆是你收藏過的類別（${esc(cats.join('、'))}），別錯過</span>`;
    }
  }
  txt.innerHTML = msg;   // msg 只由自己算出來的整數與 esc() 過的類別名組成，這裡用 innerHTML 安全
  box.classList.remove('hidden');
  onlyNewActive=false;
  const btn=$('#btnOnlyNew');
  btn.textContent='只看新的'; btn.classList.remove('active');
}
const LAST_SEEN_EVERY_MS=6*60*60*1000;
async function checkNewOffers(){
  const live=OFFERS.filter(o=>o.status==='approved' || !o.status);   // offers_public 本來就只有已通過的
  const prevSeen = me ? (myProfile?.last_seen_at||null) : (localStorage.getItem('sxr_last_seen')||null);
  PREV_SEEN_AT = prevSeen;
  const weekIds = live.filter(o=>{ const d=daysSinceIso(o.createdAt); return d!=null && d<7; }).map(o=>o.id);
  const sinceIds = prevSeen ? live.filter(o=>o.createdAt && o.createdAt>prevSeen).map(o=>o.id) : [];
  const shown = (prevSeen && sinceIds.length) ? sinceIds : weekIds;
  NEW_OFFER_IDS = new Set(shown);
  renderNewOffersBanner(weekIds.length, prevSeen ? sinceIds.length : null, shown);
  // 更新「上次來訪」時間戳，留到下次來訪才會覺得這批是新的。
  const nowIso = new Date().toISOString();
  try{
    /* v195：每次打開都寫一次 last_seen_at（profiles 一天 811 次裡的大宗）。
       6 小時內再來不重寫——「自上次來訪的新優惠」本來就是以「一段時間沒來」為單位。 */
    const lastMs=Date.parse(myProfile?.last_seen_at||'')||0;
    if(me && sb){ if(Date.now()-lastMs>LAST_SEEN_EVERY_MS){
      await sb.from('profiles').update({last_seen_at:nowIso}).eq('id',me.id); if(myProfile) myProfile.last_seen_at=nowIso; } }
    else localStorage.setItem('sxr_last_seen', nowIso);
  }catch{ /* 更新失敗不影響瀏覽，安靜略過就好 */ }
}

// 分享連結（?offer=ID，見 #btnDtlShare）打開後，自動彈出該筆優惠的詳情視窗。
// 要在 loadOffers(true) 把真正的資料灌進 OFFERS 之後才能找得到，跟 checkNewOffers()
// 一樣的道理。不管有沒有找到都會把網址參數清掉，避免使用者重新整理／再分享
// 出去時網址一直帶著這個參數。
function clearDeepLinkParam(){
  if(!new URLSearchParams(location.search).has('offer')) return;
  const url=new URL(location.href);
  url.searchParams.delete('offer');
  history.replaceState(null,'',url.pathname+url.search+url.hash);
}
function openDeepLinkedOffer(){
  const id=new URLSearchParams(location.search).get('offer');
  if(!id){ return; }
  if(OFFERS.some(o=>String(o.id)===String(id))) openDetail(id);
  clearDeepLinkParam();
}
// 第一階段：完全不碰網路，用內建種子資料立刻畫出畫面。
// 這一步只依賴這個 <script> 自己內含的 SEED 常數，跟 config.js／Supabase SDK
// 有沒有載完全無關，所以不管 CDN 快或慢，使用者幾乎馬上就看得到滿版的卡片。
function paintSeedNow(){
  loadFilters();
  wirePrefs();
  applyLeanHome();
  WISH = new Set(JSON.parse(localStorage.getItem('sxr_wishlist')||'[]'));
  OFFERS = seedOffers();
  paintOffers();
}

// 動態載入一支外部 script，成功/失敗/逾時都會 resolve（不會讓呼叫端卡住）。
/* v200（OWASP A08）：從別人的 CDN 載的程式碼要帶 integrity——CDN 被入侵或檔案被換掉，
   瀏覽器比對雜湊不符就不執行（當成載入失敗，照原本的退路走）。自己站上的檔案不用。 */
function loadScriptTag(src, timeoutMs, integrity){
  return new Promise(resolve=>{
    let done=false;
    const finish=ok=>{ if(done) return; done=true; resolve(ok); };
    const s=document.createElement('script'); s.src=src;
    if(integrity){ s.setAttribute('integrity', integrity); s.setAttribute('crossorigin', 'anonymous'); }
    s.onload=()=>finish(true); s.onerror=()=>finish(false);
    document.head.appendChild(s);
    setTimeout(()=>finish(false), timeoutMs);
  });
}

// 第二階段：背景非同步接上 Supabase。config.js／SDK 最多各等 5 秒，
// 逾時就直接當離線模式繼續運作（畫面已經有種子資料撐著，不會整頁空白）。
/* SDK 的來源不只一個：主要用 jsdDelivr，連不上就換 unpkg 再試一次。
   手機網路或某些地區偶爾會卡在單一 CDN，備援一條路比什麼都有效。 */
/* v200（OWASP A08）：原本寫 @2（永遠拿最新的 2.x）又沒有 integrity——等於讓 CDN 上任何一版、
   任何被換掉的檔案都能在我們網站上執行。改成釘死跟站上那份同一版（2.117.3），各帶雜湊。
   jsDelivr 那份跟 vendor/supabase.min.js 一模一樣；unpkg 沒有 .min，用同一版的未壓縮檔。
   以後換 SDK 版本：vendor/ 那份、這兩個網址、SDK_SRI 三個一起換（雜湊用 openssl dgst -sha384 算）。 */
const SDK_URLS=[
  'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.117.3/dist/umd/supabase.min.js',
  'https://unpkg.com/@supabase/supabase-js@2.117.3/dist/umd/supabase.js'
];
const SDK_SRI={
  [SDK_URLS[0]]:'sha384-dl/4LkSyQ4uEucc48NM6VDZLAjLLq9yMzZ5JLXumBq7Ld33XBof73hseOqPhO89+',
  [SDK_URLS[1]]:'sha384-BWcjm9OdFth9TbhCxZPdm+gAOUMAzQy9nmTs12ioXdCcbVnJaPMn+fMUoQCLt60R',
};
/* SDK 一律先用自己站上那一份，CDN 只是備援。

   使用者 tomoe_hot（Threads 私訊）：
     10/20「壽星日 app 顯示離線模式查不到分店位置……這問題 app 才有」
     10/22「我剛看到你這訊息，去 app 點了〔排序〕〔篩選〕都沒反應，然後點〔附近〕
            出現（現在連不到資料庫…）**但我網路正常，頁面也重新整理了幾次**」

   v128 只讓「App 裡」（window.Capacitor 存在）先讀打包的那一份，理由是「線上沒有
   vendor/，不要讓訪客白白多一個 404」。但他第二次回報的訊息裡寫的是**「或頁面重新
   整理」——那是網頁版的句子**（App 裡會寫「把 App 關掉再打開」）。所以他用的根本
   不是 APK，是**「加到主畫面」的網頁版**，v128 那個判斷對他完全沒有生效。

   所以乾脆把 vendor/supabase.min.js 也放到網站上，**所有人都先讀自己站上那一份**：

     · 同網域，不會被擋、不受 CDN 連不連得到影響（這才是 10 秒逾時的根源）
     · 同網域 → service worker 會把它一起快取，沒網路也開得起來
     · 比 CDN 快：不用多一次 DNS／TLS

   ⚠️ 上傳網站時 vendor/supabase.min.js 要一起傳，漏掉的話會退回 CDN
      （還是會動，只是又回到原本那個會逾時的路）。

   v152：線上那份傳上去了，但**資料夾那一層被攤平了**——
   `/supabase.min.js` 是 200、`/vendor/supabase.min.js` 是 404（兩邊同樣 218,199
   bytes，就是同一個檔）。與其要求每次上傳都記得先建一個資料夾，不如兩個位置
   都找一次：先找 vendor/，沒有就找根目錄，兩邊都沒有才去 CDN。
   404 會立刻觸發 script 的 onerror，所以多試一次不會多等。 */
let SDK_FROM='';            // 最後是從哪裡載到 SDK 的，診斷資訊會用到
async function loadSupabaseSdk(){
  if(window.supabase) return true;
  for(const p of ['vendor/supabase.min.js','supabase.min.js']){
    await loadScriptTag(p, 10000);
    if(window.supabase){ SDK_FROM='本站'; return true; }
  }
  for(const url of SDK_URLS){
    await loadScriptTag(url, 10000, SDK_SRI[url]);
    if(window.supabase){ SDK_FROM=new URL(url).hostname; return true; }
  }
  SDK_FROM='都失敗';
  return false;
}
let PAGEVIEW_LOGGED=false;
/* celine／嵐：「google 登入還是按不下去」「回報紀錄都是 0」。
   兩個症狀其實是同一件事：config.js 或 Supabase SDK 只要載超過 5 秒就被判定逾時，
   整頁直接降級成「離線示範模式」——登入鈕變成「尚未啟用」、畫面換成內建種子資料
   （那份的回報次數全部是 0）。而且**一旦降級就再也不會自己好**，使用者要自己重新整理。
   手機網路慢一點、CDN 卡一下就會中，網站掛掉那幾天更是一直中。

   改法：逾時放寬到 10 秒、SDK 多一個備援 CDN、而且降級之後**背景繼續重試**，
   接上了就自動升級回連線模式（登入鈕、真實回報數自己回來，不用重新整理）。 */
async function connectLive(retry=0){
  const mb=$('#modeBanner');
  if(!window.SUPABASE_CONFIG) await loadScriptTag('config.js', 8000);
  if(!window.supabase) await loadSupabaseSdk();
  CFG = window.SUPABASE_CONFIG;
  HAS_CFG = !!(CFG && CFG.url && CFG.anonKey && !String(CFG.url).includes('你的專案代號'));
  HAS_SDK = !!window.supabase;
  LIVE = HAS_CFG && HAS_SDK && !IS_FILE;

  if(!LIVE){
    renderDiagnostics(mb);
    // 刻意「不」用 disabled——按下去要有回饋，告訴使用者卡在哪，
    // 而不是變成一顆按了沒反應的灰按鈕。
    $('#btnLogin').textContent = 'Google 登入（尚未啟用）';
    $('#btnLogin').style.opacity = '.55';
    paintSubmitGate();
    $('#footMode').textContent = '離線示範模式：資料為內建種子，無法登入或回報。';
    loadSiteStats(); registerSW();
    if(!PAGEVIEW_LOGGED){ PAGEVIEW_LOGGED=true; logEvent('pageview', {tab: location.hash||'offers'}); }
    clearDeepLinkParam();   // 離線模式打不開留言視窗，網址殘留 ?offer= 也沒意義，清掉就好
    // 不要就這樣放棄。檔案本來就不是從網站上載入的（IS_FILE）才沒救，
    // 其餘情況多半只是網路慢，等一下再試一次通常就接上了。
    if(!IS_FILE && retry<3) setTimeout(()=>connectLive(retry+1), 15000);
    return;
  }
  // 接上了（可能是重試才接上的）：把剛才降級時改掉的字樣復原
  $('#btnLogin').textContent = 'Google 登入';
  $('#btnLogin').style.opacity = '';

  sb = window.supabase.createClient(CFG.url, CFG.anonKey, {global:{fetch:sxFetch}});
  maybeProbeBackend();     // v169：資料庫被停掉的話自己掛「系統更新中」，不擋開站（v183：先看 Worker）
  const slowTimer=setTimeout(()=>{
    note(mb,'alert','<b>資料庫回應比較慢</b>——不是網站壞了，資料庫偶爾會慢個幾秒，請再等一下下。');
  },3000);
  try{
    sb.auth.onAuthStateChange((ev,s)=>{ if(ev==='USER_UPDATED') SESSION_UID=undefined; onSessionOnce(s); });
    // 優惠清單不需要先知道「你是誰」，所以跟登入狀態同時去拿，不要排隊等——
    // 手機上這兩趟各要好幾百毫秒，排隊就是多等一趟。
    const offersP = loadOffers();
    offersP.catch(()=>{});          // 先接住，真正的處理在下面的 await
    const {data:{session}} = await sb.auth.getSession();
    await onSessionOnce(session);
    await offersP;
    await checkNewOffers();         // 要先有 OFFERS 跟登入狀態才算得出「上次來訪之後新增的」
    renderSavingsSinceVisit();
    openDeepLinkedOffer();
    clearTimeout(slowTimer);
    if(!showOAuthError() && !PROFILE_ERROR) mb.innerHTML='';
    $('#footMode').textContent = '資料存於 Supabase，未登入也能瀏覽；回報與投稿需登入。';
  }catch(e){
    clearTimeout(slowTimer);
    // Supabase 連不上時，畫面已經是種子資料撐著了，不會整頁空白
    note(mb,'alert',
      `<b>連不上資料庫</b>（${esc(zhErr(e))}）——現在畫面上是內建的示範資料，
       <b>回報次數與省下金額都還不是真的</b>，等一下重新整理通常就會回來。`);
    // 站方自己看的那一行（閒置被暫停要 Restore project、Disk IO 拖垮要重啟）搬去 FIX-LOGIN.md 了
  }
  paintOffers();   // 不管成功或失敗，都用目前最新的 OFFERS 重畫一次
  loadSiteStats(); loadSiteAnnouncement(); loadSiteFlags(); registerSW();
  // 先降級成離線模式、後來重試才接上的話，上面已經記過一次瀏覽了，不要再記一次
  if(!PAGEVIEW_LOGGED){ PAGEVIEW_LOGGED=true; logEvent('pageview', {tab: location.hash||'offers'}); }
  startSurveyNudges();
  // 生日卡片最優先（一年就那幾天），再來是「要不要開定位」（celine：一打開網頁就問），
  // 更新紀錄的通知排最後，前面兩個有在跳就讓它下次再說。
  setTimeout(async()=>{
    maybeShowBirthdayCheer();
    // 跳了更新動畫，這一次就不再問定位、不跳更新通知——不要一打開連跳三個視窗
    if(maybeShowWhatsNew()) return;
    if(maybeShowPromo()) return;      // v203 好康地圖：跳了這次就不再問定位
    await maybeAskLocation();
    maybeShowUpdatesNudge();
  }, 1200);
}

/* ---- 成效追蹤：極簡事件記錄，失敗就默默略過，不能影響網站正常使用 ---- */
const SESSION_ID = (()=>{
  try{
    let s=localStorage.getItem('sxr_sid');
    if(!s){ s='s'+Math.random().toString(36).slice(2)+Date.now().toString(36); localStorage.setItem('sxr_sid',s); }
    return s;
  }catch{ return ''; }
})();
/* 事件改成「攢著一起送」。

   為什麼：一個人逛一圈可能記到五六筆（點開咖啡、點了站外連結、給了星等、
   按了「只看收藏」…），本來是一筆一個 POST。Log Ingestion 是按請求數算的，
   而這些事件沒有一筆需要「馬上」寫進去——反正是給管理員事後看的。

   唯一的例外是 pageview：排行榜的「即時在線人數」就是數最近有 pageview 的
   session，排隊到關頁面才送的話，那個數字會變成「幾分鐘前有幾個人」。

   送的時機：攢到 10 筆、或 15 秒後、或頁面要關／切到背景時。
   最後那個用 fetch 的 keepalive（跟 track.js 同一招）——supabase-js 在
   unload 的時候常常來不及送出去。 */
/* v183 celine：「Supabase 後台的 log 才知道是誰在大量呼叫，查看能不能減少」。
   2026-11-09 傍晚一小時 15,302 個請求、約 700 個 IP，最大宗就是這裡：
   site_events 的 POST 1,854 次＋瀏覽器自己先送的 OPTIONS（preflight）1,499 次。
   - pageview 也進佇列，3 秒內送（在線人數照樣即時），跟剛開站那幾筆合成一個請求
   - 其他事件攢 30 秒或 20 筆（原本 15 秒、10 筆）
   - 先送到我們自己的 Worker（/events）：用 text/plain、不帶自訂標頭，瀏覽器就不會先送
     OPTIONS；Worker 那端轉給 Supabase 是伺服器對伺服器，也沒有 preflight。
     Worker 還沒更新（沒有 /events）或失敗，這一批就直接送 Supabase，這次造訪之後都直接送。 */
const EV_QUEUE=[];
let EV_TIMER=null, EV_EDGE_OK=true;
const EV_BATCH_MS=30000, EV_PAGEVIEW_MS=3000, EV_MAX=20;
function postEventsDirect(rows){
  try{
    fetch(`${CFG.url}/rest/v1/site_events`, {
      method:'POST', keepalive:true,
      headers:{'Content-Type':'application/json', apikey:CFG.anonKey,
               Authorization:`Bearer ${CFG.anonKey}`, Prefer:'return=minimal'},
      body:JSON.stringify(rows),
    }).catch(()=>{});
  }catch{}
}
function flushEvents(){
  clearTimeout(EV_TIMER); EV_TIMER=null;
  if(!EV_QUEUE.length || !LIVE || !CFG?.url) return;
  const rows=EV_QUEUE.splice(0, EV_QUEUE.length);
  const api=edgeApi();
  if(api && EV_EDGE_OK){
    const fallback=()=>{ EV_EDGE_OK=false; postEventsDirect(rows); };
    try{
      fetch(`${api}/events`, {method:'POST', keepalive:true,
        headers:{'Content-Type':'text/plain'}, body:JSON.stringify(rows)})
        .then(r=>{ if(!r.ok) fallback(); }, fallback);
      return;
    }catch{ EV_EDGE_OK=false; }
  }
  postEventsDirect(rows);
}
function logEvent(type, meta={}){
  if(!LIVE) return;
  EV_QUEUE.push({event_type:type, session_id:SESSION_ID, user_id: me?.id||null, meta});
  if(EV_QUEUE.length>=EV_MAX) flushEvents();
  else if(type==='pageview'){ clearTimeout(EV_TIMER); EV_TIMER=setTimeout(flushEvents, EV_PAGEVIEW_MS); }
  else if(!EV_TIMER) EV_TIMER=setTimeout(flushEvents, EV_BATCH_MS);
}
document.addEventListener('visibilitychange', ()=>{ if(document.hidden) flushEvents(); });
addEventListener('pagehide', flushEvents);

/* celine：「幫我再多偵測有點進去品牌頁任何網址的」。

   用事件委派抓整個文件的 <a>，不是一條一條掛 onclick——頁尾那組連結之後如果
   搬位置、或是哪天在別的地方再放一次品牌頁的連結，都會自動被算到，不用記得
   回來補。比對的是網址本身，所以連結長在哪裡不重要。

   三條都是 target="_blank"，頁面不會離開，事件送得出去（不需要 sendBeacon）。
   about.html 是沒有這支程式的靜態頁，它自己有一小段同樣的記錄（見那個檔）。 */
/* 兩個 app 2026-10-15 從「封測報名表」換成 Google Play 的上架頁。新舊網址都留著比對，
   算同一個 to——這樣換連結前後的數字是連續的，不會看起來像「那天突然沒人點了」。 */
const OUT_LINKS=[
  {to:'brandpage',   re:/afortunadofu-bot\.github\.io\/celinefubrandpage/i},
  {to:'haokang',     re:/tw-deals\.pages\.dev/i},
  {to:'bandary',     re:/id=com\.bandary\.app|forms\.gle\/FhBJgWBWb72MCg5x5/i},
  {to:'relatestats', re:/id=com\.relatestats\.app|forms\.gle\/6HT4LzRSsPA76b6s7/i},
  {to:'threads',     re:/threads\.(com|net)\/@dayscount/i},
];
document.addEventListener('click', e=>{
  const a = e.target?.closest?.('a[href]');
  if(!a) return;
  const href = a.getAttribute('href') || '';
  const hit = OUT_LINKS.find(x=>x.re.test(href));
  if(hit) logEvent('studio_click', {to:hit.to, from:a.dataset.from||'footer'});   // v203 視窗那顆帶 data-from="popup"
}, true);   // 捕獲階段：就算有人中途擋掉冒泡也還是算得到

/* ---- 離線／登入失敗診斷：直接告訴使用者卡在哪 ---- */
/* 複製給我們的那段字。只有「查這個問題真的需要」的東西：
   沒有帳號、沒有位置、沒有任何可以認出是誰的資料。 */
function diagnosticText(){
  const sw = ('serviceWorker' in navigator)
    ? (navigator.serviceWorker.controller ? '有（已接管）' : '有（還沒接管）') : '沒有';
  return [
    '壽星日・連線狀況',
    `更新版本：${(SITE_UPDATES[0]||{}).date||'不明'}`,
    `開啟方式：${IN_APP?'App':(matchMedia('(display-mode: standalone)').matches?'加到主畫面':'瀏覽器')}`,
    `網址：${location.origin}`,
    `設定檔：${HAS_CFG?'有':'沒讀到'}`,
    `連線元件：${HAS_SDK?('有，來自 '+(SDK_FROM||'不明')):('載入失敗（'+(SDK_FROM||'不明')+'）')}`,
    `系統說有沒有網路：${navigator.onLine?'有':'沒有'}`,
    `離線快取：${sw}`,
    `瀏覽器：${navigator.userAgent}`,
  ].join(String.fromCharCode(10));   // 不寫跳脫字元：這份檔案常被腳本改，
 很容易被吃掉

}
function renderDiagnostics(mb){
  /* 一般使用者（線上或 App）看到的是人話，不是我的除錯清單。
     下面那三行講的是 file://、config.js、CDN——對他們來說不但看不懂，
     而且沒有一條是他們能動手修的。開發機上照舊全部列出來。 */
  if(!IS_DEV){
    /* 使用者 tomoe_hot 連續兩天回報，兩次我都只能用症狀猜原因。所以多一顆
       「複製狀況」——按一下就把真正需要知道的幾個值複製起來，可以直接貼回來。
       比「請你截圖」好，因為真正的線索（SDK 從哪載、瀏覽器是什麼）畫面上看不到。 */
    mb.innerHTML = `<div class="note alert">
      <b>現在連不到資料庫</b>——畫面上是內建的示範資料（${SEED.offers.length} 筆），
      可以瀏覽跟篩選，但<b>回報次數、省下金額都還不是真的</b>，也沒辦法登入或投稿。<br>
      網路恢復之後會自動重新連上，${IN_APP?'或把 App 關掉再打開一次':'或重新整理一次'}。
      <div class="row" style="margin-top:10px">
        <button type="button" class="btn sm" id="btnCopyDiag">複製狀況回報給我們</button>
        <span class="hint" id="copyDiagMsg"></span>
      </div></div>`;
    const btn=mb.querySelector('#btnCopyDiag');
    if(btn) btn.onclick=async()=>{
      const txt=diagnosticText();
      let ok=false;
      try{ await navigator.clipboard.writeText(txt); ok=true; }catch{}
      if(!ok){
        // 有些手機瀏覽器不給 clipboard：退而求其次，選起來讓他自己複製
        const ta=document.createElement('textarea');
        ta.value=txt; ta.style.cssText='position:fixed;left:0;top:0;width:96%;height:120px;z-index:9999';
        mb.appendChild(ta); ta.focus(); ta.select();
        try{ ok=document.execCommand('copy'); }catch{}
        if(ok) ta.remove();
      }
      mb.querySelector('#copyDiagMsg').textContent =
        ok ? '已複製，貼給我們就好' : '複製失敗，上面那塊字請手動選起來複製';
    };
    return;
  }
  const rows = [
    [!IS_FILE, '用 http 開啟網站',
     '你現在是用 <code>file://</code> 直接雙擊開檔。<b>Google 登入不接受 file:// 來源</b>，' +
     '這就是登入按鈕沒反應的原因。<br>解法：在這個資料夾執行 <code>python serve.py</code>，' +
     '改從 <code>http://localhost:5173</code> 開啟；或部署到 Cloudflare Pages 後從網址開啟。'],
    [HAS_CFG, '找到 config.js 並已填入金鑰',
     '沒讀到 <code>config.js</code>，或裡面還是範例值。<br>' +
     '解法：把 <code>config.example.js</code> 複製成 <code>config.js</code>，' +
     '填入 Supabase 的 Project URL 與 anon key。' +
     '<b>部署到 Cloudflare Pages 時，config.js 也要一起上傳</b>——只傳 index.html 會變成這樣。'],
    [HAS_SDK, '載入 Supabase SDK',
     '從 CDN 載入 SDK 失敗，可能是沒網路或被防火牆擋住。'],
  ];
  const bad = rows.filter(r=>!r[0]);
  mb.innerHTML = `<div class="note ${bad.length?'alert':''}">
    <b>目前是離線示範模式</b>——顯示 ${SEED.offers.length} 筆內建資料，可以瀏覽與篩選，
    但無法登入、投稿或回報。<br><br>
    ${rows.map(([ok,title,fix])=>
      `<div style="margin:6px 0">${ok?'✓':'✗'} <b>${title}</b>${ok?'':'<br><span style="margin-left:16px;display:inline-block">'+fix+'</span>'}</div>`
    ).join('')}
  </div>`;
}

let PROFILE_ERROR=false;
/* 個人檔案（暱稱、是不是管理員、有沒有被停權）在這個分頁裡存一份，10 分鐘內
   重開、切分頁、換網址都不用再查一次。

   為什麼只存 10 分鐘、而且只存在 sessionStorage：這一列決定「你是不是管理員」
   跟「有沒有被停權」。存太久的話，剛被停權的人還能繼續操作一陣子；存在
   localStorage 的話連關掉瀏覽器都還在。10 分鐘＋關掉分頁就沒了，是「省一次
   查詢」跟「權限要很快生效」之間的折衷。

   另外：任何寫入被資料庫擋下來（RLS 拒絕）時會強制重查一次——被停權的人
   第一次按下去就會立刻發現自己的狀態變了，不用等那 10 分鐘。 */
const PROFILE_TTL_MS=10*60*1000;
function cachedProfile(uid){
  try{
    const raw=JSON.parse(sessionStorage.getItem('sxr_profile')||'null');
    if(raw && raw.id===uid && Date.now()-raw.at<PROFILE_TTL_MS) return raw.row;
  }catch{}
  return null;
}
function cacheProfile(uid, row){
  try{
    if(row) sessionStorage.setItem('sxr_profile', JSON.stringify({id:uid, at:Date.now(), row}));
    else sessionStorage.removeItem('sxr_profile');
  }catch{}
}
function forgetProfile(){ cacheProfile(null, null); }
/* v185：supabase-js 一開站就會自己發一次 INITIAL_SESSION（加上我們自己 getSession 之後再叫一次），
   之後每次切回這個分頁、每小時換 token 也會再發 SIGNED_IN／TOKEN_REFRESHED——同一個人的話，
   收藏、用過的、評分、通知都一樣，不用整套重載（每次 4 個請求＋4 個 OPTIONS）。
   Logs Explorer 11/10：登入的人一小時每人 8～9 次 wishlist、7 次 offer_ratings，就是這個。
   換了人（登入／登出）、或帳號資料改了（USER_UPDATED）才重跑。 */
let SESSION_UID, SESSION_P=null;
function onSessionOnce(s){
  const uid=s?.user?.id||null;
  if(SESSION_P && uid===SESSION_UID){ if(s?.user) me=s.user; return SESSION_P; }
  SESSION_UID=uid;
  return (SESSION_P=onSession(s));
}
async function onSession(s){
  me = s?.user || null;
  PROFILE_ERROR=false;
  if(me){
    const hit=cachedProfile(me.id);
    const {data,error} = hit ? {data:hit, error:null}
      : await sb.from('profiles').select('*').eq('id',me.id).single();
    if(!hit) cacheProfile(me.id, data||null);
    if(error || !data){
      // profiles 沒查到列，最常見原因是這個帳號在 schema.sql 的自動建檔 trigger
      // 安裝之前就登入過，導致 profiles 表根本沒有這一列。
      // 不要靜默失敗——把 user id 直接秀出來，讓使用者能貼去 SQL 裡查。
      myProfile = null; PROFILE_ERROR=true; forgetProfile();
      note($('#modeBanner'),'alert',
        `<b>讀不到你的個人檔案</b>（${esc((error?zhErr(error):'查無資料'))}）。<br>
         你的帳號 id：<code>${esc(me.id)}</code>　信箱：<code>${esc(me.email||'—')}</code><br>
         重新整理一次試試；還是不行的話，用「回報網站問題」把上面的帳號 id 傳給我們
         （「我的」分頁下方也有，可以直接複製）。`);
      // 補建個人檔案要跑哪一支寫在 MIGRATIONS.md，不寫給使用者看（見 pubErrText 上面）
    } else {
      myProfile = data;
    }
  } else myProfile = null;
  paintAuth();
  renderMyDebug();
  /* 開場只載「不在那個分頁也會用到的」——其餘的切到分頁才載（ensureTabData）。
     Log Ingestion 是按請求數算的，而登入一次本來會連打九支，其中六支是
     「我的」跟「審核」分頁裡的東西，可能整場都不會被點開。
       收藏／用過了  → 優惠卡片上的書籤跟「已用」要對
       我的評分      → 排行榜的「還沒評分」提示跟詳情頁的星等要對
       通知數字      → 鈴鐺的紅點在每一頁都看得到
       flushPendingReport → 補送上次沒送成功的回報，不能拖 */
  if(me){ loadMyBoot(); flushPendingReport(); }
  else { $('#pendPreviewPanel').classList.add('hidden'); $('#pendEditsPreviewPanel').classList.add('hidden'); $('#btnNotif').classList.add('hidden'); }
  /* 管理員那一包有十幾支查詢，開場全部打完等於每次重新整理就是十幾次請求——
     而且大部分時候根本沒點進「審核」。改成切到那個分頁才載，只留徽章那一支
     （不載的話就看不到「有幾筆待審」，那顆紅點是整個審核流程的入口）。 */
  if(myProfile?.is_admin) loadPendingBadge();
  /* v156：人正站在「排行程」上的時候登入／登出，那一頁要跟著換——不然登入完
     還看到「登入之後就能排行程」，或登出了還留著上一個人的行程。 */
  // 「大家的行程」也要重抓：哪幾趟是「你的」、你收藏了哪幾趟，換了人就不一樣
  if(ACTIVE_TAB==='trip'){ loadPlans(); loadMyVenueSuggestions(); SHARED=null; loadShared(); }
}

/* ---- P0：管理員權限診斷區。永遠顯示（登入後），出問題時使用者能直接複製這裡的資訊。 ---- */
function renderMyDebug(){
  const box=$('#myDebug'), body=$('#myDebugBody');
  const admin = myProfile?.is_admin;
  // 這區塊是給「管理員權限出問題」時排查用的，一般民眾平常用不到，
  // 不要每個登入的人都看到自己的帳號 id／權限狀態這種偏內部的資訊。
  if(!me || !(admin || PROFILE_ERROR)){ box.classList.add('hidden'); return; }
  box.classList.remove('hidden');
  body.innerHTML=`
    <dt>登入信箱</dt><dd>${esc(me.email||'—')}</dd>
    <dt>帳號 id</dt><dd style="word-break:break-all">
      <code id="myUid">${esc(me.id)}</code>
      <button class="btn sm" id="btnCopyUid" type="button" style="margin-left:6px;padding:2px 9px">複製</button></dd>
    <dt>個人檔案</dt><dd>${myProfile?'已建立':'<span style="color:var(--alert)">找不到——重新整理一次；還是不行就把上面的帳號 id 回報給我們</span>'}</dd>
    <dt>管理員權限</dt><dd>${admin
      ? '<b style="color:var(--free)">是</b>'
      : '<span style="color:var(--ink-3)">否——如果剛設定過，請登出重新登入一次讓網站重讀權限</span>'}</dd>`;
  const cp=$('#btnCopyUid');
  if(cp) cp.onclick=()=>{
    navigator.clipboard?.writeText(me.id).then(()=>{ cp.textContent='已複製'; setTimeout(()=>cp.textContent='複製',1500); });
  };
}

/* ---- 訪客在「我的」分頁點了需要登入的按鈕時，把畫面捲到上面那張登入卡片
   並閃一下外框——比單純跳提示字更容易讓人注意到「原來上面就有登入按鈕」。 ---- */
function promptMineLogin(){
  const box=$('#mineLoginCta');
  if(!box||box.classList.contains('hidden')) return;
  box.scrollIntoView({behavior:'smooth', block:'center'});
  box.style.transition='box-shadow .3s';
  box.style.boxShadow='0 0 0 3px rgba(166,61,36,.35)';
  setTimeout(()=>box.style.boxShadow='', 1600);
}

/* ---- 用一般民眾的樣子看（celine：「管理員要可以有個按鈕，其他分頁都變成
   一般民眾模式」）--------------------------------------------------------

   比「把管理員欄位藏起來」更根本的問題是：**你根本看不到民眾看到的版本**。
   你的畫面永遠有第五個分頁、永遠有編輯鈕、永遠看得到待審的東西，所以版面
   出問題時你是最後一個發現的人。

   做法是把 myProfile 換成一份 is_admin 為 false 的副本，整站重畫。全站有
   四十幾個地方在問 `myProfile?.is_admin`——與其一個一個改成新的判斷式
   （四十幾個改錯一個就是一個漏洞或一個壞掉的功能），不如換掉它們共同問的
   那個東西。切回來就把原本那份放回去。

   ⚠️ 這**只影響畫面**，資料庫的權限一點都沒變——你在這個模式下還是改得動
   資料。所以它是預覽功能，不是防誤觸的保險，橫幅上也是這樣寫的。

   刻意**不記住**：重新整理就回到管理員。記住的話，隔天打開看到自己沒有
   「審核」分頁，第一個念頭會是「我的權限是不是掉了」。 ---- */
let PUBLIC_PREVIEW=false, ADMIN_PROFILE=null;
function setPublicPreview(on){
  on=!!on;
  if(on===PUBLIC_PREVIEW) return;
  if(on){
    if(!myProfile?.is_admin) return;     // 本來就不是管理員，沒什麼好預覽的
    ADMIN_PROFILE=myProfile;
    myProfile={...myProfile, is_admin:false};
    PUBLIC_PREVIEW=true;
    // 人就站在「審核」分頁上的話，那個分頁正要消失，先把他帶回「優惠」
    if(!$('#tab-admin').classList.contains('hidden'))
      document.querySelector('.tab[data-tab="browse"]')?.click();
  }else{
    if(ADMIN_PROFILE) myProfile=ADMIN_PROFILE;
    ADMIN_PROFILE=null;
    PUBLIC_PREVIEW=false;
  }
  $('#previewBanner')?.classList.toggle('hidden', !PUBLIC_PREVIEW);
  const btn=$('#btnPublicPreview');
  if(btn) btn.textContent=PUBLIC_PREVIEW?'回到管理員':'切成一般民眾模式';
  paintAuth();          // 「審核」分頁、名字旁邊的「管」徽章
  renderMyDebug();      // 「帳號與權限」那一塊是管理員專屬的
  render();             // 卡片上的編輯／查證鈕
  logEvent('public_preview', {on:on?1:0});
}
function paintAuth(){
  const on=!!me;
  $('#btnLogin').classList.toggle('hidden',on);
  $('#btnLogout').classList.toggle('hidden',!on);
  // 「我的」分頁：沒登入時這幾個區塊本來就是空的（省下多少／徽章／回報／投稿
  // 都要 user_id 才查得到資料），與其讓訪客看到一片空白覺得網站壞了，不如
  // 收起來、換成上面那張「登入解鎖」卡片講清楚登入能多拿到什麼。
  $('#mineLoginCta').classList.toggle('hidden',on);
  // 這五塊本來包在 #mineAuthedPanels 裡一起切，拆開是為了讓「自訂順序」能把它們
  // 跟其他區塊一起排。用 authed-off（不是 hidden）才不會跟 badgesPanel 自己的
  // hidden 打架：登入了但還沒拿到徽章時，徽章那塊要繼續藏著。
  $$('.authed-only').forEach(el=>el.classList.toggle('authed-off',!on));
  // 排行榜本身公開不用登入就看得到，但「自己有沒有機會上榜」是登入才有意義
  // 的事——訪客逛排行榜時正是最容易被「原來還可以這樣」說服的時機點。
  $('#lbLoginHint').classList.toggle('hidden',on);
  $('#uAvatar').classList.toggle('hidden',!on||!myProfile?.avatar_url);
  // 管理員標示獨立成自己的小徽章，不要跟名字擠在同一個會截斷（ellipsis）的框裡——
  // 不然手機版名字一長，「管理員」三個字常被切成「管…」，看起來很怪。
  $('#uName').textContent = on ? (myProfile?.display_name||'壽星') : '';
  $('#uAdminBadge').classList.toggle('hidden', !(on&&myProfile?.is_admin));
  if(on&&myProfile?.avatar_url){
    const ua=$('#uAvatar'), s=avatarSrc(myProfile.avatar_url);
    if(s!==myProfile.avatar_url) ua.dataset.orig=myProfile.avatar_url; else delete ua.dataset.orig;
    ua.src=s;
  }
  renderAvatarEditor();
  $$('.tab[data-tab="admin"]').forEach(t=>t.classList.toggle('hidden',!myProfile?.is_admin));
  if(myProfile){
    $('#optLeaderboard').checked = !!myProfile.show_on_leaderboard;
    // 生日存在個人資料裡，登入/資料回來後直接帶入，不用每次都重選。
    if(myProfile.birth_month){
      $('#bmonth').value=String(myProfile.birth_month);
      $('#bday').value=myProfile.birth_day?String(myProfile.birth_day):'';
      renderPlanner();
      renderReminders();
      // 開場跑 maybeShowBirthdayCheer() 時通常還沒登入完、生日還沒帶進來，這裡再試一次
      maybeShowBirthdayCheer();
    }
    // 第二組生日（家人／另一半）
    ALT_B={label:myProfile.alt_label||'', month:myProfile.alt_birth_month||0, day:myProfile.alt_birth_day||0};
    if($('#altLabel')){
      $('#altLabel').value=ALT_B.label;
      $('#altMonth').value=ALT_B.month?String(ALT_B.month):'';
      $('#altDay').value=ALT_B.day?String(ALT_B.day):'';
    }
    renderAltBdayHint();
    renderReminders();
  }
  paintSubmitGate();
  // 登入後名字／管理員徽章／頭像都可能讓 header 那一列變高或變成兩行，
  // 重量一次高度，不然黏住的搜尋列會跟 header 疊在一起。
  syncHeaderHeight();
}

/* ---- 優惠清單：這台裝置上先存一份，10 分鐘內重開不用再跟資料庫要 ----
   celine：「之前開啟網頁也慢慢的」。開場這一筆 `select * from offers_public`
   是整個開場最重的一次往返：390 筆、每筆都帶 sources／sub_offers 等 jsonb，
   大約 600KB，而且資料庫那邊還要現算每一筆的回報數／留言數／評分／收藏數
   （v79 把那段從「每筆優惠各跑四支子查詢」改成先彙總再接回去）。
   同一個人十分鐘內重開、或在分頁之間切來切去，沒必要再付一次這個成本。

   刻意「不」在快取還新的時候偷偷再查一次——那樣畫面是快了，資料庫的負擔
   卻一點都沒少，而現在要省的就是資料庫。過期（或剛回報完、剛投稿完要看最新
   狀態）才真的去查。 ---- */
const OFFERS_CACHE_KEY='sxr_offers_cache', OFFERS_TTL_MS=10*60*1000;
function readOffersCache(){
  try{
    const raw=JSON.parse(localStorage.getItem(OFFERS_CACHE_KEY)||'null');
    if(raw && Array.isArray(raw.rows) && Date.now()-raw.at<OFFERS_TTL_MS) return raw.rows;
  }catch{}
  return null;
}
/* v210：送回報、給星等、留言之後，原本整包優惠重抓（繞過 Worker 直接問 Supabase，壓縮後 100 多 KB、
   未壓縮 700 多 KB）——只是為了讓那一張卡片上的次數、星等、留言數更新。改成只抓那幾筆（約 1 KB），
   換進 OFFERS，本機快取裡的那幾列也一起換。抓失敗就算了，畫面上舊數字頂著，下次開站就對了。 */
async function refreshOffers(ids){
  ids=[...new Set((ids||[]).map(Number).filter(Number.isFinite))];
  if(!ids.length || !LIVE || !sb) return false;
  try{
    const {data,error}=await sb.from('offers_public').select('*').in('id',ids);
    if(error || !Array.isArray(data)) return false;
    const byId=new Map(data.map(r=>[String(r.id), r]));
    OFFERS=OFFERS.map(o=>byId.has(String(o.id)) ? fromRow(byId.get(String(o.id))) : o);
    try{
      const raw=JSON.parse(localStorage.getItem(OFFERS_CACHE_KEY)||'null');
      if(raw && Array.isArray(raw.rows)){
        raw.rows=raw.rows.map(r=>byId.get(String(r.id))||r);
        localStorage.setItem(OFFERS_CACHE_KEY, JSON.stringify(raw));
      }
    }catch{}
    return true;
  }catch{ return false; }
}
function writeOffersCache(rows){
  // 存不下（隱私模式、容量滿）就算了，純粹是加速用的東西，不能因此壞掉
  try{ localStorage.setItem(OFFERS_CACHE_KEY, JSON.stringify({at:Date.now(), rows})); }catch{}
}
/* 邊緣快取（Cloudflare Worker，見 worker/offers-cache.js）。
   config.js 裡有設 window.OFFERS_API 才會用；沒設就跟以前一樣直接問 Supabase。

   前端的 localStorage 快取只能讓「同一台裝置」不重複查，新訪客還是每人各查一次；
   這一層是大家共用的——不管一小時來 10 個人還是 10000 個人，Supabase 都只被打 6 次。
   Supabase 掛掉時 Worker 還會把最後一份好的資料頂出來（最多 24 小時）。 */
function edgeApi(){
  const base=String(window.OFFERS_API||'').trim().replace(/\/+$/,'');
  return /^https?:\/\//.test(base) ? base : '';
}
/* v185：排行榜上每個人的頭像都是直接跟 Supabase Storage 拿——每位看排行榜的人、每一張各算一個請求
   （11/10 一小時 190 次）。頭像檔名每次上傳都不一樣（內容不會變），改走 Worker 的 /img/，
   Cloudflare 存一份，大家共用。Worker 還沒更新（/img/ 404）就換回原本的網址（下面的 error 監聽）。 */
function avatarSrc(u){
  const api=edgeApi(), pre=CFG?.url ? `${CFG.url}/storage/v1/object/public/` : '';
  if(!api || !pre || typeof u!=='string' || !u.startsWith(pre)) return u;
  const rel=u.slice(pre.length);
  return /^avatars\/[0-9a-f-]{36}\/[\w.-]{1,100}$/i.test(rel) ? `${api}/img/${rel}` : u;
}
function avatarImgAttrs(u){
  const s=avatarSrc(u);
  return `src="${esc(s)}"${s!==u?` data-orig="${esc(u)}"`:''}`;
}
document.addEventListener('error', e=>{
  const t=e.target;
  if(t && t.tagName==='IMG' && t.dataset && t.dataset.orig && t.getAttribute('src')!==t.dataset.orig){
    t.src=t.dataset.orig; delete t.dataset.orig;
  }
}, true);
const EDGE_AT={};   // 每個端點拿到的那份是 Worker 什麼時候從 Supabase 抓的（v183 判斷資料庫活著沒）
async function edgeFetch(path){
  const base=edgeApi();
  if(!base) return null;
  try{
    const r=await fetch(`${base}${path}`);
    if(!r.ok) return null;
    const j=await r.json();
    if(j && j.at) EDGE_AT[path]=j.at;
    return (j && j.data!=null) ? j.data : null;
  }catch{ return null; }
}
/* 排行榜那一頁的公開統計，走同一層邊緣快取（Worker 的 /board）。

   為什麼：量出來每開一次排行榜就是 14 個請求、32KB（gzip 後的真實流量）直接打
   Supabase。免費方案一個月 5GB egress，2026-10-12 已經 5.04/5GB——排行榜就是
   最大那一塊。這 14 份全部是公開統計，每個人看到的都一樣，本來就該共用一份。

   拿不到就回 null，呼叫端各自退回原本的直接查詢——Worker 掛掉、或 config.js
   沒設 OFFERS_API 的站台，行為跟以前完全一樣。 */
let BOARD_BUNDLE=null, BOARD_BUNDLE_AT=0, BOARD_BUNDLE_FAIL_AT=0, BOARD_INFLIGHT=null;
const BOARD_BUNDLE_TTL_MS=10*60*1000, BOARD_BUNDLE_RETRY_MS=60*1000;
async function boardBundle(force){
  if(!edgeApi()) return null;
  const now=Date.now();
  if(!force && BOARD_BUNDLE && now-BOARD_BUNDLE_AT<BOARD_BUNDLE_TTL_MS) return BOARD_BUNDLE;
  /* 剛剛才失敗過就先不要再試。排行榜那一頁有三個地方會問這一包
     （排行榜本體、最近動態、貢獻度榜），Worker 還沒更新到有 /board 的版本時，
     不擋的話等於每次進排行榜就白打三次。 */
  if(!force && BOARD_BUNDLE_FAIL_AT && now-BOARD_BUNDLE_FAIL_AT<BOARD_BUNDLE_RETRY_MS) return BOARD_BUNDLE;
  // 同一時間只打一次：排行榜那頁有三個地方會問這一包，而且是同時問的
  if(!force && BOARD_INFLIGHT) return BOARD_INFLIGHT;
  BOARD_INFLIGHT=(async()=>{
    const d=await edgeFetch('/board');
    if(d && typeof d==='object'){ BOARD_BUNDLE=d; BOARD_BUNDLE_AT=Date.now(); BOARD_BUNDLE_FAIL_AT=0; }
    else BOARD_BUNDLE_FAIL_AT=Date.now();
    BOARD_INFLIGHT=null;
    return BOARD_BUNDLE;
  })();
  return BOARD_INFLIGHT;
}
/* 這一包裡有這個欄位就用它，沒有（上游那一份失敗了）就退回原本的查詢。
   注意判斷用 !=null：空陣列是合法的值（今天還沒有人收藏也是一種答案）。 */
function bundled(bundle, key, fallback){
  return (bundle && bundle[key]!=null) ? Promise.resolve({data:bundle[key]}) : fallback();
}
/* 開場那兩筆（公告、顯示開關）也走同一層邊緣快取。

   為什麼：Supabase 的 Log Ingestion 也超額了，而那個計費看的是**請求次數**
   不是大小——每位新訪客開場至少三個請求，前兩個每個人拿到的都一模一樣。
   公告那筆原本就在這台裝置上留 10 分鐘，但對「第一次來的人」沒有用，
   而新訪客正好是大宗。

   只快取 60 秒（Worker 那邊設的）：顯示開關是管理員即時在調的，關掉某個
   東西不該等十分鐘才在訪客那邊生效。
   拿不到就回 null，兩個呼叫端各自退回原本的查詢。 */
let BOOT_BUNDLE=null, BOOT_AT=0, BOOT_FAIL_AT=0, BOOT_INFLIGHT=null;
async function bootBundle(){
  if(!edgeApi()) return null;
  const now=Date.now();
  if(BOOT_BUNDLE && now-BOOT_AT<60*1000) return BOOT_BUNDLE;
  if(BOOT_FAIL_AT && now-BOOT_FAIL_AT<60*1000) return BOOT_BUNDLE;
  /* 公告跟顯示開關是同一個 tick 裡一起發動的，兩邊都會問這一包——沒有這個
     「同一時間只打一次」的鎖，兩個都會在對方回來之前各自發一個請求，
     等於白做了一半。（實測就是這樣：/boot 被打了兩次。） */
  if(BOOT_INFLIGHT) return BOOT_INFLIGHT;
  BOOT_INFLIGHT=(async()=>{
    const d=await edgeFetch('/boot');
    if(d && typeof d==='object'){ BOOT_BUNDLE=d; BOOT_AT=Date.now(); BOOT_FAIL_AT=0; }
    else BOOT_FAIL_AT=Date.now();
    BOOT_INFLIGHT=null;
    return BOOT_BUNDLE;
  })();
  return BOOT_INFLIGHT;
}
/* 開場先畫前 60 筆（celine：「先給前幾十筆、捲到再補後面」）。

   整包 482 筆是 91KB（gzip 後的真實流量）、未壓縮 671KB。在它傳完＋解析完之前，
   畫面上是內建的示範資料——那份的回報次數、省下金額全是 0（嵐回報過「明明很多人
   回報，但回報紀錄都是 0」就是在講這個畫面）。先拿 60 筆（約 14KB）把第一螢幕換成
   真的，剩下的在背景補。

   三個刻意的選擇：
   - Worker 那邊照 value_twd 由大到小給，跟網站預設的「依省最多」同一個排序，
     所以完整那包換上來的時候，前幾張卡片不會整個跳掉重排。
   - 完整那包先開始跑，預覽才去要——預覽只是順便，不能拖慢正事。網路夠快、
     完整那包先回來的話就直接跳過預覽，不要多閃一次。
   - loadOffers() 還是等完整那包到齊才回來，所以開場後面那些「標記已看過」
     之類的步驟永遠拿到的是完整資料，不會被半份資料影響。 */
let PREVIEW_ONLY=false;   // 只拿到預覽那 60 筆，完整那包還沒到（或掛了）
async function previewFirstOffers(fullPromise){
  if(!edgeApi()) return false;
  const first=await Promise.race([edgeFetch('/offers/first'), fullPromise.then(()=>null, ()=>null)]);
  if(!Array.isArray(first) || !first.length) return false;   // 舊版 Worker 沒這個端點就回 null
  OFFERS=first.map(fromRow);
  render();
  return true;
}
async function loadOffers(force){
  if(!force){
    const cached=readOffersCache();
    if(cached){ OFFERS=cached.map(fromRow); return; }
    // force 時刻意跳過邊緣快取：那是「自己剛回報／投稿完」才會用的路徑，
    // 要拿到最新的狀態，不能拿一份最多舊 10 分鐘的共用快取。
    const fullP=edgeFetch('/offers');
    const previewed=await previewFirstOffers(fullP);
    const rows=await fullP;
    if(Array.isArray(rows) && rows.length){
      OFFERS=rows.map(fromRow); writeOffersCache(rows);
      if(previewed) render();     // 預覽畫過一次了，這裡要再畫一次才會是完整的
      return;
    }
    // 預覽成功、完整那包卻掛了：預覽那 60 筆留著（真的資料，比示範資料好），
    // 下面再試一次直接問 Supabase
    if(previewed) PREVIEW_ONLY=true;
  }
  // PostgREST 的 max-rows 是 1000（v82 就是栽在這裡），`.limit(3000)` 擋不住。
  // 現在站上 426 筆還沒到，但總有一天會到——到的時候不能默默只顯示前 1000 筆。
  // 正好拿回 1000 筆就代表「可能被切掉了」，接著再撈下一頁，直到拿回來的不滿一頁。
  let data=null, error=null, page=0;
  for(;;){
    const r = await sb.from('offers_public').select('*').order('id',{ascending:true})
      .range(page*1000, page*1000+999);
    if(r.error){ error=r.error; break; }
    data = data ? data.concat(r.data||[]) : (r.data||[]);
    if((r.data||[]).length<1000 || page>=4) break;   // 最多 5 頁，避免無限撈
    page++;
  }
  // 嵐：「明明很多人回報，但回報紀錄都是 0」。讀不到真資料時畫面會退回內建的
  // 示範資料，那份的回報次數、省下金額全部是 0——不講清楚的話，看起來就像
  // 「大家的回報都不見了」。這裡直接寫明現在看到的數字不是真的。
  if(error){
    // 預覽那 60 筆是真資料，這時候不能說「畫面上是示範資料」——那是另一回事
    note($('#modeBanner'),'alert', PREVIEW_ONLY
      ? `<b>只讀到前 ${OFFERS.length} 筆優惠</b>（${esc(zhErr(error))}）——剩下的暫時拿不到，`
        +`重新整理一次通常就會回來。`
      : `<b>優惠資料暫時讀不到</b>（${esc(zhErr(error))}）——現在畫面上是內建的示範資料，`
        +`<b>回報次數與省下金額都還不是真的</b>，重新整理一次通常就會回來。`);
    return;
  }
  PREVIEW_ONLY=false;
  OFFERS = data.map(fromRow);
  writeOffersCache(data);
}

/* ---- 待辦清單：未登入先存 localStorage，登入後自動合併上傳 ---- */
/* v193：登入後開場那四支（收藏、用過的、我的評分、未讀通知）併成一支 my_boot()。
   Logs Explorer 11/12～13 一天：wishlist 1,201、usage_reports 589、offer_ratings 287、
   notifications 273——每個登入的人每次打開都打一輪。
   還沒跑 schema_v193 的站台不會壞：呼叫失敗就讓四支各自去查，跟以前一模一樣
   （它們都接受「已經拿到的資料」，拿不到才自己查）。 */
async function loadMyBoot(){
  if(!LIVE||!me) return;
  let d=null;
  try{
    const {data,error}=await sb.rpc('my_boot');
    if(!error && data && typeof data==='object') d=data;
  }catch{}
  loadWishlist(d?.wish);
  loadMyUsedOffers(d?.used);
  loadMyRatings(d?.ratings);
  loadNotifCount(d?.unread);
}
async function loadWishlist(pre){
  if(!LIVE||!me) return;
  const localIds=[...WISH];
  if(localIds.length){
    const {error:mergeError}=await sb.from('wishlist').upsert(
      localIds.map(id=>({user_id:me.id, offer_id:Number(id)})),
      {onConflict:'user_id,offer_id', ignoreDuplicates:true});
    // 合併失敗（離線收藏的優惠剛好被下架、網路問題等）絕對不能還是清掉
    // localStorage——這是使用者在這台裝置上唯一還留著的一份收藏紀錄，
    // 清掉又沒同步成功，這幾筆就永遠救不回來了。失敗就留著、跳個提示，
    // 下次登入或重整還有機會再試一次合併。
    if(mergeError){
      note($('#modeBanner'),'alert',
        '這台裝置上的收藏還沒同步成功（'+esc(zhErr(mergeError))+'），先幫你保留著，重新整理或下次登入會再試一次。');
    } else {
      localStorage.removeItem('sxr_wishlist');
    }
  }
  // 剛把這台裝置上的收藏合併上去，my_boot 那份是合併前拿的，要重問一次
  const {data} = (Array.isArray(pre) && !localIds.length) ? {data:pre.map(offer_id=>({offer_id}))}
    : await sb.from('wishlist').select('offer_id').eq('user_id',me.id);
  WISH=new Set((data||[]).map(r=>String(r.offer_id)));
  if(NEAR_MAP) paintNearPins();     // 登入後收藏才讀得到，地圖要重畫一次
  render();
}
/* ---- 我自己回報過「用過了」的優惠：卡片列表要看得到，不然使用者送出回報後
   回到列表滑一輪，只看到全站彙總的「已用 N 次」，看不出裡面有沒有算到自己那筆。 ---- */
async function loadMyUsedOffers(pre){
  if(!LIVE||!me) return;
  const {data} = Array.isArray(pre) ? {data:pre.map(offer_id=>({offer_id}))}
    : await sb.from('usage_reports').select('offer_id').eq('user_id',me.id);
  MY_USED_OFFER_IDS=new Set((data||[]).map(r=>String(r.offer_id)));
  render();
  if(!$('#tab-mine').classList.contains('hidden')) renderMyWishlist();
  // v163 用過的在地圖上是綠色：回報完要重畫，「我用過的」那兩顆也看有沒有東西才出現
  $('#btnReportsMap')?.classList.toggle('hidden', !MY_USED_OFFER_IDS.size);
  if(NEAR.active) renderNearBar();
  if(NEAR_MAP) paintNearPins();
  renderVenueRecs();   // v203「照你的待辦清單」可以不算用過的：用過的清單回來要重算
}
$('#btnReportsMap').onclick=reportsToMap;
/* ---- 未登入時填好的使用回報，登入回來後自動補送 ---- */
async function flushPendingReport(){
  if(!LIVE||!me) return;
  let raw; try{ raw=sessionStorage.getItem('sxr_pending_report'); }catch{ return; }
  if(!raw) return;
  try{ sessionStorage.removeItem('sxr_pending_report'); }catch{}
  let p; try{ p=JSON.parse(raw); }catch{ return; }
  if(!p?.offer_id) return;
  const {offer_id,...rest}=p;
  const {error}=await sb.from('usage_reports').insert({...rest, offer_id:Number(offer_id), user_id:me.id});
  if(error){
    note($('#modeBanner'),'alert', error.code==='23505'
      ? '你登入前填的那筆回報沒有補送——這筆優惠你今天已經回報過了。'
      : '你登入前填的那筆回報補送失敗：'+esc(zhErr(error)));
    return;
  }
  note($('#modeBanner'),'good','✓ 已幫你把登入前填的使用回報送出了。');
  await loadOffers(true); render(); loadMyStuff(); loadSiteStats(true); loadMyUsedOffers();
}

/* ---- 收藏留言通知：收藏的店家有新留言時提醒你 ---- */
async function fetchNotifCount(){
  if(!LIVE||!me) return 0;
  // 用 read_at 欄位在前端算未讀數，不用 .is() 這種比較冷門的 filter 寫法，
  // 相容性比較好（有些精簡版 REST 介面/測試環境沒實作 .is()）。
  const {data,error}=await sb.from('notifications').select('read_at').limit(200);
  if(error) return 0;   // 舊版資料庫還沒跑 schema_v20，安靜失敗，不用整頁報錯打擾使用者
  return (data||[]).filter(r=>!r.read_at).length;
}
async function loadNotifCount(pre){
  if(!LIVE||!me){ $('#btnNotif').classList.add('hidden'); return; }
  $('#btnNotif').classList.remove('hidden');
  const n = Number.isFinite(Number(pre)) && pre!==null && pre!==undefined ? Number(pre) : await fetchNotifCount();
  $('#notifCount').classList.toggle('hidden', n===0);
  $('#notifCount').textContent = n>99?'99+':String(n);
}
const refreshNotifBadge = loadNotifCount;
async function openNotifDialog(){
  if(!LIVE||!me) return;
  $('#dlgNotif').showModal(); pushDlgHistory();
  const box=$('#notifList');
  box.innerHTML='<div style="color:var(--ink-3);font-size:.86rem">載入中…</div>';
  const {data,error}=await sb.from('notifications').select('*').order('created_at',{ascending:false}).limit(30);
  if(error){
    box.innerHTML=`<div class="note alert">${esc(pubErrText(error,'讀取失敗：',undefined,PUB_NOT_READY))}</div>`; return;
  }
  const rows=data||[];
  // 三種通知分開寫文案：管理員公告／問題回報的處理回覆／收藏店家留言。
  // 公告和問題回報回覆都沒有 offer_id，點了也不用（也不能）開優惠詳情視窗。
  const when=n=>`<span class="notif-when">${esc(fmtDT(n.created_at))}</span>`;
  const rowHtml=n=>{
    if(n.kind==='announcement') return `<div class="sub-item notif-item" style="${n.read_at?'':'background:var(--accent-soft)'}">
        <b>📢 ${esc(n.title||'公告')}</b>
        ${n.body_preview?`<span>${esc(n.body_preview)}</span>`:''}${when(n)}
      </div>`;
    if(n.kind==='feedback_reply') return `<div class="sub-item notif-item" style="${n.read_at?'':'background:var(--accent-soft)'}">
        <b>💬 你送出的回饋有回覆了</b>
        ${n.title?`<span class="notif-quote">你說：「${esc(n.title)}」</span>`:''}
        <span>${esc(n.body_preview||'')}</span>${when(n)}
      </div>`;
    // v217：問卷留言的回覆。title 是他當時留的話，讓他知道在回哪一則
    if(n.kind==='survey_reply') return `<div class="sub-item notif-item" style="${n.read_at?'':'background:var(--accent-soft)'}">
        <b>💌 謝謝你填問卷</b>
        ${n.title?`<span class="notif-quote">你說：「${esc(n.title)}」</span>`:''}
        <span>${esc(n.body_preview||'')}</span>${when(n)}
      </div>`;
    return `<div class="sub-item notif-item notif-row" data-offer="${esc(n.offer_id)}" style="cursor:pointer;${n.read_at?'':'background:var(--accent-soft)'}">
        <b>${esc(n.brand||'一則優惠')}</b>
        <span>${esc(n.actor_name||'一位使用者')} 留言：${esc(n.body_preview||'')}</span>${when(n)}
      </div>`;
  };
  box.innerHTML = rows.length ? rows.map(rowHtml).join('')
    : '<div style="color:var(--ink-3);font-size:.86rem">目前沒有通知。收藏的店家有新留言、你回報的問題或填的問卷有回覆時會出現在這裡。</div>';
  $$('.notif-row').forEach(row=>row.onclick=()=>{
    $('#dlgNotif').close();
    const id=row.dataset.offer;
    if(id) openDetail(id);
  });
  if(rows.some(n=>!n.read_at)){
    await sb.rpc('mark_notifications_read');
    refreshNotifBadge();
  }
}
$('#btnNotif').onclick=openNotifDialog;

/* ---- 管理員一鍵標記已查證，不用進編輯表單 ----
   同一家店常常不只一筆優惠（不同期間/不同分店），查證一次就把同品牌
   已上架的優惠都一起標記，不用一筆一筆點。 ---- */
async function setVerified(id, v){
  if(!LIVE||!myProfile?.is_admin) return;
  const {data:target,error:e0}=await sb.from('offers').select('brand').eq('id',id).single();
  if(e0){ alert('更新失敗：'+zhErr(e0)); return; }
  // 這個操作是「同品牌、已上架的全部一起標記」（同一家店常常好幾筆分店/檔期），
  // 大多數品牌其實只有一筆，點了就直接生效不用多問；但品牌底下不只一筆的話，
  // 影響範圍比管理員以為的「只有這一筆」大，先問一下比較保險。
  const {count}=await sb.from('offers').select('id',{count:'exact',head:true})
    .eq('brand',target.brand).eq('status','approved');
  if(count>1 && !confirm(`「${target.brand}」目前有 ${count} 筆已上架的優惠，這個操作會一次套用到全部——確定嗎？`)) return;
  const {error}=await sb.from('offers')
    .update({verified:v, last_checked:ISO(new Date())})
    .eq('brand',target.brand).eq('status','approved');
  if(error){ alert('更新失敗：'+zhErr(error)); return; }
  await loadOffers(true); render();
  loadApproved(); loadUsageReportsAdmin();
}

/* ---- 批次查證：使用回報清單上勾選多筆未查證的優惠，一次全部標記 ----
   跟 setVerified 一樣「查一次、同品牌全部一起過」，但這裡是先把選到的
   id 對應的品牌名稱去重蒐集起來，再一次 update，不用一筆一筆等 API 來回。 ---- */
async function bulkVerifyOffers(ids){
  if(!LIVE||!myProfile?.is_admin||!ids.length) return;
  const {data:rows,error:e0}=await sb.from('offers').select('brand').in('id',ids);
  if(e0){ alert('更新失敗：'+zhErr(e0)); return; }
  const brands=[...new Set((rows||[]).map(r=>r.brand))];
  if(!brands.length) return;
  // 跟 setVerified 一樣，勾選的筆數不等於實際會被套用到的筆數（同品牌其他
  // 分店/檔期也會一起變已查證）；勾選數跟實際受影響數對不上時才跳出來確認。
  const {count}=await sb.from('offers').select('id',{count:'exact',head:true})
    .in('brand',brands).eq('status','approved');
  if(count>ids.length && !confirm(`勾選了 ${ids.length} 筆，但同品牌加起來共有 ${count} 筆已上架優惠，這個操作會一次套用到全部——確定嗎？`)) return;
  const {error}=await sb.from('offers')
    .update({verified:true, last_checked:ISO(new Date())})
    .in('brand',brands).eq('status','approved');
  if(error){ alert('更新失敗：'+zhErr(error)); return; }
  await loadOffers(true); render();
  loadApproved(); loadUsageReportsAdmin();
}

// 收藏按鈕不只一個地方會出現（卡片格線、詳情彈窗、待辦清單分頁本身），
// 用 data-id 選 CSS class="wish" 的按鈕全部一起同步，不然在詳情彈窗按了
// 收藏，關掉彈窗後底下的卡片圖示還停在舊狀態，要等下次 render() 才會對。
function syncWishButtons(id, pressed){
  $$(`.wish[data-id="${id}"]`).forEach(b=>b.setAttribute('aria-pressed', String(pressed)));
}
/* ---- 收藏後提示「收到哪裡去了」----
   Cindy 回饋：「想請問怎麼看到自己儲存的東西」。登入後按收藏只有書籤圖示變色，
   完全沒說收進哪裡；待辦清單其實在「我的」分頁，但從「優惠」分頁看不出兩者
   有關係。第一次收藏時提示一次、附一顆直接跳過去的按鈕，之後不再打擾（跟
   未登入那兩段提醒一樣只提示一次，這個存 localStorage，換分頁重整也不會再跳）。 ---- */
function hintWishlistLocation(){
  try{
    if(localStorage.getItem('sxr_wish_where_hinted')) return;
    localStorage.setItem('sxr_wish_where_hinted','1');
  }catch{ return; }
  note($('#modeBanner'),'good',
    '已加入<b>待辦清單</b>！收藏的優惠都放在下方「我的」分頁。'
    +'<button type="button" class="btn sm" id="btnGoWishlist" style="margin-left:6px">去看看</button>');
  $('#btnGoWishlist').onclick=()=>{
    $('#modeBanner').innerHTML='';
    $('.tab[data-tab="mine"]').click();
    const p=$('#wishlistPanel');
    // 「我的」分頁的 panel 可以摺疊，使用者之前收起來的話要先打開，不然跳過去什麼都看不到
    if(p?.classList.contains('collapsed')) p.querySelector('h2')?.click();
    p?.scrollIntoView({behavior:'smooth',block:'start'});
  };
}
// 星號收藏時，放進「目前正在看的那份清單」——在媽媽的清單裡收藏就是收給媽媽的
function wishPersonNow(){ return (WL_PERSON==='me'||WL_PERSON==='all') ? null : WL_PERSON; }
async function toggleWish(id, btn){
  const has=WISH.has(String(id));
  has?WISH.delete(String(id)):WISH.add(String(id));
  syncWishButtons(id, !has);
  if(NEAR_MAP) paintNearPins();     // 地圖上那一點的顏色／存不存在要跟著改
  if(LIVE&&me){
    const {error}= has
      ? await sb.from('wishlist').delete().eq('user_id',me.id).eq('offer_id',Number(id))
      : await (async()=>{
          const person=wishPersonNow();
          const row={user_id:me.id, offer_id:Number(id)};
          let r=await sb.from('wishlist').upsert(person?{...row, person}:row,{onConflict:'user_id,offer_id'});
          // v71 還沒跑（沒有 person 欄位）：退回不帶清單
          if(r.error && person && /person|column|schema cache/i.test(r.error.message||''))
            r=await sb.from('wishlist').upsert(row,{onConflict:'user_id,offer_id'});
          return r;
        })();
    if(error){ has?WISH.add(String(id)):WISH.delete(String(id));
      syncWishButtons(id, has);
      alert(pubErrText(error,'收藏失敗：',/relation|does not exist/i)); return; }
    if(!has){
      hintWishlistLocation();
      const person=wishPersonNow();
      if(person) showToast(`已加到 ${person} 的清單`);
    }
  } else {
    localStorage.setItem('sxr_wishlist', JSON.stringify([...WISH]));
    // 只提醒一次就好，每按一次跳一次會很煩
    if(!has && !sessionStorage.getItem('sxr_wish_hinted')){
      try{ sessionStorage.setItem('sxr_wish_hinted','1'); }catch{}
      note($('#modeBanner'),'alert',
        '已先存在這台裝置上。<b>還沒登入的話，換裝置或清除瀏覽器資料就會不見</b>——登入後會自動幫你同步上去。');
    } else if(!has && WISH.size>=3 && !sessionStorage.getItem('sxr_wish_hinted_3')){
      // 收藏到第一筆時的提醒容易被滑過去，等累積到 3 筆、真的有東西可能弄丟
      // 的時候再加碼提醒一次，這時候「登入」對使用者來說才是真的划算的事。
      try{ sessionStorage.setItem('sxr_wish_hinted_3','1'); }catch{}
      note($('#modeBanner'),'alert',
        `你已經收藏 ${WISH.size} 個優惠了！<b>登入只要 Google 帳號一鍵完成</b>，這些收藏就會永久保存、換裝置也看得到。`);
    }
  }
  if(!has) logEvent('wish', {offer_id:id});
  if(!has) eggWishMilestone(WISH.size);   // v213 收藏第 10／50／100 家
  if(!has && LIVE) surveyAfterFirst('wish');
  if(!$('#tab-mine').classList.contains('hidden')) renderMyWishlist();
  renderReminders();
}
/* ---- 第二組生日（嵐許願、celine 拍板）----
   幫家人／另一半記一組生日：生日快到會在「提醒」區多一條，待辦清單那一筆貼上他的
   稱呼當標籤，入會死線就照他的生日算。只記一組，不做多筆管理——越麻瓜越好。
   資料存在 profiles.alt_label / alt_birth_month / alt_birth_day（schema_v65）。 ---- */
let ALT_B={label:'',month:0,day:0};
function altBdayDate(){
  if(!ALT_B.month) return null;
  const t=new Date(TODAY.getFullYear(),ALT_B.month-1,ALT_B.day||1);
  if(t<TODAY) t.setFullYear(TODAY.getFullYear()+1);
  return t;
}
function altTagName(){ return ALT_B.month ? (ALT_B.label||'家人') : ''; }
function renderAltBdayHint(){
  const el=$('#altBdayHint'); if(!el) return;
  const t=altBdayDate();
  if(!t){ el.textContent=''; return; }
  const left=Math.round((t-TODAY)/864e5);
  el.textContent=`${altTagName()}的生日 ${t.getMonth()+1}/${t.getDate()}，還有 ${left} 天。`
    +`待辦清單裡把那幾筆貼上「${altTagName()}」標籤，入會死線就會照這個生日算。`;
}
function altSchemaHint(error){
  return /alt_label|alt_birth|column|schema cache/i.test(error?.message||'')
    ? PUB_NOT_OPEN
    : '儲存失敗：'+esc((error?zhErr(error):''));
}
async function saveAltBday(clear){
  const label=clear?'':$('#altLabel').value.trim().slice(0,10);
  const m=clear?null:($('#altMonth').value?Number($('#altMonth').value):null);
  const d=clear?null:($('#altDay').value?Number($('#altDay').value):null);
  if(!clear && !m){ note($('#altBdayMsg'),'alert','請先選生日的月份。'); return; }
  if(!clear && !label){ note($('#altBdayMsg'),'alert','請填一個稱呼（例如：媽媽、老公），待辦清單的標籤才知道是誰的。'); return; }
  if(!LIVE || !me){ note($('#altBdayMsg'),'alert','要登入才能存起來，下次打開也看得到。'); return; }
  const {error}=await sb.from('profiles')
    .update({alt_label:label||null, alt_birth_month:m, alt_birth_day:d}).eq('id',me.id);
  if(error){ note($('#altBdayMsg'),'alert',altSchemaHint(error)); return; }
  ALT_B={label:label||'', month:m||0, day:d||0};
  myProfile = myProfile ? {...myProfile, alt_label:label||null, alt_birth_month:m, alt_birth_day:d} : myProfile;
  if(clear){ $('#altLabel').value=''; $('#altMonth').value=''; $('#altDay').value=''; }
  note($('#altBdayMsg'),'good', clear?'✓ 已清除。':`✓ 已記下 ${esc(label)} 的生日。`);
  renderAltBdayHint(); renderReminders(); renderWishlistBody();
}
$('#btnAltSave').onclick=()=>saveAltBday(false);
$('#btnAltClear').onclick=()=>saveAltBday(true);

/* ---- 待辦清單標籤（嵐：想把「比較遠但考慮使用」的分開放）----
   一筆一個標籤就夠（不做多標籤）。預設幾個常用的，加上第二組生日的稱呼，
   也可以自訂。上面的下拉選單負責篩選。資料存在 wishlist.tag（schema_v65）。 ---- */
const WL_TAG_PRESETS=['這次生日','明年再說','離家遠','跟朋友一起'];
function wlTagList(){
  const tags=new Set(WL_TAG_PRESETS);
  if(altTagName()) tags.add(altTagName());
  WL_ROWS.forEach(w=>{ if(w.tag) tags.add(w.tag); });
  return [...tags];
}
function wlTagOptions(cur){
  return `<option value="">加標籤</option>`
    +wlTagList().map(t=>`<option value="${esc(t)}"${t===cur?' selected':''}>${esc(t)}</option>`).join('')
    +`<option value="__new__">自訂…</option>`;
}
let WL_ROWS=[], WL_PERSON='me';   // 'me'＝我的清單、'all'＝全部、其他＝那個人的稱呼
// 目前有哪幾份清單：自己的＋（有設第二組生日的話）那個人的＋資料裡出現過的其他稱呼
function wlPersonList(){
  const names=new Set();
  if(altTagName()) names.add(altTagName());
  WL_ROWS.forEach(w=>{ if(w.person) names.add(w.person); });
  return [...names];
}
function renderWlPersonTabs(){
  const bar=$('#wlPersonTabs'); if(!bar) return;
  const people=wlPersonList();
  bar.classList.toggle('hidden', !people.length);   // 沒有幫別人記生日就不用出現這排
  if(!people.length){ WL_PERSON='me'; return; }
  if(WL_PERSON!=='me' && WL_PERSON!=='all' && !people.includes(WL_PERSON)) WL_PERSON='me';
  const tabs=[['me','我的'], ...people.map(p=>[p,p+'的']), ['all','全部']];
  bar.innerHTML=tabs.map(([v,l])=>`<button type="button" class="subtab" role="tab" data-person="${esc(v)}"
    aria-selected="${v===WL_PERSON}">${esc(l)}（${WL_ROWS.filter(w=>v==='all'?true:v==='me'?!w.person:w.person===v).length}）</button>`).join('');
  bar.querySelectorAll('.subtab').forEach(b=>b.onclick=()=>{
    WL_PERSON=b.dataset.person;
    try{ localStorage.setItem('sxr_wl_person', WL_PERSON); }catch{}
    renderWishlistBody();
  });
}
try{ const p=localStorage.getItem('sxr_wl_person'); if(p) WL_PERSON=p; }catch{}
async function renderMyWishlist(){
  const box=$('#myWishlist');
  if(!LIVE||!me){
    box.innerHTML='<div style="color:var(--ink-3);font-size:.86rem">登入後可以把想去用的優惠加進待辦清單，跨裝置都看得到。</div>';
    return;
  }
  const COLS='offer_id,done,note,sort_order,created_at,year,person,offers(brand,offer,conditions,membership,timing,advance_days,value_twd,valid_until,regions,region_note)';
  const wlQuery=cols=>sb.from('wishlist').select(cols).eq('user_id',me.id).order('created_at',{ascending:false});
  // v164 的 registered／got_coupon 先試；沒跑就退回原本那一句
  /* v209 coupon_expires（券到期日）先試，沒跑 SQL 就退回 v164 那一句 */
  let {data,error}=await wlQuery(COLS+',tag,registered,got_coupon,coupon_expires');
  WL_EXP=!error;
  if(error) ({data,error}=await wlQuery(COLS+',tag,registered,got_coupon'));
  WL_FLAGS=!error;
  if(error) ({data,error}=await wlQuery(COLS+',tag'));
  // v65／v71 還沒跑（wishlist 還沒有 tag／person 欄位）：拿掉那幾欄再查一次，清單照樣看得到
  if(error) ({data,error}=await wlQuery(COLS));
  if(error) ({data}=await wlQuery(COLS.replace(',person','')));
  WL_ROWS=data||[];
  syncWlReg();
  renderWishlistBody();
  if(WL_FLAGS){ renderPlanner(); if(WL_REG.size) render(); }   // 註冊死線、優惠卡片要標「已註冊」
}
let WL_FLAGS=false, WL_EXP=false;
/* Lena：「建議可以多一個欄位，勾選已註冊會員提醒自己有加入會員，也可以多一個欄位是勾選
   已收到優惠券」。記在待辦清單那一列上（跟備註、標籤一樣只有自己看得到）。 */
const WL_FLAG_LABEL={registered:'已註冊會員', got_coupon:'已收到優惠券'};
/* v165 celine：「已註冊會員的地方不夠明顯」。v164 是跟「📝 備註」擠在同一排的虛線小鈕，
   看起來像次要動作。改成卡片裡自己一行、看得出是勾選框，勾了整顆變綠。 */
function wlFlagsHtml(w){
  if(!WL_FLAGS) return '';
  /* v209 楊（12/02）：「已收到優惠券的部分，可以增加自己打優惠的到期時間，如果還能自動排序更好」。
     勾了「已收到優惠券」才出現日期格；排序多一個「券快到期的在前」。 */
  const exp = WL_EXP && w.got_coupon ? `<label class="wl-exp">券到期
      <input type="date" class="wl-exp-in" data-id="${w.offer_id}" value="${esc(w.coupon_expires||'')}" aria-label="優惠券到期日"></label>` : '';
  return `<div class="wl-status">${Object.keys(WL_FLAG_LABEL).map(k=>`<label class="wl-check${w[k]?' on':''}">
    <input type="checkbox" class="wl-flag" data-id="${w.offer_id}" data-flag="${k}" ${w[k]?'checked':''}>
    ${WL_FLAG_LABEL[k]}</label>`).join('')}${exp}</div>`;
}
/* 券到期日的小膠囊：過期紅、7 天內橘、其他一般 */
function wlExpPill(w, done){
  if(!WL_EXP || done || !w.got_coupon || !w.coupon_expires) return '';
  const d=dUntil(w.coupon_expires);
  if(d==null || isNaN(d)) return '';
  const md=w.coupon_expires.slice(5).replace('-','/').replace(/^0/,'');
  const txt = d<0 ? `券已過期（${md}）` : d===0 ? '券今天到期' : `券 ${md} 到期${d<=7?`（剩 ${d} 天）`:''}`;
  return `<span class="wl-pill ${d<=7?'wl-pill-warn':''}">⏰ ${txt}</span>`;
}
/* 待辦清單裡勾了「已註冊會員」的優惠——優惠卡片上也標出來，不用回待辦清單看（WL_REG 宣告在最上面） */
function syncWlReg(){
  WL_REG=new Set(WL_ROWS.filter(w=>w.registered).map(w=>String(w.offer_id)));
}
// 待辦清單也要能看到「這筆的入會死線是哪一天」——跟 renderPlanner() 用同一套
// 邏輯（生日月/日 + advance_days 往前推），只是這裡不畫圖表，只算一個日期字串。
// #bmonth/#bday 是「我的」分頁本身的生日欄位，只要有登入、個人資料讀回來就會
// 填好，待辦清單面板跟這兩個欄位在同一個分頁，可以直接共用。
function bdayDeadlineText(advanceDays, useAlt){
  const m=useAlt?ALT_B.month:+($('#bmonth')?.value||0);
  const d=useAlt?ALT_B.day:+($('#bday')?.value||0);
  if(!m || advanceDays==null) return null;
  const t=new Date(TODAY.getFullYear(),m-1,d||1);
  if(t<TODAY) t.setFullYear(TODAY.getFullYear()+1);
  const dl=new Date(t); dl.setDate(dl.getDate()-advanceDays);
  const f=x=>`${x.getMonth()+1}/${x.getDate()}`;
  return `${f(dl)} 前${dl<TODAY?'（已經過期了，建議盡快確認是否還來得及）':''}`;
}
// 排序切換不用重打 API，直接用已經抓回來的 WL_ROWS 在前端重排就好——
// 跟排行榜「隱藏匿名使用者」那組 renderLbBody() 是同一套設計。
/* 待辦清單 →「附近」：同一批收藏，換個看法。
   NEAR.wishOnly 先設好再切分頁，startNear() 畫出來的第一眼就已經是「只看收藏」，
   不會先閃一下全部幾百筆再縮回來。 */
function wishlistToMap(){
  if(!WISH.size){ showToast('待辦清單還是空的——在優惠卡片右上角按一下書籤就會收藏起來。'); return; }
  NEAR.wishOnly=true;
  document.querySelector('.tab[data-tab="browse"]')?.click();   // 分頁的 key 是 browse，不是 offers
  startNear();
  logEvent('wishlist_to_map', {n:WISH.size});
}
function renderWishlistBody(){
  const box=$('#myWishlist');
  if(!LIVE||!me) return;
  // 一筆收藏都沒有的時候不要留一顆按下去只會跳提示的按鈕
  $('#btnWlNear')?.classList.toggle('hidden', !WISH.size);
  const isDone=w=>MY_USED_OFFER_IDS.has(String(w.offer_id))||w.done;
  const sortBy=$('#wlSort')?.value||'added_desc';
  const sinkDone=$('#wlSinkDone')?.checked!==false;
  const compact=$('#wlCompact')?.checked||false;
  const manual=sortBy==='manual';
  const CURRENT_YEAR=TODAY.getFullYear();
  // 年度篩選：星號一鍵收藏永遠存「當下這一年」（見 schema_v50），要提早存明年
  // 的代辦就在清單裡把該筆「移到明年」——這裡的下拉選單負責「切換看哪一年」，
  // 選項是「今年」「明年」＋資料庫裡實際出現過的其他年份，避免漏掉舊資料。
  const yearOptions=new Set([CURRENT_YEAR, CURRENT_YEAR+1]);
  WL_ROWS.forEach(w=>{ if(w.year) yearOptions.add(w.year); });
  const sortedYears=[...yearOptions].sort((a,b)=>a-b);
  const wlYearSel=$('#wlYear');
  if(wlYearSel){
    const prevVal=wlYearSel.value;
    wlYearSel.innerHTML=`<option value="all">全部年度</option>`+sortedYears.map(y=>
      `<option value="${y}">${y}年${y===CURRENT_YEAR?'（今年）':y===CURRENT_YEAR+1?'（明年）':''}</option>`).join('');
    wlYearSel.value=(prevVal && (prevVal==='all'||sortedYears.includes(Number(prevVal)))) ? prevVal : String(CURRENT_YEAR);
    if(!prevVal) applyPref('wlYear');   // 第一次填選項，這時候才套得上記住的年度
  }
  renderWlPersonTabs();
  const yearFilter=wlYearSel?.value||'all';
  // 標籤篩選（嵐）：選項是「全部」＋目前真的有用到的標籤＋「沒有標籤」
  const tagSel=$('#wlTagFilter');
  if(tagSel){
    const prevTag=tagSel.value;
    const used=[...new Set(WL_ROWS.map(w=>w.tag).filter(Boolean))].sort((a,b)=>String(a).localeCompare(String(b),'zh-Hant'));
    tagSel.innerHTML=`<option value="all">全部</option>`
      +used.map(t=>`<option value="${esc(t)}">${esc(t)}</option>`).join('')
      +(WL_ROWS.some(w=>!w.tag)?`<option value="__none__">沒有標籤</option>`:'');
    tagSel.value=[...tagSel.options].some(o=>o.value===prevTag)?prevTag:'all';
    if(!prevTag) applyPref('wlTagFilter');
  }
  const tagFilter=tagSel?.value||'all';
  // 搜尋：店名、優惠內容、自己寫的備註、標籤都比對得到（大小寫不分）
  const kw=String($('#wlSearch')?.value||'').trim().toLowerCase();
  let list=[...WL_ROWS];
  if(kw) list=list.filter(w=>[w.offers?.brand, w.offers?.offer, w.note, w.tag, w.person]
    .some(x=>String(x||'').toLowerCase().includes(kw)));
  // 清單：我的（沒有 person）／某個人的／全部
  if(WL_PERSON==='me') list=list.filter(w=>!w.person);
  else if(WL_PERSON!=='all') list=list.filter(w=>w.person===WL_PERSON);
  if(yearFilter!=='all') list=list.filter(w=>(w.year||CURRENT_YEAR)===Number(yearFilter));
  if(tagFilter==='__none__') list=list.filter(w=>!w.tag);
  else if(tagFilter!=='all') list=list.filter(w=>w.tag===tagFilter);
  $('#wlRegFilterWrap')?.classList.toggle('hidden', !WL_FLAGS);
  const regFilter=WL_FLAGS ? ($('#wlRegFilter')?.value||'all') : 'all';
  const REG_TEST={unreg:w=>!w.registered, reg:w=>!!w.registered, nocoupon:w=>!w.got_coupon, coupon:w=>!!w.got_coupon};
  if(REG_TEST[regFilter]) list=list.filter(REG_TEST[regFilter]);
  if(sortBy==='added_asc') list.reverse();
  else if(sortBy==='brand') list.sort((a,b)=>String(a.offers?.brand||'').localeCompare(String(b.offers?.brand||''),'zh-Hant'));
  else if(sortBy==='coupon_exp'){
    // v209 有填到期日的照日期排（快到期的在前），沒填的照最近加入排在後面
    const k=w=>(w.got_coupon && w.coupon_expires) ? w.coupon_expires : null;
    list.sort((a,b)=>{ const A=k(a), B=k(b);
      if(A&&B) return A<B?-1:A>B?1:0; if(A) return -1; if(B) return 1;
      return new Date(b.created_at)-new Date(a.created_at); });
  }
  else if(manual) list.sort((a,b)=>(a.sort_order??999999)-(b.sort_order??999999)
    || (new Date(b.created_at)-new Date(a.created_at)));
  // 「已使用的排到最下面」是獨立於排序方式之外的開關，不管選哪種排序，
  // 打勾後都會把已完成的項目沉到清單最後面——比原本把這件事綁死在單一
  // 排序選項（undone_first）裡更彈性，跟「自訂順序」也能同時搭配使用。
  if(sinkDone) list=[...list.filter(w=>!isDone(w)), ...list.filter(w=>isDone(w))];
  // 待辦清單的「已用過」原本要手動勾，跟「我用過了」送出的正式回報是兩件互不
  // 相干的事——同一筆優惠，回報過了，待辦清單這邊卻還要再勾一次才會顯示打勾，
  // 使用者會覺得沒連動。這裡改成：只要 MY_USED_OFFER_IDS（已經送過使用回報的
  // 優惠 id）裡有這一筆，就自動視為完成，勾選框鎖住不能手動取消——因為那是
  // 真的有回報紀錄佐證，要復原的話應該去刪那筆回報，而不是在待辦清單這裡
  // 偷偷改掉跟事實不符的狀態。沒有回報紀錄的項目維持原本手動勾選的彈性。
  const needsSync=[];
  // 手動排序的上下移動按鈕只在「已用過」以外的項目顯示——已使用的項目
  // 本來就會被沉到最下面（或維持原樣，如果沒勾「排到最下面」），手動移
  // 動它們的順序意義不大，反而增加操作複雜度。
  const undoneOrder=list.filter(w=>!isDone(w)).map(w=>String(w.offer_id));
  box.innerHTML = list.length ? list.map(w=>{
    const o=w.offers||{};
    // 地圖按鈕要用完整的優惠資料（要帶適用地區），w.offers 只有存幾個欄位
    const mo=OFFERS.find(x=>String(x.id)===String(w.offer_id))||o;
    const usedByReport = MY_USED_OFFER_IDS.has(String(w.offer_id));
    const done = usedByReport || w.done;
    if(usedByReport && !w.done) needsSync.push(w.offer_id);
    const upos=undoneOrder.indexOf(String(w.offer_id));
    // celine：「還不夠簡潔直觀好看」→ 每一筆改成一張小卡（樣式說明見 CSS 的 .wl-item）。
    // 不常用的動作收進「⋯」選單；class 名稱（wl-toggle／wl-map／wl-remove／wl-year-toggle／
    // wl-move／wl-tag／wl-note）都沿用原本的，下面綁事件的程式不用改。
    /* v174 celine：「代辦清單要可以上下移順序」。本來只有排序選「自訂順序」才看得到 ▲▼，
       預設是「最近加入」，等於藏起來了。現在一直都在；不是自訂順序時按下去，會用畫面上
       現在的順序當起點、自動切成自訂順序（見 .wl-move 的 onclick）。 */
    const moveBtns = !done ? `
      <button class="icon-btn wl-move" data-id="${w.offer_id}" data-dir="-1" type="button"
        ${upos<=0?'disabled':''} aria-label="往上移">▲</button>
      <button class="icon-btn wl-move" data-id="${w.offer_id}" data-dir="1" type="button"
        ${upos<0||upos>=undoneOrder.length-1?'disabled':''} aria-label="往下移">▼</button>` : '';
    // 年度：星號收藏預設存「當下這一年」，「⋯」選單裡可以移到明年（提早存明年的代辦）或移回今年。
    const wYear = w.year || CURRENT_YEAR;
    const yearBadge = wYear!==CURRENT_YEAR ? `<span class="wl-pill wl-year-badge">📅 ${wYear}</span>` : '';
    const yearBtn = !done ? `<button class="wl-year-toggle" data-id="${w.offer_id}" data-year="${wYear}" type="button">${
      wYear>CURRENT_YEAR?'↩ 移回今年':'📅 移到明年'}</button>` : '';
    // 在家人的清單裡（或貼了家人的標籤）→ 入會死線照他的生日算
    const forAlt = !!(altTagName() && (w.person===altTagName() || w.tag===altTagName()));
    const dlText = o.brand ? bdayDeadlineText(o.advance_days, forAlt) : null;
    const tagSelectHtml = `<select class="wl-tag" data-id="${w.offer_id}" data-has="${w.tag?'1':''}"
      title="標籤：把待辦清單分組" aria-label="標籤">${wlTagOptions(w.tag||'')}</select>`;
    // 狀態小膠囊（用過了／明年）放在第二行，品牌名很長時才不會被擠成好幾行；簡易版沒有第二行，放第一行
    const pills = (done?`<span class="wl-pill wl-pill-ok">✓ ${usedByReport?'已回報':'用過了'}</span>`:'') + yearBadge + wlExpPill(w, done)
      + (compact && WL_FLAGS && !done && w.registered ? '<span class="wl-pill wl-pill-ok">✓ 已註冊</span>' : '')
      + (compact && WL_FLAGS && !done && w.got_coupon ? '<span class="wl-pill wl-pill-ok">✓ 有券</span>' : '');
    const name = o.brand
      ? `<button type="button" class="wl-name wl-toggle" data-id="${w.offer_id}" title="看詳情">${esc(o.brand)}</button>`
      : `<span class="wl-name">（已下架）</span>`;
    const top = `<div class="wl-top">
        <input type="checkbox" class="wl-done" data-id="${w.offer_id}" ${done?'checked':''} ${usedByReport?'disabled':''}
          title="${usedByReport?'已經有使用回報紀錄，狀態自動同步':'勾起來代表用過了'}" aria-label="${esc(o.brand||'')} 用過了">
        ${name}
        ${compact?pills:''}
        <span class="wl-actions">
          ${moveBtns}
          ${o.brand?`<a class="icon-btn wl-map" href="${esc(mapsSearchUrl(mo))}" target="_blank" rel="noopener"
            title="用 Google 地圖找附近的分店" aria-label="地圖">📍<span class="wl-map-txt">地圖</span></a>`:''}
          <details class="wl-more">
            <summary class="icon-btn" aria-label="更多動作" title="更多">⋯</summary>
            <div class="wl-menu">
              ${wlPersonList().filter(p=>p!==w.person).map(p=>`<button class="wl-move-person" data-id="${w.offer_id}"
                data-person="${esc(p)}" type="button">👪 移到 ${esc(p)} 的清單</button>`).join('')}
              ${w.person?`<button class="wl-move-person" data-id="${w.offer_id}" data-person="" type="button">🙋 移回我的清單</button>`:''}
              ${yearBtn}
              <button class="wl-remove wl-danger" data-id="${w.offer_id}" type="button">🗑 從清單移除</button>
            </div>
          </details>
        </span>
      </div>`;
    if(compact) return `<div class="wl-item compact${done?' done':''}" data-wl-row="${w.offer_id}">${top}</div>`;
    const dlHtml = dlText && !done
      ? `<span class="wl-dl">⏰ ${forAlt?esc(altTagName())+'的生日・':''}入會期限 ${esc(dlText)}</span>` : '';
    const meta = [o.offer?`<span class="wl-offer">${esc(o.offer)}</span>`:'', dlHtml]
      .filter(Boolean).join('<span class="wl-sep">·</span>');
    const metaHtml = (pills||meta) ? `<div class="wl-meta">${pills?`<span class="wl-pills">${pills}</span>`:''}${meta}</div>` : '';
    // 用過的項目：沒貼標籤就不用再顯示「加標籤／備註」，卡片更乾淨
    const chips = done
      ? (w.tag ? `<div class="wl-chips"><span class="wl-tag-wrap on">🏷${tagSelectHtml}</span></div>` : '')
      : `<div class="wl-chips">
        <span class="wl-tag-wrap${w.tag?' on':''}">🏷${tagSelectHtml}</span>
        ${w.note?'':`<button type="button" class="wl-note-add" data-id="${w.offer_id}">📝 備註</button>`}
      </div>`;
    return `<div class="wl-item${done?' done':''}" data-wl-row="${w.offer_id}">
      ${top}
      ${metaHtml}
      ${done?'':wlFlagsHtml(w)}
      ${chips}
      <textarea class="wl-note${w.note?'':' hidden'}" data-id="${w.offer_id}" maxlength="200" rows="1"
        placeholder="加個備註，只有你自己看得到">${esc(w.note||'')}</textarea>
    </div>`;
  }).join('') : (kw
    ? `<div style="color:var(--ink-3);font-size:.86rem">清單裡沒有符合「${esc(kw)}」的優惠。</div>`
    : '<div style="color:var(--ink-3);font-size:.86rem">還沒有收藏，去「優惠」分頁點卡片上的書籤圖示加入。</div>');
  // 把剛剛發現「有回報但 wishlist.done 還沒同步」的幾筆補寫回資料庫，純粹是
  // 讓資料庫本身也保持一致（目前前端只有這裡讀 wishlist.done），不影響畫面
  // 已經正確顯示的結果，失敗也不用特別提示使用者。
  if(needsSync.length){
    sb.from('wishlist').update({done:true}).eq('user_id',me.id).in('offer_id',needsSync);
  }
  $$('.wl-done').forEach(cb=>cb.onchange=async()=>{
    const justDone=cb.checked;
    const {error}=await sb.from('wishlist').update({done:cb.checked}).eq('user_id',me.id).eq('offer_id',cb.dataset.id);
    // 之前失敗也不提示，畫面上勾選框已經改變了、但資料庫其實沒存到，
    // 使用者下次重新整理會發現「怎麼又跳回沒打勾」，卻不知道為什麼。
    // 這裡失敗就把勾選框復原，並提示重試，跟其他操作的錯誤處理方式一致。
    if(error){ alert('更新失敗，請稍後再試：'+zhErr(error)); cb.checked=!justDone; return; }
    renderMyWishlist();
    // 勾起來代表「這筆用過了」，順勢問要不要順便回報成功／省下多少，
    // 累積到「我省下多少」跟排行榜裡，不用另外跑去優惠分頁找卡片按。
    if(justDone && confirm('這筆標記成用過了！要不要順便回報一下成功了嗎、大約省下多少？')){
      openReport(cb.dataset.id);
    }
  });
  // 把一筆搬到別人的清單（或搬回自己的）
  $$('.wl-move-person').forEach(b=>b.onclick=async()=>{
    const person=b.dataset.person||null;
    b.disabled=true;
    const {error}=await sb.from('wishlist').update({person})
      .eq('user_id',me.id).eq('offer_id',b.dataset.id);
    if(error){
      b.disabled=false;
      alert(/person|column|schema cache/i.test(error.message||'')
        ? '分清單還沒開放，晚點再試試看。'
        : '移動失敗：'+zhErr(error));
      return;
    }
    const row=WL_ROWS.find(w=>String(w.offer_id)===String(b.dataset.id));
    if(row) row.person=person;
    showToast(person?`已移到 ${person} 的清單`:'已移回我的清單');
    renderWishlistBody();
  });
  $$('.wl-tag').forEach(sel=>sel.onchange=async()=>{
    let v=sel.value;
    if(v==='__new__'){
      v=(prompt('自訂標籤（最多 12 個字）：')||'').trim().slice(0,12);
      if(!v){ renderWishlistBody(); return; }
    }
    const {error}=await sb.from('wishlist').update({tag:v||null})
      .eq('user_id',me.id).eq('offer_id',sel.dataset.id);
    if(error){
      alert(/tag|column|schema cache/i.test(error.message||'')
        ? '標籤功能還沒開放，晚點再試試看。'
        : '標籤存檔失敗：'+zhErr(error));
      renderWishlistBody(); return;
    }
    const row=WL_ROWS.find(w=>String(w.offer_id)===String(sel.dataset.id));
    if(row) row.tag=v||null;
    renderWishlistBody();
  });
  // 還沒寫備註的，先只放一顆「📝 備註」，按了才攤開輸入框
  $$('.wl-note-add').forEach(b=>b.onclick=()=>{
    const ta=b.closest('.wl-item')?.querySelector('.wl-note');
    if(!ta) return;
    ta.classList.remove('hidden'); b.remove(); ta.focus();
  });
  $$('#myWishlist .wl-exp-in').forEach(inp=>inp.onchange=async()=>{
    const row=WL_ROWS.find(w=>String(w.offer_id)===String(inp.dataset.id)); if(!row) return;
    const prev=row.coupon_expires||null, v=/^\d{4}-\d{2}-\d{2}$/.test(inp.value)?inp.value:null;
    row.coupon_expires=v; renderWishlistBody();
    const {error}=await sb.from('wishlist').update({coupon_expires:v}).eq('user_id',me.id).eq('offer_id',row.offer_id);
    if(error){ row.coupon_expires=prev; renderWishlistBody(); showToast(pubErrText(error,'沒存到：')); return; }
    logEvent('wl_coupon_exp',{set:v?1:0});
  });
  $$('#myWishlist .wl-flag').forEach(cb=>cb.onchange=async()=>{
    const row=WL_ROWS.find(w=>String(w.offer_id)===String(cb.dataset.id)); if(!row) return;
    const k=cb.dataset.flag, on=cb.checked;
    row[k]=on; syncWlReg(); renderWishlistBody();          // 先改畫面，失敗再改回來
    const {error}=await sb.from('wishlist').update({[k]:on}).eq('user_id',me.id).eq('offer_id',row.offer_id);
    if(error){ row[k]=!on; syncWlReg(); renderWishlistBody(); showToast(pubErrText(error,'沒存到：')); return; }
    if(k==='registered'){ renderPlanner(); render(); }
    logEvent('wl_flag',{flag:k, on:on?1:0});
  });
  // 「⋯」選單裡的動作按下去就把選單收起來
  $$('#myWishlist .wl-menu button').forEach(b=>b.addEventListener('click',()=>b.closest('details')?.removeAttribute('open')));
  let wlNoteTimer=null;
  $$('.wl-note').forEach(inp=>{
    // celine 回饋：手機版收藏備註字數多就顯示不完整。原本是單行 input，超過寬度的字只能
    // 左右捲。改成 textarea 並依內容自動長高；支援 field-sizing:content 的瀏覽器純 CSS
    // 就會長高，這段是給其他瀏覽器的備援。panel 收合時量不到高度（scrollHeight=0），
    // 那時候先不動，等使用者點進去（focus）再量一次。
    const fit=()=>{ if(!inp.scrollHeight) return; inp.style.height='auto'; inp.style.height=inp.scrollHeight+'px'; };
    fit();
    inp.addEventListener('input',fit);
    inp.addEventListener('focus',fit);
    const save=async()=>{
      const {error}=await sb.from('wishlist').update({note:inp.value.slice(0,200)})
        .eq('user_id',me.id).eq('offer_id',inp.dataset.id);
      // 備註是背景自動存檔，失敗不用跳彈窗打斷，但完全沒提示的話使用者以為
      // 存好了、其實沒存到——用邊框變色＋小提示字，跟彈窗比起來不打斷操作，
      // 但還是看得到存檔失敗了。
      inp.style.borderColor = error ? '#dc2626' : '';
      inp.title = error ? '備註存檔失敗，請檢查網路連線後重新輸入' : '';
    };
    /* 陳：「待辦清單的部分卡牌在上下移動時，備註會消失」。打的字有存進資料庫，可是
       畫面那份（WL_ROWS）沒跟著改——上下移動是拿 WL_ROWS 整份重畫，於是這次打開之後
       才寫的備註被畫回原本的樣子（多半是空的）。「部分」＝這次才寫的那幾張。 */
    inp.addEventListener('input',()=>{
      const row=WL_ROWS.find(w=>String(w.offer_id)===String(inp.dataset.id));
      if(row) row.note=inp.value.slice(0,200);
      clearTimeout(wlNoteTimer); wlNoteTimer=setTimeout(save,600);
    });
    inp.addEventListener('blur',()=>{ clearTimeout(wlNoteTimer); save(); });
  });
  // DORIS 回饋：「待辦清單希望點開的時候跟在優惠頁面點開的內容一樣，可以同時看到
  // 別人回報使用的狀況或是其他人的留言」。原本這顆「詳情」只是在列下方展開一小段
  // 自己拼的欄位清單，沒有回報、留言、評分。改成直接開跟優惠卡片同一個詳情視窗；
  // OFFERS 裡找不到（例如已下架）時用待辦清單自己 join 到的那份資料當備援。
  $$('.wl-toggle').forEach(b=>b.onclick=()=>{
    const w=WL_ROWS.find(x=>String(x.offer_id)===b.dataset.id);
    openDetail(b.dataset.id, w?.offers ? fromRow({...w.offers, id:w.offer_id}) : null);
  });
  $$('.wl-remove').forEach(b=>b.onclick=async()=>{
    b.disabled=true;
    const {error}=await sb.from('wishlist').delete().eq('user_id',me.id).eq('offer_id',b.dataset.id);
    if(error){ alert('移除失敗，請稍後再試：'+zhErr(error)); b.disabled=false; return; }
    WISH.delete(String(b.dataset.id));
    renderMyWishlist(); render();
  });
  $$('.wl-move').forEach(b=>b.onclick=()=>{
    let base=null;
    if($('#wlSort').value!=='manual'){
      base=$$('#myWishlist [data-wl-row]').map(e=>e.dataset.wlRow);
      $('#wlSort').value='manual'; savePref('wlSort','manual');
      showToast('改成「自訂順序」了，之後就照你排的');
    }
    moveWishlistItem(b.dataset.id, Number(b.dataset.dir), base);
  });
  $$('.wl-year-toggle').forEach(b=>b.onclick=async()=>{
    const curYear=Number(b.dataset.year), curCY=TODAY.getFullYear();
    const newYear = curYear>curCY ? curCY : curCY+1;
    b.disabled=true;
    const {error}=await sb.from('wishlist').update({year:newYear}).eq('user_id',me.id).eq('offer_id',b.dataset.id);
    if(error){
      alert(pubErrText(error,'切換年度失敗，請稍後再試：',/column|does not exist/i)); b.disabled=false; return;
    }
    renderMyWishlist();
  });
}
/* 自訂順序：上／下移動按鈕把相鄰兩筆（在「未使用」這個子群組內）對調。

   陳回報：「待辦清單的自訂排序會卡住無法上下調整（部分時候上下按鈕無反應）」。

   原因是舊的做法會產生**重複的 sort_order**：沒有值的那幾筆是用「在 WL_ROWS
   裡的索引」補的，而 WL_ROWS 不是照 sort_order 排的，補出來的號碼很容易撞到
   已經存在的號碼。兩筆同號的時候，「交換它們的 sort_order」等於什麼都沒做
   ——畫面不動、資料庫寫回去也是一樣的值。按鈕看起來就是沒反應。
   「部分時候」正是因為要剛好撞號才會發生。

   改法：先照「畫面上真正的順序」排好（跟 renderWishlistBody 用同一個比較式），
   對調位置之後**整串重新發號 0..n-1**，再把有變動的那幾筆寫回去。
   重新發號保證每一筆都不一樣，之後每次移動就只會動到兩筆。 */
async function moveWishlistItem(offerId, dir, baseIds){
  if(!LIVE||!me) return;
  const isDone=w=>MY_USED_OFFER_IDS.has(String(w.offer_id))||w.done;
  const undone=WL_ROWS.filter(w=>!isDone(w));
  // 跟 renderWishlistBody 的 manual 排序完全一致：sort_order 小的在前，
  // 沒有值的排後面，同號的用加入時間新的在前
  undone.sort((a,b)=>(a.sort_order??999999)-(b.sort_order??999999)
    || (new Date(b.created_at)-new Date(a.created_at)));
  /* v174：從別的排序切過來的第一次，起點是「畫面上現在的順序」（baseIds），不是舊的 sort_order——
     不然按一下 ▲，整串突然換成另一個順序，根本不知道剛剛那一筆跑去哪。
     畫面上沒有的（被篩選、搜尋藏起來的）接在後面，照原本的順序。 */
  if(baseIds){
    const at=id=>{ const i=baseIds.indexOf(String(id)); return i<0 ? Infinity : i; };
    undone.sort((a,b)=>at(a.offer_id)-at(b.offer_id));
  }
  const idx=undone.findIndex(w=>String(w.offer_id)===String(offerId));
  const swapIdx=idx+dir;
  if(idx<0||swapIdx<0||swapIdx>=undone.length) return;
  [undone[idx], undone[swapIdx]]=[undone[swapIdx], undone[idx]];
  // 整串重新發號，順便把「沒有值」跟「撞號」一次解決掉
  const changed=[];
  undone.forEach((w,i)=>{ if(w.sort_order!==i){ w.sort_order=i; changed.push(w); } });
  renderWishlistBody(); // 先照新的順序重畫，操作起來才即時
  if(!changed.length) return;
  const results=await Promise.all(changed.map(w=>
    sb.from('wishlist').update({sort_order:w.sort_order}).eq('user_id',me.id).eq('offer_id',w.offer_id)));
  const bad=results.find(r=>r.error);
  if(bad){
    alert(pubErrText(bad.error,'排序更新失敗，請稍後再試：',/relation|does not exist|column/i));
    renderMyWishlist(); // 重新拉一次乾淨的資料，避免畫面停在沒存到的結果
  }
}
// 同上：選字中不要重畫（不然打「麥當勞」打到一半就說找不到）
let WL_COMPOSING=false;
$('#wlSearch').addEventListener('compositionstart',()=>{ WL_COMPOSING=true; });
$('#wlSearch').addEventListener('compositionend',()=>{ WL_COMPOSING=false; renderWishlistBody(); });
$('#wlSearch').addEventListener('input',()=>{ if(!WL_COMPOSING) renderWishlistBody(); });
$('#wlSort').onchange=renderWishlistBody;
$('#wlYear').onchange=renderWishlistBody;
$('#wlTagFilter').onchange=renderWishlistBody;
$('#wlRegFilter').onchange=renderWishlistBody;
// 點選單以外的地方就收起待辦清單的「⋯」選單（一次只開一個）
document.addEventListener('click', e=>{
  $$('#myWishlist details.wl-more[open]').forEach(d=>{ if(!d.contains(e.target)) d.removeAttribute('open'); });
});
$('#wlSinkDone').onchange=renderWishlistBody;
$('#wlCompact').onchange=renderWishlistBody;
$('#btnPublicPreview').onclick=()=>setPublicPreview(!PUBLIC_PREVIEW);
$('#btnEndPreview').onclick=()=>setPublicPreview(false);
/* 首頁的簡易版：只切 body 上的一個 class，卡片不用重畫 */
function applyLeanHome(){
  document.body.classList.toggle('lean', !!$('#optLeanHome')?.checked);
}
$('#optLeanHome').onchange=()=>{
  applyLeanHome();
  logEvent('lean_home', {on:$('#optLeanHome').checked?1:0});
};

/* ---- 首頁公告橫幅：讀 current_announcement view（只吐還在效期內的最新一則），
   不用登入也讀得到——這是跟通知鈴鐺分開的公開管道，訪客也看得到最新公告。
   關掉之後用 localStorage 記住這則公告的 id，同一則不會再跳出來，但換一則
   新公告就會是新的 id，照樣會顯示。 ---- */
/* 公告也在這台裝置上留 10 分鐘。它是一張很小的表，但「每開一次網頁就查一次」
   乘上流量就不是小事——站台數據跟優惠清單都快取了，這是開場最後一筆沒省到的查詢。
   公告本來就不是急件（而且關掉的公告會記在 localStorage，不會再跳）。 */
async function loadSiteAnnouncement(){
  if(!LIVE) return;
  const box=$('#siteAnnBanner');
  let data=null, error=null, fresh=null;
  try{ fresh=JSON.parse(localStorage.getItem('sxr_ann_cache')||'null'); }catch{}
  if(fresh && Date.now()-fresh.at<10*60*1000){
    data=fresh.data;
  } else {
    const boot=await bootBundle();
    if(boot && boot.announcement!==undefined){
      data=boot.announcement;
    } else {
      ({data,error}=await sb.from('current_announcement').select('*').maybeSingle());
    }
    if(!error) try{ localStorage.setItem('sxr_ann_cache', JSON.stringify({at:Date.now(), data})); }catch{}
  }
  if(error||!data){ box.classList.add('hidden'); return; }
  const dismissKey=`sxr_ann_dismissed_${data.id}`;
  if(localStorage.getItem(dismissKey)){ box.classList.add('hidden'); return; }
  $('#siteAnnTitle').textContent=data.title;
  $('#siteAnnBody').textContent=data.body||'';
  $('#siteAnnBody').classList.toggle('hidden',!data.body);
  box.classList.remove('hidden');
  $('#btnDismissSiteAnn').onclick=()=>{
    localStorage.setItem(dismissKey,'1');
    box.classList.add('hidden');
  };
}

/* ---- 站台數據：一定要走快取 ----
   Supabase 寄信說 Disk IO 預算快用完、執行個體可能沒回應，同一天有人回報
   「點 Google 登入一直跳」（supabase.co 回 522）。查出來的原因是 site_stats
   這個 view 裡有兩個 count 是掃 site_events 整張表的，而這裡每開一次網頁就查
   一次、排行榜分頁再查一次——造訪數越多，每一次造訪要讀的資料就越多。

   所以改成三層，能不碰資料庫就不碰：
     1. 這次開著的分頁內：記憶體裡的 STATS_CACHE
     2. 這台裝置 10 分鐘內：localStorage
     3. 真的要查：呼叫 v78 的 site_stats_cached()（資料庫端也快取 10 分鐘）
   v78 還沒跑的站台，RPC 會失敗，自動退回原本直接查 view 的寫法。

   force=true 只在「使用者剛剛回報／投稿完」時用——那種時候數字要馬上跟著動，
   而且一天也沒幾次，直接查最新的沒關係。 ---- */
const STATS_TTL_MS=10*60*1000;
let STATS_CACHE=null, STATS_CACHE_AT=0;
async function siteStats(force){
  if(!LIVE) return null;
  const now=Date.now();
  if(!force && STATS_CACHE && now-STATS_CACHE_AT<STATS_TTL_MS) return STATS_CACHE;
  if(!force){
    try{
      const raw=JSON.parse(localStorage.getItem('sxr_site_stats')||'null');
      if(raw && now-raw.at<STATS_TTL_MS){ STATS_CACHE=raw.data; STATS_CACHE_AT=raw.at; return raw.data; }
    }catch{}
  }
  let data=null;
  if(!force){
    data=await edgeFetch('/stats');          // 先問邊緣快取（大家共用那一層）
    if(!data){
      const r=await sb.rpc('site_stats_cached');
      if(!r.error && r.data) data=r.data;
    }
  }
  if(!data){ const r=await sb.from('site_stats').select('*').single(); data=r.data||null; }
  if(data){
    STATS_CACHE=data; STATS_CACHE_AT=now;
    try{ localStorage.setItem('sxr_site_stats', JSON.stringify({at:now, data})); }catch{}
  }
  return data;
}
async function loadSiteStats(force){
  let s;
  if(LIVE) s=await siteStats(force);
  if(!s){
    const v=OFFERS.filter(o=>o.valueTwd).reduce((a,o)=>a+o.valueTwd,0);
    s={offer_count:OFFERS.length, free_count:OFFERS.filter(o=>o.freeTier==='free_no_min').length,
       total_value:v, saved_total:0, report_count:0};
  }
  // 原本擠成一整句長句子（免費筆數／全部用完最多可省／瀏覽次數全部塞
  // 在一起），太多資訊平鋪直敘反而沒有重點、看起來亂。改成兩顆小藥丸，
  // 只留最有感的兩個數字：總筆數（規模）、大家已省下多少（社會認同，
  // 有回報資料才顯示）。免費筆數已經有篩選 chip 可以自己勾，瀏覽次數
  // 這種站方視角的數字對訪客沒有意義，拿掉。
  /* v198 celine：「這裡多一個平台總瀏覽人數跟在線人數」。
     - 總瀏覽人數：site_stats 本來就有的 visitor_count（不重複裝置，/stats 那包裡就有，不多打請求）。
     - 在線人數：Worker 的 /boot 順便帶 site_online_now()（最近 5 分鐘有動靜的裝置）。
       /boot 每個人開站本來就會拿，Worker 10 分鐘才問 Supabase 一次——不會多吃 Log 額度。
       所以這個數字最舊大約 10 分鐘前，字面寫「剛剛」不寫「即時」。
       至少寫 1：正在看的這個人自己就在線上（快取那一刻可能還沒算到他）。
       Worker 還沒更新、或拿不到 /boot 就不畫這顆——不退回直接查資料庫，那樣每個訪客多一個請求。 */
  /* v203 celine：首頁跟站台數據兩個總瀏覽數字不一樣（136,362 人 vs 271,113 人次），「統一用高的」。
     首頁改用 pageview_count（瀏覽人次），字也跟站台數據一樣寫「總瀏覽人次」。 */
  const visitors=Number(s.pageview_count)||0;
  const pills=()=>`<div class="statpills">`
    + `<span class="statpill">📋 共 <b>${s.offer_count}</b> 筆優惠</span>`
    + (s.report_count?`<span class="statpill">💰 大家累積省下 <b>${nt(s.saved_total)}</b>（${s.report_count} 次回報）</span>`:'')
    + (visitors?`<span class="statpill" title="壽星日累積被打開的次數">👀 總瀏覽人次 <b>${nt2(visitors)}</b></span>`:'')
    + (ONLINE_NOW!=null?`<span class="statpill stat-online" title="最近幾分鐘有在逛的人">🟢 剛剛 <b>${nt2(Math.max(1,ONLINE_NOW))}</b> 人在線上</span>`:'')
    + `</div>`;
  $('#siteStats').innerHTML=pills();
  if(LIVE && ONLINE_NOW==null){
    const b=await bootBundle().catch(()=>null);
    const n=b && b.online!=null && Number.isFinite(Number(b.online)) ? Number(b.online) : null;
    if(n!=null){ ONLINE_NOW=n; $('#siteStats').innerHTML=pills(); }
  }
}
var ONLINE_NOW=null;   // 用 var：開站流程可能在這一行之前就呼叫 loadSiteStats()

/* ---- 登入 ----
   redirectTo 一律正規化成「目錄」而不是 .../index.html。
   Supabase 的 Redirect URLs 是逐字比對，大家通常只會把網域填進去，
   如果這裡送出 https://xxx.pages.dev/index.html 就會對不上而靜默失敗。 */
function redirectTarget(){
  return location.origin + location.pathname.replace(/\/?index\.html$/, '/');
}

/* ---- v168 系統更新公告：日期內每次打開都看得到（✕ 只關這一次造訪），
   按「Google 登入」不去 Google，直接講登入暫停——反正登入回來也什麼都讀不到。 ---- */
/* v173：Supabase 11/4 新的計費週期一開始就恢復了，但這一則照日期擋登入擋到 11/5——celine：
   「為甚麼我現在登入功能還未恢復」。until 收到 11/4；下面 maintActive() 也改成資料庫確定活著就讓開。 */
const MAINT={from:'2026-11-03', until:'2026-11-04', title:'11/3－11/5 系統更新！',
  body:'這幾天正在進行系統升級作業，登入和排行榜功能將暫時無法使用，造成不便敬請見諒🙏'};
/* v169 celine：「以後幫我注意，如果系統無法登入，都先自動掛個 banner 寫這幾天系統更新，預留我修改的時間」。
   不用等人發現、不用改日期：開站時問一下資料庫，連不上就自己掛這一則（沒有日期，因為不知道要多久）。
   日期那一則（MAINT）是知道要停幾天時手動填的，兩個都有的話用有日期的那一則。 */
/* v172 celine：「你要在公告多備註說排行榜功能也都不能用」 */
const MAINT_AUTO={title:'系統更新中！',
  body:'這幾天正在進行系統升級作業，登入和排行榜功能將暫時無法使用，造成不便敬請見諒🙏'};
let MAINT_DOWN=false;      // probeBackend() 偵測到資料庫連不上
function maintDated(now=new Date()){
  const d=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
  return d>=MAINT.from && d<=MAINT.until;
}
let MAINT_UP=false;        // probeBackend() 確定資料庫活著
function maintActive(now=new Date()){
  if(window.__SXR_NO_MAINT) return false;          // 測試用：舊的登入測試不受這幾天影響
  if(MAINT_DOWN) return true;
  /* 手動填的日期只是「預計停多久」。資料庫已經確定恢復的話，不要照日期繼續擋登入——
     v168 就是這樣：Supabase 提早恢復，公告還照日期擋了一天多。 */
  if(MAINT_UP) return false;
  return maintDated(now);
}
/* v176 celine：「不用登入就能看得到公告通知，然後幫我搞一個大家都看得到的公告，說系統已更新完成，可以登入了」。
   後台「發送公告」要管理員登入才能發，所以這一則跟停機公告一樣寫死在頁面上、照日期開關，
   用同一條橫幅（綠色）。不用登入就看得到；✕ 關掉就記在這台裝置上，不會每次打開都跳。
   還在停機（maintActive）的時候不會出現——不然同時說「停機」又說「好了」。 */
const DONE_NOTICE={id:'v176', from:'2026-11-05', until:'2026-11-08', title:'系統已更新完成！',
  body:'登入和排行榜都恢復了，可以登入了。這幾天造成不便，謝謝大家的耐心🙏'};
function doneNoticeActive(now=new Date()){
  if(window.__SXR_NO_MAINT) return false;
  const d=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
  if(d<DONE_NOTICE.from || d>DONE_NOTICE.until) return false;
  try{ if(localStorage.getItem('sxr_notice_closed_'+DONE_NOTICE.id)==='1') return false; }catch{}
  return true;
}
function paintMaint(){
  const on=maintActive();
  const box=$('#maintBanner');
  if(!on && doneNoticeActive()){
    $('#maintTitle').textContent=DONE_NOTICE.title;
    $('#maintBody').textContent=DONE_NOTICE.body;
    box.querySelector('.nb-icon').textContent='✅';
    box.classList.add('done-banner');
    box.classList.remove('hidden');
    return false;
  }
  box.classList.remove('done-banner');
  box.querySelector('.nb-icon').textContent='🛠';
  const txt=(!window.__SXR_NO_MAINT && maintDated()) ? MAINT : MAINT_AUTO;
  let gone=false; try{ gone=sessionStorage.getItem('sxr_maint_closed')==='1'; }catch{}
  $('#maintTitle').textContent=txt.title;
  $('#maintBody').textContent=txt.body;
  box.classList.toggle('hidden', !on || gone);
  return on;
}
$('#btnDismissMaint').onclick=()=>{
  // 「已更新完成」那則：關了就不用再看（記在這台裝置）；停機那則：只關這一次造訪
  if($('#maintBanner').classList.contains('done-banner')){
    try{ localStorage.setItem('sxr_notice_closed_'+DONE_NOTICE.id,'1'); }catch{}
  } else {
    try{ sessionStorage.setItem('sxr_maint_closed','1'); }catch{}
  }
  $('#maintBanner').classList.add('hidden');
};
paintMaint();
/* 資料庫活著嗎？問最小的一張表的一個欄位一筆（幾十個 byte，不會再吃掉多少流量）。
   - 402：Supabase 因為超量／欠費把專案停了 → 一定是
   - 5xx、逾時、連不上：等 3 秒再問一次，兩次都不行才算——資料庫偶爾慢一下不要就掛公告
   - 但「連不上」也可能是**這個人自己沒網路**：用 Cloudflare 那支 Worker 對照，
     Worker 通、資料庫不通，才是資料庫的問題（Worker 不吃 Supabase 的流量） */
/* v170：Supabase 停掉的時候，畫面上到處都是「載入失敗：Service for this project is restricted due to
   the following violations: exceed_egress_quota…」——站務的英文錯誤直接給所有人看（celine 之前就說過
   「其他人不該看到這個」）。顯示錯誤的地方有六十幾處，一處一處改會漏；改在**所有請求都會經過的那一層**：
   402 的回應換成一句人話，順便把公告掛起來。其他錯誤原樣交回去，不動。 */
const MAINT_ERR='系統更新中，這裡暫時看不到，造成不便敬請見諒🙏';
async function sxFetch(input, init){
  const res=await fetch(input, init);
  if(res.status!==402) return res;
  if(!MAINT_DOWN){ MAINT_DOWN=true; paintMaint(); }
  return new Response(JSON.stringify({message:MAINT_ERR, code:'SXR_MAINT', details:null, hint:null,
    error:MAINT_ERR, error_description:MAINT_ERR, msg:MAINT_ERR}),
    {status:402, statusText:'Payment Required', headers:{'content-type':'application/json'}});
}
async function probeOnce(){
  const ctl=new AbortController(); const tm=setTimeout(()=>ctl.abort(), 8000);
  try{
    const r=await fetch(`${CFG.url}/rest/v1/site_settings?select=key&limit=1`,
      {headers:{apikey:CFG.anonKey, Authorization:'Bearer '+CFG.anonKey}, signal:ctl.signal, cache:'no-store'});
    if(r.status===402) return 'down';
    return r.status>=500 ? 'flaky' : 'up';
  }catch{ return 'flaky'; }
  finally{ clearTimeout(tm); }
}
async function internetOk(){
  if(navigator.onLine===false) return false;
  const api=String(window.OFFERS_API||'').trim().replace(/\/+$/,'');
  if(!api) return true;                 // 沒有可以對照的，就相信瀏覽器說有網路
  try{ const r=await fetch(api+'/health',{cache:'no-store'}); return r.ok; }catch{ return false; }
}
/* v183：開站本來每個人都問一次 site_settings（一小時 921 次＋同樣多的 OPTIONS）。
   開站時本來就會跟 Worker 拿 /boot（公告＋顯示開關，Worker 每 60 秒跟 Supabase 重抓一次）——
   那一包是新的，就代表 Worker 剛剛才從 Supabase 拿到資料，資料庫活著，不用每個人再問一次。
   Worker 拿不到、或給的是 5 分鐘以前的舊資料（Worker 問 Supabase 失敗時會拿舊的頂著）
   才自己問。402 停機另外有 sxFetch 在每一個請求上接著，不會漏。 */
const BOOT_FRESH_MS=15*60*1000;   // v187：Worker 的 /boot 改快取 10 分鐘，瀏覽器留 1 分鐘，正常最舊約 11 分鐘
async function maybeProbeBackend(){
  if(!edgeApi()) return probeBackend();
  const b=await bootBundle();
  const at=Date.parse(EDGE_AT['/boot']||'');
  if(!b || !(at>0) || Date.now()-at>BOOT_FRESH_MS) return probeBackend();
  MAINT_UP=true; paintMaint();
  return false;
}
async function probeBackend(wait=3000){
  if(!CFG?.url || !CFG?.anonKey) return false;
  let st=await probeOnce();
  if(st==='flaky'){ await new Promise(r=>setTimeout(r, wait)); st=await probeOnce(); }
  if(st==='up'){ MAINT_UP=true; paintMaint(); return false; }
  if(st==='flaky' && !await internetOk()) return false;   // 是自己沒網路，不是我們停機
  MAINT_DOWN=true;
  paintMaint();
  return true;
}
/* ---- App 裡的 Google 登入 ------------------------------------------------
   網頁版用 signInWithOAuth 就好，但在 App 裡那條路走不通：Google 不准在內嵌
   WebView 裡做 OAuth，會直接回 403 disallowed_useragent。改 user agent 沒用、
   把網域加進允許清單也沒用，那是 Google 那邊的政策，不是設定錯。

   App 走另一條路：請原生端去跟 Google 要一張識別碼（id token），再把那張
   交給 Supabase 換成我們自己的 session。使用者看到的是手機系統原生的帳號
   選擇畫面，不是網頁，所以不會被擋，也不用跳出 App 再跳回來。

   webClientId 要填 Google Cloud 裡「Web」那一個（不是 Android 那一個），
   而且必須跟 Supabase 的 Google provider 設定裡那一個完全一樣，
   不一樣的話會收到 invalid audience。設定步驟寫在 app/README.md。 */
let socialLoginReady = false;
async function googleNativeSignIn(){
  const plugin = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.SocialLogin;
  if(!plugin) throw new Error('這個版本的 App 還沒有內建 Google 登入，請更新 App。');
  const webClientId = window.GOOGLE_WEB_CLIENT_ID;
  if(!webClientId) throw new Error('這個 App 還沒設定好 Google 登入（少了 Web 用戶端 ID）。');
  if(!socialLoginReady){
    const google = { webClientId };
    if(window.GOOGLE_IOS_CLIENT_ID){
      google.iOSClientId = window.GOOGLE_IOS_CLIENT_ID;
      google.iOSServerClientId = webClientId;   // iOS 要拿 idToken 的話這個要等於 webClientId
    }
    await plugin.initialize({ google });
    socialLoginReady = true;
  }
  // mode:'online' 才會給 idToken；offline 給的是 serverAuthCode，那個要後端再換一手。
  const res = await plugin.login({ provider:'google',
    options:{ scopes:['email','profile'], mode:'online' } });
  const idToken = res && res.result && res.result.idToken;
  if(!idToken) throw new Error('Google 沒有回傳識別碼，請再試一次。');
  const { error } = await sb.auth.signInWithIdToken({ provider:'google', token:idToken });
  if(error) throw error;
  /* 網頁版 OAuth 轉回來的時候整頁本來就是重載的，App 這邊手動重載一次，
     讓「登入之後才有的畫面」全部走同一條既有路徑長出來，不用另外維護一份。 */
  location.reload();
}

$('#btnLogin').onclick = async()=>{
  if(maintActive()){
    // 關掉過的也再叫出來，捲到最上面讓人看到
    try{ sessionStorage.removeItem('sxr_maint_closed'); }catch{}
    paintMaint();
    $('#maintBanner').scrollIntoView({behavior:'smooth', block:'center'});
    $('#maintBanner').classList.remove('flash'); void $('#maintBanner').offsetWidth; $('#maintBanner').classList.add('flash');
    showToast('登入暫停到 11/5，'+'造成不便敬請見諒🙏');
    return;
  }
  if(!LIVE){
    // 不要沉默。直接把診斷結果推到使用者眼前。
    $$('.tab').forEach(x=>x.setAttribute('aria-selected', x.dataset.tab==='browse'));
    ['browse','board','trip','submit','mine','admin'].forEach(n=>
      $('#tab-'+n).classList.toggle('hidden', n!=='browse'));
    const mb=$('#modeBanner');
    mb.scrollIntoView({behavior:'smooth', block:'center'});
    const box=mb.querySelector('.note');
    if(box){ box.style.transition='box-shadow .3s';
      box.style.boxShadow='0 0 0 3px rgba(166,61,36,.25)';
      setTimeout(()=>box.style.boxShadow='', 1600); }
    return;
  }
  try{
    if(IN_APP){ await googleNativeSignIn(); return; }
    const {error} = await sb.auth.signInWithOAuth({provider:'google',
      options:{redirectTo: redirectTarget()}});
    if(error) throw error;
  }catch(e){
    // 設定面的提示只在本機開發時講（IS_DEV 看的是 file:// 跟 localhost，不是帳號）
    alert('登入失敗：' + (zhErr(e)) + (IS_DEV
      ? '\n\nSupabase → Authentication → URL Configuration 的 Redirect URLs 要包含：\n' +
        redirectTarget() +
        '\n\n另外確認 Google provider 已啟用，且你的 Gmail 在 Google Cloud 的測試使用者名單內。'
      : '\n\n晚點再試一次。'));
  }
};
// 「我的」分頁頂部的登入卡片按鈕、排行榜的登入提醒按鈕，都直接借用同一顆
// 按鈕的登入邏輯，不用重複寫一次 OAuth 流程。
$('#btnMineLogin').onclick = ()=>$('#btnLogin').click();
$('#btnLbLogin').onclick = ()=>$('#btnLogin').click();
$('#btnLogout').onclick = async()=>{
  forgetProfile();
  /* App 裡光是清掉 Supabase 的 session 不夠：原生端還記著上次那個 Google 帳號，
     下次按登入會直接靜默登入同一個人，使用者會覺得「登出根本沒有用」。
     失敗不擋登出——本來就是要把人登出，不該因為這一步卡住。 */
  if(IN_APP){
    try{ await window.Capacitor.Plugins.SocialLogin.logout({provider:'google'}); }catch{}
  }
  await sb.auth.signOut();
  location.reload();
};

/* OAuth 失敗時 Supabase 會把原因塞在網址的 # 後面帶回來。
   不主動讀出來的話，使用者只會看到「按了沒反應、回到首頁」。 */
function showOAuthError(){
  const h = new URLSearchParams(location.hash.slice(1));
  const err = h.get('error_description') || h.get('error');
  if(!err) return false;
  const raw = decodeURIComponent(err).replace(/\+/g,' ');
  let hint = '';
  if(!IS_DEV) hint = '<br>晚點再試一次。';
  else if(/redirect|url|path|invalid/i.test(raw))
    hint = `<br>多半是 Redirect URLs 沒設好。到 Supabase → Authentication → URL Configuration，
            把 <code>${esc(redirectTarget())}</code> 加進去。`;
  else if(/access_denied|consent|test/i.test(raw))
    hint = `<br>Google 那邊拒絕了。若 OAuth 同意畫面還在「測試中」，
            要把你的 Gmail 加進 Google Cloud 的測試使用者名單。`;
  else if(/provider|disabled/i.test(raw))
    hint = `<br>Supabase 的 Google provider 可能沒啟用，或 Client ID／Secret 沒填。`;
  note($('#modeBanner'),'alert', `<b>Google 登入沒有成功</b><br>${esc(raw)}${hint}`);
  history.replaceState(null,'',location.pathname+location.search);
  return true;
}

/* ---- PWA ---- */
/* 包成 App（Capacitor）時不註冊 service worker：那時候所有資產本來就在手機本機，
   再疊一層快取只會讓改版後「到底是哪一份在跑」變得很難查。
   window.Capacitor 是原生端注入的，網頁版永遠是 undefined，所以這行對網站沒有影響。 */
/* v138：這裡本來還有一個跟上面 IN_APP 判斷一模一樣的旗標。留兩個遲早會改到
   其中一個、忘了另一個，所以合併成 IN_APP 一個。 */
function registerSW(){
  if('serviceWorker' in navigator && !IS_FILE && !IN_APP)
    navigator.serviceWorker.register('sw.js').catch(()=>{});
}
// 加到主畫面：改成右下角（手機貼底）會自動消失的提示條，不要一直釘在頁首佔位置。
// 按過「先不要」一週內不會再跳出來，免得每次開都在煩使用者。
window.addEventListener('beforeinstallprompt', e=>{
  e.preventDefault(); deferredInstall=e;
  renderA2hsPanel();   // 「我的」分頁裡的加到主畫面按鈕這時候才拿得到可以直接觸發的權限
  const dismissedAt=Number(localStorage.getItem('sxr_install_dismissed')||0);
  if(Date.now()-dismissedAt < 7*864e5) return;
  $('#installToast').classList.remove('hidden');
});
$('#btnInstallYes').onclick = async()=>{
  $('#installToast').classList.add('hidden');
  if(!deferredInstall) return;
  deferredInstall.prompt(); await deferredInstall.userChoice;
  deferredInstall=null;
  renderA2hsPanel();
};
$('#btnInstallNo').onclick = ()=>{
  $('#installToast').classList.add('hidden');
  localStorage.setItem('sxr_install_dismissed', String(Date.now()));
};

/* ---- 「我的」分頁裡常駐的「加到主畫面」入口：右下角小提示條會自動消失、
   按過「先不要」一週內也不會再跳出來，導致使用者想裝的時候反而找不到入口。
   這裡放一個不會消失的說明區塊，Android 上如果瀏覽器已經觸發過
   beforeinstallprompt（deferredInstall 有值），就多顯示一顆可以直接跳系統
   安裝視窗的按鈕；iOS Safari 從來不會觸發這個事件，只能用文字說明
   「分享→加入主畫面」這個手動路徑。已經是安裝後獨立視窗執行的話，
   代表本來就在主畫面上了，整塊都不用顯示。 ---- */
function renderA2hsPanel(){
  const panel=$('#a2hsPanel');
  if(!panel) return;
  const standalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches)
    || window.navigator.standalone===true;
  panel.classList.toggle('hidden', standalone);
  renderMineA2hsBanner(standalone);
  if(standalone) return;
  $('#btnA2hsDirect').classList.toggle('hidden', !deferredInstall);
}
$('#btnA2hsDirect').onclick = async()=>{
  if(!deferredInstall) return;
  deferredInstall.prompt(); await deferredInstall.userChoice;
  deferredInstall=null;
  renderA2hsPanel();
};

/* ---- 「我的」分頁頂部：加到主畫面小提醒 ----
   ✕ 之後 30 天不再出現：「優惠」分頁本來就有會自動跳的加到主畫面提示條（關掉 7 天），
   這裡是常駐入口的補充提醒，不要跟那條一起反覆煩人。 ---- */
const MINE_A2HS_SNOOZE_DAYS=30;
function renderMineA2hsBanner(standalone){
  const b=$('#mineA2hsBanner'); if(!b) return;
  let snoozed=false;
  try{ snoozed=Number(localStorage.getItem('sxr_mine_a2hs_snooze_until')||0) > Date.now(); }catch{}
  b.classList.toggle('hidden', !!standalone || snoozed);
  $('#btnMineA2hs').textContent = deferredInstall ? '加到主畫面' : '怎麼加';
}
$('#btnMineA2hs').onclick=async()=>{
  if(deferredInstall){
    deferredInstall.prompt(); await deferredInstall.userChoice;
    deferredInstall=null; renderA2hsPanel();
    return;
  }
  // iPhone／大部分瀏覽器不能用程式直接安裝，捲到下面的步驟說明並閃一下外框
  const p=$('#a2hsPanel'); if(!p) return;
  /* v154：它現在住在「關於壽星日」裡面。那一塊被收起來的話，捲過去什麼都看不到 */
  const outer=p.closest('.panel');
  if(outer?.classList.contains('collapsed')) outer.querySelector('h2')?.click();
  p.scrollIntoView({behavior:'smooth', block:'center'});
  p.style.transition='box-shadow .3s';
  p.style.boxShadow='0 0 0 3px rgba(166,61,36,.35)';
  setTimeout(()=>p.style.boxShadow='', 1600);
};
$('#btnMineA2hsClose').onclick=()=>{
  try{ localStorage.setItem('sxr_mine_a2hs_snooze_until', String(Date.now()+MINE_A2HS_SNOOZE_DAYS*864e5)); }catch{}
  $('#mineA2hsBanner').classList.add('hidden');
};

/* ---- 更新紀錄 ----
   給一般使用者看的版本：只寫「用起來有什麼不一樣」，不寫資料庫、管理員後台這些使用者看不到
   的東西；還在 feature/geo 分支、沒上線的功能（附近分店、地圖模式）不列。
   新的一筆加在最上面，日期用 YYYY-MM-DD。 ---- */
/* celine：「以後更新一個月內不用跳通知跟 new」。
   這陣子幾乎每天都在改，那顆紅點跟彈窗變成純雜訊——同一個人一天看三次「有新的更新」，
   下次真的有大改版時就不會再點了。到這個日期之前一律安靜：更新紀錄本身照常可以翻，
   只是不主動跳、不標 NEW、分頁上也不點紅點。要恢復就把日期往前改或刪掉這一行。 */
let UPDATES_QUIET_UNTIL='2026-11-08';   // let 不是 const：之後要延期或提早恢復，改這一行就好
const updatesQuiet=()=>ISO(new Date()) < UPDATES_QUIET_UNTIL;

/* 更新紀錄的內容在 updates.json，build.py 注入這裡，同一份資料也產生整頁的
   updates.html。「我的」頁面只用到日期跟標題（最新幾筆＋NEW 標記），
   細項（items）留著是給 updates.html 用的。 */
const SITE_UPDATES = [{"date":"2026-12-18","title":"你的留言會收到回覆","items":["在問卷「還想說的話」留言後，我們回覆時鈴鐺會通知你（要登入才收得到）","問題回報、建議跟「一句回饋」也一樣，我們回覆時鈴鐺會通知你"]},{"date":"2026-12-15","title":"深色模式","items":["手機設成深色模式的話，壽星日也會自動變深色；網頁最下面可以自己選「跟系統／淺色／🌙 深色」"]},{"date":"2026-12-10","title":"篩選的「分類」移到最上面，會員連結點得到","items":["篩選裡的「分類」（餐廳、飲料、甜點…）搬到地區下面，打開就看得到，想只看餐廳更好找","投稿時「會員取得方式」可以貼加入會員的連結（LINE 官方帳號、App 下載），優惠詳情裡會變成「加入會員 ↗」","「這筆重複了」要寫是跟哪一筆重複；只是不想看到這家，按「🙈 不想看到這家」就好"]},{"date":"2026-12-07","title":"不想看的店家可以藏起來，待辦清單可以填券的到期日","items":["優惠詳情裡多一顆「🙈 不想看到這家」：按了之後清單跟地圖都不會出現；篩選裡「藏起來的」可以放回來","待辦清單勾了「已收到優惠券」，可以填券的到期日；排序多一個「券快到期的在前」，快到期的會標出來"]},{"date":"2026-11-30","title":"篩選可以找需要提前加入的，分享圖標題不再壓字","items":["篩選多一個「需要提前加入（要先辦會員或預約）」，跟「不用提前加入」二選一","排行榜分享圖的標題折成兩行時不會再壓到下面的字；「附近」的地圖往下捲時不會再蓋住上面的搜尋列","「用過的人最推薦」每一家底下直接看得到是什麼優惠"]},{"date":"2026-11-20","title":"篩選可以選月份區間、找用到下個月的","items":["篩選多兩個：「用到下個月」（生日月過了還能用，卡片上也標出來），以及「月份」可以選區間，例如 12～1 月能用的","「排行程」：照你的待辦清單推薦時可以勾「不算我用過的」；「推薦一個地點」指出在哪裡，送出就直接上架","首頁上方改成「總瀏覽人次」，跟排行榜「站台數據」是同一個數字"]},{"date":"2026-11-19","title":"選了縣市可以再選哪一區，商圈標出商場自己的壽星禮","items":["篩選只選一個縣市時，下面多一排行政區（士林區、信義區…），照分店地址找出那一區有店的優惠；可以複選","想找捷運站附近：用「📍 附近」輸入站名，照距離排","「排行程」的商圈裡，商場自己的壽星禮（例如環球購物中心）排在最上面並標出來，可以跟店家的生日優惠一起拿"]},{"date":"2026-11-18","title":"「我省下多少」排成表格，附近可以存常用地點","items":["首頁上方的數字多了兩個：總共有多少人來看過壽星日，以及剛剛有幾個人在線上","「附近」可以把常用地點存起來（家、公司…），下次一點就換過去，不用再打一次地址","「我省下多少」改成表格：花、省、評分各一欄，排起來很整齊；點那一列打開那次的使用回報，點店名看優惠詳情"]},{"date":"2026-11-13","title":"手機上第一眼看得到更多優惠","items":["清單上方「每張卡片都有地圖」那條提示變矮了，手機一打開就看得到更多卡片；卡片上的「來源↗」也比較好點","清單數字會說明有幾筆因為過期沒列出來，不會以為少了資料；星巴克那種「需達等級．需達等級」重複的字拿掉了"]},{"date":"2026-11-12","title":"頁尾多了好康地圖","items":["小數據所的新網站「好康地圖」：全台超商、手搖飲、餐廳今天有什麼優惠，在地圖上找離你最近的。頁尾和「關於」頁都點得到"]},{"date":"2026-11-11","title":"開啟變快了","items":["打開網站跟重新整理都比以前快：原本整頁要等所有東西都讀完才動得起來，現在版面會先出現，優惠接著填上去","手機上差最多——舊一點的手機或網路慢的時候，以前常常要盯著空白畫面等好幾秒","左下角咖啡的說明寫清楚了：讓網站穩定跑下去一個月大約要多少錢、會用在哪裡"]},{"date":"2026-11-09","title":"可以填營業時間、篩「幾點有開」；篩選也能排除不想看的","items":["投稿和建議修改可以填營業時間，詳情看得到現在有沒有開；篩選可以選「現在有開」或指定星期幾、幾點","篩選多了「不看」哪些分類、「隱藏我回報用過的」，還有「資料沒寫的也列出來」，不會因為店家資料不全被篩掉","附近的地圖拖到哪，清單就換成那裡附近的店；定位失敗會說怎麼開權限；簡易版待辦清單不再一字一行；商圈地圖能按用過了"]},{"date":"2026-11-05","title":"待辦清單可以直接上下排順序；系統更新時會先公告","items":["待辦清單每一張都有 ▲▼，不用先切到「自訂順序」，按一下就照你排的","資料庫在維護時，最上面會先掛公告，登入暫停；錯誤訊息也都改成中文說明怎麼辦","頁尾可以連到小數據所的 Threads @dayscount，聯絡信箱也換成新的"]},{"date":"2026-11-02","title":"看得到大家實際花多少，也看得到自己在每一家花多少、省多少","items":["篩選多了「不用提前加入」和「實際花費」，卡片寫出大家平均花多少；商圈可以照遠近、收藏數排","「我省下多少」跟使用回報合在一起、排到前面，每一家花多少、省多少都看得到；待辦清單可以勾「已註冊會員」也能篩","投稿要填需提前幾天、低消、預計花多少跟使用條件；回報多的優惠，沒寫字的收成一行、長留言先摺起來"]},{"date":"2026-10-30","title":"「一趟用最多」有地圖了；行程可以分享給大家","items":["全台商圈地圖（越深越多家），點開看每家分店、勾選想要的再加入；照你的收藏推薦去哪一趟，一鍵存成行程","行程可以分段落、看地圖、公開給大家看；「大家的行程」有三趟範例，可以收藏或一鍵加進來","附近地圖上你用過的店變綠色，也能只看用過的；「我的」使用回報移到最前面，這週會先播一段更新介紹"]},{"date":"2026-10-29","title":"可以排行程了；投稿的按鈕跟到每一頁","items":["「排行程」可以排一趟：哪天、去哪幾家、照什麼順序，每家都能寫備註","還看得到哪裡一次能用到最多家；右下角「＋投稿」每一頁都按得到","「我的」從 18 塊收成 13 塊；設定會記得、清單可切字少版"]},{"date":"2026-10-28","title":"地圖上直接就能記「我用過了」","items":["地圖的店家小視窗多一顆「我用過了」，不用再回清單找","優惠詳情視窗下面也加了同一顆","回報用過之後會提醒你順便給星等，排行榜的說明也剪短了"]},{"date":"2026-10-23","title":"手機上比較不會跳出「連不到資料庫」了","items":["連線元件改成從本站載入，不再等外部網站，慢或被擋都不受影響","真的連不上時，多一顆「複製狀況」可以把情況傳給我們"]},{"date":"2026-10-22","title":"地圖好按了、篩選看得見、折扣寫出幾折","items":["地圖上的點變好按了，資訊也不會看到一半就不見","現在篩了哪些條件直接列在清單上面，可以一個一個拿掉","「我的」打開就是待辦清單；折扣會寫出幾折、折多少錢"]},{"date":"2026-10-21","title":"修好 App 裡「離線模式」的問題","items":["App 連不到資料庫時會說人話，不會再跳出一串看不懂的英文指令","App 改用自己包在裡面的連線元件，不用再等網路下載，比較不會卡成離線模式"]},{"date":"2026-10-19","title":"待辦清單可以直接看地圖、由近到遠","items":["待辦清單多一顆「📍 看地圖、由近到遠」：收藏的店直接攤在地圖上，照距離排"]},{"date":"2026-10-18","title":"另外兩個 app 上架 Google Play 了","items":["頁尾那兩條從「封閉測試報名」換成下載頁：Bandary 聽團曆、RelateStats","「關於」那一頁的三個 app 介紹也補上下載連結"]},{"date":"2026-10-17","title":"「附近」可以只看收藏的店","items":["開「📍 附近」之後多一顆「只看收藏」：列表跟地圖同時收成只剩待辦清單裡的店，再按一次就全部回來","地圖上收藏過的店本來就畫得比較大、顏色不一樣，不用切換也認得出來"]},{"date":"2026-10-16","title":"推薦榜看得到被用過幾次，洞察分析可以看整年","items":["「用過的人最推薦」多一欄「用過次數」：分數高但只有兩三個人評過的，跟被用過幾十次的，一眼就分得出來","洞察分析的「月份」可以切成「年份」：看今年到目前為止總共省下多少、每個月之間怎麼起伏"]},{"date":"2026-10-15","title":"修好三個大家回報的問題","items":["編輯使用回報時，「這次總共花了多少」看得到原本填的金額了（之前是空的，而且一存就被清掉）","待辦清單的上下排序不會再卡住沒反應","篩選縣市時多一顆「只看有標這個縣市的」，不想看全台連鎖就勾起來"]},{"date":"2026-10-14","title":"回報的時候就可以給推薦指數","items":["回報使用狀況的表單多了「推薦指數」，用完當下順手給幾顆星就好，不用等之後再被問一次","回報「失敗」時不會問推薦指數"]},{"date":"2026-10-13","title":"排行榜變快了，圖表可以選區間","items":["排行榜那一頁的統計改成大家共用一份，開起來比以前快，資料庫也輕很多","洞察分析的「月份」多了每天的走勢圖，「走勢」跟「使用時段」都能自己選區間","「調整區塊順序」改成「我的」裡的「版面設定」，而且每一塊都可以收合了"]},{"date":"2026-10-12","title":"多了「用過的人最推薦」，洞察分析可以選月份","items":["排行榜多一塊「用過的人最推薦」：用過之後給的星等排行，至少兩個人評過才會上榜","用過但還沒給星等的店，榜單底下會提醒你，一家點一下就好","洞察分析的「月份」可以自己選；頁尾跟幾處版面也整理過"]},{"date":"2026-10-08","title":"更新紀錄跟「關於」改成獨立頁面","items":["更新紀錄跟「關於做這個網站的人」不再收合在「我的」裡面，點進去是完整的一頁","左下角的咖啡改回單一顆圖示，按下去還是先看說明再決定","修好說明視窗按「下次吧」關不掉、關掉之後頁面卡住不能捲的問題"]},{"date":"2026-10-07","title":"排行榜跟「我的」可以自己排版面","items":["「排行榜」和「我的」最上面多一顆「⇅ 調整區塊順序」，常看的可以往前搬，順序記在這台裝置上","頁尾的「小數據所」連得到品牌頁，看另外兩個 app"]},{"date":"2026-10-06","title":"按愛心、公告標題、投稿要填地點","items":["覺得哪則回報或留言有幫助，改成按愛心 ♥","通知裡的公告看得到完整標題，分享排行榜的圖卡不會再切掉第 5 名","新增優惠時「適用縣市」和「要不要出示證件」改成必填"]},{"date":"2026-10-05","title":"「附近」不會再自己打開","items":["允許過定位也不會每次打開就跳進「附近」，想用再按「📍 附近」","開啟速度調過一輪，載入快很多"]},{"date":"2026-10-01","title":"火鍋跟燒肉分開篩","items":["「火鍋燒肉」拆成兩個類別，類別篩選每一格都會寫出有幾筆"]},{"date":"2026-09-30","title":"投稿前先幫你比對、附近直接開地圖","items":["投稿打店名時，站上已經有同一家就會列出來，可以直接改成對那筆提修改建議","按「📍 附近」就直接開地圖；小螢幕到桌機的版面都重新檢查過"]},{"date":"2026-09-29","title":"地圖可以自己指定地點","items":["「附近」可以直接打地名查那附近的優惠","「我的」看得到自己回報過的問題處理到哪了"]},{"date":"2026-09-23","title":"月底提醒、排行榜看最近","items":["月底前會提醒你待辦清單裡哪幾個優惠這個月就結束","「大家都在用什麼」可以看最近 7／30／90／180 天"]},{"date":"2026-09-21","title":"列表更順、數字對齊","items":["幫家人記生日的話，待辦清單會分成兩份，可以切換也能互搬","排行榜各頁的金額改成同一份資料，數字不再對不起來","新增隱私權政策與服務條款"]},{"date":"2026-09-18","title":"圖表全面改版","items":["站台數據、洞察分析換成更好讀的圖表，手指按住就看得到數字","排行榜會告訴你自己第幾名，也可以切「進步最多」","「買一送一」跟「折扣」分成兩類；大頭貼可以自己上傳照片"]},{"date":"2026-09-17","title":"待辦清單改版","items":["每一筆變成一張小卡，點店名看詳情，備註要寫的時候再按"]},{"date":"2026-09-16","title":"附近有優惠的店、家人的生日、清單標籤","items":["新增「📍 附近」：只看你附近有優惠的店，由近到遠排序，也給導航連結","可以幫家人或另一半也記一個生日，他的生日快到會提醒你","待辦清單可以貼標籤分組，上面用標籤篩選"]},{"date":"2026-09-15","title":"回饋問卷、按讚、Google 地圖","items":["新增回饋問卷：全部用點的，大約兩分鐘，歡迎隨時來填","每張優惠卡片多一顆「📍 地圖」，直接找附近分店","「我的」新增更新紀錄跟「加到主畫面」的說明"]},{"date":"2026-09-14","title":"回報與待辦清單更好用","items":["在優惠詳情看到自己的回報，旁邊就能直接編輯","同一家店今年回報第二次時會先提醒，避免省下的金額算兩次","待辦清單點「詳情」就看得到大家的回報和留言"]},{"date":"2026-09-09","title":"看得到大家正在提的修改建議","items":["優惠詳情看得到這筆目前有哪些修改建議在審核中，不用重複提"]},{"date":"2026-09-07","title":"排行榜新數據、手機版修正","items":["排行榜多了即時在線人數、總瀏覽人次、大家都在什麼時段用","手機版填新增表單時，鍵盤不會再蓋住底部導覽列"]},{"date":"2026-09-04","title":"待辦清單分年度、入會死線提醒","items":["待辦清單可以分年度整理，還會提醒入會死線","成就徽章點開就看得到怎麼解鎖","類別「連鎖餐廳」改名「餐廳」，並新增「其他」"]},{"date":"2026-09-03","title":"排行榜手機版排版","items":["名次升降改成小徽章，名字太長會自動省略，手機上不再擠成一團"]},{"date":"2026-08-06","title":"一大包使用體驗改善","items":["投稿可以取消、評分可以取消、暱稱可以自己改","排行榜上的店家可以點進去看詳情，優惠詳情也多了好按的關閉鈕","網頁打開速度變快，畫面不再跳來跳去"]},{"date":"2026-08-05","title":"壽星日上線 🎂","items":["整理全台生日優惠，可以篩選、收藏到待辦清單、回報使用狀況"]}];
const SITE_UPDATES_SHOW=3;

function updatesSeenDate(){
  try{
    const v=localStorage.getItem('sxr_updates_seen');
    // 第一次來的人：現有的更新對他來說都不是「新的」，直接記成已讀，不顯示小紅點
    if(v===null){ localStorage.setItem('sxr_updates_seen', SITE_UPDATES[0].date); return SITE_UPDATES[0].date; }
    return v;
  }catch{ return SITE_UPDATES[0].date; }
}
/* celine：「更新紀錄不要寫那麼仔細」「不要是收合，是點進去看到新網頁」。
   這裡只列最新幾筆的日期＋標題（看一眼就知道有沒有自己在意的事），
   每一筆的細項全部在 updates.html。 */
function renderSiteUpdates(){
  const box=$('#siteUpdatesList'); if(!box) return;
  const seen=updatesSeenDate();
  box.innerHTML=SITE_UPDATES.slice(0, SITE_UPDATES_SHOW).map(u=>`<a class="upd-row" href="updates.html">
      <span class="upd-date">${esc(u.date)}</span>
      <span class="upd-title">${esc(u.title)}</span>
      ${(!updatesQuiet() && u.date>seen)?'<span class="upd-new">NEW</span>':''}</a>`).join('');
  // 「我的」分頁按鈕上的小紅點
  const hasNew = !updatesQuiet() && SITE_UPDATES[0].date > seen;
  $('#updHeadNew')?.classList.toggle('hidden', !hasNew);
  $$('.tab[data-tab="mine"]').forEach(t=>{
    let dot=t.querySelector('.tab-dot');
    if(hasNew && !dot){ dot=document.createElement('span'); dot.className='tab-dot'; dot.setAttribute('aria-label','有新的更新'); t.appendChild(dot); }
    if(!hasNew && dot) dot.remove();
  });
}
function markUpdatesSeen(){
  try{ localStorage.setItem('sxr_updates_seen', SITE_UPDATES[0].date); }catch{}
  $('#updatesNudge')?.classList.add('hidden');
  renderSiteUpdates();
}
renderSiteUpdates();
/* ---- 什麼叫「看過更新」 ----
   「打開我的分頁」不等於看過：這塊可能收合著，也可能在畫面外。所以條件是
   「這塊是展開的、而且人還留在這裡兩秒半」，三個時機各自去啟動那個計時器：
     1. 點標題展開的時候
     2. 切到「我的」分頁的時候（本來就展開著的情況）
     3. 它真的捲進視線裡的時候（IntersectionObserver，jsdom 沒有這個 API，
        所以測試吃的是前兩條路；真的瀏覽器上三條都在）
   另外，點進 updates.html 的人當然算看過，那條直接標。 */
function updatesPanelOpen(){
  const p=$('#siteUpdatesPanel');
  if(!p || p.classList.contains('hidden')) return false;
  /* v154：它現在是「關於壽星日」裡的一段，會收合的是外面那一塊。只看自己的話
     永遠不會是 collapsed——外面收著、裡面根本看不到，也會被算成「看過了」。 */
  const panel=p.closest('.panel');
  return !!panel && !panel.classList.contains('collapsed') && !panel.classList.contains('hidden');
}
let updSeenTimer=null;
function armUpdatesSeen(){
  if(updSeenTimer || !updatesPanelOpen()) return;
  updSeenTimer=setTimeout(()=>{
    updSeenTimer=null;
    if(updatesPanelOpen()) markUpdatesSeen();
  }, 2500);
}
function disarmUpdatesSeen(){ if(updSeenTimer){ clearTimeout(updSeenTimer); updSeenTimer=null; } }
$('#siteUpdatesPanel')?.closest('.panel')?.querySelector('h2')?.addEventListener('click',()=>{
  // 摺疊的切換是另一個 click 監聽器做的，等它跑完再判斷現在是展開還收合
  setTimeout(()=>{ updatesPanelOpen() ? armUpdatesSeen() : disarmUpdatesSeen(); }, 0);
});
$$('.tab[data-tab]').forEach(t=>t.addEventListener('click',()=>{
  // 切去別的分頁就把計時器收掉，不然人早就走了還會被標成看過
  t.dataset.tab==='mine' ? setTimeout(armUpdatesSeen, 0) : disarmUpdatesSeen();
}));
if(typeof IntersectionObserver==='function' && $('#siteUpdatesPanel')){
  new IntersectionObserver(es=>{
    es.some(e=>e.isIntersecting) ? armUpdatesSeen() : disarmUpdatesSeen();
  }, {threshold:.5}).observe($('#siteUpdatesPanel'));
}
// 點進完整的更新紀錄，當然算看過。清單會整塊重繪，所以委派給面板，
// 不要掛在 <a> 上（重繪一次就被洗掉了）。
$('#siteUpdatesPanel')?.addEventListener('click', e=>{
  if(!e.target.closest('a[href="updates.html"]')) return;
  markUpdatesSeen(); logEvent('updates_page_open');
});

/* ---- 自訂區塊順序（嵐：「要可以自訂移動排行榜那頁各個 block 的順序，固定」「我的頁也是」）----

   做法：可以搬的區塊在 HTML 上掛 data-block，順序存成一串 id 放在這台裝置的
   localStorage。重排時只動這些區塊「彼此之間」的位置——先在每個區塊前面插一個
   註解當作位置記號，再照新順序把區塊塞回那些記號前面。這樣夾在中間、不能搬的
   東西（登入提示、橫幅）會留在原地，不會被一起洗掉。

   為什麼用上下箭頭不是拖曳：這兩頁主要在手機上看，拖曳要跟頁面本身的捲動搶手勢，
   一不小心就把區塊丟到莫名其妙的地方；箭頭按幾下就到位，而且讀螢幕軟體也能用。

   以後新增的區塊（存檔時還不存在的 id）不會跑到最後面，而是留在它原本的鄰居後面
   ——不然每次改版都要重排一次。 */
const BLK_PAGES={
  board:{main:'#tab-board .wrap', key:'sxr_order_board'},
  mine: {main:'#tab-mine .wrap',  key:'sxr_order_mine'},
};
function blkList(page){
  const main=$(BLK_PAGES[page]?.main);
  return main ? [...main.children].filter(el=>el.hasAttribute('data-block')) : [];
}
function blkSaved(page){
  try{ const v=JSON.parse(localStorage.getItem(BLK_PAGES[page].key)||'[]'); return Array.isArray(v)?v:[]; }
  catch{ return []; }
}
function blkName(el){
  const h=el.querySelector('h2');
  if(!h) return el.id;
  /* 標題裡常掛著小標籤：「待辦清單」的筆數、v154 搬到「關於壽星日」標題上的
     NEW、收合的小箭頭。那些是狀態不是名字——讀成名字的話，「版面設定」那張
     清單會寫「關於壽星日 NEW」，看過之後又變回「關於壽星日」，同一塊兩個名字。
     複製一份、把標籤拿掉再讀，不要動到畫面上那一份。 */
  const c=h.cloneNode(true);
  c.querySelectorAll('.n,.upd-new,.pctoggle,button').forEach(x=>x.remove());
  return c.textContent.replace(/[▾▸►▼▲]/g,'').replace(/\s+/g,' ').trim().slice(0,24) || el.id;
}
/* 照存下來的順序排。沒存過的 id 接在「前一個有存過的」後面，保持原本的相對位置。 */
function blkDesired(blocks, saved){
  if(!saved.length) return blocks.slice();
  const rank=new Map(saved.map((id,i)=>[id,i]));
  let last=-1;
  const score=blocks.map(el=>{
    if(rank.has(el.id)){ last=rank.get(el.id); return last; }
    last+=1e-3; return last;
  });
  return blocks.map((el,i)=>({el,k:score[i],i}))
    .sort((a,b)=>a.k-b.k || a.i-b.i).map(x=>x.el);
}
/* 把區塊照 want 的順序塞回去。
   關鍵是「只用區塊自己原本佔的那幾個位置」：先在每個區塊前面插一個註解當位置記號，
   再照新順序把區塊放回記號前面。夾在區塊之間、不能搬的東西（登入解鎖卡片、橫幅）
   完全不會被碰到——第一版是直接拿兩個區塊互換 insertBefore，結果中間那張
   「登入解鎖」卡片會被擠著一路往上飄。 */
function placeBlocks(page, want){
  const blocks=blkList(page);
  if(blocks.length<2) return;
  if(want.every((el,i)=>el===blocks[i])) return;          // 已經是想要的順序
  const slots=blocks.map(el=>{
    const m=el.ownerDocument.createComment('blk');
    el.parentNode.insertBefore(m, el);
    return m;
  });
  want.forEach((el,i)=>slots[i]&&slots[i].parentNode.insertBefore(el, slots[i]));
  slots.forEach(m=>m.remove());
}
function applyBlockOrder(page){
  const blocks=blkList(page);
  if(blocks.length<2) return;
  placeBlocks(page, blkDesired(blocks, blkSaved(page)));
}
function saveBlockOrder(page){
  try{ localStorage.setItem(BLK_PAGES[page].key, JSON.stringify(blkList(page).map(el=>el.id))); }catch{}
}
/* 排序模式：每個區塊頂端長出一條「名稱 ＋ ↑ ↓」。離開時整條拿掉。 */
/* 嵐：「調整區塊順序的按鈕太底下了，我希望變成左上角的懸浮按鈕，或是統一移到
   我的那邊可以當成設定」。選了後者。

   原本是「進入排序模式」：整頁收成一張清單、每個區塊頭上長出一條搬移列，
   兩頁各掛一條排序列。問題是那條列不管放最上面（celine：「很醜」）還是最下面
   （嵐：「太底下了」）都很突兀——因為它根本不屬於那一頁的內容。

   現在收進「我的」的一塊「版面設定」：兩頁的順序在同一個地方調，用下拉切換要排
   哪一頁。排的時候不用真的站在那一頁上（placeBlocks 直接改 DOM，那一頁藏著也照樣
   排好），所以排行榜那頁乾乾淨淨，一條多餘的東西都沒有。 */
function layoutPage(){ return $('#layoutPage')?.value==='board' ? 'board' : 'mine'; }
function renderLayoutSettings(){
  const box=$('#layoutList');
  if(!box) return;
  const page=layoutPage();
  const blocks=blkList(page);
  if(!blocks.length){ box.innerHTML='<div style="color:var(--ink-3);font-size:.86rem">這一頁沒有可以搬的區塊。</div>'; return; }
  box.innerHTML=blocks.map((el,i)=>`<div class="blk-move" data-id="${esc(el.id)}">
      <span class="blk-no">${i+1}</span>
      <span class="blk-name">${esc(blkName(el))}</span>
      <button type="button" class="btn sm blk-up" ${i===0?'disabled':''}
        aria-label="把「${esc(blkName(el))}」往上移">↑</button>
      <button type="button" class="btn sm blk-down" ${i===blocks.length-1?'disabled':''}
        aria-label="把「${esc(blkName(el))}」往下移">↓</button>
    </div>`).join('');
  box.querySelectorAll('.blk-move').forEach(row=>{
    const el=blocks.find(b=>b.id===row.dataset.id);
    row.querySelector('.blk-up').onclick=()=>moveBlock(page, el, -1);
    row.querySelector('.blk-down').onclick=()=>moveBlock(page, el, 1);
  });
}
function moveBlock(page, el, dir){
  const blocks=blkList(page);
  const i=blocks.indexOf(el), j=i+dir;
  if(i<0 || j<0 || j>=blocks.length) return;
  const want=blocks.slice();
  want[i]=blocks[j]; want[j]=blocks[i];
  placeBlocks(page, want);
  saveBlockOrder(page);
  renderLayoutSettings();
}
$('#layoutPage').onchange=renderLayoutSettings;
$('#btnLayoutReset').onclick=()=>{
  const page=layoutPage();
  if(!confirm('把這一頁的區塊順序還原成預設嗎？')) return;
  try{ localStorage.removeItem(BLK_PAGES[page].key); }catch{}
  // 存檔清掉之後，照「HTML 裡原本的順序」重排
  const main=$(BLK_PAGES[page].main);
  placeBlocks(page, BLK_DEFAULT[page].map(id=>main.querySelector(`#${CSS.escape(id)}`)).filter(Boolean));
  renderLayoutSettings();
};
// 預設順序＝頁面剛載入、還沒套用使用者設定之前的樣子
const BLK_DEFAULT={board:blkList('board').map(el=>el.id), mine:blkList('mine').map(el=>el.id)};
/* v152 把「版面設定」搬到「個人資料」後面——但**已經用過這個網站的人不會看到
   任何變化**，因為 blkDesired 是存下來的順序優先，HTML 改了也蓋不過去。
   所以存檔也搬一次：抽出 layoutPanel、插回 profilePanel 後面，做完記一個旗標。
   只做一次是重點——之後你自己把它搬到別的地方，它就待在你搬的地方，
   不會下次開站又被拉回來。 */
const BLK_MOVED_KEY='sxr_order_moved_v152';
function moveLayoutPanelOnce(){
  try{
    if(localStorage.getItem(BLK_MOVED_KEY)) return;
    localStorage.setItem(BLK_MOVED_KEY,'1');
    const saved=blkSaved('mine');
    const i=saved.indexOf('layoutPanel');
    if(i<0) return;                 // 沒存過順序，或存的時候還沒有這一塊：HTML 的新位置本來就會生效
    saved.splice(i,1);
    const at=saved.indexOf('profilePanel');
    saved.splice(at<0?0:at+1, 0, 'layoutPanel');
    localStorage.setItem(BLK_PAGES.mine.key, JSON.stringify(saved));
  }catch{}
}
moveLayoutPanelOnce();
/* v154 把七塊併成兩塊。存檔裡還是舊的 id，那幾個 id 現在已經不是區塊了，
   blkDesired 會直接略過——新的兩塊就沒有排名，只能照 HTML 的位置插。
   換一次：新的那塊放在它的成員裡**最先出現**的那個位置，其他成員拿掉。
   只換一次，理由跟上面那支一樣。 */
const BLK_MERGED_V154={
  myRecordsPanel:['myOffersPanel','myReportsPanel','myFeedbackPanel'],
  aboutSitePanel:['a2hsPanel','freeTierNote','siteUpdatesPanel','devIntroPanel'],
};
function mergeSavedBlocksOnce(){
  try{
    if(localStorage.getItem('sxr_order_merged_v154')) return;
    localStorage.setItem('sxr_order_merged_v154','1');
    let saved=blkSaved('mine');
    if(!saved.length) return;
    Object.entries(BLK_MERGED_V154).forEach(([to, from])=>{
      const at=saved.findIndex(id=>from.includes(id));
      if(at<0 || saved.includes(to)) return;
      saved[at]=to;
      saved=saved.filter((id,i)=>i===at || !from.includes(id));
    });
    localStorage.setItem(BLK_PAGES.mine.key, JSON.stringify(saved));
  }catch{}
}
mergeSavedBlocksOnce();
/* v162（celine：「幫別人記生日跟成就徽章往下移，使用回報要往上移」）。HTML 已經換好位置，
   但自己排過順序的人看的是存檔——跟 v152、v154 一樣，存檔也搬一次，只搬一次：
     我送出過的 → 接在「註冊死線」後面（沒有的話接在待辦清單後面）
     幫家人記生日、成就徽章 → 搬到「關於壽星日」前面 */
function moveBlocksV162Once(){
  try{
    if(localStorage.getItem('sxr_order_moved_v162')) return;
    localStorage.setItem('sxr_order_moved_v162','1');
    let saved=blkSaved('mine');
    if(!saved.length) return;
    const take=id=>{ const i=saved.indexOf(id); if(i<0) return false; saved.splice(i,1); return true; };
    if(take('myRecordsPanel')){
      let at=saved.indexOf('planner'); if(at<0) at=saved.indexOf('wishlistPanel');
      saved.splice(at+1, 0, 'myRecordsPanel');
    }
    const down=['altBdayPanel','badgesPanel'].filter(take);
    if(down.length){
      const at=saved.indexOf('aboutSitePanel');
      saved.splice(at<0?saved.length:at, 0, ...down);
    }
    localStorage.setItem(BLK_PAGES.mine.key, JSON.stringify(saved));
  }catch{}
}
moveBlocksV162Once();
/* v167：「我省下多少」排到「我送出過的」前面。只搬一次，之後自己再搬不會被拉回來。 */
function moveBlocksV167Once(){
  try{
    if(localStorage.getItem('sxr_order_moved_v167')) return;
    localStorage.setItem('sxr_order_moved_v167','1');
    const saved=blkSaved('mine');
    const i=saved.indexOf('mySavingsPanel');
    if(i<0) return;
    saved.splice(i,1);
    let at=saved.indexOf('myRecordsPanel');
    if(at<0){ at=saved.indexOf('planner'); at = at<0 ? 0 : at+1; }
    saved.splice(at, 0, 'mySavingsPanel');
    localStorage.setItem(BLK_PAGES.mine.key, JSON.stringify(saved));
  }catch{}
}
moveBlocksV167Once();
Object.keys(BLK_PAGES).forEach(applyBlockOrder);

/* ---- 全站顯示開關（schema_v95 的 site_settings）----
   celine：「管理員可以加一個按鈕，可以關掉品牌頁跟捐款頁的，跟個別可以選要加甚麼展示」。

   「關掉」要對所有訪客生效，所以設定存在資料庫，不是 localStorage——那只會影響
   管理員自己那台裝置。

   套用的時機分兩段，為的是不要閃一下：
     1. 開場先用這台裝置上次存下來的那份（同步，0ms）
     2. 連上 Supabase 之後再讀一次，不一樣就重套並更新快取
   第一次來的訪客沒有快取，用預設值＝全部顯示，也就是現在的樣子。資料庫讀不到時
   同樣維持預設，網站看起來是完整的，不會因為後端出事就少一塊。

   咖啡按鈕是例外：它是第三方腳本、會種 cookie，所以**確定是開著才載入**，
   而不是先載進來再用 CSS 藏。關掉就是真的完全不會去碰 buymeacoffee.com。 */
const FLAG_KEYS=['auto_approve','auto_review','show_dev_intro','show_studio_footer','show_studio_brandpage',
                 'show_studio_bandary','show_studio_relatestats','show_coffee'];
const FLAG_LABEL={
  auto_approve:'老手的投稿跟修改建議自動通過',
  auto_review:'🤖 自動審核：內容沒疑慮的直接上架',
  show_dev_intro:'「我的」底部的「關於」入口',
  show_studio_footer:'頁尾「小數據所」整塊',
  show_studio_brandpage:'連回品牌頁',
  show_studio_bandary:'Bandary 聽團曆',
  show_studio_relatestats:'RelateStats',
  show_coffee:'左下角的咖啡按鈕',
};
const FLAG_NOTE={
  /* celine：「管理員可以開啟自動按鈕，可以自動通過修改跟新增的優惠，打開按鈕才會啟動」。
     說明要講清楚「誰」會被自動通過——這顆開下去等於那些人不用再經過你。 */
  auto_approve:'打開之後，**已經有 2 筆被核可過**（投稿或修改建議都算）的人，再投新的會直接上架、'
    +'送修改建議會直接改上去，不用等審核。'
    +'新帳號、被停權的人照舊進待審佇列。自動上架的會列在下面「自動上架的」那一塊，隨時可以退回。',
  /* v216 celine：「自動審核是開了之後從此自動打勾」——v211 那顆按鈕要人按，這個開關打開之後資料庫自己審 */
  auto_review:'打開之後，新投稿跟修改建議一送進來，就照「🤖 自動審核」按鈕同一套規則檢查：'
    +'內容完整、站上跟待審裡沒有同一家、不像測試或廣告的直接上架；修改建議沒改店名、沒清空欄位、沒把內容砍半的直接改上去。'
    +'有疑慮的照舊進待審，被停權的人照舊進待審。自動通過的一樣列在「自動上架的」，隨時可以退回。',
  show_dev_intro:'「我的」最底部進「關於」那一頁的入口。關掉整塊不見（about.html 本身還在）。',
  show_studio_footer:'關掉整塊不見。',
  show_coffee:'左下角那顆咖啡圖示。按下去會先說明，確定了才去 buymeacoffee.com。',
};
/* 版面：第一項底下縮排三個子項（celine：「網站顯示設定很醜」——原本是五個平鋪的
   勾選框加「└」符號，看不出層級，說明文字也比選項本身還搶眼）。 */
const FLAG_GROUPS=[
  {key:'auto_approve', kids:[]},
  {key:'auto_review', kids:[]},
  {key:'show_dev_intro', kids:[]},
  {key:'show_studio_footer', kids:['show_studio_brandpage','show_studio_bandary','show_studio_relatestats'],
   kidsNote:'這三項關掉時字會留著，只是不能點。'},
  {key:'show_coffee', kids:[]},
];
const FLAGS_KEY='sxr_site_flags';
let SITE_FLAGS=Object.fromEntries(FLAG_KEYS.map(k=>[k,true]));   // 預設全開＝現在的樣子

function readFlagCache(){
  try{
    const v=JSON.parse(localStorage.getItem(FLAGS_KEY)||'null');
    if(v && typeof v==='object') FLAG_KEYS.forEach(k=>{ if(typeof v[k]==='boolean') SITE_FLAGS[k]=v[k]; });
  }catch{}
}
/* 關掉一個連結＝把 href 拿掉，字留在原地（celine：「字樣都保留，關掉只關超連結」）。
   不是刪掉元素、也不是藏起來——「Bandary 聽團曆」這幾個字本身是在介紹做了什麼，
   只是現在不想把人導出去。href 先收進 data-href，打開時再放回來。
   沒有 href 的 <a> 瀏覽器就當普通文字，不能點、也不會被 Tab 選到。 */
function setLinkOn(el, on){
  if(!el) return;
  if(on){
    if(el.dataset.href){ el.setAttribute('href', el.dataset.href); delete el.dataset.href; }
    el.classList.remove('link-off');
    el.removeAttribute('aria-disabled');
  }else{
    const h=el.getAttribute('href');
    if(h){ el.dataset.href=h; el.removeAttribute('href'); }
    el.classList.add('link-off');
    el.setAttribute('aria-disabled','true');
  }
}
function applySiteFlags(){
  // 整塊是「要不要出現」，所以還是整塊收起來；下面三項是「要不要連出去」，字一律留著
  const foot=$('#xsjFooter');
  if(foot) foot.classList.toggle('hidden', !SITE_FLAGS.show_studio_footer);
  $('#devIntroPanel')?.classList.toggle('hidden', !SITE_FLAGS.show_dev_intro);
  setLinkOn($('#xsjHome'), SITE_FLAGS.show_studio_brandpage);
  /* 介紹區塊現在是進 about.html 的入口（站內的一頁），不再直接連品牌頁，
     所以不跟 show_studio_brandpage 綁——關掉品牌頁連結卻把站內入口也斷掉，
     等於整塊變成死的。要整塊不見的話，開關是 show_dev_intro。 */
  $$('[data-flag]').forEach(el=>setLinkOn(el, !!SITE_FLAGS[el.dataset.flag]));
  showCoffeeBtn(SITE_FLAGS.show_coffee);
}
async function loadSiteFlags(force){
  if(!LIVE||!sb) return;
  let data=null, error=null;
  // 管理員自己改完開關時要看到馬上生效，所以 force 刻意跳過共用快取
  if(!force){
    const boot=await bootBundle();
    if(boot && Array.isArray(boot.flags)) data=boot.flags;
  }
  if(!data) ({data,error}=await sb.from('site_settings').select('key,enabled'));
  if(error) return;                      // 還沒跑 v95，或讀不到：維持預設/快取，不要讓畫面少一塊
  (data||[]).forEach(r=>{ if(FLAG_KEYS.includes(r.key)) SITE_FLAGS[r.key]=!!r.enabled; });
  try{ localStorage.setItem(FLAGS_KEY, JSON.stringify(SITE_FLAGS)); }catch{}
  applySiteFlags();
}

/* ---- 咖啡按鈕 ----
   原本是插入 Buy Me a Coffee 的 widget 腳本。celine：「直接點咖啡按鈕會覺得莫名其妙」
   ——一顆沒有說明的杯子、點下去就是付款表單。改成自己的按鈕＋一張先把話講清楚的小視窗，
   真的要去才開 buymeacoffee.com。
   這樣第三方腳本完全不用載：沒有人按，就不會有任何對 buymeacoffee 的連線或 cookie，
   「管理員關掉」也變成單純的顯示/隱藏，不用再處理「載進來之後怎麼拔乾淨」。 */
/* v190 QA：原本只有左下角那顆沒字的杯子一個入口，要使用者自己注意到。
   加兩個「剛好在講這件事」的地方：「我的」頁的累積省下（省了 COFFEE_SAVED_MIN 以上才出現——
   剛被提醒「它幫我省了多少」是最自然的時機）、「有時候會慢一點」那塊。
   三個入口開同一張視窗，事件多帶 from，之後看得出哪個入口有用。
   不在回報送出後跳：那裡已經有評分／留言的提示，再疊一個就是在討錢。 */
const COFFEE_SAVED_MIN=300;
let COFFEE_FROM='icon';
function showCoffeeBtn(on){
  $('#btnCoffee')?.classList.toggle('hidden', !on);
  $$('.coffee-entry').forEach(el=>el.classList.toggle('hidden', !on));
  if(!on) { try{ $('#dlgCoffee')?.close(); }catch{} }
}
function openCoffee(from){
  if(!SITE_FLAGS.show_coffee) return;
  COFFEE_FROM=from||'icon';
  $('#dlgCoffee').showModal(); pushDlgHistory(); logEvent('coffee_open', {from:COFFEE_FROM});
}
$('#btnCoffee').onclick=()=>openCoffee('icon');
document.addEventListener('click', e=>{
  const b=e.target.closest?.('[data-coffee-from]');
  if(b) openCoffee(b.dataset.coffeeFrom);
});
$('#btnCoffeeGo').onclick=()=>{ logEvent('coffee_go', {from:COFFEE_FROM}); $('#dlgCoffee').close(); };

/* ---- 管理員的開關面板 ---- */
/* ---- 咖啡按鈕的點閱率（celine：「可以偵測咖啡的點閱率，讓管理員看到」）----

   按鈕本來就一直在記事件，只是沒有人看得到：
     coffee_open  按了左下角那顆，說明視窗跳出來
     coffee_go    看完說明，按了「去 Buy Me a Coffee」

   不用新的 SQL：site_events 的 select 政策本來就是 is_admin() 才讀得到，
   v14 也早就建了 (event_type, created_at) 的索引。查法用 head + count：
   只回一個數字，不會把幾萬列資料拉下來（這個站的 egress 很緊）。 */
async function countEvents(type, days){
  let q=sb.from('site_events').select('id',{count:'exact', head:true}).eq('event_type',type);
  if(days>0) q=q.gte('created_at', new Date(Date.now()-days*864e5).toISOString());
  const {count,error}=await q;
  if(error) throw error;
  return count||0;
}
/* celine：「我可以偵測多少人點過捐款咖啡嗎」。上面那個 head+count 答的是
   「被按了幾次」——同一個人反覆點開五次說明，在那個數字裡就是 5。「幾個人」要
   count(distinct session_id)，PostgREST 做不到，交給 v112 的 admin_coffee_stats
   在資料庫算（只回彙總數字，不回任何一列事件）。還沒跑 v112 的話退回只有次數的版本。 */
async function loadCoffeeStats(){
  const box=$('#coffeeStatsBody');
  if(!box || !myProfile?.is_admin || !LIVE) return;
  const days=Number($('#coffeeRange')?.value||30);
  box.innerHTML='<div style="color:var(--ink-3);font-size:.86rem">載入中…</div>';
  let open, go, openPeople=null, goPeople=null, needV112=false;
  const {data:stat, error:statErr}=await sb.rpc('admin_coffee_stats',{p_days:days});
  if(!statErr && stat){
    open=Number(stat.open_events)||0; go=Number(stat.go_events)||0;
    openPeople=Number(stat.open_people)||0; goPeople=Number(stat.go_people)||0;
  }else{
    needV112=/function|does not exist|schema cache/i.test(statErr?.message||'');
    try{
      [open, go]=await Promise.all([countEvents('coffee_open',days), countEvents('coffee_go',days)]);
    }catch(err){
      box.innerHTML=`<div class="note alert">讀取失敗：${esc(zhErr(err))}</div>`;
      return;
    }
  }
  // 轉換率用「人」算才是「點開的人裡有幾個真的出去」；只有次數時退回用次數算
  const rate = openPeople!=null ? (openPeople ? Math.round(100*goPeople/openPeople) : null)
             : (open ? Math.round(100*go/open) : null);
  const label = days>0 ? `近 ${days} 天` : '全部時間';
  // 按鈕現在是關著的話要講一聲——不然看到 0 會以為是統計壞了
  const off = SITE_FLAGS.show_coffee===false
    ? '<div class="note alert" style="margin-top:10px">按鈕目前是關掉的（上面「網站顯示設定」的「左下角的咖啡按鈕」），所以不會再有新的數字。</div>'
    : '';
  const people = openPeople!=null;
  const tile=(v, unit, k)=>`<div><div class="v">${nt2(v)}${unit}</div><div class="k">${k}</div></div>`;
  box.innerHTML=`<div class="bigstat">
      ${people ? tile(openPeople,' 人', `${esc(label)}點開說明的人（共 ${nt2(open)} 次）`)
               : tile(open,'', `${esc(label)}點開說明`)}
      ${people ? tile(goPeople,' 人', `按了「去 Buy Me a Coffee」的人（共 ${nt2(go)} 次）`)
               : tile(go,'', '按了「去 Buy Me a Coffee」')}
      <div><div class="v ${rate!=null&&rate>=20?'free':''}">${rate==null?'—':rate+'%'}</div>
        <div class="k">點開${people?'的人裡':'之後'}真的出去的比例</div>
        ${rate==null?'':`<div class="vm-track"><span class="vm-fill" style="width:${Math.min(100,rate)}%"></span></div>`}</div>
    </div>${off}${needV112
      ? '<div class="note" style="margin-top:10px">想看「幾個人」（不只是幾次）要先在 Supabase 執行 schema_v112_coffee_stats.sql。</div>'
      : ''}
    <p class="hint" style="margin-top:8px">${people
      ? '「人」算的是瀏覽器：同一個人用手機跟電腦各點一次算兩個，清掉瀏覽器資料也會變成新的一個——站上不會為了算人頭去綁任何身分。'
      : '只看得到「按了幾次」。'}有沒有真的請到咖啡要去
      Buy Me a Coffee 自己的後台看——我們這邊不會知道，也收不到任何金流資訊。</p>`;
}
/* 頁尾那組「小數據所」連結的點擊（studio_click，meta.to 記點到哪一個）。
   跟咖啡那塊共用同一個區間選單——問的是同一件事：有多少人真的往外走。 */
const LINK_LABEL={brandpage:'品牌頁 小數據所', haokang:'好康地圖', bandary:'Bandary 聽團曆',
  relatestats:'RelateStats', threads:'Threads @dayscount', other:'其他連結',
  page_about:'關於這個網站', page_privacy:'隱私權政策', page_terms:'服務條款',
  page_updates:'更新紀錄', page_other:'其他頁面'};
/* ---- 每個功能、每個區塊被用了幾次（celine）--------------------------
   資料本來就一直在記（logEvent），只是沒有人看得到。admin_event_stats
   （schema_v151）把 site_events 依 event_type 彙總，panel_open 再依區塊
   拆開。跟站外連結那張表共用同一個區間選單跟同一套 .linkrow 版型。 ---- */
const EVENT_LABEL={
  wish:'收藏（加入待辦清單）', bulk_open:'場館的「一鍵加入」點開',
  bulk_wish:'場館一鍵加入（真的加了）', venue_open:'展開一個場館',
  wishlist_to_map:'待辦清單 →「看地圖、由近到遠」', near_wish_only:'附近「只看收藏」',
  geo_ask:'問定位權限', go_submit:'開始投稿',
  venue_suggest:'打開「推薦一個地點」',
  plan_create:'排一趟新的行程', plan_add:'把店家加進行程', plan_map:'行程的地圖（打開／收起）',
  plan_section:'行程裡加一個段落', plan_share:'公開／收回自己的行程',
  whatsnew_open:'更新動畫跳出來／重看', whatsnew_skip:'更新動畫按跳過', whatsnew_done:'更新動畫看到最後',
  whatsnew_go:'從更新動畫去看更新紀錄',
  shared_open:'打開「大家的行程」的一趟', shared_save:'收藏別人的行程',
  shared_copy:'把別人的行程加進我的行程',
  venue_rec_open:'從「照你的待辦清單」點進商圈', venue_rec_plan:'從「照你的待辦清單」存成行程',
  near_used_only:'附近「我用過的」', reports_to_map:'使用回報 →「在地圖上看」',
  tab_open:'換頁（要跑 v163 才分得出是哪一頁）',
  oneline_nudge:'「給壽星日一句話」（跳出／送出／之後再說）', wl_flag:'待辦清單勾「已註冊／已收到券」',
  wish_to_venues:'待辦清單 →「去哪裡一次用最多」',
  rate_cta:'從提示去評分', rate_nudge:'「還沒評分」的提示出現',
  rate_all_open:'一次評很多筆', rate_submit:'送出評分',
  survey_nudge:'問卷提示出現', survey_open:'打開問卷', survey_submit:'送出問卷',
  coffee_open:'打開咖啡說明', coffee_go:'真的去 Buy Me a Coffee',
  studio_click:'站外連結（細項看上面）', static_view:'靜態頁瀏覽（細項看上面）',
  updates_nudge:'更新紀錄的提示', updates_page_open:'打開更新紀錄那一頁',
  bday_cheer:'生日卡片跳出來', badge_unlock:'解鎖新徽章',
  lean_home:'切換清單的簡易版', public_preview:'你自己切成民眾模式', near_here:'附近：查這一區', near_follow:'附近：清單跟著地圖換',
};
/* 嵐：「功能被用了幾次可以分區塊寫嗎」。本來只分「功能」跟「區塊」兩大坨，
   幾十行混在一起看不出是哪一頁的事。改成照**頁面**分：優惠、排行榜、排行程、
   我的……每一頁底下是那一頁的功能，再接那一頁被點開的區塊。
   區塊屬於哪一頁直接看它在哪個 section 裡，不用另外記；功能才需要這張表。 */
const EVENT_SECTION={
  wish:'優惠', near_wish_only:'優惠', geo_ask:'優惠', lean_home:'優惠',
  rate_cta:'優惠', rate_nudge:'優惠', rate_all_open:'優惠', rate_submit:'優惠',
  venue_open:'排行程', bulk_open:'排行程', bulk_wish:'排行程', venue_suggest:'排行程',
  plan_create:'排行程', plan_add:'排行程', plan_map:'排行程', venue_rec_open:'排行程',
  venue_rec_plan:'排行程', near_used_only:'優惠', reports_to_map:'我的', tab_open:'全站',
  oneline_nudge:'我的', wl_flag:'我的',
  plan_section:'排行程', plan_share:'排行程', shared_open:'排行程', shared_save:'排行程',
  whatsnew_open:'全站', whatsnew_skip:'全站', whatsnew_done:'全站', whatsnew_go:'全站',
  shared_copy:'排行程',
  wish_to_venues:'我的',
  wishlist_to_map:'我的', badge_unlock:'我的', updates_nudge:'我的', updates_page_open:'我的',
  survey_nudge:'我的', survey_open:'我的', survey_submit:'我的',
  go_submit:'全站', coffee_open:'全站', coffee_go:'全站', studio_click:'全站',
  static_view:'全站', bday_cheer:'全站',
  public_preview:'管理員',
};
const SECTION_ORDER=['優惠','排行榜','排行程','我的','全站','管理員','其他'];
const TAB_SECTION={'tab-browse':'優惠','tab-board':'排行榜','tab-trip':'排行程',
                   'tab-mine':'我的','tab-admin':'管理員'};
const TAB_NAME={browse:'優惠',board:'排行榜',trip:'排行程',mine:'我的',admin:'管理員',submit:'投稿'};
function eventSection(target){
  const t=String(target||'');
  if(t.startsWith('tab:')) return TAB_SECTION['tab-'+t.slice(4)]||'全站';
  if(t.startsWith('panel:')){
    const tab=document.getElementById(t.slice(6))?.closest('section[id^="tab-"]')?.id;
    return TAB_SECTION[tab]||'其他';
  }
  return EVENT_SECTION[t]||'其他';
}
/* 區塊的中文名直接從畫面上那顆 h2 讀——另外維護一張對照表的話，
   改了標題就會對不起來，而且每加一塊新的就要記得回來補。 */
function panelLabel(id){
  const h2=document.getElementById(id)?.querySelector('h2');
  const txt=h2?h2.textContent.replace(/[▾▸收起展開]/g,'').trim():'';
  return txt?`區塊：${txt}`:`區塊：${id}`;
}
/* 區間 → [從, 到)。「今天」從今天 0 點（台灣時間，就是這台裝置的時間）算起，
   不是「近 24 小時」；自己選的日期兩頭都算進去，所以「到」要加一天。 */
function evRangeSpan(){
  const v=$('#evRange')?.value||'30';
  const day=s=>{ const [y,m,d]=String(s||'').split('-').map(Number); return y?new Date(y,m-1,d):null; };
  if(v==='custom'){
    let a=day($('#evFrom')?.value), b=day($('#evTo')?.value);
    if(!a && !b) return null;
    if(a && b && a>b) [a,b]=[b,a];
    if(b) b=new Date(b.getFullYear(), b.getMonth(), b.getDate()+1);
    const f=x=>`${x.getMonth()+1}/${x.getDate()}`;
    const last=b?new Date(b-864e5):null;
    return {from:a, to:b, days:null,
      label: a&&last ? (+a===+last ? f(a) : `${f(a)}～${f(last)}`) : a ? `${f(a)} 之後` : `${f(last)} 以前`};
  }
  const n=Number(v);
  if(n===1){ const t=new Date(); return {from:new Date(t.getFullYear(),t.getMonth(),t.getDate()), to:null, days:1, label:'今天'}; }
  if(n>0) return {from:new Date(Date.now()-n*864e5), to:null, days:n, label:`近 ${n} 天`};
  return {from:null, to:null, days:0, label:'全部時間'};
}
let EV_RANGE_V163=true;
async function loadEventStats(){
  const box=$('#eventStatsBody');
  if(!box || !myProfile?.is_admin || !LIVE) return;
  const span=evRangeSpan();
  if(!span){ box.innerHTML='<div class="hint">選一下從哪天到哪天。</div>'; return; }
  box.innerHTML='<div style="color:var(--ink-3);font-size:.86rem">載入中…</div>';
  /* v163 那支吃「從、到」，也把換頁拆成每一頁。還沒跑的話退回 v151 那支——
     它只吃「近幾天」，所以自己選的日期在那之前沒辦法用。 */
  let {data,error}= EV_RANGE_V163
    ? await sb.rpc('admin_event_stats_range',{p_from:span.from?span.from.toISOString():null,
                                              p_to:span.to?span.to.toISOString():null})
    : {data:null,error:{message:'function admin_event_stats_range does not exist'}};
  if(error && /admin_event_stats_range|function|schema cache/i.test(error.message||'')){
    EV_RANGE_V163=false;
    if(span.days==null){
      box.innerHTML='<div class="note">自己選日期要先在 Supabase 執行 schema_v163_event_range.sql。上面的「今天／近幾天」現在就能用。</div>';
      return;
    }
    ({data,error}=await sb.rpc('admin_event_stats',{p_days:span.days}));
  }
  if(error){
    const missing=/function|does not exist|schema cache/i.test(error.message||'');
    box.innerHTML=`<div class="note${missing?'':' alert'}">${missing
      ? '要先在 Supabase 執行 schema_v151_event_stats.sql。'
      : `讀取失敗：${esc(zhErr(error))}`}</div>`;
    return;
  }
  const rows=(data||[]).filter(r=>Number(r.events)>0);
  if(!rows.length){
    box.innerHTML='<div style="color:var(--ink-3);font-size:.86rem">這個區間還沒有紀錄。</div>';
    return;
  }
  const label = span.label;
  const isPanel=r=>String(r.target||'').startsWith('panel:');
  const isTab=r=>String(r.target||'').startsWith('tab:');
  const name=r=>isPanel(r) ? panelLabel(String(r.target).slice(6))
              : isTab(r) ? `點進「${TAB_NAME[String(r.target).slice(4)]||String(r.target).slice(4)}」這一頁`
                         : (EVENT_LABEL[r.target]||r.target);
  const row=r=>`<div class="linkrow">
      <span class="lr-name">${esc(name(r))}</span>
      <span class="lr-n"><b>${nt2(r.events)}</b> 次 · ${nt2(r.people)} 人</span>
      <span class="lr-when">${r.last_at?esc(String(r.last_at).slice(5,10)):'—'}</span>
    </div>`;
  /* 每一頁一段：先列功能（按次數多到少），再列那一頁被點開的區塊。
     沒有紀錄的頁面整段不出現，不要留一堆「還沒有紀錄」。 */
  const bySection=new Map(SECTION_ORDER.map(k=>[k,[]]));
  rows.forEach(r=>bySection.get(eventSection(r.target))?.push(r));
  const byCount=(a,b)=>Number(b.events)-Number(a.events);
  const group=(title, list)=>{
    // 點進這一頁的那一行放最上面：先看有幾個人進來，再看進來的人按了什麼
    const tabs=list.filter(isTab).sort(byCount);
    const feats=list.filter(r=>!isPanel(r)&&!isTab(r)).sort(byCount);
    const panels=list.filter(isPanel).sort(byCount);
    const total=list.filter(r=>!isTab(r)).reduce((n,r)=>n+Number(r.events||0),0);
    const visit=tabs.find(r=>TAB_SECTION['tab-'+String(r.target).slice(4)]===title);
    return `<div class="ev-sec" data-sec="${esc(title)}" style="margin-bottom:14px">
      <div style="font-size:.82rem;color:var(--ink);font-weight:800;margin:0 0 5px">
        ${esc(title)} <span style="color:var(--ink-3);font-weight:600">· ${nt2(total)} 次${
          visit?` · <span class="ev-visit">${nt2(visit.people)} 人點進來</span>`:''}</span></div>
      <div class="sub-list">${tabs.map(row).join('')}${feats.map(row).join('')}${panels.map(row).join('')}</div>
    </div>`;
  };
  box.innerHTML =
    SECTION_ORDER.filter(k=>bySection.get(k).length).map(k=>group(k, bySection.get(k))).join('')
    + `<p class="hint" style="margin:6px 0 0">「區塊：」開頭的是那一頁被點開的區塊——預設就展開著的區塊
      不會算，只有「本來收著、你把它點開」才算一次。</p>`
    + `<p class="hint" style="margin:6px 0 0">${esc(label)}。不含瀏覽頁面本身
      （那個是排行榜上的「總瀏覽人次」）。「人」算的是瀏覽器，同一個人換裝置會算兩個。
      「點進這一頁」從 v163 才開始記，開站時直接落在的那一頁不算；<b>11/2（v164）以前少算很多</b>——
      那時候只記到從按鈕跳過去的，直接點下面分頁列的沒記到。要比較請從 11/3 開始選。</p>`;
}
$('#evRange').onchange=()=>{
  const custom=$('#evRange').value==='custom';
  $('#evCustom').classList.toggle('hidden', !custom);
  if(custom){
    // 第一次選「自己選日期」：先帶近 7 天，改一頭就好
    const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    if(!$('#evTo').value) $('#evTo').value=iso(new Date());
    if(!$('#evFrom').value) $('#evFrom').value=iso(new Date(Date.now()-6*864e5));
  }
  loadEventStats();
};
$('#btnEvApply').onclick=loadEventStats;
/* ---- 審核：一趟用最多的地點 -------------------------------------
   三段同一塊（celine 的「block 過多」是整站的問題，不要在這裡又開三塊）：
     1. 待審的推薦 —— 使用者送來的名字，收下／退回
     2. 已經建好的 —— 改名、公開開關、刪除
     3. 系統找到的熱點 —— 名字先填好，你確認後建立
   第三段是當初規劃裡寫了、但一直沒做的那一塊，也就是那一頁空著的原因。 */
let VENUE_ADMIN=null;
async function loadVenueAdmin(){
  const box=$('#venueAdminBody');
  if(!box || !myProfile?.is_admin || !LIVE) return;
  box.innerHTML='<div class="hint">載入中…</div>';
  const [sug, mine, cand]=await Promise.all([
    /* venue_id 是 v160 才有的欄位。還沒跑的話這一句會整個失敗、推薦清單變空的——
       所以失敗時退回不帶它的那一句（見下面 sugFallback）。 */
    sb.from('venue_suggestions').select('id,name,county,note,status,created_at,venue_id')
      .eq('status','pending').order('created_at',{ascending:false}).limit(50),
    /* lat／lng 是給下面「這個熱點建過了沒」比對用的。v153 漏選了這兩欄，於是比對
       永遠不成立——已經建好的 53 個，在「還沒建的」那一段又全部列了一次。 */
    sb.from('venues').select('id,name,county,is_public,lat,lng').order('name').limit(300),
    sb.rpc('admin_venue_candidates',{p_min_offers:8}),
  ]);
  /* v204 最近自動上架的（使用者推薦、直接公開）：不對就在這裡取消公開。欄位還沒有就不列。 */
  const auto=await sb.from('venue_suggestions').select('id,name,county,created_at,venue_id')
    .eq('published',true).order('created_at',{ascending:false}).limit(30);
  // venues 讀不到就整塊停下來——後面兩段都要靠它比對「這個熱點建過了沒」
  if(mine.error){
    const missing=/venues|does not exist|schema cache/i.test(mine.error.message||'');
    box.innerHTML=`<div class="note alert">${missing
      ? '要先在 Supabase 執行 schema_v142_venues.sql 跟 schema_v153_venues_write.sql。'
      : '讀取失敗：'+esc(zhErr(mine.error))}</div>`;
    return;
  }
  let sugRows=sug.error?null:(sug.data||[]);
  if(sugRows===null){
    const r=await sb.from('venue_suggestions').select('id,name,county,note,status,created_at')
      .eq('status','pending').order('created_at',{ascending:false}).limit(50);
    sugRows=r.error?[]:(r.data||[]);
  }
  VENUE_ADMIN={sug:sugRows, auto:auto.error?[]:(auto.data||[]), mine:mine.data||[],
               cand:cand.error?[]:(cand.data||[]), candErr:cand.error?zhErr(cand.error):''};
  renderVenueAdmin();
}
/* 熱點的預設名字。
   admin_venue_candidates() 的 sample_names 是那一格裡**所有分店名**串起來的
   （「31冰淇淋 誠品南西店、DONQ東客麵包 新光三越南西店、…」）。v153 直接拿它
   當預設名字——等於叫你一格一格刪掉重打（celine：「還是跑不出來」）。
   改成從那串裡挑最常出現的「館名＋分店」當草稿（新光三越南西店），那一串移到
   下面當參考，看了就知道該不該改。猜不到就留空：那多半是「車站周邊」「某條街」，
   本來就要自己取。 */
const VENUE_NAME_RE=/(新光三越|遠東百貨|大遠百|遠百|SOGO|微風|誠品|京站|巨城|環球|夢時代|漢神巨蛋|漢神|統一時代|中友|台茂|美麗華|裕隆城|三井|LaLaport|比漾|廣三|新月|南紡|義享|大魯閣|德安|ATT ?4 ?FUN|Dream Plaza|大江|華泰|秀泰)[^\s、，,()（）]{0,8}/gi;
function guessVenueName(sample){
  const count=new Map();
  String(sample||'').split('、').forEach(n=>{
    (n.match(VENUE_NAME_RE)||[]).forEach(m=>{ const k=m.trim(); count.set(k,(count.get(k)||0)+1); });
  });
  // 出現最多次的那個；一樣多就取長的（「新光三越南西店」比「新光三越」好認）
  let best='', bn=0;
  count.forEach((n,k)=>{ if(n>bn || (n===bn && k.length>best.length)){ best=k; bn=n; } });
  return best.slice(0,40);
}
function venueStoresHint(sample){
  const list=String(sample||'').split('、').filter(Boolean);
  const head=list.slice(0,5).join('、');
  return list.length>5 ? `${head}…等 ${list.length} 家` : head;
}
function renderVenueAdmin(){
  const box=$('#venueAdminBody'); if(!box||!VENUE_ADMIN) return;
  const {sug, mine, cand, candErr}=VENUE_ADMIN;
  const cnt=$('#vsPendCount');
  if(cnt){ cnt.textContent=sug.length; cnt.classList.toggle('hidden', !sug.length); }
  /* 已經建過的熱點不用再列一次：座標 200 公尺內就當成同一個地方
     （venues 的預設半徑是 180 公尺）。 */
  const near=(a,b)=>111000*Math.sqrt(Math.pow(a.lat-b.lat,2)
    +Math.pow((a.lng-b.lng)*Math.cos(a.lat*Math.PI/180),2))<200;
  /* 去重之後的這一份要存回去：下面那排輸入框的編號是**這一份**的編號，
     而按下「建立」是去拿座標的。拿去對原本那一份 cand 的話，建到的會是
     另一個熱點的座標——名字是你打的、地點卻跑掉，而且看不出來。 */
  const fresh=cand.filter(c=>!mine.some(v=>v.lat!=null&&near(c,v)));
  VENUE_ADMIN.fresh=fresh;
  const sec=(title,inner)=>`<div style="margin-top:14px">
      <div style="font-size:.8rem;font-weight:700;color:var(--ink-3);margin-bottom:6px">${esc(title)}</div>
      ${inner}</div>`;
  const none=t=>`<div class="hint">${t}</div>`;

  const venueName=id=>mine.find(v=>v.id===id)?.name;
  const sugHtml = sug.length ? sug.map(r=>`<div class="va-row">
      <div style="flex:1 1 auto;min-width:0">
        ${r.venue_id?`<span class="flag">建議修改「${esc(venueName(r.venue_id)||'已刪除的商圈')}」</span> `:''}
        <b>${esc(r.name)}</b> <span style="color:var(--ink-3)">${esc(r.county||'')}</span>
        ${r.note?`<div class="hint" style="margin:2px 0 0">${esc(r.note)}</div>`:''}</div>
      ${r.venue_id && venueName(r.venue_id) && r.name!==venueName(r.venue_id)
        ? `<button type="button" class="btn sm" data-vs-rename="${r.id}">改成這個名字</button>` : ''}
      <button type="button" class="btn sm primary" data-vs-ok="${r.id}">收下</button>
      <button type="button" class="btn sm" data-vs-no="${r.id}">退回</button>
    </div>`).join('') : none('沒有待審的推薦。');

  /* 嵐：「已經公開的就不用繼續寫在管理員這邊了，管理員可以去行程那邊按刪除，
     也可以改名跟編輯」。公開的改到「排行程」那一頁就地改（v159），這裡只留
     還沒公開的——那些在公開頁面上看不到，只能在這裡處理。 */
  const hidden=mine.filter(v=>!v.is_public), shown=mine.length-hidden.length;
  const mineHtml = hidden.length ? hidden.map(v=>`<div class="va-row">
      <input class="va-name" data-vname="${v.id}" value="${esc(v.name)}" maxlength="40">
      <span style="color:var(--ink-3);font-size:.8rem">${esc(v.county||'')}</span>
      <label class="toggle" style="margin:0;font-size:.8rem">
        <input type="checkbox" data-vpub="${v.id}"${v.is_public?' checked':''}>公開</label>
      <button type="button" class="btn sm" data-vdel="${v.id}">刪除</button>
    </div>`).join('') : none(shown ? '沒有還沒公開的。' : '還沒有任何地點——下面那一段就是用來建立的。');

  const candHtml = candErr ? `<div class="note alert">熱點算不出來：${esc(candErr)}</div>`
    : (fresh.length ? fresh.slice(0,60).map((c,i)=>`<div class="va-row">
        <input class="va-name" data-cname="${i}" value="${esc(guessVenueName(c.sample_names))}"
          maxlength="40" placeholder="取個名字（系統猜不到）">
        <span style="color:var(--ink-3);font-size:.8rem;white-space:nowrap">
          ${esc(c.county||'')} · ${c.offers} 家</span>
        <button type="button" class="btn sm primary" data-cnew="${i}">建立並公開</button>
        <div class="hint va-stores">${esc(venueStoresHint(c.sample_names))}</div>
      </div>`).join('') : none('系統找到的熱點都建過了。'));

  const autoRows=(VENUE_ADMIN.auto||[]).filter(r=>r.venue_id);
  const autoHtml=autoRows.length ? autoRows.map(r=>{
      const v=mine.find(x=>x.id===r.venue_id);
      return `<div class="va-row">
        <div style="flex:1 1 auto;min-width:0"><b>${esc(v?v.name:r.name)}</b>
          <span style="color:var(--ink-3)">${esc(r.county||'')} · ${esc(String(r.created_at||'').slice(5,10))}</span></div>
        ${v&&v.is_public?`<button type="button" class="btn sm" data-vauto-hide="${r.venue_id}">取消公開</button>`
          :'<span class="hint" style="margin:0">已取消公開</span>'}
      </div>`; }).join('') : '';
  box.innerHTML = sec(`使用者推薦的（${sug.length}）`, sugHtml)
    + (autoHtml ? sec(`最近自動上架的（${autoRows.length}）`, autoHtml) : '')
    + sec(`還沒公開的（${hidden.length}）`, mineHtml
        + (shown ? `<p class="hint" style="margin:6px 0 0">已經公開的 ${shown} 個不列在這裡——`
          + '到「排行程」點開那一格，最上面有改名、範圍、取消公開、刪除。</p>' : ''))
    + sec(`系統找到、還沒建的（${fresh.length}）`, candHtml)
    + '<p class="hint" style="margin:10px 0 0">名字就是使用者會看到的那一個，'
    + '所以「新光三越」要寫成「新光三越南西店」這種分得出來的寫法。</p>';

  box.querySelectorAll('[data-vs-ok]').forEach(b=>b.onclick=()=>reviewVenueSuggest(b.dataset.vsOk,'accepted'));
  /* 建議修改名字的：一顆按鈕直接套用，順便標成收下 */
  box.querySelectorAll('[data-vs-rename]').forEach(b=>b.onclick=async()=>{
    const r=sug.find(x=>String(x.id)===b.dataset.vsRename); if(!r) return;
    const {error}=await sb.from('venues').update({name:r.name.slice(0,40)}).eq('id',r.venue_id);
    if(error){ showToast(venueWriteHint(error)); return; }
    forgetVenuePairs(); VENUES=null;
    reviewVenueSuggest(r.id,'accepted');
  });
  box.querySelectorAll('[data-vs-no]').forEach(b=>b.onclick=()=>reviewVenueSuggest(b.dataset.vsNo,'rejected'));
  box.querySelectorAll('[data-vauto-hide]').forEach(b=>b.onclick=async()=>{
    const {error}=await sb.from('venues').update({is_public:false}).eq('id',Number(b.dataset.vautoHide));
    if(error){ showToast(venueWriteHint(error)); return; }
    VENUES=null; forgetVenuePairs(); showToast('收起來了'); loadVenueAdmin();
  });
  box.querySelectorAll('[data-vpub]').forEach(b=>b.onchange=()=>saveVenue(b.dataset.vpub));
  box.querySelectorAll('[data-vname]').forEach(b=>b.onchange=()=>saveVenue(b.dataset.vname));
  box.querySelectorAll('[data-vdel]').forEach(b=>b.onclick=()=>delVenue(b.dataset.vdel));
  box.querySelectorAll('[data-cnew]').forEach(b=>b.onclick=()=>createVenue(Number(b.dataset.cnew)));
}
async function reviewVenueSuggest(id, status){
  const {error}=await sb.from('venue_suggestions')
    .update({status, reviewed_by:me.id, reviewed_at:new Date().toISOString()}).eq('id',id);
  if(error){ showToast('改不了：'+zhErr(error)); return; }
  loadVenueAdmin();
}
async function saveVenue(id){
  const box=$('#venueAdminBody');
  const name=box.querySelector(`[data-vname="${id}"]`)?.value.trim();
  const pub=box.querySelector(`[data-vpub="${id}"]`)?.checked;
  if(!name || name.length<2){ showToast('名字至少要兩個字'); loadVenueAdmin(); return; }
  const {error}=await sb.from('venues').update({name, is_public:!!pub}).eq('id',id);
  if(error){ showToast(venueWriteHint(error)); return; }
  VENUES=null;                 // 公開清單變了，下次切到排行程重新抓
  showToast('存好了');
}
async function delVenue(id){
  if(!confirm('刪掉這個地點嗎？裡面的留言跟愛心會一起沒有。')) return;
  const {error}=await sb.from('venues').delete().eq('id',id);
  if(error){ showToast(venueWriteHint(error)); return; }
  VENUES=null; loadVenueAdmin();
}
async function createVenue(i){
  const c=VENUE_ADMIN?.fresh?.[i]; if(!c) return;
  const name=$('#venueAdminBody').querySelector(`[data-cname="${i}"]`)?.value.trim()||'';
  if(name.length<2){ showToast('先取個名字（至少兩個字）'); return; }
  const {error}=await sb.from('venues').insert({
    name:name.slice(0,40), county:c.county||null,
    lat:c.lat, lng:c.lng, is_public:true, created_by:me.id });
  if(error){ showToast(venueWriteHint(error)); return; }
  VENUES=null; showToast('建好了，「排行程」那一頁就看得到');
  loadVenueAdmin();
}
/* permission denied 看起來很像「我不是管理員」，但在這裡比較可能是表的
   GRANT 那一層：v142 只明確寫了 select（insert/update 多半有 Supabase 的
   預設值撐著，但不保證）。v153 那支把寫入權限明確寫出來了，所以講那一支。 */
function venueWriteHint(error){
  return /permission denied/i.test(error.message||'')
    ? '寫不進去：先跑 schema_v153_venues_write.sql 再試一次'
    : '失敗：'+zhErr(error);
}
async function loadLinkStats(){
  const box=$('#linkStatsBody');
  if(!box || !myProfile?.is_admin || !LIVE) return;
  const days=Number($('#coffeeRange')?.value||30);
  box.innerHTML='<div style="color:var(--ink-3);font-size:.86rem">載入中…</div>';
  const {data,error}=await sb.rpc('admin_link_stats',{p_days:days});
  if(error){
    box.innerHTML=`<div class="note${/function|does not exist|schema cache/i.test(error.message)?'':' alert'}">${
      /function|does not exist|schema cache/i.test(error.message)
        ? '要先在 Supabase 執行 schema_v113_link_stats.sql。'
        : `讀取失敗：${esc(zhErr(error))}`}</div>`;
    return;
  }
  const rows=(data||[]).filter(r=>Number(r.clicks)>0);
  const label = days>0 ? `近 ${days} 天` : '全部時間';
  const isPage=r=>String(r.target||'').startsWith('page_');
  const pages=rows.filter(isPage), links=rows.filter(r=>!isPage(r));
  // 借排行榜的 table.lb 畫過一版，但那張表把第二欄寫死成「撐滿的那一欄」，
  // 而這裡第二欄是「人」——左邊的名稱被擠成一個字一行。改成自己的 .linkrow。
  const row=r=>`<div class="linkrow">
      <span class="lr-name">${esc(LINK_LABEL[r.target]||r.target)}</span>
      <span class="lr-n"><b>${nt2(r.people)}</b> 人 · ${nt2(r.clicks)} 次</span>
      <span class="lr-when">${r.last_at?esc(String(r.last_at).slice(5,10)):'—'}</span>
    </div>`;
  const group=(title, list, empty)=>`<div style="margin-bottom:12px">
      <div style="font-size:.78rem;color:var(--ink-3);font-weight:700;margin:0 0 5px">${esc(title)}</div>
      ${list.length?`<div class="sub-list">${list.map(row).join('')}</div>`
        : `<div style="color:var(--ink-3);font-size:.8rem">${empty}</div>`}
    </div>`;
  const off = SITE_FLAGS.show_studio_footer===false
    ? '<div class="note alert" style="margin-top:4px">頁尾整塊目前是關掉的，所以站外連結不會再有新的數字。</div>' : '';
  box.innerHTML =
    group('往站外去（品牌頁、兩個 app）', links, `${esc(label)}還沒有人點。`)
    + group('站內的幾頁', pages,
        '還沒有紀錄——要先執行 schema_v115_page_stats.sql，而且那幾頁要重新上傳一次。')
    + off
    + `<p class="hint" style="margin:6px 0 0">${esc(label)}。右邊的日期是最後一次。
      「人」跟上面一樣算的是瀏覽器。「關於」「隱私權」「服務條款」「更新紀錄」這幾頁沒有載主程式，
      是各自記一筆（見 track.js），所以它們不會算進排行榜上公開的「總瀏覽人次」。</p>`;
}
$('#coffeeRange').onchange=()=>{ loadCoffeeStats(); loadLinkStats(); };
$('#btnCoffeeStatsReload').onclick=()=>{ loadCoffeeStats(); loadLinkStats(); };

function renderSiteFlagsPanel(){
  const box=$('#siteFlagsBody');
  if(!box || !myProfile?.is_admin) return;
  const row=k=>`<label class="flag-item">
      <span class="flag-txt">${esc(FLAG_LABEL[k])}${
        FLAG_NOTE[k]?`<small>${esc(FLAG_NOTE[k])}</small>`:''}</span>
      <input type="checkbox" class="flag-box" data-k="${k}" ${SITE_FLAGS[k]?'checked':''}>
    </label>`;
  box.innerHTML=FLAG_GROUPS.map(g=>`<div class="flag-group">${row(g.key)}${
    g.kids.length?`<div class="flag-kids">${g.kids.map(row).join('')}${
      g.kidsNote?`<p class="flag-kids-note">${esc(g.kidsNote)}</p>`:''}</div>`:''}</div>`).join('');
  $$('#siteFlagsBody .flag-box').forEach(cb=>cb.onchange=async()=>{
    const k=cb.dataset.k, on=cb.checked;
    cb.disabled=true;
    const {error}=await sb.from('site_settings')
      .upsert({key:k, enabled:on, updated_by:me?.id||null}, {onConflict:'key'});
    cb.disabled=false;
    if(error){
      cb.checked=!on;
      note($('#siteFlagsMsg'),'alert', /relation|does not exist|constraint/i.test(error.message)
        ? '要先在 Supabase 執行 schema_v97_dev_intro_flag.sql。'
        : '存檔失敗：'+esc(zhErr(error)));
      return;
    }
    SITE_FLAGS[k]=on;
    try{ localStorage.setItem(FLAGS_KEY, JSON.stringify(SITE_FLAGS)); }catch{}
    applySiteFlags();
    // 自己改的要馬上在自己這邊是對的，所以跳過共用快取重讀一次
    BOOT_BUNDLE=null; BOOT_AT=0;
    note($('#siteFlagsMsg'),'good',`✓ 已${on?'打開':'關掉'}「${esc(FLAG_LABEL[k].trim().replace(/^└\s*/,''))}」，訪客最慢 11 分鐘內會看到（共用快取 10 分鐘＋瀏覽器自己留 1 分鐘）。`);
  });
}

/* ---- 有新更新時跳通知 ----
   celine：新打開 App 時跳通知，引導大家去看近期的更新紀錄。
   - 只有「上次看過之後又有新更新」才跳；第一次來的人不跳（現有的更新對他不算新的）
   - 「去看看」→ 切到「我的」、展開更新紀錄、捲過去；停留幾秒後照原本規則標成已讀
   - 「晚點再看」／✕ → 這一次的更新就不再跳（「我的」分頁的小紅點、NEW 還是會留著），
     下次有更新的更新才會再跳
   - 跟回饋問卷的小卡片同一個位置，不會同時出現（先出現的優先） */
function updatesNudgeDone(){
  try{ return localStorage.getItem('sxr_updates_nudge_done')||''; }catch{ return SITE_UPDATES[0].date; }
}
/* ---- 生日當天／當週的祝賀 ----
   嵐：「如果使用者有寫自己的生日日期，在生日當天或當週點進來的話，會得到生日動畫跟
   小卡片、蠟燭之類的，祝她生日快樂玩得開心」。
   - 當天：滿版紙花＋蛋糕，文案是「生日快樂」
   - 當週（前後 3 天內）：同一張卡片，文案改成「生日這幾天」，語氣輕一點
   - 每年每台裝置各只跳一次（當週一次、當天一次，當天那次一定跳得到）
   - 沒填生日、還沒登入的人完全不會看到 ---- */
function bdayCheerState(){
  const m=+($('#bmonth')?.value||0), d=+($('#bday')?.value||0);
  if(!m || !d) return null;                     // 只填月份不知道是哪一天，不亂跳
  const y=TODAY.getFullYear();
  let t=new Date(y, m-1, d);
  // 12 月底的生日、1 月初開網站（或反過來）也要算得出來，取最近的那一次
  const diff=x=>Math.round((x-TODAY)/864e5);
  [new Date(y-1,m-1,d), new Date(y+1,m-1,d)].forEach(alt=>{
    if(Math.abs(diff(alt))<Math.abs(diff(t))) t=alt;
  });
  const days=diff(t);
  if(days===0) return {kind:'today', days, year:y};
  if(Math.abs(days)<=3) return {kind:'week', days, year:y};
  return null;
}
function maybeShowBirthdayCheer(force){
  const st=force ? {kind:'today', days:0, year:TODAY.getFullYear()} : bdayCheerState();
  if(!st) return false;
  const key=`sxr_bday_cheer_${st.kind}_${st.year}`;
  if(!force){
    try{ if(localStorage.getItem(key)) return false; }catch{}
    if(!$('#surveyNudge')?.classList.contains('hidden')) return false;
  }
  const name=myProfile?.display_name||'';
  const wishN=[...WISH].filter(id=>OFFERS.some(o=>String(o.id)===id)).length;
  $('#bdayCheerTitle').textContent = st.kind==='today'
    ? `生日快樂${name?`，${name}`:''}！🎉`
    : `生日快到了${name?`，${name}`:''}！`;
  // 當天、當週都是同一句（celine 指定）
  $('#bdayCheerWish').textContent = BDAY_WISH;
  // 下面這行只是輕輕提一下清單，沒有收藏的人就什麼都不寫，不要變成推銷
  $('#bdayCheerSub').className='bday-sub';
  const subTxt = st.kind==='today'
    ? (wishN ? `（待辦清單裡還留著 ${wishN} 個，想用再用就好）` : '')
    : (st.days>0 ? `再 ${st.days} 天就是你的生日${wishN?`，清單裡有 ${wishN} 個`:''}`
                 : `生日剛過，有些優惠這幾天還能用${wishN?`，清單裡還有 ${wishN} 個`:''}`);
  $('#bdayCheerSub').textContent = subTxt;
  $('#bdayCheerSub').classList.toggle('hidden', !subTxt);
  $('#bdayConfetti').innerHTML = st.kind==='today' ? confettiHtml(40) : confettiHtml(18);
  $('#bdayCheer').classList.remove('hidden');
  runBdayStage(st.kind==='today');
  if(!force) try{ localStorage.setItem(key,'1'); }catch{}
  logEvent('bday_cheer', {kind:st.kind, force:!!force});
  return true;
}
/* 卡片上的祝福就這一句——celine：「祝你快樂，不只是生日。就好」。
   原本是六句隨機挑，但這句本身就夠了：短、留白、不解釋，換來換去反而稀釋掉它。
   生日當天跟生日那幾天都用同一句（標題已經分得出來是哪一種）。
   兩行是刻意的，所以直接寫死換行，不交給版面去斷。 */
const BR = String.fromCharCode(10);
const BDAY_WISH = '祝你快樂，' + BR + '不只是生日。';
/* 紙花：每一片是兩層——外層 .bday-fallwrap 負責往下掉，內層 <i> 負責左右飄，
   <i>::before 再負責自轉。分三層才不會互相蓋掉 transform。
   形狀有長方形、圓形、細長彩帶三種；掉落時間 5～9 秒，比原本慢很多，比較從容。 */
function confettiHtml(n){
  const colors=['var(--accent)','var(--viz-2)','var(--viz-3)','var(--viz-4)','var(--viz-6)','var(--viz-5)'];
  const shapes=['','dot','ribbon'];
  let out='';
  for(let i=0;i<n;i++){
    const left=(Math.random()*100).toFixed(1);
    const fall=(5+Math.random()*4).toFixed(2);          // 掉下來要多久
    const sway=(1.6+Math.random()*1.6).toFixed(2);      // 左右飄一趟要多久
    const spin=(1.8+Math.random()*2.6).toFixed(2);      // 自轉一圈要多久
    const delay=(Math.random()*6).toFixed(2);
    const shape=shapes[i%shapes.length];
    const w = shape==='ribbon' ? 4 : shape==='dot' ? 7+Math.round(Math.random()*3) : 6+Math.round(Math.random()*4);
    const h = shape==='ribbon' ? 16+Math.round(Math.random()*8) : shape==='dot' ? w : 9+Math.round(Math.random()*5);
    const c=colors[Math.floor(Math.random()*colors.length)];
    out+=`<span class="bday-fallwrap" style="left:${left}%;animation-duration:${fall}s;animation-delay:${delay}s">`
      +`<i class="${shape}" style="width:${w}px;height:${h}px;background:${c};`
      +`animation-duration:${sway}s,${spin}s;animation-delay:${delay}s,0s"></i></span>`;
  }
  return out;
}
/* ---- 卡片之前的吹蠟燭（celine：「生日卡片前面多個幾秒的吹蠟燭動畫」）----
   0.0s 三根蠟燭亮著、微微搖　→　1.5s 被吹歪、縮掉，白煙飄上去
   　　　　　　　　　　　　　　→　2.9s 舞台淡出，卡片跟紙花接手
   點一下可以跳過；會暈的人（prefers-reduced-motion）整段不演，直接看卡片。 */
let BDAY_STAGE_TIMERS=[];
function bdayReduceMotion(){
  try{ return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }
  catch{ return false; }
}
function clearBdayStage(){
  BDAY_STAGE_TIMERS.forEach(clearTimeout); BDAY_STAGE_TIMERS=[];
  $('#bdayCheer').classList.remove('staging');
  $('#bdayStage').classList.add('hidden');
  $('#bdayStage').classList.remove('blow','out');
}
function runBdayStage(isToday){
  clearBdayStage();
  if(bdayReduceMotion()) return false;
  const stage=$('#bdayStage');
  $('#bdayCheer').classList.add('staging');
  stage.classList.remove('hidden');
  $('#bdayStageTxt').textContent = isToday ? '許個願吧' : '先幫你點上蠟燭';
  const at=(ms,fn)=>BDAY_STAGE_TIMERS.push(setTimeout(fn, ms));
  at(1500, ()=>{ stage.classList.add('blow'); $('#bdayStageTxt').textContent='呼——'; });
  at(2450, ()=>stage.classList.add('out'));
  at(2900, clearBdayStage);
  return true;
}
// 點一下就跳過（舞台蓋住整個畫面，所以吹蠟燭時點哪裡都是點到它）
$('#bdayStage').onclick=clearBdayStage;
function closeBdayCheer(){ clearBdayStage(); $('#bdayCheer').classList.add('hidden'); $('#bdayConfetti').innerHTML=''; }
$('#btnBdayCheerClose').onclick=closeBdayCheer;
$('#bdayCheer').onclick=e=>{ if(e.target===$('#bdayCheer')) closeBdayCheer(); };
/* ---- v212 小彩蛋（celine：「多一些網頁小彩蛋…先幫我規劃 我同意再改」→ 選了 2、5、6、8、9）----
   全部在這台裝置上自己算，不打 Supabase；每個都有頻率上限（記在 localStorage），不會一直跳；
   系統設定「減少動態效果」的人只看得到文字、不放動畫。刻意不寫進更新紀錄，讓人自己發現。
   測試環境預設關掉（window.__SXR_NO_EGGS，見 jstest/harness.js），要測的那一支自己打開。 */
const EGG_KEY='sxr_eggs_v1';
function eggState(){ try{ return JSON.parse(localStorage.getItem(EGG_KEY)||'{}')||{}; }catch{ return {}; } }
function eggSave(st){ try{ localStorage.setItem(EGG_KEY, JSON.stringify(st)); }catch{} }
const eggDay=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const eggReduced=()=>!!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

/* 2. 深夜模式：00:00～03:59 打開，跳一句話。一晚一次（以「那天晚上」的日期記）。 */
function eggLateNight(now=new Date()){
  const h=now.getHours();
  if(h>=4) return false;
  const night=eggDay(new Date(now.getTime()-5*3600*1000));   // 凌晨 2 點算前一天晚上
  const st=eggState();
  if(st.night===night) return false;
  st.night=night; eggSave(st);
  showToast('🌙 這麼晚還在找生日優惠，壽星一定很重要吧', 4200);
  return true;
}
/* 6. 連續報到：連續 3、7、14、30 天打開，跳一次小徽章。斷掉就重算。 */
const EGG_STREAK_MILESTONES=[3,7,14,30];
function eggStreak(now=new Date()){
  const st=eggState(), today=eggDay(now), yest=eggDay(new Date(now.getTime()-864e5));
  if(st.last===today) return null;
  st.streak = st.last===yest ? (st.streak||1)+1 : 1;
  st.last=today;
  st.shown=Array.isArray(st.shown)?st.shown:[];
  let hit=null;
  if(EGG_STREAK_MILESTONES.includes(st.streak) && !st.shown.includes(st.streak)){ hit=st.streak; st.shown.push(hit); }
  if(st.streak===1) st.shown=[];   // 斷掉重來，徽章可以再拿一次
  eggSave(st);
  if(hit) showToast(`🔥 連續 ${hit} 天報到！${hit>=7?'生日優惠達人就是你':'明天也來看看吧'}`, 4200);
  return hit;
}
/* 5. 搜尋彩蛋：搜「生日快樂／蛋糕／壽星／happy birthday」飄氣球。同一次造訪同一個字只飄一次。 */
// var：開場時 render() 可能比這幾行先跑（見 eggSearch 開頭的防護）
var EGG_SEARCH_RE=/生日快樂|蛋糕|壽星|happy\s*birthday/i;
var EGG_SEARCH_DONE=new Set();
function eggSearch(q){
  if(!EGG_SEARCH_RE || !EGG_SEARCH_DONE) return false;
  const m=String(q||'').match(EGG_SEARCH_RE);
  if(!m) return false;
  const k=m[0].toLowerCase();
  if(EGG_SEARCH_DONE.has(k)) return false;
  EGG_SEARCH_DONE.add(k);
  if(eggReduced()) return true;
  const box=$('#q')?.getBoundingClientRect(); if(!box) return true;
  ['🎈','🎈','🎉','🎈','🎂'].forEach((e,i)=>{
    const b=document.createElement('span');
    b.className='egg-balloon'; b.textContent=e; b.setAttribute('aria-hidden','true');
    b.style.left=(box.left+box.width*(0.15+i*0.17))+'px'; b.style.top=(box.top-6)+'px';
    b.style.setProperty('--dx', ((i%2?1:-1)*(8+i*4))+'px');
    b.style.animationDelay=(i*0.12)+'s';
    document.body.appendChild(b);
    setTimeout(()=>b.remove(), 2600+i*120);
  });
  return true;
}
/* 8. 生日月換裝：「我的」填的生日月份＝這個月，頁首多一條彩帶、主要按鈕帶一點金。 */
function eggBdayMonth(now=new Date()){
  const bm=+($('#bmonth')?.value||0);
  const on=!!bm && bm===now.getMonth()+1;
  document.body.classList.toggle('bday-month', on);
  return on;
}
/* 9. Konami 祕技：鍵盤 ↑↑↓↓←→←→BA，滿畫面掉蛋糕。只有電腦按得到。 */
const EGG_KONAMI=['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
let EGG_KI=0;
function eggCakeRain(n=36){
  if(eggReduced()){ showToast('🎂🎂🎂 祕技成功！'); return; }
  document.querySelector('.egg-rain')?.remove();
  const box=document.createElement('div'); box.className='egg-rain'; box.setAttribute('aria-hidden','true');
  const pick=['🎂','🍰','🧁','🎉','🎈','🍬'];
  for(let i=0;i<n;i++){
    const c=document.createElement('i');
    c.textContent=pick[i%pick.length];
    c.style.left=Math.round(Math.random()*96)+'vw';
    c.style.animationDuration=(2.2+Math.random()*1.8).toFixed(2)+'s';
    c.style.animationDelay=(Math.random()*0.9).toFixed(2)+'s';
    c.style.setProperty('--rot', Math.round(Math.random()*360-180)+'deg');
    box.appendChild(c);
  }
  document.body.appendChild(box);
  setTimeout(()=>box.remove(), 5200);
  showToast('🎂 祕技成功！今天就是你的生日（在心裡）');
}
document.addEventListener('keydown', e=>{
  if(window.__SXR_NO_EGGS) return;
  const t=e.target; if(t && /INPUT|TEXTAREA|SELECT/.test(t.tagName)) { EGG_KI=0; return; }
  const k=e.key.length===1?e.key.toLowerCase():e.key;
  EGG_KI = k===EGG_KONAMI[EGG_KI] ? EGG_KI+1 : (k===EGG_KONAMI[0]?1:0);
  if(EGG_KI===EGG_KONAMI.length){ EGG_KI=0; eggCakeRain(); try{ logEvent('egg',{k:'konami'}); }catch{} }
});
/* ---- v213 其他彩蛋（celine：「其他的開始做」＝規劃裡上次沒選的 1、3、4、7、10）---- */
/* Loading 頁：資料出來就淡出 */
function hideSplash(){
  const sp=document.getElementById('splash'); if(!sp || sp.classList.contains('out')) return;
  sp.classList.add('out'); setTimeout(()=>sp.remove(), 400);
}
/* 1. 逛 5 分鐘提醒喝水：一次造訪一次；時間到的時候分頁不在前面，就等切回來再說
   （celine：「這幾個都太難達成了 數字小一點」→ 20 分鐘改 5 分鐘） */
const EGG_LONG_MIN=5, EGG_LONG_MS=EGG_LONG_MIN*60*1000;
let EGG_LONG_DONE=false;
function eggLongVisit(){
  if(window.__SXR_NO_EGGS || EGG_LONG_DONE) return false;
  if(document.visibilityState==='hidden' || [...document.querySelectorAll('dialog')].some(d=>d.open)){
    document.addEventListener('visibilitychange', ()=>setTimeout(eggLongVisit, 1500), {once:true});
    return false;
  }
  EGG_LONG_DONE=true;
  const n=(typeof WISH!=='undefined' && WISH) ? WISH.size : 0;
  showToast(`🍰 逛了 ${EGG_LONG_MIN} 分鐘了，起來喝口水吧！${n?`你已經收藏了 ${n} 家`:''}`, 5000);
  return true;
}
setTimeout(eggLongVisit, EGG_LONG_MS);
/* 3. 收藏第 3、10、30 家（原本 10／50／100，太難達成）：飄一顆蛋糕，每個數字在這台裝置只跳一次 */
const EGG_WISH_MILESTONES=[3,10,30];
function eggWishMilestone(n){
  if(window.__SXR_NO_EGGS || !EGG_WISH_MILESTONES.includes(n)) return false;
  const st=eggState(); st.wish=Array.isArray(st.wish)?st.wish:[];
  if(st.wish.includes(n)) return false;
  st.wish.push(n); eggSave(st);
  if(!eggReduced()){
    const c=document.createElement('div'); c.className='egg-pop'; c.textContent=n>=30?'🎉':n>=10?'🎁':'🎂';
    c.setAttribute('aria-hidden','true'); document.body.appendChild(c); setTimeout(()=>c.remove(), 1700);
  }
  showToast(`收藏第 ${n} 家！你的生日月會很忙 😆`, 3600);
  return true;
}
/* 4. 清單捲到底：小蛋糕探出頭。清單 10 筆以上、全部畫完、捲到底就算（原本至少 100 筆，
   全站 600 多筆要滑完太難）；一次造訪一次。
   另外：滑過第 30 家就跳一句「已經看了 30 家了」，不用真的滑到底也有東西。 */
const EGG_END_MIN=10, EGG_SEEN_N=30;
let EGG_END_DONE=false, EGG_SEEN_DONE=false;
function eggSeenMany(){
  if(window.__SXR_NO_EGGS || EGG_SEEN_DONE) return false;
  const card=$('#grid')?.children?.[EGG_SEEN_N-1]; if(!card) return false;
  if(card.getBoundingClientRect().top > window.innerHeight) return false;
  EGG_SEEN_DONE=true;
  showToast(`👀 已經看了 ${EGG_SEEN_N} 家了，有找到喜歡的嗎？`, 3600);
  return true;
}
window.addEventListener('scroll', ()=>{ if(!EGG_SEEN_DONE) eggSeenMany(); }, {passive:true});
function eggListEnd(){
  if(window.__SXR_NO_EGGS || EGG_END_DONE) return false;
  if(typeof GRID_LIST==='undefined' || !GRID_LIST || GRID_LIST.length<EGG_END_MIN || GRID_SHOWN<GRID_LIST.length) return false;
  const el=$('#eggEnd'), sen=$('#gridSentinel'); if(!el || !sen) return false;
  if(sen.getBoundingClientRect().top > window.innerHeight) return false;
  EGG_END_DONE=true;
  el.innerHTML=`<span class="cake" aria-hidden="true">🧁</span><div>到底了！這 ${GRID_LIST.length} 家你都看完了 👀</div>`;
  el.classList.remove('hidden');
  try{ logEvent('egg',{k:'list_end'}); }catch{}
  return true;
}
window.addEventListener('scroll', ()=>{ if(!EGG_END_DONE) eggListEnd(); }, {passive:true});
/* 7. 生日倒數：「我的」填了生日，離生日 30 天內（原本 7 天），logo 旁邊出現「🎂 還有 N 天」 */
var EGG_COUNTDOWN_DAYS=30;   // var：typeof 擋不住 const 的暫時死區，開場的 render() 可能比這一行先跑
function eggCountdown(now=new Date()){
  const el=$('#bdayCountdown'); if(!el) return null;
  const m=+($('#bmonth')?.value||0), d=+($('#bday')?.value||0);
  let days=null;
  if(m && d){
    const t0=new Date(now.getFullYear(), now.getMonth(), now.getDate());
    let b=new Date(now.getFullYear(), m-1, d);
    if(b<t0) b=new Date(now.getFullYear()+1, m-1, d);
    days=Math.round((b-t0)/864e5);
  }
  // 30 天：用 typeof 擋開場比這一行先跑（render 很早就會呼叫）
  const lim=typeof EGG_COUNTDOWN_DAYS==='number'?EGG_COUNTDOWN_DAYS:30;
  const show=!window.__SXR_NO_EGGS && days!=null && days<=lim;
  el.classList.toggle('hidden', !show);
  if(show) el.textContent = days===0 ? '🎂 今天生日！' : `🎂 還有 ${days} 天`;
  return show ? days : null;
}
/* 10. 切到別的分頁：標題變「🎂 優惠還在等你～」，切回來恢復 */
let EGG_TITLE=null;
document.addEventListener('visibilitychange', ()=>{
  if(window.__SXR_NO_EGGS) return;
  if(document.visibilityState==='hidden'){ EGG_TITLE=document.title; document.title='🎂 優惠還在等你～'; }
  else if(EGG_TITLE!=null){ document.title=EGG_TITLE; EGG_TITLE=null; }
});

/* ---- v215 外觀：跟系統／淺色／深色（Sheng 12/12：「白底的刺眼」）---- */
function themeNow(){ try{ const t=localStorage.getItem('sxr_theme'); return t==='dark'||t==='light'?t:''; }catch{ return ''; } }
function setTheme(v){
  v = v==='dark'||v==='light' ? v : '';
  try{ v ? localStorage.setItem('sxr_theme', v) : localStorage.removeItem('sxr_theme'); }catch{}
  v ? document.documentElement.setAttribute('data-theme', v) : document.documentElement.removeAttribute('data-theme');
  paintThemePick();
  try{ logEvent('theme',{v:v||'system'}); }catch{}
}
function paintThemePick(){
  const cur=themeNow();
  document.querySelectorAll('#themePick [data-theme-v]').forEach(b=>b.setAttribute('aria-pressed', String(b.dataset.themeV===cur)));
}
document.querySelectorAll('#themePick [data-theme-v]').forEach(b=>b.onclick=()=>setTheme(b.dataset.themeV));
paintThemePick();

/* 開場：等其他開場視窗跳完再說，有視窗開著就不跳 */
function eggsOnBoot(){
  if(window.__SXR_NO_EGGS) return;
  eggBdayMonth();
  if([...document.querySelectorAll('dialog')].some(d=>d.open)) return;
  // 深夜那一句先跳；連續報到照樣記，有徽章的話錯開 4.5 秒再跳，不要兩張疊在一起
  if(eggLateNight()) setTimeout(eggStreak, 4500); else eggStreak();
}
setTimeout(eggsOnBoot, 5000);

/* 小彩蛋：連點頁首的 logo 三下就放一次生日動畫（不分今天是不是誰的生日）。
   刻意不寫進更新紀錄，讓人自己發現。 */
let LOGO_TAPS=0, logoTapTimer=null;
/* celine：「現在生日卡片動畫跳不出來」。三個地方一起改：
   1. 手指的接觸面積比字大，連點時常常有一兩下落在字的外框外面就不算數了。
      `.brand` 用 padding 把可點範圍撐大（見 CSS），看起來一樣、好點很多。
   2. 五下太多，改成三下（2.5 秒內）。
   3. pointerdown 之外再補一條 click 的路（少數瀏覽器在純文字元素上不送 pointerdown）。
   另外 PointerEvent 在很舊的 iOS Safari 上沒有，退回 touchstart。 */
let lastLogoPointer=0;
function logoTap(){
  clearTimeout(logoTapTimer);
  logoTapTimer=setTimeout(()=>{ LOGO_TAPS=0; }, 2500);
  if(++LOGO_TAPS>=3){ LOGO_TAPS=0; clearTimeout(logoTapTimer); maybeShowBirthdayCheer(true); }
}
$('.brand')?.addEventListener('pointerdown', ()=>{ lastLogoPointer=Date.now(); logoTap(); });
// 保險：少數瀏覽器（舊 iOS Safari、部分 Android WebView）在純文字元素上不一定送得出
// pointerdown，但 click 一定有。剛剛已經用 pointerdown 算過的那一下不重複算。
$('.brand')?.addEventListener('click', ()=>{ if(Date.now()-lastLogoPointer>600) logoTap(); });

$('#btnBdayCheerGo').onclick=()=>{
  closeBdayCheer();
  document.querySelector('.tab[data-tab="mine"]')?.click();
  const p=$('#wishlistPanel');
  setTimeout(()=>p?.scrollIntoView({behavior:'smooth', block:'start'}), 120);
};

function maybeShowUpdatesNudge(){
  if(updatesQuiet()) return false;        // celine：一個月內不用跳通知
  const latest=SITE_UPDATES[0];
  if(!(latest.date > updatesSeenDate())) return false;
  if(updatesNudgeDone() >= latest.date) return false;
  // 嵐：「不要每次更新都跳通知，一週一次就夠了」
  try{
    const last=Number(localStorage.getItem('sxr_updates_nudge_at')||0);
    if(last && Date.now()-last < 7*864e5) return false;
  }catch{}
  if(!$('#surveyNudge').classList.contains('hidden')) return false;
  if(!$('#geoNudge').classList.contains('hidden')) return false;
  if(!$('#rateNudge').classList.contains('hidden')) return false;
  if(!$('#oneLineNudge').classList.contains('hidden')) return false;
  // 生日祝賀正在跳的話先讓給它，更新紀錄下次再說
  if(!$('#bdayCheer').classList.contains('hidden')) return false;
  const newer=SITE_UPDATES.filter(u=>u.date>updatesSeenDate()).length;
  $('#updNudgeText').textContent = newer>1
    ? `最近有 ${newer} 次更新，最新是「${latest.title}」`
    : `最新更新：「${latest.title}」`;
  $('#updatesNudge').classList.remove('hidden');
  try{ localStorage.setItem('sxr_updates_nudge_at', String(Date.now())); }catch{}
  logEvent('updates_nudge', {action:'show', date:latest.date});
  return true;
}
function closeUpdatesNudge(action){
  try{ localStorage.setItem('sxr_updates_nudge_done', SITE_UPDATES[0].date); }catch{}
  $('#updatesNudge').classList.add('hidden');
  logEvent('updates_nudge', {action, date:SITE_UPDATES[0].date});
}
/* ---- 一打開網站就問要不要開定位（celine：「一打開網頁就會自動跳通知問你要不要
   開定位，然後地圖預設開啟」）----
   刻意不直接呼叫 navigator.geolocation：開場就叫瀏覽器跳權限視窗，很多人會反射性
   按「不允許」，那是瀏覽器層級的封鎖，網站自己再也問不到（只能請人去設定裡改）。
   所以先用自己的小視窗問一次，按「好」才去要權限——被按「先不要」也只是記在這台
   裝置上，之後按「📍 附近」照樣問得到。
   已經允許過的人不用再問，直接幫他開「附近」。 ---- */
const GEO_ASK_KEY='sxr_geo_ask';
function geoAsked(){ try{ return localStorage.getItem(GEO_ASK_KEY)||''; }catch{ return ''; } }
function setGeoAsked(v){ try{ localStorage.setItem(GEO_ASK_KEY, v); }catch{} }
async function maybeAskLocation(){
  if(!LIVE || !navigator.geolocation) return false;
  let state='';
  try{ state=(await navigator.permissions?.query({name:'geolocation'}))?.state||''; }catch{}
  // 嵐：「我希望不要每次打開 app 都預設開啟附近」。本來這裡是「已經允許過定位的人
  // 就自動幫他開附近」，結果變成每次打開都跳進附近模式、清單直接被距離篩過一遍——
  // 大部分時候人只是想先看看有什麼優惠。允許過不等於每次都要用，改成不自作主張，
  // 要用的人自己按「📍 附近」（按了還是會直接定位、直接開地圖，不會再問一次）。
  if(state==='granted') return false;
  if(state==='denied') return false;                                   // 已經封鎖，問了也沒用
  if(geoAsked()) return false;                                         // 這台裝置回答過了
  // 生日卡片／其他小視窗正在跳的時候先讓路，下次進來再問
  if(!$('#bdayCheer').classList.contains('hidden')) return false;
  if(!$('#surveyNudge').classList.contains('hidden')) return false;
  if(!$('#updatesNudge').classList.contains('hidden')) return false;
  $('#geoNudge').classList.remove('hidden');
  logEvent('geo_ask', {action:'show'});
  return true;
}
function closeGeoNudge(action){
  $('#geoNudge').classList.add('hidden');
  setGeoAsked(action==='yes'?'yes':'no');
  logEvent('geo_ask', {action});
}
$('#btnGeoNudgeNo').onclick=()=>closeGeoNudge('no');
$('#btnGeoNudgeClose').onclick=()=>closeGeoNudge('no');
$('#btnGeoNudgeYes').onclick=()=>{
  closeGeoNudge('yes');
  document.querySelector('.tab[data-tab="browse"]')?.click();
  startNear();          // 這裡才會跳瀏覽器的定位權限，而且地圖會直接打開
  setTimeout(()=>$('#nearBar')?.scrollIntoView({behavior:'smooth', block:'center'}), 200);
};

$('#btnUpdNudgeLater').onclick=()=>closeUpdatesNudge('later');
$('#btnUpdNudgeClose').onclick=()=>closeUpdatesNudge('later');
$('#btnUpdNudgeGo').onclick=()=>{
  closeUpdatesNudge('go');
  document.querySelector('.tab[data-tab="mine"]')?.click();
  const p=$('#siteUpdatesPanel');
  /* v154：它現在是「關於壽星日」裡的一段，自己沒有 h2（是 h3），會收合的是
     外面那一塊。點自己的 h2 等於什麼都沒點——外面收著的話，人被帶過去只看到
     一個收起來的標題，「看過」的計時也永遠不會開始。 */
  if(p && !updatesPanelOpen()) p.closest('.panel')?.querySelector('h2')?.click();
  // 切分頁會捲回頂端，等它做完再捲到更新紀錄
  setTimeout(()=>p?.scrollIntoView({behavior:'smooth', block:'start'}), 120);
};

/* ---- 推薦給朋友：純粹分享網址，跟「省錢成果／排行榜名次」那兩個分享圖卡
   是不同層次的東西——這個不用登入、不用任何資料，單純讓網站觸及更多人。
   優先用 Web Share API（手機上會跳系統分享面板，可以直接分到 LINE／訊息），
   不支援的瀏覽器（多半是桌機）退回複製網址到剪貼簿。 ---- */
$('#btnShareSite').onclick = async()=>{
  const url=`${location.origin}${location.pathname}`;
  const shareData={
    title:'壽星日｜生日優惠一站查',
    text:'生日快到了嗎？「壽星日」整理了全台生日優惠，一次查完不用自己爬文，我都靠它省錢，推薦你也用用看！',
    url
  };
  if(navigator.share){
    try{ await navigator.share(shareData); } catch{ /* 使用者自己取消分享面板，不用特別提示 */ }
    return;
  }
  try{
    await navigator.clipboard.writeText(url);
    const btn=$('#btnShareSite');
    const orig=btn.textContent;
    btn.textContent='已複製連結！貼給朋友吧';
    setTimeout(()=>btn.textContent=orig, 1800);
  }catch{
    prompt('複製失敗，手動複製這個連結分享出去：', url);
  }
};

/* ---- 分頁 ---- */
let ACTIVE_TAB='browse';
/* 切到分頁才去載那一頁的資料。排行榜本來就是這樣（它自己有 10 分鐘快取），
   現在「我的」跟「審核」也一樣——這兩包加起來十幾支查詢，開場就打完的話，
   每次重新整理都是十幾次請求，而且常常整場都沒點進去過。
   只載一次：之後各自的操作（核可、回報完…）會自己重新整理自己那一塊。 */
const TAB_LOADED=new Set();
/* ---- 行程分頁：場館清單 ----

   資料來自 v142 的 venues_public（只有 is_public 的才看得到）。
   **v142 還沒跑的話這裡會優雅地什麼都不顯示**，不是壞掉——分頁本身還在，
   只是清單是空的，並且告訴管理員要跑哪一支 SQL。 */
let VENUES=null, VENUE_OPEN=null;
async function loadVenues(){
  loadMyVenueSuggestions();
  const box=$('#venueList');
  if(!LIVE){ box.innerHTML='<div class="hint">'+esc(offlineMsg('看不到場館清單'))+'</div>'; return; }
  const {data,error}=await sb.from('venues_public').select('*')
    .order('offer_count',{ascending:false}).limit(200);
  if(error){
    // 表還沒建起來跟「真的壞了」要分開講：前者是管理員的事，不是使用者的錯
    const missing=/venues_public|does not exist|schema cache/i.test(error.message);
    box.innerHTML='<div class="hint">'+(missing
      /* celine：「其他人不該看到這個」。站務的事寫在 MIGRATIONS.md 跟審核分頁，
         公開的區塊不放——連 is_admin 擋著的也不放，判斷式出錯就是全漏。 */
      ? '這一區還沒開放。'
      : '載入失敗：'+esc(zhErr(error)))+'</div>';
    return;
  }
  VENUES=data||[];
  const sel=$('#venueCounty');
  /* celine：「一趟用最多的縣市由北排到南」。COUNTIES 本來就是由北到南、再東部、再離島的順序 */
  const ord=c=>{ const i=COUNTIES.indexOf(c); return i<0?999:i; };
  const counties=[...new Set(VENUES.map(v=>v.county).filter(Boolean))].sort((a,b)=>ord(a)-ord(b));
  const prevCty=sel.value;
  sel.innerHTML='<option value="">全部縣市</option>'
    +counties.map(c=>`<option value="${esc(c)}">${esc(c)}</option>`).join('');
  if(prevCty && counties.includes(prevCty)) sel.value=prevCty;
  else applyPref('venueCounty');
  renderVenues();
  paintVenuesMap();
  // 配對晚一步到：先把清單畫出來，配對回來再補「收藏 N」跟推薦
  if(await loadVenuePairs()){ renderVenues(); }
  renderVenueRecs();
}

/* ---- 每個商圈裡有哪些優惠（v160）-------------------------------------
   venue_offer_pairs() 一次給所有公開商圈的配對。用在三個地方：
     · 照你的待辦清單推薦商圈（嵐：「建議他可以去哪個商圈一次用掉」）
     · 清單上每一格旁邊「收藏 N」
     · 點開一格時不用再單獨查一次（原本每點一格一個請求）
   你收藏了什麼**不會送到資料庫**：配對是公開資料，對的動作在這台裝置上做。
   v160 還沒跑的話這支不存在——回傳 null，每一格照舊一格一格查，推薦那塊不出現。 */
let VENUE_PAIRS=null, VENUE_PAIRS_TRIED=false;
async function loadVenuePairs(){
  if(VENUE_PAIRS || VENUE_PAIRS_TRIED || !LIVE) return VENUE_PAIRS;
  VENUE_PAIRS_TRIED=true;
  const {data,error}=await sb.rpc('venue_offer_pairs');
  if(error) return null;
  const m=new Map();
  (data||[]).forEach(r=>{
    const k=Number(r.venue_id);
    if(!m.has(k)) m.set(k, new Set());
    m.get(k).add(String(r.offer_id));
  });
  VENUE_PAIRS=m;
  return m;
}
/* 管理員改了範圍、位置、公開與否，配對就不準了，下次重抓 */
function forgetVenuePairs(){ VENUE_PAIRS=null; VENUE_PAIRS_TRIED=false; }
/* v202 問卷（11/01）：「如果有 ai 協助整理網友提供的 combo 技（不同優惠疊加）也會更威，
   像是環球自己有優惠，環球的店家也有優惠，可以疊加」。
   AI 整理先不做；但「商場自己的壽星禮」本來就混在商圈清單裡，跟一般店家排在一起看不出來。
   認出來、排到最上面、講清楚可以跟店家的一起拿。
   品牌名有「（限○○門市）」的是店家（例如「樂敘(限夢時代門市)」），不是商場本身。 */
const MALL_BRAND_RE=/購物中心|百貨公司|Global Mall|ATT ?4 ?fun|Focus ?百貨|LaLaport|Outlet|SOGO|新光三越|遠東百貨|大遠百|微風廣場|太平洋百貨|夢時代|巨城|裕隆城|漢神|京站|中友百貨|台茂|大魯閣|三創/i;
function isMallOffer(o){
  const b=String(o&&o.brand||'');
  return MALL_BRAND_RE.test(b) && !/[（(]\s*限/.test(b);
}
/* 只看「範圍內有沒有這家分店」會漏：商場很大，Google 給的座標常常不在商圈中心 180 公尺內
   （實測中和環球、板橋車站・環球都漏掉）。所以商圈名字裡有商場的名字也算：
   「Global Mall 環球購物中心」→「環球」，「中和環球」「桃園環球店」都對得上。 */
function mallKey(brand){ return String(brand||'').replace(/Global Mall|購物中心|百貨公司|百貨|\s+/gi,'').toLowerCase(); }
function venueNamedMalls(v){
  const n=String(v&&v.name||'').replace(/\s+/g,'').toLowerCase();
  return OFFERS.filter(o=>{ if(!isMallOffer(o)) return false; const k=mallKey(o.brand); return k.length>=2 && n.includes(k); });
}
function venueMallOffers(v){
  const s=VENUE_PAIRS?.get(v.id);
  const out=s ? OFFERS.filter(o=>s.has(String(o.id)) && isMallOffer(o)) : [];
  venueNamedMalls(v).forEach(o=>{ if(!out.includes(o)) out.push(o); });
  return out;
}
function venueWishHits(v){
  const s=VENUE_PAIRS?.get(v.id);
  return s ? [...WISH].filter(id=>s.has(id)) : [];
}
/* v203 楊晴（11/19）：「『一趟用最多』一開始顯示『照你的待辦清單』覺得很讚！不過是否能夠有地方選說
   排除收藏裡面已用過的，再去看哪個地點最多我剩下可以去換的」。
   收藏裡有回報過用過的才出現這顆勾選；預設勾著（剩下能換的才是要去的理由），記在這台裝置。 */
function venueRecsSkipUsed(){
  const p=loadPrefs();
  return p.venueRecsSkipUsed!==false;
}
function renderVenueRecs(){
  const box=$('#venueRecs'); if(!box) return;
  if(!me || !VENUE_PAIRS || !WISH.size || !(VENUES||[]).length){ box.innerHTML=''; return; }
  const usedInWish=[...WISH].filter(id=>MY_USED_OFFER_IDS.has(id)).length;
  const skipUsed=usedInWish>0 && venueRecsSkipUsed();
  const left=WISH.size-(skipUsed?usedInWish:0);
  const skipBox=usedInWish?`<label class="toggle" style="margin:0 0 8px"><input type="checkbox" id="vrSkipUsed"${skipUsed?' checked':''}>
      不算我用過的（收藏裡有 ${usedInWish} 筆回報過用過了）</label>`:'';
  const wireSkip=()=>{ const cb=$('#vrSkipUsed'); if(cb) cb.onchange=()=>{ savePref('venueRecsSkipUsed', cb.checked); renderVenueRecs(); }; };
  const ranked=(VENUES||[]).map(v=>({v, hit:venueWishHits(v).filter(id=>!skipUsed || !MY_USED_OFFER_IDS.has(id))}))
    .filter(x=>x.hit.length)
    .sort((a,b)=>b.hit.length-a.hit.length || (b.v.offer_count||0)-(a.v.offer_count||0))
    .slice(0,3);
  if(!ranked.length){
    box.innerHTML=`<div class="venue-recs"><div class="vr-title">照你的待辦清單</div>${skipBox}
      <p class="sub" style="margin:0">${skipUsed&&!left?'你收藏的都用過了，再收藏幾家吧。'
        :`你收藏的${skipUsed?'、還沒用過的':''} ${left} 筆，都不在下面這些商圈裡。`}</p></div>`;
    wireSkip();
    return;
  }
  const brand=id=>OFFERS.find(o=>String(o.id)===id)?.brand;
  box.innerHTML=`<div class="venue-recs"><div class="vr-title">照你的待辦清單</div>${skipBox}
    <p class="sub">${skipUsed?`你收藏、還沒用過的有 ${left} 筆`:`你收藏了 ${WISH.size} 筆`}。去這${ranked.length>1?'幾':'一'}個地方，一趟用得最多：</p>
    ${ranked.map(({v,hit})=>`<div class="vr-item"><button type="button" class="vr-row" data-vr="${v.id}">
      <b>${esc(v.name)}</b><span class="vr-n">${hit.length} 筆</span>
      <span class="vr-brands">${esc(hit.map(brand).filter(Boolean).slice(0,6).join('、'))}${hit.length>6?'…':''}</span>
    </button><div class="vr-acts"><button type="button" class="btn sm primary" data-vrplan="${v.id}">＋ 存成我的行程</button></div></div>`).join('')}</div>`;
  box.querySelectorAll('[data-vr]').forEach(b=>b.onclick=()=>{
    logEvent('venue_rec_open',{id:Number(b.dataset.vr)});
    openVenueFromMap(Number(b.dataset.vr));
  });
  box.querySelectorAll('[data-vrplan]').forEach(b=>b.onclick=()=>venueRecToPlan(Number(b.dataset.vrplan), b));
  wireSkip();
}
/* celine：「這個要有辦法點下去一鍵收藏成我的行程」。
   一趟＝這個商圈，名字就是商圈的名字，店家＝你收藏的、在這個商圈裡的那幾筆。
   回報過用過了的先拿掉（已經用掉了，排進去也是多走一趟）；全部都用過的話就照樣全放，
   不要建出一趟空的。一趟最多 40 家（資料庫的上限）。日期、順序之後自己改。 */
async function venueRecToPlan(vid, btn){
  if(!me){ showToast('排行程要先登入，右上角可以用 Google 登入'); return; }
  const v=(VENUES||[]).find(x=>x.id===vid); if(!v) return;
  const hit=venueWishHits(v);
  const fresh=hit.filter(id=>!MY_USED_OFFER_IDS.has(id));
  const ids=(fresh.length?fresh:hit).slice(0,40);
  if(!ids.length) return;
  if(btn) btn.disabled=true;
  const {data:np,error}=await sb.from('plans')
    .insert({user_id:me.id, title:String(v.name||'').slice(0,40)||null})
    .select('id').single();
  if(error){ if(btn) btn.disabled=false; showToast(planErrMsg(error)); return; }
  const r=await sb.from('plan_items')
    .insert(ids.map((id,k)=>({plan_id:np.id, offer_id:Number(id), sort_order:k})));
  if(r.error) showToast(planErrMsg(r.error));
  PLAN_OPEN=np.id;
  await loadPlans();
  if(btn) btn.disabled=false;
  $('#pnlPlans')?.scrollIntoView({behavior:'smooth', block:'start'});
  if(!r.error) showToast(`「${v.name}」存成一趟了，${ids.length} 家都排進去——定個日期吧`);
  logEvent('venue_rec_plan',{id:vid, n:ids.length});
}
$('#btnWishToVenues').onclick=()=>{
  showSection('trip');
  setTimeout(()=>$('#pnlVenues')?.scrollIntoView({behavior:'smooth', block:'start'}), 150);
  logEvent('wish_to_venues',{});
};

/* ---- 商圈的地圖（v159）----------------------------------------------
   嵐：「每個商圈點進去可以直接看到他在地圖的大概哪裡，還有店家點點」
       「一開始先看到台灣地圖看大分佈，切縣市也可以看到該縣市概要的圖」

   兩張圖：上面一張總覽（一顆圈一個商圈），點開某一格時那一格裡面再一張
   （商圈的範圍＋裡面每一家分店）。都不需要新的資料：venues_public 本來就有
   座標跟半徑，分店用「附近」那邊現成的 offer_stores_in_bounds。

   Leaflet 載不到（沒網路、CDN 被擋）就安靜地不顯示地圖，清單照常——
   地圖是幫你看得更清楚，不是看清單的前提。 */
const TW_BOUNDS=[[21.85,119.95],[25.35,122.05]];
let VENUES_MAP=null, VENUES_LAYER=null, VENUE_MAP=null;
function venueMapTiles(map){
  const t=mapTileConfig();
  L.tileLayer(t.url,{maxZoom:t.maxZoom||20, subdomains:t.subdomains||'abc', attribution:t.attribution}).addTo(map);
}
function venuesInCounty(){
  const cty=$('#venueCounty')?.value||'';
  return (VENUES||[]).filter(v=>(!cty||v.county===cty) && v.lat!=null && v.lng!=null);
}
async function paintVenuesMap(){
  const el=$('#venuesMap'); if(!el) return;
  const list=venuesInCounty();
  if(!(VENUES||[]).length || !await loadLeaflet()){ el.classList.add('hidden'); paintVenuesLegend(); return; }
  el.classList.remove('hidden');
  paintVenuesLegend();
  if(!VENUES_MAP){
    VENUES_MAP=L.map(el,{scrollWheelZoom:false});
    venueMapTiles(VENUES_MAP);
    VENUES_LAYER=L.layerGroup().addTo(VENUES_MAP);
    VENUES_MAP.on('popupopen', e=>{
      const b=e.popup.getElement()?.querySelector('.venue-go');
      if(b) b.onclick=()=>{ VENUES_MAP.closePopup(); openVenueFromMap(Number(b.dataset.id)); };
    });
  }
  VENUES_LAYER.clearLayers();
  /* 圈的大小照「裡面有幾家」，用平方根：面積跟家數成正比，36 家的不會大到蓋住整個城市。
     celine：「不同商圈可以標不同深淺的顏色嗎，辨識度比較高」——本來全部同一個紅，
     台北那一團擠在一起時分不出誰是誰。改成家數越多越深（同一個紅色系、五階），
     大小跟深淺講的是同一件事，所以兩個一起看更快。
     由大畫到小：小圈疊在大圈上面，擠在一起的時候小的才點得到。 */
  const max=Math.max(1, ...list.map(v=>v.offer_count||0));
  list.slice().sort((a,b)=>(b.offer_count||0)-(a.offer_count||0)).forEach(v=>{
    const c=venueShade(v.offer_count||0);
    L.circleMarker([v.lat,v.lng],{radius:6+10*Math.sqrt((v.offer_count||0)/max),
        color:c.stroke, weight:1.5, fillColor:c.fill, fillOpacity:.9, bubblingMouseEvents:false})
      .bindPopup(`<b>${esc(v.name)}</b><br><span style="font-size:.8rem">${esc(v.county||'')} · ${v.offer_count} 家</span><br>`
        +`<button type="button" class="btn sm venue-go" data-id="${v.id}" style="margin-top:6px">看裡面有哪幾家</button>`)
      .addTo(VENUES_LAYER);
  });
  // 地圖剛從隱藏變成看得見時量不到大小，等這一輪排版完再算一次範圍
  setTimeout(()=>{
    if(!VENUES_MAP) return;
    VENUES_MAP.invalidateSize();
    if(($('#venueCounty')?.value||'') && list.length)
      VENUES_MAP.fitBounds(L.latLngBounds(list.map(v=>[v.lat,v.lng])).pad(0.25), {maxZoom:14});
    else VENUES_MAP.fitBounds(TW_BOUNDS);
  },0);
}
/* 五階：門檻寫死（不是照這一次的最大值切），切縣市的時候同一個商圈才會是同一個顏色，
   圖例也才能寫固定的數字。淺的那兩階用深色外框，不然在淺色底圖上會糊掉。 */
const VENUE_SHADES=[
  {min:30, fill:'#9f1d12', stroke:'#fff'},
  {min:24, fill:'#d1382a', stroke:'#fff'},
  {min:18, fill:'#ec6a59', stroke:'#fff'},
  {min:12, fill:'#f6a093', stroke:'#c2410c'},
  {min:0,  fill:'#fcd3cc', stroke:'#c2410c'},
];
function venueShade(n){ return VENUE_SHADES.find(x=>n>=x.min); }
function paintVenuesLegend(){
  const el=$('#venuesLegend'); if(!el) return;
  el.innerHTML='<span>裡面幾家：</span>'+VENUE_SHADES.slice().reverse().map((x,i,a)=>{
    const next=a[i+1]?.min;
    const label = next ? `${x.min||1}–${next-1}` : `${x.min}+`;
    return `<span><i style="background:${x.fill}"></i>${label}</span>`;
  }).join('');
  el.classList.toggle('hidden', $('#venuesMap')?.classList.contains('hidden'));
}
function openVenueFromMap(id){
  VENUE_OPEN=id;
  renderVenues();
  $(`#venueList .venue[data-id="${id}"]`)?.scrollIntoView({behavior:'smooth', block:'start'});
  logEvent('venue_open',{id, from:'map'});
}
/* 商圈裡的分店：用商圈的中心跟半徑框一個方塊去查，再用真正的距離篩一次——
   跟資料庫裡算「這個商圈有幾家」（venue_offer_ids）用的是同一個判斷，
   地圖上的點跟清單上的家數才會對得起來。 */
function venueDistM(v, s){
  return 111000*Math.sqrt(Math.pow(s.lat-v.lat,2)+Math.pow((s.lng-v.lng)*Math.cos(v.lat*Math.PI/180),2));
}
function venueBox(v){
  const r=v.radius_m||180, dLat=r/111000, dLng=r/(111000*Math.cos(v.lat*Math.PI/180));
  return {p_south:v.lat-dLat, p_west:v.lng-dLng, p_north:v.lat+dLat, p_east:v.lng+dLng};
}
async function paintVenueMap(v){
  const el=$('#venueMap'+v.id); if(!el) return;
  if(v.lat==null || !await loadLeaflet()){ el.remove(); return; }
  if(VENUE_MAP){ VENUE_MAP.remove(); VENUE_MAP=null; }
  if(!document.body.contains(el)) return;     // 等 Leaflet 的時候使用者已經關掉這一格了
  const m=L.map(el,{scrollWheelZoom:false}).setView([v.lat,v.lng],17);
  VENUE_MAP=m;
  venueMapTiles(m);
  const ring=L.circle([v.lat,v.lng],{radius:v.radius_m||180, color:'#e8483c', weight:1, fillOpacity:.05}).addTo(m);
  /* celine：「有些店家不在地圖裡」。固定縮放 17 的時候，200px 高的小地圖裝不下 180 公尺的
     圈——圈的上下兩截在畫面外，那裡的店就看不到。改成縮放到整個圈剛好放得進去。 */
  const fit=()=>{ if(VENUE_MAP===m){ m.invalidateSize(); m.fitBounds(ring.getBounds(), {padding:[6,6]}); } };
  fit(); setTimeout(fit, 0);
  /* 管理員：中心點可以拖。嵐說的「編輯」——名字在上面那一條改，位置在這裡拖。
     放開就存，存完重新整理清單（範圍一動，裡面有幾家就會變）。 */
  if(myProfile?.is_admin){
    L.marker([v.lat,v.lng],{draggable:true, title:'拖這顆可以移動商圈的中心'})
      .on('dragend', e=>{
        const p=e.target.getLatLng();
        saveVenueEdit(v.id, {lat:Math.round(p.lat*1e5)/1e5, lng:Math.round(p.lng*1e5)/1e5}, '位置存好了');
      }).addTo(m);
  }
  // v210：先用靜態分店檔，讀不到才問資料庫
  const vb=venueBox(v);
  const local=await storesInBoxStatic(vb.p_south, vb.p_west, vb.p_north, vb.p_east);
  const {data,error}=local ? {data:local, error:null}
    : await sb.rpc('offer_stores_in_bounds',{...vb, p_limit:300});
  if(error || VENUE_MAP!==m) return;          // 查回來之前這一格已經關掉／換了一格
  /* celine：「有些店家不在地圖裡」。不是不在，是疊在一起：百貨裡的店，分店資料的座標
     常常都是同一棟的地址——23 家店畫出來只看得到 4 顆點，其他十幾顆一模一樣地壓在底下。
     所以同一個位置（約 10 公尺內）的併成一顆，上面寫幾家，點開列出每一家。 */
  const groups=new Map();
  (data||[]).filter(st=>venueDistM(v,st)<=(v.radius_m||180)).forEach(st=>{
    const o=OFFERS.find(x=>String(x.id)===String(st.offer_id)); if(!o) return;
    const key=st.lat.toFixed(4)+','+st.lng.toFixed(4);
    if(!groups.has(key)) groups.set(key, {lat:st.lat, lng:st.lng, rows:[]});
    const g=groups.get(key);
    if(!g.rows.some(r=>r.o.id===o.id)) g.rows.push({o, st});
  });
  const row=({o,st})=>`<div style="margin:2px 0"><b>${esc(o.brand)}</b>`
    +` <span style="font-size:.78rem;color:#6b6b6b">${esc(st.name)}</span>`
    +` <button type="button" class="btn sm map-open-offer" data-id="${esc(String(o.id))}"`
    +` style="padding:1px 8px;font-size:.74rem">看優惠</button>`
    /* v181 陳（10/07）：「點開地圖上的地標…有『我用過了』，就不用再另外打字搜尋店家才能紀錄」。
       v139 只加在「附近」的地圖，商圈這張漏了 */
    +` <button type="button" class="btn sm primary map-report" data-id="${esc(String(o.id))}"`
    +` style="padding:1px 8px;font-size:.74rem">✓ 用過了</button></div>`;
  groups.forEach(g=>{
    const wished=g.rows.some(r=>WISH.has(String(r.o.id)));
    const c=wished ? PIN_STYLE.wished : PIN_STYLE.normal;
    const popup=g.rows.length>1
      ? `<div style="max-height:180px;overflow:auto"><div style="font-size:.78rem;color:#6b6b6b;margin-bottom:2px">`
        +`這裡有 ${g.rows.length} 家</div>${g.rows.map(row).join('')}</div>`
      : row(g.rows[0]);
    const mk = g.rows.length>1
      ? L.marker([g.lat,g.lng],{icon:L.divIcon({className:'', iconSize:[26,26], iconAnchor:[13,13],
          html:`<span class="venue-stack" style="background:${c.fill};border-color:${c.color}">${g.rows.length}</span>`})})
      : L.circleMarker([g.lat,g.lng],{radius:c.r, weight:2, color:c.color, fillColor:c.fill,
          fillOpacity:.85, bubblingMouseEvents:false});
    mk.bindPopup(popup).addTo(m);
  });
  m.on('popupopen', e=>{
    e.popup.getElement()?.querySelectorAll('.map-open-offer')
      .forEach(b=>b.onclick=()=>openDetail(b.dataset.id));
    e.popup.getElement()?.querySelectorAll('.map-report')
      .forEach(b=>b.onclick=()=>openReport(b.dataset.id));
  });
}
/* 管理員就地編輯（嵐：「已經公開的就不用繼續寫在管理員這邊了，管理員可以去行程
   那邊按刪除，也可以改名跟編輯」）。只有 is_admin 看得到；民眾模式下也看不到
   （那個模式會把 is_admin 換成 false）。 */
function venueAdminHtml(v){
  if(!myProfile?.is_admin) return '';
  const r=v.radius_m||180;
  const radii=[100,180,300,500].includes(r)?[100,180,300,500]:[100,180,300,500,r].sort((a,b)=>a-b);
  return `<div class="venue-admin">
    <span class="flag">管理</span>
    <input class="va-name" id="vaName${v.id}" maxlength="40" value="${esc(v.name)}" aria-label="商圈名稱">
    <select id="vaCty${v.id}" aria-label="縣市">${COUNTIES.filter(c=>c!=='全台')
      .map(c=>`<option${c===v.county?' selected':''}>${esc(c)}</option>`).join('')}</select>
    <select id="vaRadius${v.id}" aria-label="範圍">${radii
      .map(x=>`<option value="${x}"${x===r?' selected':''}>方圓 ${x} 公尺</option>`).join('')}</select>
    <button type="button" class="btn sm primary" id="vaSave${v.id}">存</button>
    <button type="button" class="btn sm" id="vaHide${v.id}">取消公開</button>
    <button type="button" class="btn sm" id="vaDel${v.id}">刪除</button>
    <p class="hint">地圖上那顆藍色的針可以拖，放開就存成新的中心。範圍改大，裡面算到的店會變多。</p>
  </div>`;
}
function wireVenueAdmin(v){
  if(!myProfile?.is_admin) return;
  const b=$('#vaSave'+v.id); if(!b) return;
  b.onclick=()=>{
    const name=$('#vaName'+v.id).value.trim();
    if(name.length<2){ showToast('名字至少要兩個字'); return; }
    saveVenueEdit(v.id, {name:name.slice(0,40), county:$('#vaCty'+v.id).value,
      radius_m:Number($('#vaRadius'+v.id).value)||180}, '存好了');
  };
  $('#vaHide'+v.id).onclick=()=>{
    if(!confirm(`「${v.name}」先不公開嗎？之後可以在「審核」→「一趟用最多：地點」再打開。`)) return;
    saveVenueEdit(v.id, {is_public:false}, '收起來了');
  };
  $('#vaDel'+v.id).onclick=async()=>{
    if(!confirm(`刪掉「${v.name}」嗎？裡面的留言跟愛心會一起沒有。`)) return;
    const {error}=await sb.from('venues').delete().eq('id',v.id);
    if(error){ showToast(venueWriteHint(error)); return; }
    VENUE_OPEN=null; forgetVenuePairs(); showToast('刪掉了'); loadVenues();
  };
}
async function saveVenueEdit(id, patch, okMsg){
  const {error}=await sb.from('venues').update(patch).eq('id',id);
  if(error){ showToast(venueWriteHint(error)); return; }
  showToast(okMsg);
  VENUE_ADMIN=null;                 // 審核那一塊下次打開要重抓
  forgetVenuePairs();               // 範圍、位置一動，哪幾家在裡面就變了
  loadVenues();                     // 名字、範圍、位置、公開與否都會改到清單
}
function renderVenues(){
  // 這一格的小地圖要被整個換掉了，先收乾淨（Leaflet 不收會留下事件跟計時器）
  if(VENUE_MAP){ VENUE_MAP.remove(); VENUE_MAP=null; }
  const box=$('#venueList'), cty=$('#venueCounty').value;
  const all=VENUES||[];
  const list=sortVenues(all.filter(v=>!cty||v.county===cty));
  const sortBy=$('#venueSort')?.value||'count';
  if(!list.length){
    /* 兩種「空的」要分開講：
         · 一筆都還沒公開 → 是站方還沒整理完，不是使用者選錯縣市
         · 有資料、只是這個縣市沒有 → 給一顆看全部的按鈕
       本來兩種都寫「這個縣市還沒有資料」，所以選著「全部縣市」也照樣這樣寫
       （celine 的截圖就是這一種），看起來像壞掉的。
       venues 預設 is_public=false——名字是從座標猜出來的，要人確認過才上架，
       所以「跑完 SQL 還是空的」是正常狀態，管理員要知道差的是哪一步。 */
    /* v153：管理員要做什麼**不寫在這裡**。celine：「其他人不該看到這個」——
       就算有 is_admin 的判斷把它藏起來，站內公開的區塊裡也不該放站務指示：
       判斷式哪天出錯就是直接漏給所有人看。該講的話搬到「審核」那一塊，
       那裡本來就只有管理員進得去。 */
    box.innerHTML = all.length
      ? '<div class="hint">「'+esc(cty)+'」還沒有整理好的地點。'
        + '<button type="button" class="btn sm" id="btnVenueAll" style="margin-left:8px">看全部縣市</button></div>'
      : '<div class="hint">這一區還在整理中，整理好就會出現。</div>';
    const b=$('#btnVenueAll');
    if(b) b.onclick=()=>{ $('#venueCounty').value=''; savePref('venueCounty',''); renderVenues(); paintVenuesMap(); };
    return;
  }
  box.innerHTML=list.map(v=>`<div class="venue" data-id="${esc(String(v.id))}">
    <button type="button" class="venue-head" data-id="${esc(String(v.id))}"
      aria-expanded="${VENUE_OPEN===v.id?'true':'false'}">
      <span class="venue-name">${esc(v.name)}</span>
      ${(()=>{ const n=me?venueWishHits(v).length:0; return n?`<span class="venue-mine">收藏 ${n}</span>`:''; })()}
      ${venueMallOffers(v).length?'<span class="venue-mall" title="商場自己也有壽星禮">🏬 商場禮</span>':''}
      <span class="venue-n">${v.offer_count} 家</span>
      ${sortBy==='near'&&VENUE_HERE&&v.lat!=null?`<span class="venue-dist">${esc(fmtDistance(venueDistM(v,VENUE_HERE)))}</span>`:''}
      <span class="venue-cty">${esc(v.county||'')}</span>
    </button>
    <div class="venue-body${VENUE_OPEN===v.id?'':' hidden'}" id="venueBody${esc(String(v.id))}"></div>
  </div>`).join('');
  $$('#venueList .venue-head').forEach(b=>b.onclick=()=>toggleVenue(Number(b.dataset.id)));
  if(VENUE_OPEN!=null) fillVenue(VENUE_OPEN);
}
/* 「離我最近」要一個位置：附近模式已經有就用它，沒有才問一次定位（只放在這台裝置的記憶體裡） */
let VENUE_HERE=null;
function sortVenues(list){
  const by=$('#venueSort')?.value||'count';
  const out=[...list];
  const cnt=(a,b)=>(b.offer_count||0)-(a.offer_count||0);
  if(by==='near' && VENUE_HERE)
    out.sort((a,b)=>(a.lat==null)-(b.lat==null) || venueDistM(a,VENUE_HERE)-venueDistM(b,VENUE_HERE));
  else if(by==='wish')
    out.sort((a,b)=>venueWishHits(b).length-venueWishHits(a).length || cnt(a,b));
  else out.sort(cnt);
  return out;
}
$('#venueSort').onchange=()=>{
  const by=$('#venueSort').value;
  if(by==='wish' && !me){
    showToast('登入之後才知道你收藏了哪些，先照店家多少排');
    $('#venueSort').value='count'; savePref('venueSort','count');
  }
  if(by==='near' && !VENUE_HERE){
    if(NEAR.lat!=null){ VENUE_HERE={lat:NEAR.lat, lng:NEAR.lng}; }
    else if(navigator.geolocation){
      $('#venueList').insertAdjacentHTML('afterbegin','<div class="hint" id="venueLocating">找你的位置中…</div>');
      navigator.geolocation.getCurrentPosition(
        pos=>{ VENUE_HERE={lat:pos.coords.latitude, lng:pos.coords.longitude}; VENUE_OPEN=null; renderVenues(); },
        ()=>{ $('#venueLocating')?.remove(); $('#venueSort').value='count'; savePref('venueSort','count');
              showToast('拿不到你的位置，先照店家多少排'); renderVenues(); },
        {timeout:10000, maximumAge:300000});
      return;
    }
  }
  VENUE_OPEN=null; renderVenues();
};
function toggleVenue(id){
  VENUE_OPEN = (VENUE_OPEN===id) ? null : id;
  renderVenues();
  logEvent('venue_open', {id});
}
/* 場館裡有哪幾筆優惠：venue_offer_ids 只回 id，名稱直接用手上的 OFFERS 對，
   不用再跟資料庫要一次（優惠清單本來就全部在記憶體裡）。 */
async function fillVenue(id){
  const body=$('#venueBody'+id); if(!body) return;
  body.innerHTML='<div class="hint">載入中…</div>';
  let ids=VENUE_PAIRS?.get(id);
  if(!ids){
    const {data,error}=await sb.rpc('venue_offer_ids',{p_venue_id:id});
    if(error){ body.innerHTML='<div class="hint">載入失敗：'+esc(zhErr(error))+'</div>'; return; }
    ids=new Set((data||[]).map(x=>String(x.venue_offer_ids ?? x)));
  }
  // v202：商場自己的壽星禮排最上面（其他照原本順序）
  const v=(VENUES||[]).find(x=>x.id===id);
  const named=v?venueNamedMalls(v).filter(o=>!ids.has(String(o.id))):[];
  const list=OFFERS.filter(o=>ids.has(String(o.id))).concat(named)
    .map((o,i)=>[o,i]).sort((a,b)=>isMallOffer(b[0])-isMallOffer(a[0]) || a[1]-b[1]).map(x=>x[0]);
  const malls=list.filter(isMallOffer);
  const top=(v?venueAdminHtml(v):'')+(v&&v.lat!=null?`<div class="venue-map" id="venueMap${id}"></div>`:'');
  if(!list.length){
    body.innerHTML=top+'<div class="hint">這裡的優惠暫時查不到。</div>';
    if(v){ wireVenueAdmin(v); paintVenueMap(v); }
    return;
  }
  /* 記下這一格裡有哪幾筆，「一鍵加入」就不用再向資料庫要一次。 */
  VENUE_OFFERS.set(id, list.map(o=>String(o.id)));
  /* celine：「不要直接一件全部加入，是可以勾選那種」。本來那顆「一鍵加入待辦清單（14 筆）」
     按下去是另外跳一張勾選清單，但字面上看起來就是「14 筆全部加進去」——所以直接在這一張
     清單上打勾，勾完按「加入勾選的」。點店名一樣是看詳情。已經收藏的那幾筆勾著、不能取消。 */
  if(VENUE_PICKS.id!==id){ VENUE_PICKS.id=id; VENUE_PICKS.set.clear(); }
  const left=list.filter(o=>!WISH.has(String(o.id)));
  body.innerHTML=top+`<div class="venue-bulk-bar">
      <button type="button" class="btn sm primary" id="venueBulk${id}" disabled>加入勾選的</button>
      ${left.length?`<button type="button" class="btn sm" id="venueAll${id}">全選</button>`:''}
      <span class="hint" style="margin:0">${left.length?'勾起來再按「加入」':'這裡的都收藏了'}</span>
    </div>`
    +(malls.length?`<div class="venue-mall-note">🏬 <b>${malls.map(o=>esc(o.brand)).join('、')}</b>
      自己也有壽星禮，跟下面店家的生日優惠是分開領的——同一趟可以一起拿。</div>`:'')
    +list.map(o=>{
      const oid=String(o.id), wished=WISH.has(oid);
      return `<div class="venue-offer${isMallOffer(o)?' vo-mall':''}">
        <input type="checkbox" class="vo-pick" data-vpick="${esc(oid)}" aria-label="勾選 ${esc(o.brand)}"
          ${wished?'checked disabled':(VENUE_PICKS.set.has(oid)?'checked':'')}>
        <button type="button" class="vo-open" data-id="${esc(oid)}">
          <span class="vo-brand">${esc(o.brand)}</span>
          <span class="vo-offer">${esc(String(o.offer||'').slice(0,40))}</span>
        </button>
        ${isMallOffer(o)?'<span class="venue-mall">商場</span>':''}
        ${wished?'<span class="flag">已收藏</span>':''}
      </div>`;
    }).join('');
  const bulkBtn=$('#venueBulk'+id);
  const paintPick=()=>{
    const n=VENUE_PICKS.set.size;
    if(bulkBtn){ bulkBtn.disabled=!n; bulkBtn.textContent=n?`加入勾選的（${n} 筆）`:'加入勾選的'; }
    const all=$('#venueAll'+id);
    if(all) all.textContent = n && n===left.length ? '全部取消' : '全選';
  };
  body.querySelectorAll('[data-vpick]').forEach(cb=>cb.onchange=()=>{
    cb.checked ? VENUE_PICKS.set.add(cb.dataset.vpick) : VENUE_PICKS.set.delete(cb.dataset.vpick);
    paintPick();
  });
  const allBtn=$('#venueAll'+id);
  if(allBtn) allBtn.onclick=()=>{
    const on=VENUE_PICKS.set.size!==left.length;
    VENUE_PICKS.set.clear();
    if(on) left.forEach(o=>VENUE_PICKS.set.add(String(o.id)));
    body.querySelectorAll('[data-vpick]:not(:disabled)').forEach(cb=>cb.checked=on);
    paintPick();
  };
  if(bulkBtn) bulkBtn.onclick=async()=>{
    const ids=[...VENUE_PICKS.set]; if(!ids.length) return;
    bulkBtn.disabled=true; bulkBtn.textContent='加入中…';
    if(!await wishAddMany(ids, id)){ paintPick(); return; }
    VENUE_PICKS.set.clear();
    fillVenue(id);
  };
  paintPick();
  /* 嵐：「使用者也可以投稿編輯」。管理員自己就地改就好，不用投稿給自己 */
  if(v && !myProfile?.is_admin){
    body.insertAdjacentHTML('beforeend', `<p class="venue-fix">名字不對、範圍不對、少了哪幾家？
      <button type="button" class="btn sm" id="venueFix${id}">建議修改</button></p>`);
    $('#venueFix'+id).onclick=()=>openVenueSuggest(v);
  }
  if(v){ wireVenueAdmin(v); paintVenueMap(v); }
  $$('#venueBody'+id+' .vo-open').forEach(b=>b.onclick=()=>openDetail(b.dataset.id));
}

/* ---- 一鍵加入待辦清單（勾選清單）----

   celine：「一鍵加入收藏希望是可以套用在這」「然後要可以勾選不是全部」。

   兩件事沒做，是故意的：
     · 已經在待辦清單裡的不列出來——重複加沒意義，列出來只會讓
       「已選 N 筆」跟「你真的會多拿到幾筆」對不上
     · 沒有「加入行程」那顆——行程本體還沒做，現在加了根本沒地方看。
       排行程是下一版，這張清單到時候再多一顆。 ---- */
const VENUE_OFFERS=new Map();
const VENUE_PICKS={id:null, set:new Set()};   // 商圈清單上勾了哪幾筆（一次只開一格）
let BULK=null;   // {venueId, ids:[字串 id], picks:Set}
/* key 本來只會是商圈的 id；v161 起也可以是「plan:行程id」（大家的行程那邊的一鍵加入），
   這時候 label 是那一趟的名字。 */
function openBulkAdd(venueId, label){
  const all=VENUE_OFFERS.get(venueId)||[];
  const ids=all.filter(id=>!WISH.has(String(id)));
  if(!ids.length) return;
  /* 預設全勾，但**回報過用過了的預設不勾**：生日優惠大多一年一次，
     勾了也用不到。判断用的是跟待辦清單的「用過了」同一份
     MY_USED_OFFER_IDS（沒有分年度），所以文案寫的是「你回報過用過了」
     而不是「今年用過了」。真的還要自己勾回來就好。 */
  BULK={venueId, label:label||'', ids, picks:new Set(ids.filter(id=>!MY_USED_OFFER_IDS.has(String(id))))};
  renderBulkAdd();
  $('#dlgBulkAdd').showModal(); pushDlgHistory();
  logEvent('bulk_open', {venue_id:venueId, n:ids.length});
}
function renderBulkAdd(){
  if(!BULK) return;
  const v=BULK.label ? {name:BULK.label} : (VENUES||[]).find(x=>x.id===BULK.venueId);
  const skipped=(VENUE_OFFERS.get(BULK.venueId)||[]).length-BULK.ids.length;
  $('#bulkAddSub').textContent=(v?v.name+'：':'')
    +`這裡有 ${BULK.ids.length} 筆可以加`
    +(skipped?`，另外 ${skipped} 筆已經在你的待辦清單裡。`:'。');
  $('#bulkAddList').innerHTML=BULK.ids.map(id=>{
    const o=OFFERS.find(x=>String(x.id)===String(id));
    if(!o) return '';
    const used=MY_USED_OFFER_IDS.has(String(id));
    return `<label class="bulk-row">
      <input type="checkbox" data-id="${esc(String(id))}"${BULK.picks.has(id)?' checked':''}>
      <span class="bulk-brand">${esc(o.brand)}</span>
      <span class="bulk-offer">${esc(String(o.offer||'').slice(0,40))}</span>
      ${used?'<span class="flag">你回報過用過了</span>':''}
    </label>`;
  }).join('');
  $$('#bulkAddList input[type=checkbox]').forEach(c=>c.onchange=()=>{
    c.checked?BULK.picks.add(c.dataset.id):BULK.picks.delete(c.dataset.id);
    updateBulkCount();
  });
  updateBulkCount();
}
function updateBulkCount(){
  const n=BULK?BULK.picks.size:0, btn=$('#btnBulkAdd');
  if(!btn) return;
  btn.textContent=n?`加入待辦清單（${n} 筆）`:'一筆都沒選';
  btn.disabled=!n;
}
/* 整批寫進資料庫**成功之後**才動 WISH。toggleWish 是先改畫面再寫
   （一筆，失敗就改回來，使用者最多看到一個圖示閃一下）；整批不能這樣做
   ——十八筆一起失敗的話，畫面上十八個「已收藏」全是假的，而使用者會
   以為收好了、不會再加一次。 */
/* 一次把好幾筆加進待辦清單。商圈清單上的「加入勾選的」跟勾選視窗（大家的行程那邊）共用。
   成功回 true；失敗已經講過了，回 false。 */
async function wishAddMany(ids, venueId){
  if(LIVE&&me){
    const person=wishPersonNow();
    const rows=ids.map(id=>({user_id:me.id, offer_id:Number(id)}));
    let r=await sb.from('wishlist').upsert(person?rows.map(x=>({...x, person})):rows,
      {onConflict:'user_id,offer_id'});
    // v71 還沒跑（沒有 person 欄位）：跟 toggleWish 一樣退回不帶清單
    if(r.error && person && /person|column|schema cache/i.test(r.error.message||''))
      r=await sb.from('wishlist').upsert(rows,{onConflict:'user_id,offer_id'});
    if(r.error){ alert('加入失敗：'+zhErr(r.error)); return false; }
  } else {
    ids.forEach(id=>WISH.add(String(id)));
    try{ localStorage.setItem('sxr_wishlist', JSON.stringify([...WISH])); }catch{}
  }
  ids.forEach(id=>{ WISH.add(String(id)); syncWishButtons(id, true); });
  showToast(`已加入 ${ids.length} 筆`);
  hintWishlistLocation();
  logEvent('bulk_wish', {venue_id:venueId, n:ids.length});
  if(NEAR_MAP) paintNearPins();
  render();
  if(!$('#tab-mine').classList.contains('hidden')) renderMyWishlist();
  renderReminders();
  renderVenueRecs();
  return true;
}
async function doBulkAdd(){
  if(!BULK||!BULK.picks.size) return;
  const ids=[...BULK.picks], venueId=BULK.venueId, btn=$('#btnBulkAdd');
  btn.disabled=true; btn.textContent='加入中…';
  if(!await wishAddMany(ids, venueId)){ updateBulkCount(); return; }
  BULK=null;
  $('#dlgBulkAdd').close();
  // 場館清單上的「已收藏」跟那顆按鈕要跟著更新；從「大家的行程」來的就重畫那一塊
  if(typeof venueId==='number') fillVenue(venueId); else renderShared();
}

/* 「新增」不再是底部的分頁，但那一整段還在。這支負責「只顯示某一段」，
   給那兩顆新增按鈕用。 */
function showSection(name){
  /* celine：「排行程也要可以看的到點擊人數」。換頁本來不記，所以「功能被用了幾次」
     只看得到頁面裡的按鈕、看不到有多少人點進這一頁。同一頁再點一次不算。 */
  if(name!==ACTIVE_TAB) logEvent('tab_open',{tab:name});
  $$('.tab').forEach(x=>x.setAttribute('aria-selected', x.dataset.tab===name));
  ['browse','board','trip','submit','mine','admin'].forEach(n=>
    $('#tab-'+n).classList.toggle('hidden', n!==name));
  ensureTabData(name);
  if(name==='submit') probeHoursCol();
  ACTIVE_TAB=name;
  paintFabSubmit();
  window.scrollTo({top:0, behavior:'smooth'});
}
/* 回去的那顆要回到「你剛剛站在哪一頁」。本來只分 mine／browse 兩種，而且那顆
   按鈕上永遠寫著「← 回優惠清單」——從「我的」投稿的人按下去會被丟到別頁，
   字也是騙人的。懸浮按鈕出現在三頁之後這件事只會更明顯，所以一起改掉。 */
const SUBMIT_BACK={browse:'← 回優惠清單', board:'← 回排行榜',
                   trip:'← 回排行程', mine:'← 回「我的」'};
function goSubmit(from){
  /* from 指名了哪一頁就聽它的，沒指名（'list_bottom'、'fab'）才看你現在站在哪。
     只看 ACTIVE_TAB 的話，這支函式等於無視自己的參數、改吃一個全域變數——
     t64 就是這樣抓到的：它直接叫 goSubmit('mine')，而那時候人不在「我的」。 */
  SUBMIT_FROM = SUBMIT_BACK[from] ? from
              : (SUBMIT_BACK[ACTIVE_TAB] ? ACTIVE_TAB : 'browse');
  $('#btnSubmitBack').textContent = SUBMIT_BACK[SUBMIT_FROM];
  showSection('submit'); logEvent('go_submit', {from});
}
/* celine：「投稿按鈕多一點，要一按進去首頁就能投稿，例如懸浮圓點」。
   原本整站只有兩個入口：優惠清單捲到最底下那條、「我的」裡面那顆。捲到底的人
   確實正好是「沒找到想要的那家」那群，但也是最少數的那群。

   只出現在「在看東西」的三頁：
     · 「我的」自己已經有一顆，同一頁兩顆是重複
     · 「審核」是在處理別人的投稿，不是投稿
     · 「新增」本身就是投稿頁，顯示它等於按了沒反應
   沒登入也顯示：投稿頁有自己的登入提示（#submitGate），先看到「可以投稿」
   再被要求登入，比一顆根本不存在的按鈕好。 */
function paintFabSubmit(){
  const on = !!SUBMIT_BACK[ACTIVE_TAB] && ACTIVE_TAB!=='mine';
  $('#btnFabSubmit')?.classList.toggle('show', on);
  document.body.classList.toggle('has-fab', on);
}

function ensureTabData(tab){
  if(tab==='trip'){
    if(!VENUES) loadVenues();
    // 只認「載的時候是誰」：同一個分頁換了帳號，手上那份是上一個人的
    if(!plansReady()) loadPlans();
    if(!SHARED) loadShared();
    return;
  }
  if(tab==='board'){ loadBoard(); return; }        // 它自己有快取，每次切過去都問沒關係
  if(TAB_LOADED.has(tab)) return;
  if(tab==='mine'){
    if(!me) return;
    TAB_LOADED.add(tab);
    loadMyTab();
    return;
  }
  /* 投稿表單打店名時會即時比對「是不是已經有人投過同一家」，用的是
     PENDING_PREVIEW——那份本來跟著開場一起載，現在改成切到「新增」才載。 */
  if(tab==='submit'){
    if(!me || PENDING_PREVIEW.length) return;
    loadPendingPreview();
  }
  if(tab==='admin'){
    if(!myProfile?.is_admin) return;
    TAB_LOADED.add(tab);
    /* 只載「一進來就看得到」的那幾塊。收起來的（已核可、已退回、使用回報、
       設定、顯示開關、合併重複、咖啡與站外連結、問卷）等它被打開才載，
       見 PANEL_LOADER／fillPanel。 */
    loadPending(); loadPendingEdits();
    loadFeedbackList(); loadAdminCommentList(); loadReviewInsights();
    // 開著的那幾塊（使用者可能自己把預設收起來的打開過）這裡補一次
    Object.keys(PANEL_LOADER).forEach(id=>{
      if(!document.getElementById(id)?.classList.contains('collapsed')) fillPanel(id);
    });
  }
}
$$('.tab').forEach(t=>t.onclick=()=>{
  // 「打開我的分頁幾秒就算看過更新」原本在這裡各自起一個 4 秒的計時器，起了就收不回來
  // ——人早就切到別的分頁了還是會被標成看過。現在統一由 armUpdatesSeen()／
  // disarmUpdatesSeen() 管（上面「什麼叫看過更新」那一段），切走就收掉。
  const already = t.dataset.tab===ACTIVE_TAB;
  /* v163 只在 showSection() 裡記換頁，可是**點分頁列走的是這一條**，不經過它——
     所以只記到「從別的按鈕跳過去」的那幾次，「排行程 3 人點進來」少算了一大截。 */
  if(!already) logEvent('tab_open',{tab:t.dataset.tab});
  $$('.tab').forEach(x=>x.setAttribute('aria-selected', x===t));
  ['browse','board','trip','submit','mine','admin'].forEach(n=>
    $('#tab-'+n).classList.toggle('hidden', n!==t.dataset.tab));
  ensureTabData(t.dataset.tab);
  // 點的是目前已經在看的那個分頁（點兩下）就滑回最上方，方便滑很長的清單時快速歸零。
  if(already) window.scrollTo({top:0, behavior:'smooth'});
  ACTIVE_TAB=t.dataset.tab;
});

$('#venueCounty').onchange=()=>{ VENUE_OPEN=null; renderVenues(); paintVenuesMap(); };
/* ---- 推薦一個地點（celine：「這個區塊也要能投稿」）-------------------

   v152 是借「功能建議」那張表單送的，當時的理由是「投稿一個地點要的是座標，
   不是表單填得出來的東西」。那個理由還是對的——但它推出的結論錯了：
   座標填不出來，**不代表這件事不能投稿**，只代表投稿收到的是名字、
   座標要由管理員去對熱點清單。

   所以 v153 給它自己的一張表（venue_suggestions）：
     · 送出的人在「我送出過的」看得到自己送了什麼、後來怎麼了
     · 管理員在「審核」有一個真正的佇列，不用在一堆功能建議裡翻
     · 一天 5 個的上限擋在資料庫的 trigger，不是前端 */
/* v160：同一張視窗兩種用法。沒帶參數＝推薦一個新地點（照舊）；帶一個商圈＝
   建議修改那一個——名字、縣市先填好，「裡面有哪幾家」變成「少了哪幾家」。 */
let VS_EDIT=null;
function openVenueSuggest(venue){
  VS_EDIT = (venue && venue.id) ? venue : null;
  if(!LIVE){ showToast(offlineMsg('推薦地點')); return; }
  if(!me){ showToast('推薦地點要先登入，右上角可以用 Google 登入'); return; }
  const sel=$('#vsCounty');
  if(sel && sel.options.length<=1)
    sel.innerHTML='<option value="">不確定／跨縣市</option>'
      +COUNTIES.filter(c=>c!=='全台').map(c=>`<option>${esc(c)}</option>`).join('');
  $('#vsName').value=VS_EDIT?VS_EDIT.name:''; $('#vsNote').value=''; $('#vsMsg').innerHTML='';
  $('#vsTitle').textContent = VS_EDIT ? `建議修改「${VS_EDIT.name}」` : '推薦一個地點';
  $('#vsSub').textContent = VS_EDIT
    ? '名字不對就直接改上面那一格；少了哪幾家就勾起來；其他的寫在最下面。'
    : '哪裡一趟就能用到好幾家生日優惠？取個名字、指出在哪裡，送出就會出現在這一頁。';
  VS_LOC=null; $('#vsPlaceQ').value=''; $('#vsPlaceHits').innerHTML=''; $('#vsPlaceMsg').textContent='';
  $('#vsLocField').classList.toggle('hidden', !!VS_EDIT);
  $('#vsNote').placeholder = VS_EDIT
    ? '哪裡不對？例如：範圍太大、這家已經撤櫃了'
    : '站上找不到的店寫在這裡（不填也可以）';
  VS_PICKER=mountOfferPicker($('#vsPicker'), {
    // 建議修改的時候，已經算在裡面的那幾家不用再列
    exclude: VS_EDIT ? [...(VENUE_PAIRS?.get(VS_EDIT.id)||[])] : [],
    emptyLabel: VS_EDIT ? '少了哪幾家？打字搜尋、勾起來。沒少就不用勾。'
                        : '打字搜尋站上已經有的優惠，勾起來就好。一家都不勾也可以送出。'});
  // 正在看哪個縣市就先選哪個，多數人就是在幫自己看的那一區補
  if(sel) sel.value = VS_EDIT ? (VS_EDIT.county||'') : ($('#venueCounty')?.value||'');
  $('#dlgVenueSuggest').showModal(); pushDlgHistory();
  $('#vsName').focus();
  logEvent('venue_suggest',{edit:VS_EDIT?1:0});
}
let VS_PICKER=null;
/* v204 推薦地點的位置：{lat,lng,label}。查法跟「附近」的換地點一樣（Nominatim，只在按下去時查一次）。 */
let VS_LOC=null, VS_PLACE_SEQ=0;
function vsSetLoc(lat, lng, label){
  VS_LOC={lat, lng, label};
  $('#vsPlaceHits').innerHTML='';
  $('#vsPlaceMsg').textContent=`📍 選好了：${label}`;
}
async function vsSearchPlace(){
  const q=String($('#vsPlaceQ').value||'').trim() || String($('#vsName').value||'').trim();
  $('#vsPlaceHits').innerHTML='';
  if(!q){ $('#vsPlaceMsg').textContent='輸入地名再按「查這裡」。'; return; }
  const seq=++VS_PLACE_SEQ;
  $('#vsPlaceMsg').textContent='查詢中…';
  let list=[];
  try{
    const res=await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=5&accept-language=zh-TW'
      +'&countrycodes=tw&q='+encodeURIComponent(q),{headers:{'Accept':'application/json'}});
    if(!res.ok) throw new Error('HTTP '+res.status);
    list=await res.json();
  }catch(e){
    if(seq!==VS_PLACE_SEQ) return;
    $('#vsPlaceMsg').textContent='查不到地點（網路或服務暫時有問題），可以改用「用我現在的位置」。';
    return;
  }
  if(seq!==VS_PLACE_SEQ) return;
  if(!list.length){ $('#vsPlaceMsg').textContent=`找不到「${q}」，換個說法試試（例如加上縣市）。`; return; }
  const pick=p=>vsSetLoc(Number(p.lat), Number(p.lon), String(p.display_name||'').split(',')[0].trim()||q);
  if(list.length===1){ pick(list[0]); return; }
  $('#vsPlaceMsg').textContent='找到幾個地方，選一個：';
  $('#vsPlaceHits').innerHTML=list.map((p,i)=>
    `<button type="button" class="merge-hit near-place-hit" data-i="${i}">${esc(String(p.display_name||'').split(',')[0])}
      <small>${esc(p.display_name||'')}</small></button>`).join('');
  $$('#vsPlaceHits .near-place-hit').forEach(b=>b.onclick=()=>pick(list[Number(b.dataset.i)]));
}
$('#btnVsPlace').onclick=vsSearchPlace;
$('#vsPlaceQ').addEventListener('keydown', e=>{ if(e.key==='Enter'){ e.preventDefault(); vsSearchPlace(); } });
$('#btnVsHere').onclick=()=>{
  if(!navigator.geolocation){ $('#vsPlaceMsg').textContent='這個瀏覽器拿不到位置，改用上面查地名。'; return; }
  $('#vsPlaceMsg').textContent='找你的位置中…';
  navigator.geolocation.getCurrentPosition(
    pos=>vsSetLoc(pos.coords.latitude, pos.coords.longitude, '你現在的位置'),
    ()=>{ $('#vsPlaceMsg').textContent='拿不到你的位置，改用上面查地名。'; },
    {timeout:10000, maximumAge:60000});
};
$('#btnVenueSuggest').onclick=()=>openVenueSuggest();
$('#btnVsCancel').onclick=()=>$('#dlgVenueSuggest').close();
$('#btnVsSend').onclick=async()=>{
  const name=$('#vsName').value.trim();
  /* 勾的寫成品牌名、站上找不到的接在後面。存進原本那一格 note（≤300 字），
     不另外開欄位：管理員要的是「看得懂是哪幾家」，對座標用的是熱點清單，
     用不到優惠的 id——多一欄就多一支 SQL 要你跑。 */
  const brands=(VS_PICKER?VS_PICKER.offers():[]).map(o=>o.brand);
  const extra=$('#vsNote').value.trim();
  const note=[brands.join('、'), extra].filter(Boolean).join('；');
  const box=$('#vsMsg');
  if(name.length<2){ box.innerHTML='<div class="note alert">地點名稱至少要兩個字。</div>'; return; }
  if(!VS_EDIT && !VS_LOC){ box.innerHTML='<div class="note alert">先指出在哪裡：查地名，或用你現在的位置。</div>'; return; }
  const btn=$('#btnVsSend'); btn.disabled=true; btn.textContent='送出中…';
  /* v204：新地點直接上架（submit_venue）。那支 SQL 還沒跑的話退回原本的「送給管理員」，座標寫進備註。 */
  if(!VS_EDIT){
    let r;
    try{ r=await sb.rpc('submit_venue',{p_name:name.slice(0,40), p_county:$('#vsCounty').value||null,
      p_lat:VS_LOC.lat, p_lng:VS_LOC.lng, p_note:note?note.slice(0,250):null}); }
    catch(e){ r={data:null, error:{message:'submit_venue unavailable: '+(e&&e.message||e)}}; }
    if(!r.error && r.data && r.data.result){
      btn.disabled=false; btn.textContent='送出';
      const d=r.data;
      box.innerHTML='<div class="note">'+(d.result==='published'
        ? `上架了！「${esc(d.name)}」現在就在這一頁，裡面算到 ${Number(d.offers)||0} 家。謝謝你！`
        : d.result==='exists'
        ? `這裡已經有「${esc(d.name)}」了，就在這一頁，不用再建一個。謝謝你！`
        : '收到了！這附近站上的店還不多，我們看過之後再上架。')+'</div>';
      logEvent('venue_submit',{result:d.result});
      $('#vsName').value=''; $('#vsNote').value=''; VS_PICKER=null; VS_LOC=null;
      loadMyVenueSuggestions();
      if(d.result!=='pending'){ VENUES=null; forgetVenuePairs(); if(d.venue_id) VENUE_OPEN=Number(d.venue_id); loadVenues(); }
      setTimeout(()=>$('#dlgVenueSuggest').close(), 1800);
      return;
    }
    const missingFn=r.error && /submit_venue|function|does not exist|schema cache/i.test(r.error.message||'');
    if(r.error && !missingFn){
      btn.disabled=false; btn.textContent='送出';
      box.innerHTML='<div class="note alert">'+esc(zhErr(r.error))+'</div>';
      return;
    }
  }
  const locNote=(!VS_EDIT && VS_LOC) ? `位置 ${VS_LOC.lat.toFixed(5)},${VS_LOC.lng.toFixed(5)}` : '';
  const fullNote=[note, locNote].filter(Boolean).join('；');
  const row={ name: name.slice(0,40), county: $('#vsCounty').value||null,
    note: fullNote ? fullNote.slice(0,300) : null, user_id: me.id };
  // 只有「建議修改」才帶這一欄：v160 還沒跑的資料庫沒有它，推薦新地點不該因此送不出去
  if(VS_EDIT) row.venue_id=VS_EDIT.id;
  const {error}=await sb.from('venue_suggestions').insert(row);
  btn.disabled=false; btn.textContent='送出';
  if(error){
    /* 表還沒建起來：只講「還沒開放」。這張表單所有人都打得開，v153 第一版在這裡
       寫了「管理員要先跑 schema_v153…」——就是 celine 說「其他人不該看到」的那種字。
       其他錯誤照抄：一天 5 個的上限是 trigger 丟出來的，訊息本身就是中文。 */
    const missing=/venue_suggestions|venue_id|does not exist|schema cache/i.test(error.message||'');
    box.innerHTML='<div class="note alert">'
      +(missing?'這個功能還沒開放，晚點再試試看。'
               :esc(zhErr(error)))+'</div>';
    return;
  }
  box.innerHTML='<div class="note">收到了，謝謝！我們會去對座標，確認之後就會出現在這一頁。</div>';
  $('#vsName').value=''; $('#vsNote').value='';
  VS_PICKER=null;
  loadMyVenueSuggestions();
  setTimeout(()=>$('#dlgVenueSuggest').close(), 1200);
};
$('#btnBulkAll').onclick=()=>{ if(!BULK) return; BULK.ids.forEach(id=>BULK.picks.add(id)); renderBulkAdd(); };
$('#btnBulkNone').onclick=()=>{ if(!BULK) return; BULK.picks.clear(); renderBulkAdd(); };
$('#btnBulkAdd').onclick=doBulkAdd;
$('#btnBuSee').onclick=()=>{
  $('#dlgBadgeUnlock').close();
  $('.tab[data-tab="mine"]')?.click();
  const p=$('#badgesPanel');
  // 「我的」的 panel 可以摺疊，之前收起來的話要先打開，不然跳過去什麼都看不到
  if(p?.classList.contains('collapsed')) p.querySelector('h2')?.click();
  p?.scrollIntoView({behavior:'smooth',block:'start'});
};
$('#btnGoSubmitList').onclick=()=>goSubmit('list_bottom');
$('#btnFabSubmit').onclick=()=>goSubmit('fab');
paintFabSubmit();            // 開場就在「優惠」那一頁，showSection 還沒被叫過
$('#btnGoSubmitMine').onclick=()=>goSubmit('mine');
// 從哪裡進來就回哪裡（預設回優惠清單）
let SUBMIT_FROM='browse';
$('#btnSubmitBack').onclick=()=>showSection(SUBMIT_FROM);

/* ---- 回到最上方按鈕：往下滑超過一個畫面高度才出現 ---- */
const btnToTop=$('#btnToTop');
window.addEventListener('scroll', ()=>{
  btnToTop.classList.toggle('show', window.scrollY>window.innerHeight*0.6);
}, {passive:true});
btnToTop.onclick=()=>window.scrollTo({top:0, behavior:'smooth'});

/* ===================================================================== */
function buildControls(){
  buildHoursControls();
  const bm=$('#bmonth'), bd=$('#bday');
  if(!bm.dataset.done){
    for(let m=1;m<=12;m++) bm.add(new Option(m+' 月',m));
    for(let d=1;d<=31;d++) bd.add(new Option(d+' 日',d));
    bm.dataset.done=1;
  }
  const am=$('#altMonth'), ad=$('#altDay');
  if(am && !am.dataset.done){
    for(let m=1;m<=12;m++) am.add(new Option(m+' 月',m));
    for(let d=1;d<=31;d++) ad.add(new Option(d+' 日',d));
    am.dataset.done=1;
  }
  // 多選 chip 群組：點個別選項可複選（例如同時選「當月」+「當週」），
  // 點「全部」清空選取；一個都沒選時視同「全部」，chip 上會顯示「全部」被按下。
  const mkMulti=(box,items,activeSet,cls='')=>{
    box.innerHTML='';
    const paint=()=>box.querySelectorAll('.chip').forEach(x=>{
      const v=x.dataset.v;
      x.setAttribute('aria-pressed', v===''?activeSet.size===0:activeSet.has(v));
    });
    items.forEach(([label,val])=>{
      const b=document.createElement('button');
      b.className='chip '+cls; b.dataset.v=val; b.textContent=label;
      b.onclick=()=>{
        if(val===''){ activeSet.clear(); }
        else{ activeSet.has(val)?activeSet.delete(val):activeSet.add(val); }
        paint(); render();
      };
      box.appendChild(b);
    });
    paint();
  };
  const cnt=(f,v)=>OFFERS.filter(o=>o[f]===v).length;
  const spendN=b=>OFFERS.filter(o=>{ const x=spendOf(o); return x && spendBucket(x.avg)===b; }).length;
  const spendAny=OFFERS.some(o=>spendOf(o));
  $('#spendRow')?.classList.toggle('hidden', !spendAny);
  if(spendAny) mkMulti($('#spendChips'),
    [['不限','']].concat(SPEND_BUCKETS.filter(spendN).map(b=>[`${b}（${spendN(b)}）`,b])),
    activeSpend);
  mkMulti($('#timingChips'),
    [['全部期間','']].concat(TIMINGS.filter(t=>cnt('timing',t)).map(t=>[`${t}（${cnt('timing',t)}）`,t])),
    activeTiming);
  mkMulti($('#freeChips'),
    [['全部',''],[`免費・無低消（${cnt('freeTier','free_no_min')}）`,'free_no_min'],
     [`免費・需消費（${cnt('freeTier','free_min')}）`,'free_min'],
     [`買一送一（${cnt('freeTier','bogo')}）`,'bogo'],
     [`折扣（${cnt('freeTier','discount')}）`,'discount']],
    activeFree, 'g');
  // 類別照 CATEGORIES 的順序排（火鍋、燒肉才會相鄰），資料裡出現但不在清單上的
  // （例如 v77 還沒跑的「火鍋燒肉」、或以前留下來的舊值）排在後面，不會消失。
  const catsInData=[...new Set(OFFERS.map(o=>o.category))];
  const catOrder=CATEGORIES.filter(c=>catsInData.includes(c))
    .concat(catsInData.filter(c=>c && !CATEGORIES.includes(c)));
  mkMulti($('#cats'),
    [['全部類別','']].concat(catOrder.map(c=>[`${c}（${cnt('category',c)}）`,c])),
    activeCat);
  mkMulti($('#catsEx'), [['都看','']].concat(catOrder.map(c=>[c,c])), activeCatEx);
  // 地區固定列出全部 22 個縣市（不像上面幾組只列「目前資料裡有出現的」），
  // 這樣「全台」的比對邏輯才不會因為某個縣市剛好目前沒有優惠資料就選不到；
  // 另外加一個「未輸入」給還沒填地區的優惠用。
  const regionCount=r=>OFFERS.filter(o=>o.regions.includes('全台')||o.regions.includes(r)).length;
  const noRegionCount=OFFERS.filter(o=>!o.regions.length).length;
  mkMulti($('#regionChips'),
    [['全部地區','']]
      .concat(COUNTIES.filter(r=>r!=='全台').map(r=>[`${r}（${regionCount(r)}）`,r]))
      .concat(noRegionCount?[[`未輸入（${noRegionCount}）`,'__none__']]:[]),
    activeRegion);
  mkMulti($('#memChips'),
    [['不限會員','']].concat(Object.entries(MEM_LABEL).filter(([k])=>cnt('membershipType',k)).map(([k,v])=>[`${v}（${cnt('membershipType',k)}）`,k])),
    activeMemType);

  const fill=(sel,ents)=>{ if(sel.length) return; ents.forEach(([k,v])=>sel.add(new Option(v,k))); };
  fill($('#fCategory'),CATEGORIES.map(c=>[c,c]));
  fill($('#fTiming'),TIMINGS.map(t=>[t,t]));
  fill($('#fMemType'),Object.entries(MEM_LABEL));
  fill($('#fFreeTier'),Object.entries(FREE_LABEL));
  if(!$('#sourcesList').children.length) addSourceRow('',3);
  const fr=$('#fRegions');
  if(!fr.children.length) COUNTIES.forEach(r=>{
    const b=document.createElement('button'); b.type='button'; b.className='chip';
    b.textContent=r; b.dataset.r=r; b.setAttribute('aria-pressed','false');
    b.onclick=()=>b.setAttribute('aria-pressed', b.getAttribute('aria-pressed')!=='true');
    fr.appendChild(b);
  });
}

/* ===================================================================== */
const daysOf=o=>o.advanceDays==null?999:o.advanceDays;
const trustOf=o=>o.bestSource?o.bestSource.tier:9;
const dUntil=i=>i?Math.round((new Date(i+'T00:00:00')-TODAY)/864e5):null;
const dSince=i=>i?Math.round((TODAY-new Date(i+'T00:00:00'))/864e5):null;
/* exact=true 時不把「全台」算進來——見 #fExactRegion 那顆勾選框的註解 */
/* 沒有選任何縣市的時候「不含全台」沒有意義，所以那顆勾選框跟著縣市一起出現／收起。
   收起來的時候順便取消勾選，不然下次再選縣市會莫名其妙少一堆東西。 */
function syncExactRegionToggle(){
  const wrap=$('#fExactRegionWrap');
  if(!wrap) return;
  const on=[...activeRegion].some(r=>r!=='__none__');
  wrap.classList.toggle('hidden', !on);
  if(!on && $('#fExactRegion').checked) $('#fExactRegion').checked=false;
}
const matchRegion=(o,r,exact)=>!r?true
  :(!o.regions.length?false
    :(o.regions.includes(r) || (!exact && o.regions.includes('全台'))));

function advText(o){
  if(o.advanceDays==null) return '提前期限未明訂，建議提早一個月準備';
  if(o.advanceDays===0)   return '領券當下即可使用';
  return `需提前 ${o.advanceDays} 天完成註冊或預約`;
}
function expText(o){
  if(o.validityType==='rolling') return null;
  if(o.validUntil==null) return '限期活動，起訖日未公布';
  const l=dUntil(o.validUntil);
  const r=(o.validFrom?o.validFrom+' – ':'至 ')+o.validUntil;
  if(l<0) return `已結束（${r}）`;
  if(l<=14) return `剩 ${l} 天　${r}`;
  return `檔期 ${r}`;
}
function pulseText(o){
  if(!o.reportCount) return null;
  const a=dSince(o.lastUsedOn);
  const w=a===0?'今天':a===1?'昨天':`${a} 天前`;
  return `最近有人用：${w}　成功率 ${o.successRate??'—'}%（${o.reportCount} 次）`;
}

/* ---- 附近有優惠的店（feature/geo，整個做完才上線）----
   使用者回饋：Z（9/9）「離自己最近的分店，人在北車就從北車方圓距離由近到遠」、
   王（9/6）「地圖功能，人在 101 裡面有哪些店有優惠」、Cindy（9/13）「篩選加地理距離」。
   分店座標來自 Google Places（fetch_stores.py → offer_stores，見 schema_v58）。
   距離在資料庫算（nearest_offer_stores），前端只拿「每筆優惠最近的一家」回來排序／
   篩選，不把全台幾千家分店都下載到手機上。
   位置來源兩種：瀏覽器定位，或在地圖上點一下——定位被拒絕，或人不在那裡但想先查
   「北車附近」都用得到。座標只放在記憶體裡當 RPC 參數，不寫 localStorage、不寫資料庫；
   只有「距離範圍」會記住。
   地圖用 Leaflet＋OpenStreetMap 圖磚，點了「地圖」才動態載入，沒用到的人不用多下載。 ---- */
const NEAR_DEFAULT_CENTER={lat:25.0478, lng:121.5170};   // 台北車站：定位失敗時地圖先開在這
/* ---- 地圖圖磚 ----
   OpenStreetMap 官方圖磚的使用政策明文寫「不適合流量大的應用」，所以預設改用
   CARTO 的 Voyager 底圖 CDN：一樣是 OSM 的資料、不用金鑰、專門做給網站/App 用，
   標示出處就可以。（celine：圖磚改成可以承受大流量的。）

   之後流量再大、或想要有 SLA 的服務（MapTiler、Stadia…），在 config.js 加：
     window.MAP_TILES = { url:'https://…/{z}/{x}/{y}.png', attribution:'…', maxZoom:20 };
   只用 MapTiler 的話填 window.MAPTILER_KEY = '你的金鑰' 就好，網址會自動組。
   兩個都沒設就用下面的預設值。 ---- */
/* celine 回報「Google 地圖不見了」，截圖上整張底圖印滿
   「API KEY REQUIRED · carto.com/basemaps/apikey」——CARTO 的免金鑰 CDN 開始改成
   只回浮水印圖磚了。換回 OpenStreetMap 官方圖磚：免金鑰、只要標出處，
   資料本來就是同一份（CARTO 的底圖也是 OSM 資料）。
   流量再大的話就在 config.js 填 window.MAPTILER_KEY（見下面 mapTileConfig）。 */
const MAP_TILE_DEFAULT={
  url:'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> 貢獻者',
  maxZoom:19, subdomains:''
};
function mapTileConfig(){
  const c=window.MAP_TILES;
  if(c && c.url) return {...MAP_TILE_DEFAULT, ...c};
  const k=window.MAPTILER_KEY;
  if(k) return {
    url:`https://api.maptiler.com/maps/streets-v2/{z}/{x}/{y}.png?key=${encodeURIComponent(k)}`,
    attribution:'&copy; <a href="https://www.maptiler.com/copyright/" target="_blank" rel="noopener">MapTiler</a>'
      +' &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
    maxZoom:20, subdomains:''
  };
  return MAP_TILE_DEFAULT;
}
const NEAR={active:false, lat:null, lng:null, label:'', km:3, byOffer:null, loading:false,
  reqSeq:0, sortTouched:false, wishOnly:false, usedOnly:false, pickSeq:0, followLogged:false};
try{ const k=Number(localStorage.getItem('sxr_near_km')); if([1,3,5,10,30].includes(k)) NEAR.km=k; }catch{}
let NEAR_MAP=null, NEAR_MAP_CENTER=null, NEAR_MAP_CIRCLE=null, NEAR_MAP_PINS=null, NEAR_PIN_TIMER=null;
/* 地圖上「有優惠的分店」那顆點。附近的地圖跟商圈的地圖（v159）共用，兩邊才不會
   一個橘一個紅、使用者以為是兩種東西。Leaflet 的顏色要寫死成色碼：它畫的是 SVG
   屬性，吃不到 CSS 變數。 */
const PIN_STYLE={wished:{color:'#7c2d12', fill:'#f59e0b', r:10}, normal:{color:'#c2410c', fill:'#fb923c', r:8},
  /* v163 你回報過用過了的：綠色，跟「還沒用」的橘色分得開 */
  used:{color:'#14532d', fill:'#22c55e', r:9}};
/* 現在打開的是哪一家的資訊。paintNearPins() 會把整個圖層清掉重畫，popup 當然
   跟著不見——重畫完照這個 key 把它開回來，使用者才不會「看到一半就沒了」。 */
let NEAR_POPUP_KEY='';
let NEAR_PIN_KEY='';   // 上一次查分店的畫面範圍，範圍沒變就不重查
/* v185：上一次實際抓的範圍（比畫面大一圈）。畫面還在這個範圍裡面（拖一點點、放大）就不重查，
   直接用手上的分店重畫。被 1000 家上限截斷的那一次（full=false）不算數，照舊每次查。 */
let NEAR_PIN_BOX=null;
const NEAR_PIN_PAD=0.35, NEAR_PIN_LIMIT=1000;
let NEAR_PIN_ROWS=[];  // 上一次查回來的分店，切「只看收藏」時直接重畫，不用再查一次

function fmtDistance(m){
  if(m==null) return '';
  return m<1000 ? `${Math.max(10,Math.round(m/10)*10)} 公尺` : `${(m/1000).toFixed(m<10000?1:0)} 公里`;
}
function mapsLink(st){
  // v210：靜態分店檔沒有 place_id（拿掉之後檔案小一半），改用分店名稱找（名稱本來就帶分店，例如「麥當勞-豐原和平餐廳」）
  if(!st.place_id && st.name)
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(st.name)}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(st.lat+','+st.lng)}`
    +(st.place_id?`&query_place_id=${encodeURIComponent(st.place_id)}`:'');
}
function renderNearBar(){
  const btn=$('#btnNear');
  btn.setAttribute('aria-pressed', String(NEAR.active));
  btn.classList.toggle('active', NEAR.active);
  $('#nearBar').classList.toggle('hidden', !NEAR.active);
  // 「只看收藏」的按鈕狀態在關掉附近模式時也要跟著收掉（下面就 return 了）
  const wb=$('#btnNearWish');
  if(wb){
    wb.setAttribute('aria-pressed', String(NEAR.active && NEAR.wishOnly));
    wb.classList.toggle('active', NEAR.active && NEAR.wishOnly);
  }
  const ub=$('#btnNearUsed');
  if(ub){
    ub.setAttribute('aria-pressed', String(NEAR.active && NEAR.usedOnly));
    ub.classList.toggle('active', NEAR.active && NEAR.usedOnly);
    // 沒登入、或一筆都沒回報過：這顆按下去只會是空的
    ub.classList.toggle('hidden', !me || !MY_USED_OFFER_IDS.size);
  }
  renderNearSaved();
  if(!NEAR.active) return;
  $('#nearKm').value=String(NEAR.km);
  // 只看收藏時要數「收藏的有幾筆」，不是全部幾筆——不然數字跟列表對不起來
  const ids=NEAR.byOffer?[...NEAR.byOffer.keys()]:[];
  const n=NEAR.wishOnly ? ids.filter(id=>WISH.has(id)).length
        : NEAR.usedOnly ? ids.filter(id=>MY_USED_OFFER_IDS.has(id)).length : ids.length;
  const what=NEAR.wishOnly?'收藏的優惠有分店':NEAR.usedOnly?'筆你用過的優惠有分店':'筆優惠有分店';
  $('#nearStatus').innerHTML = NEAR.loading ? '找附近的分店中…'
    : NEAR.lat==null ? '還沒有位置——允許定位，或打開地圖點一下你要查的地方。'
    : `📍 <b>${esc(NEAR.label)}</b>附近 ${NEAR.km} 公里內，有 ${n} ${what}`
      + (NEAR.wishOnly && !n && WISH.size ? '（附近沒有你收藏的店，可以把距離調遠一點）' : '')
      + (NEAR.wishOnly && !WISH.size ? '——待辦清單還是空的，在優惠卡片右上角按一下書籤就會收藏起來。' : '');
}
/* ---- v199 常用地點（楊晴）----
   「輸入過一次，按收藏的話，到時候就可以直接用選單選」。
   - 存在這台裝置的 localStorage（sxr_near_places），不上傳——住址是很私人的東西，
     而且這只是「少打一次字」的方便，不值得為它開一張資料表、也不值得多一次請求。
   - 任何查詢位置都能存：換地點查到的、拖地圖停下來的、自己的定位（「家」「公司」最常是這種）。
   - 一排小膠囊放在工具列下面，打開「附近」就點得到，不用再按「換地點」。
     定位還在跑的時候點了常用地點，定位回來也不會把它蓋掉（setNearCenter 會推進 pickSeq）。
   - 最多 8 個；已經在某個常用地點 50 公尺內就不再出現「存這裡」，那顆膠囊會亮起來。 */
const NEAR_SAVED_KEY='sxr_near_places', NEAR_SAVED_MAX=8;
let NEAR_SAVE_OPEN=false;   // 「取名字」那個小輸入框開著沒
function nearSavedList(){
  try{
    const a=JSON.parse(localStorage.getItem(NEAR_SAVED_KEY)||'[]');
    return Array.isArray(a) ? a.filter(p=>p && p.name && isFinite(p.lat) && isFinite(p.lng)).slice(0, NEAR_SAVED_MAX) : [];
  }catch{ return []; }
}
function nearSavedWrite(list){
  try{ localStorage.setItem(NEAR_SAVED_KEY, JSON.stringify(list)); return true; }catch{ return false; }
}
function nearSavedAt(list){
  if(NEAR.lat==null) return -1;
  return list.findIndex(p=>Math.abs(p.lat-NEAR.lat)<0.00045 && Math.abs(p.lng-NEAR.lng)<0.0005);
}
function renderNearSaved(){
  const box=$('#nearSaved'); if(!box) return;
  const list=nearSavedList();
  const here=nearSavedAt(list);
  const canSave=NEAR.lat!=null && here<0 && (NEAR_SAVE_OPEN || !NEAR.loading);
  if(!NEAR.active || (!list.length && !canSave)){ box.classList.add('hidden'); box.innerHTML=''; NEAR_SAVE_OPEN=false; return; }
  // 正在打名字的時候，狀態列可能因為清單重查而重畫——那時候不要把輸入框洗掉（打到一半的字、游標都會不見）
  if(NEAR_SAVE_OPEN && canSave && $('#nearSaveName')) return;
  box.classList.remove('hidden');
  // 自己的定位、拖地圖得到的位置沒有真的名字，輸入框就不預填，提示「家、公司」
  const guess=/^(你目前的位置|地圖中間)$/.test(NEAR.label||'') ? '' : (NEAR.label||'');
  box.innerHTML=`<span class="near-saved-k">常用地點</span>`
    + list.map((p,i)=>`<span class="near-saved-chip${i===here?' on':''}">`
        + `<button type="button" class="near-saved-go" data-i="${i}" title="改查「${esc(p.name)}」附近"`
        + `${i===here?' aria-current="true"':''}>${esc(p.name)}</button>`
        + `<button type="button" class="near-saved-del" data-i="${i}" aria-label="刪掉常用地點「${esc(p.name)}」">✕</button></span>`).join('')
    + (!canSave ? ''
      : NEAR_SAVE_OPEN
        ? `<span class="near-saved-form"><input type="text" id="nearSaveName" maxlength="20" value="${esc(guess)}"
             placeholder="例如：家、公司" aria-label="幫這個地點取個名字">
             <button type="button" class="btn sm primary" id="btnNearSaveOk">存</button>
             <button type="button" class="btn sm plain" id="btnNearSaveCancel">取消</button></span>`
        : `<button type="button" class="btn sm plain" id="btnNearSave"
             title="把現在查的這個位置存起來，下次一點就換過來">☆ 存這裡</button>`);
  box.querySelectorAll('.near-saved-go').forEach(b=>b.onclick=()=>{
    const p=nearSavedList()[Number(b.dataset.i)]; if(!p) return;
    NEAR_SAVE_OPEN=false;
    setNearCenter(p.lat, p.lng, p.name);
    if(NEAR_MAP) NEAR_MAP.setView([p.lat,p.lng], Math.max(NEAR_MAP.getZoom()||14, 14));
    logEvent('near_saved_go', {});
  });
  box.querySelectorAll('.near-saved-del').forEach(b=>b.onclick=()=>{
    const l=nearSavedList(); l.splice(Number(b.dataset.i),1);
    nearSavedWrite(l); renderNearSaved();
  });
  const open=$('#btnNearSave');
  if(open) open.onclick=()=>{
    if(nearSavedList().length>=NEAR_SAVED_MAX){
      alert(`常用地點最多存 ${NEAR_SAVED_MAX} 個，先按某一個旁邊的 ✕ 刪掉再存。`); return;
    }
    NEAR_SAVE_OPEN=true; renderNearSaved();
    const inp=$('#nearSaveName'); if(inp){ inp.focus(); inp.select(); }
  };
  const ok=$('#btnNearSaveOk');
  if(ok){
    const save=()=>{
      if(NEAR.lat==null) return;
      const name=String($('#nearSaveName')?.value||'').trim().slice(0,20) || NEAR.label || '常用地點';
      const l=nearSavedList();
      if(l.length>=NEAR_SAVED_MAX) return;
      l.push({name, lat:Math.round(NEAR.lat*1e5)/1e5, lng:Math.round(NEAR.lng*1e5)/1e5});
      if(!nearSavedWrite(l)){ alert('這個瀏覽器不讓網站存資料（可能是無痕模式），常用地點存不起來。'); return; }
      NEAR_SAVE_OPEN=false;
      NEAR.label=name;          // 狀態列直接寫「家附近…」
      renderNearBar();
      logEvent('near_saved_add', {n:l.length});
    };
    ok.onclick=save;
    $('#nearSaveName').onkeydown=e=>{
      if(e.key==='Enter'){ e.preventDefault(); save(); }
      else if(e.key==='Escape'){ NEAR_SAVE_OPEN=false; renderNearSaved(); }
    };
    $('#btnNearSaveCancel').onclick=()=>{ NEAR_SAVE_OPEN=false; renderNearSaved(); };
  }
}
/* v180 襪子：「無法定位」。原本只說「沒有定位權限」，沒說要去哪裡開。
   在 LINE／IG／Threads／FB 裡面開的網頁（in-app 瀏覽器）很多根本不給定位，最常見。 */
function geoFailText(err){
  const ua=navigator.userAgent||'';
  if(/\bLine\/|FBAN|FBAV|Instagram|Barcelona|Threads|MicroMessenger/i.test(ua))
    return '在 LINE／IG／Threads／FB 裡面打開的網頁常常拿不到定位——按右上角「⋯」選「用瀏覽器開啟」再試一次。';
  if(err && err.code===1) return /iPhone|iPad|iPod/.test(ua)
    ? '沒有定位權限：到「設定 → 隱私權與安全性 → 定位服務」打開，往下找 Safari 網站（或你用的瀏覽器）選「使用 App 期間」，再回來重新整理。'
    : '沒有定位權限：按網址列左邊的鎖頭（或設定圖示）→「權限」→ 打開「位置」，再重新整理。手機本身的定位也要開著。';
  if(err && err.code===3) return '找位置找太久了（室內或訊號不好常常這樣），可以再按一次「附近」。';
  return '這次抓不到你的位置（手機的定位可能關著）。';
}
function startNear(){
  if(!LIVE){ alert(offlineMsg('查不到分店位置')); return; }
  NEAR.active=true;
  // celine：「地圖預設開啟」——開了「附近」就直接把地圖打開，不用再按一次「地圖」。
  // 抓得到定位就把中心點移過去，抓不到也已經開著，可以直接點你要查的地方。
  openNearMap();
  if(!navigator.geolocation){ renderNearBar(); $('#nearStatus').textContent='這個瀏覽器不能定位——在下面地圖上點一下你要查的地方就可以。'; return; }
  NEAR.loading=true; renderNearBar();
  const pick0=NEAR.pickSeq;
  navigator.geolocation.getCurrentPosition(
    /* 定位慢的時候人可能已經先拖地圖、清單也跟過去了——這時候定位回來不要把地圖拉走 */
    pos=>{ if(NEAR.pickSeq!==pick0){ NEAR.loading=false; renderNearBar(); return; }
      setNearCenter(pos.coords.latitude, pos.coords.longitude, '你目前的位置'); },
    err=>{
      NEAR.loading=false; renderNearBar();
      // 被拒絕／逾時都不擋功能：直接打開地圖讓人點位置
      $('#nearStatus').innerHTML=esc(geoFailText(err))
        +'<br>也可以把下面的地圖拖到你要查的地方，清單會跟著換。';
      openNearMap();
    },
    {enableHighAccuracy:false, timeout:8000, maximumAge:300000});
}
function stopNear(){
  NEAR.active=false; NEAR.byOffer=null; NEAR.lat=NEAR.lng=null; NEAR.loading=false;
  NEAR.reqSeq++; NEAR.sortTouched=false; NEAR.wishOnly=false; NEAR.usedOnly=false; NEAR.pickSeq++;
  if($('#sort').value==='distance') $('#sort').value='value';
  closeNearMap();
  $('#nearMapHint').textContent='';
  renderNearBar(); render();
}
async function setNearCenter(lat, lng, label){
  NEAR.lat=lat; NEAR.lng=lng; NEAR.label=label; NEAR.pickSeq++;
  syncNearMapCenter(true);
  await loadNear();
}
/* v187：附近的分店改成按格子跟 Worker 拿（/tile，一格 0.025 度、約 2.5 公里）。
   11/11 中午一小時，地圖拖動＋清單跟著地圖直接問了 Supabase 約 120 次（加上 OPTIONS），每個人各問各的；
   切成固定的格子之後，同一格 Cloudflare 存 6 小時（v193，原本 30 分鐘）大家共用，自己拖回看過的地方也不用再拿。
   哪一格拿不到、店多到被截斷（一格 1000 家）、或要的範圍超過 16 格（例如 5 公里以上），
   就照原本直接問資料庫——結果一樣，只是比較費。代價：剛加的分店最多晚 6 小時才出現在地圖上。 */
/* v210 celine：「怎麼這個月又爆了」「流量記得大幅降低到短時間內不會再爆掉那種」。
   Supabase 11/30 起把經過 Worker 的流量也算進 Egress；地圖的分店格子是大頭之一（每個機房各問各的，
   一天上千次），查 5 公里以上還會直接打 Supabase 現查。分店一個月才匯入一次——
   全部 1.6 萬家做成一個靜態檔 stores.json（build_stores.py 產生，跟網站一起上傳，Cloudflare 送、
   不算 Supabase 的流量），附近、商圈、行程的地圖都先用它；讀不到才退回原本的格子／直接查。
   只有打開地圖的人才會載（gzip 約 300 KB，瀏覽器會留著）。 */
let STATIC_STORES=null;   // Promise<{rows:[{store_id,offer_id,lat,lng,name}]}|null>
function staticStores(){
  if(STATIC_STORES) return STATIC_STORES;
  STATIC_STORES=(async()=>{
    try{
      const r=await fetch('stores.json');
      if(!r.ok) return null;
      const j=await r.json();
      if(!j || !Array.isArray(j.rows) || !j.rows.length) return null;
      const rows=j.rows.map(a=>({store_id:a[0], offer_id:a[1], lat:a[2], lng:a[3], name:a[4]||''}));
      return {rows, v:j.v};
    }catch{ return null; }
  })();
  STATIC_STORES.then(v=>{ if(!v) STATIC_STORES=null; });   // 失敗的不留，下次再試
  return STATIC_STORES;
}
async function storesInBoxStatic(s,w,n,e){
  const st=await staticStores();
  if(!st) return null;
  return st.rows.filter(r=>r.lat>=s && r.lat<=n && r.lng>=w && r.lng<=e);
}
const TILE_DEG=0.025, TILE_MAX=16, TILE_LIMIT=1000;
const TILE_CACHE=new Map();   // 'y_x' → Promise<分店陣列|null>
let TILE_OK=true;             // Worker 還沒更新到有 /tile 的版本（404）就這次造訪不再試
const tileIdx=v=>Math.floor(v/TILE_DEG);
function fetchTile(y,x){
  const k=`${y}_${x}`;
  if(TILE_CACHE.has(k)) return TILE_CACHE.get(k);
  const p=(async()=>{
    try{
      const r=await fetch(`${edgeApi()}/tile?y=${y}&x=${x}`);
      if(r.status===404) TILE_OK=false;
      if(!r.ok) return null;
      const j=await r.json();
      return Array.isArray(j?.data) ? j.data : null;
    }catch{ return null; }
  })();
  TILE_CACHE.set(k,p);
  p.then(v=>{ if(!v && TILE_CACHE.get(k)===p) TILE_CACHE.delete(k); });   // 失敗的不留，下次再試
  if(TILE_CACHE.size>400) TILE_CACHE.delete(TILE_CACHE.keys().next().value);
  return p;
}
async function storesFromTiles(s,w,n,e){
  // v210：先用靜態檔（不限範圍大小、不打 Supabase）
  const local=await storesInBoxStatic(s,w,n,e);
  if(local) return {rows:local, box:{s,n,w,e}};
  if(!edgeApi() || !TILE_OK) return null;
  const y0=tileIdx(s), y1=tileIdx(n), x0=tileIdx(w), x1=tileIdx(e);
  if((y1-y0+1)*(x1-x0+1)>TILE_MAX) return null;
  const jobs=[];
  for(let y=y0;y<=y1;y++) for(let x=x0;x<=x1;x++) jobs.push(fetchTile(y,x));
  const got=await Promise.all(jobs);
  if(got.some(g=>!g || g.length>=TILE_LIMIT)) return null;
  // 剛好壓在格線上的店兩格都有，用 store_id 去重
  const seen=new Set(), rows=[];
  got.forEach(g=>g.forEach(r=>{ const id=String(r.store_id); if(!seen.has(id)){ seen.add(id); rows.push(r); } }));
  return {rows, box:{s:y0*TILE_DEG, n:(y1+1)*TILE_DEG, w:x0*TILE_DEG, e:(x1+1)*TILE_DEG}};
}
// 跟 nearest_offer_stores（schema_v58）同一套：同一個方框先篩、半徑內每筆優惠留最近的一家、數半徑內共幾家
async function nearestFromTiles(lat,lng,km){
  // 格子最多 16 格（約 3 公里）；有靜態檔就不限（v210）
  if(!(km<=3) && !(await staticStores())) return null;
  const rad=Math.PI/180, dLat=km/111, dLng=km/(111*Math.max(Math.cos(lat*rad),0.01));
  const t=await storesFromTiles(lat-dLat, lng-dLng, lat+dLat, lng+dLng);
  if(!t) return null;
  const best=new Map(), cnt=new Map();
  t.rows.forEach(r=>{
    const a=Math.sin((r.lat-lat)*rad/2)**2 + Math.cos(lat*rad)*Math.cos(r.lat*rad)*Math.sin((r.lng-lng)*rad/2)**2;
    const d=2*6371000*Math.asin(Math.min(1, Math.sqrt(a)));
    if(d>km*1000) return;
    const k=String(r.offer_id);
    cnt.set(k,(cnt.get(k)||0)+1);
    const b=best.get(k);
    if(!b || d<b.distance_m) best.set(k,{...r, distance_m:d});
  });
  return [...best.values()].map(r=>({...r, stores_within:cnt.get(String(r.offer_id))}));
}
async function loadNear(){
  if(!NEAR.active||NEAR.lat==null) return;
  const seq=++NEAR.reqSeq;
  NEAR.loading=true; renderNearBar();
  const lat=NEAR.lat, lng=NEAR.lng, km=NEAR.km;   // 先記下來：等格子的時候使用者可能又換了距離
  const viaTiles=await nearestFromTiles(lat, lng, km);
  const {data,error}=viaTiles ? {data:viaTiles, error:null}
    : await sb.rpc('nearest_offer_stores',{p_lat:lat, p_lng:lng, p_km:km});
  if(seq!==NEAR.reqSeq) return;   // 使用者手快又換了位置／距離，舊結果丟掉
  NEAR.loading=false;
  if(error){
    NEAR.byOffer=null; renderNearBar();
    $('#nearStatus').textContent=pubErrText(error,'找附近分店失敗：',
      /function|does not exist|offer_stores/i,'找附近分店還沒開放，晚點再試試看。');
    render();
    return;
  }
  NEAR.byOffer=new Map((data||[]).map(r=>[String(r.offer_id), r]));
  // 開附近模式就是想看「由近到遠」，自動切到距離排序；使用者之後自己改了排序就尊重他的選擇
  if(!NEAR.sortTouched) $('#sort').value='distance';
  renderNearBar(); render();
}
function loadLeaflet(){
  if(window.L) return Promise.resolve(true);
  if(!document.querySelector('link[data-leaflet]')){
    const l=document.createElement('link');
    l.rel='stylesheet'; l.dataset.leaflet='1';
    l.href='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css';
    l.setAttribute('integrity','sha384-c6Rcwz4e4CITMbu/NBmnNS8yN2sC3cUElMEMfP3vqqKFp7GOYaaBBCqmaWBjmkjb'); l.setAttribute('crossorigin','anonymous');
    document.head.appendChild(l);
  }
  return loadScriptTag('https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js', 8000,
    'sha384-NElt3Op+9NBMCYaef5HxeJmU4Xeard/Lku8ek6hoPTvYkQPh3zLIrJP7KiRocsxO')
    .then(ok=>ok&&!!window.L);
}
async function openNearMap(){
  $('#nearMapWrap').classList.remove('hidden');
  $('#btnNearMap').textContent='收起地圖';
  if(NEAR_MAP){ NEAR_MAP.invalidateSize(); syncNearMapCenter(false); return; }
  const ok=await loadLeaflet();
  if(!ok){
    closeNearMap();
    // 錯誤訊息不能被 ⓘ 藏起來——看不到的話只會以為網站壞了
    $('#nearMapHint').textContent='　地圖載入失敗，請檢查網路後再按一次「地圖」。';
    $('#nearNotes').classList.remove('hidden');
    return;
  }
  const c=NEAR.lat!=null?{lat:NEAR.lat,lng:NEAR.lng}:NEAR_DEFAULT_CENTER;
  NEAR_MAP=L.map($('#nearMap')).setView([c.lat,c.lng], 15);
  const tiles=mapTileConfig();
  L.tileLayer(tiles.url,{maxZoom:tiles.maxZoom||20, subdomains:tiles.subdomains||'abc',
    attribution:tiles.attribution}).addTo(NEAR_MAP);
  NEAR_MAP_PINS=L.layerGroup().addTo(NEAR_MAP);
  /* 使用者陳（2026-10-16）：「橘點有時候較難按（會觸發成圖釘），或是按到橘點後
     顯示的資訊很快就消失得再按一次橘點」。
     第二件事的原因在這一行：按到橘點旁邊一點點 → 這個 click 就換了查詢位置 →
     重新查分店 → paintNearPins() 把圖層整個清掉 → 剛打開的 popup 跟著消失。
     所以有 popup 開著的時候，第一下只關掉它，不換位置。 */
  NEAR_MAP.on('click', e=>{
    if(NEAR_MAP._popup){ NEAR_MAP.closePopup(); return; }
    setNearCenter(e.latlng.lat, e.latlng.lng, '地圖上選的位置');
  });
  // 每次停下來都查一次分店，拖一下地圖就是一次查詢——地圖現在是預設開啟的，
  // 這個量會直接反映在資料庫的負擔上。等久一點（600ms）再查，而且畫面範圍
  // 沒有真的變（小數第三位以內，約 100 公尺）就不重查。
  // v182：清單也跟著地圖走（nearFollowMap），一樣等停下來 600ms 再查，跟分店點共用同一個計時器
  NEAR_MAP.on('moveend', ()=>{ clearTimeout(NEAR_PIN_TIMER);
    NEAR_PIN_TIMER=setTimeout(()=>{ loadNearPins(); nearFollowMap(); }, 600); });
  // Leaflet 的 popup 會擋掉 click 往外冒泡，所以按鈕要在 popup 打開時直接綁
  NEAR_MAP.on('popupopen', e=>{
    const el=e.popup.getElement();
    const b=el?.querySelector('.map-open-offer');
    if(b) b.onclick=()=>openDetail(b.dataset.id);
    /* 陳：「不用再另外打字搜尋店家才能紀錄」——所以從地標直接記，
       連詳情視窗都不用開。 */
    const r=el?.querySelector('.map-report');
    if(r) r.onclick=()=>openReport(r.dataset.id);
    NEAR_POPUP_KEY=e.popup._source?._sxKey||'';
  });
  NEAR_MAP.on('popupclose', ()=>{ NEAR_POPUP_KEY=''; });
  syncNearMapCenter(false);
  loadNearPins();
}
/* v182 celine（林彥華 11/08 那則）：「地圖顯示位置希望可以用清單顯示，目前僅能依照最近列表，而非
   地圖選擇地點附近列表，這個希望修得更直觀點，現在好像是按圖標才會切換成附近店家清單」。
   v180 是拖開之後浮一顆「查這一區」，還是要多按一下，而且很多人沒注意到那顆。
   改成地圖拖到哪、下面的清單就換成地圖中間附近的店（同一個距離範圍），不用按任何東西。
   - 小小拖一下（200 公尺內，或半徑的十分之一）不重查，手指放開的回彈不會讓清單跳來跳去
   - 有店家的小視窗開著的時候不跟：點橘點時地圖會自動捲一點讓小視窗露出來，那不是「換地方」
   回傳有沒有換（測試用）。 */
function nearFollowMap(){
  if(!NEAR_MAP || !NEAR.active) return false;
  if(NEAR_MAP._popup && NEAR_MAP.hasLayer(NEAR_MAP._popup)) return false;
  const c=NEAR_MAP.getCenter();
  // v185：200 公尺／半徑十分之一 → 300 公尺／半徑五分之一。3 公里的圈拖 300 公尺，清單幾乎不變，卻是一次查詢
  if(NEAR.lat!=null && NEAR_MAP.distance(c, L.latLng(NEAR.lat, NEAR.lng)) < Math.max(300, NEAR.km*200)) return false;
  NEAR.lat=c.lat; NEAR.lng=c.lng; NEAR.label='地圖中間'; NEAR.pickSeq++;
  syncNearMapCenter(false);
  loadNear();
  // 一次開啟只記一筆，拖十次不要記十筆
  if(!NEAR.followLogged){ NEAR.followLogged=true; logEvent('near_follow',{}); }
  return true;
}
function closeNearMap(){
  $('#nearMapWrap').classList.add('hidden');
  $('#btnNearMap').textContent='地圖';
  clearTimeout(NEAR_PIN_TIMER);   // 收起來之後不要再補查一次分店
}
function syncNearMapCenter(pan){
  if(!NEAR_MAP||NEAR.lat==null) return;
  const ll=[NEAR.lat,NEAR.lng];
  if(!NEAR_MAP_CENTER) NEAR_MAP_CENTER=L.marker(ll,{title:'查詢位置'}).addTo(NEAR_MAP);
  else NEAR_MAP_CENTER.setLatLng(ll);
  if(!NEAR_MAP_CIRCLE) NEAR_MAP_CIRCLE=L.circle(ll,{radius:NEAR.km*1000,weight:1,fillOpacity:.06}).addTo(NEAR_MAP);
  else { NEAR_MAP_CIRCLE.setLatLng(ll); NEAR_MAP_CIRCLE.setRadius(NEAR.km*1000); }
  if(pan) NEAR_MAP.panTo(ll);
}
async function loadNearPins(){
  if(!NEAR_MAP) return;
  const hint=$('#nearMapHint');
  // 縮到整個縣市以上的大小，一次畫幾千個點手機會卡，也看不出什麼
  if(NEAR_MAP.getZoom()<13){
    NEAR_MAP_PINS.clearLayers(); NEAR_PIN_KEY=''; NEAR_PIN_BOX=null;   // 點清掉了，放大回來要重查
    hint.textContent='放大地圖一點，才會顯示有優惠的分店。'; return;
  }
  const b=NEAR_MAP.getBounds();
  // 範圍沒有真的變就不要再查一次（手指放開後的回彈、小幅度的拖動都會觸發 moveend）
  const key=[b.getSouth(),b.getWest(),b.getNorth(),b.getEast()].map(v=>v.toFixed(3)).join(',');
  if(key===NEAR_PIN_KEY) return;
  NEAR_PIN_KEY=key;
  const v={s:b.getSouth(), w:b.getWest(), n:b.getNorth(), e:b.getEast()};
  const box=NEAR_PIN_BOX;
  if(box && box.full && v.s>=box.s && v.n<=box.n && v.w>=box.w && v.e<=box.e){ paintNearPins(); return; }
  const t=await storesFromTiles(v.s, v.w, v.n, v.e);   // v187：先跟 Worker 拿格子
  if(t){
    if(key!==NEAR_PIN_KEY || !NEAR_MAP) return;          // 等的時候又拖走了，交給新的那一次
    NEAR_PIN_ROWS=t.rows; NEAR_PIN_BOX={...t.box, full:true};
    paintNearPins(); return;
  }
  const dLat=(v.n-v.s)*NEAR_PIN_PAD, dLng=(v.e-v.w)*NEAR_PIN_PAD;
  const want={s:v.s-dLat, n:v.n+dLat, w:v.w-dLng, e:v.e+dLng};
  const {data,error}=await sb.rpc('offer_stores_in_bounds',
    {p_south:want.s, p_west:want.w, p_north:want.n, p_east:want.e, p_limit:NEAR_PIN_LIMIT});
  if(error){ hint.textContent='分店載入失敗：'+zhErr(error); NEAR_PIN_BOX=null; return; }
  NEAR_PIN_ROWS=data||[];
  NEAR_PIN_BOX={...want, full:NEAR_PIN_ROWS.length<NEAR_PIN_LIMIT};
  paintNearPins();
}
/* 畫面範圍沒變、只是切了「只看收藏」的話不用再查一次資料庫——上一次查回來的
   分店留在 NEAR_PIN_ROWS，直接重畫就好（地圖是預設開啟的，每一次查詢都會
   直接反映在資料庫的負擔上）。 */
function paintNearPins(){
  if(!NEAR_MAP||!NEAR_MAP_PINS) return;
  const hint=$('#nearMapHint');
  const reopen=NEAR_POPUP_KEY;        // clearLayers() 會把它清掉，先記下來
  NEAR_MAP_PINS.clearLayers();
  let hidden=0, filtered=0, n=0;
  const pass=filterPredicate();
  // v185：手上的分店比畫面大一圈（拖一點點不用重查），只畫畫面裡的，數字也只算畫面裡的
  const vb=typeof NEAR_MAP.getBounds==='function' ? NEAR_MAP.getBounds() : null;
  const inView = vb ? (()=>{ const s=vb.getSouth(), w=vb.getWest(), nn=vb.getNorth(), e=vb.getEast();
    const my=(nn-s)*0.05, mx=(e-w)*0.05;
    return st=>st.lat>=s-my && st.lat<=nn+my && st.lng>=w-mx && st.lng<=e+mx; })() : ()=>true;
  NEAR_PIN_ROWS.forEach(st=>{
    if(!inView(st)) return;
    const o=OFFERS.find(x=>String(x.id)===String(st.offer_id));
    if(!o) return;
    // 上面篩了什麼，地圖就只畫那些
    if(!pass(o)){ filtered++; return; }
    const wished=WISH.has(String(o.id));
    const used=MY_USED_OFFER_IDS.has(String(o.id));
    if(NEAR.wishOnly && !wished){ hidden++; return; }
    if(NEAR.usedOnly && !used){ hidden++; return; }
    // 收藏的用強調色畫大一點：沒開「只看收藏」時，一眼就看得出哪幾家是自己收的
    // 用過的畫綠色（v163）：收藏又用過的也是綠——用掉了就不是「還要去」的那一種
    const c = used ? PIN_STYLE.used : wished ? PIN_STYLE.wished : PIN_STYLE.normal;
    const html=`<b>${esc(o.brand)}</b>${used?' <span style="font-size:.75rem;color:#15803d">· ✓ 你用過了</span>'
        :wished?' <span style="font-size:.75rem">· 已收藏</span>':''}<br>
        <span style="font-size:.8rem">${esc(st.name)}</span><br>
        <span style="font-size:.8rem">${esc(String(o.offer||'').slice(0,60))}</span><br>
        <button type="button" class="btn sm map-open-offer" data-id="${esc(o.id)}" style="margin-top:6px">看優惠</button>
        <button type="button" class="btn sm primary map-report" data-id="${esc(o.id)}" style="margin:6px 0 0 6px">✓ 我用過了</button>
        <a href="${esc(mapsLink(st))}" target="_blank" rel="noopener" style="margin-left:6px;font-size:.8rem">導航↗</a>`;
    /* closeOnClick:false ——「按一下地圖」不要順手把剛打開的資訊關掉。
       autoClose 維持預設（按另一個點時前一個會關），不然會同時開一堆。 */
    const popup={closeOnClick:false, autoPan:true, autoPanPadding:[24,24]};
    /* 看得見的點只有 16～20px，手指按不準（Apple／Google 的建議是 44px）。
       先鋪一圈看不見的大圈當判定範圍：填色透明但 fill 有值，SVG 一樣吃得到點擊。
       它先 addTo 所以在底下，不會蓋住看得見的點。 */
    L.circleMarker([st.lat,st.lng],{radius:16,weight:0,opacity:0,fillOpacity:0,
      fillColor:c.fill, bubblingMouseEvents:false})
      .bindPopup(html, popup).addTo(NEAR_MAP_PINS);
    const dot=L.circleMarker([st.lat,st.lng],{radius:c.r,weight:2,color:c.color,
      fillColor:c.fill, fillOpacity:.85, bubblingMouseEvents:false})
      .bindPopup(html, popup).addTo(NEAR_MAP_PINS);
    dot._sxKey=`${o.id}@${st.lat},${st.lng}`;
    n++;
    if(dot._sxKey===reopen) dot.openPopup();
  });
  /* 一家店畫兩層（看得見的點＋看不見的判定圈），數圖層會變成兩倍——v134 起「這個畫面裡有
     N 家」一直多算一倍。直接數畫了幾家。 */
  hint.textContent = NEAR.wishOnly
    ? (n ? `這個畫面裡有 ${n} 家是你收藏的（另外 ${hidden} 家先藏起來了）。`
         : (hidden ? `這個畫面裡的 ${hidden} 家都不在你的待辦清單裡。`
                   : '這個畫面裡還沒有分店資料。'))
      + '再按一次「只看收藏」就看得到全部。'
    : NEAR.usedOnly
    ? (n ? `這個畫面裡有 ${n} 家是你用過的（另外 ${hidden} 家先藏起來了）。`
         : (hidden ? `這個畫面裡的 ${hidden} 家你都還沒回報過用過了。`
                   : '這個畫面裡還沒有分店資料。'))
      + '再按一次「我用過的」就看得到全部。'
    : (n ? `這個畫面裡有 ${n} 家分店有優惠。` : '這個畫面裡還沒有分店資料。')
      + '拖動地圖，下面的清單就換成地圖中間附近的店；也可以直接點你要查的地方。'
      + (me && MY_USED_OFFER_IDS.size ? '綠色的是你用過的。' : '');
  /* 一定要講出來被篩掉幾家。不講的話，上面篩了「台北市＋餐飲」的人只會看到
     地圖上的點變少，以為是這一區真的沒有店——而篩選條件在另一個分頁上面，
     當下根本不在視線裡。 */
  if(filtered) hint.textContent+=`（目前的篩選條件另外擋掉 ${filtered} 家）`;
}
$('#btnNear').onclick=()=>NEAR.active?stopNear():startNear();
$('#btnNearClose').onclick=stopNear;
// 說明文字收在 ⓘ 裡（嵐：灰色小字拿 ⓘ 隱藏）
$('#btnNearInfo').onclick=()=>{
  const box=$('#nearNotes'), open=box.classList.contains('hidden');
  box.classList.toggle('hidden', !open);
  $('#btnNearInfo').setAttribute('aria-expanded', String(open));
};
$('#btnNearUsed').onclick=()=>{
  NEAR.usedOnly=!NEAR.usedOnly;
  if(NEAR.usedOnly) NEAR.wishOnly=false;     // 兩顆一次只開一顆，不然「收藏又用過」的交集很難懂
  renderNearBar();
  paintNearPins();
  render();
  logEvent('near_used_only', {on:NEAR.usedOnly});
};
/* 使用回報 →「在地圖上看」：跟待辦清單那顆同一個做法，先把條件設好再開「附近」 */
function reportsToMap(){
  if(!MY_USED_OFFER_IDS.size){ showToast('還沒有回報過用過了的店'); return; }
  NEAR.usedOnly=true; NEAR.wishOnly=false;
  document.querySelector('.tab[data-tab="browse"]')?.click();
  startNear();
  logEvent('reports_to_map', {n:MY_USED_OFFER_IDS.size});
}
$('#btnNearWish').onclick=()=>{
  NEAR.wishOnly=!NEAR.wishOnly;
  if(NEAR.wishOnly) NEAR.usedOnly=false;
  renderNearBar();
  paintNearPins();     // 地圖不用重查，直接重畫
  render();
  logEvent('near_wish_only', {on:NEAR.wishOnly});
};
$('#btnNearLocate').onclick=startNear;
$('#btnNearMap').onclick=()=>$('#nearMapWrap').classList.contains('hidden')?openNearMap():closeNearMap();

/* ---- 輸入地點，把「附近」的中心點換過去（嵐）----
   用 OpenStreetMap 的 Nominatim 查地名：免金鑰，但它的使用條款要求「不要連打」，
   所以只在按鈕／Enter 時查一次，不做邊打邊查。查到多筆就列出來讓人選。
   查詢字串會加上「台灣」，免得打「車站」跑到日本去。 ---- */
let NEAR_PLACE_SEQ=0;
function nearPlaceMsg(kind, text){
  const el=$('#nearPlaceMsg'); if(!el) return;
  el.textContent=text;
  el.style.color = kind==='alert' ? 'var(--alert)' : '';
}
async function searchNearPlace(){
  const q=String($('#nearPlaceQ')?.value||'').trim();
  $('#nearPlaceHits').innerHTML='';
  if(!q){ nearPlaceMsg('', '輸入地點再按「查這裡」。'); return; }
  const seq=++NEAR_PLACE_SEQ;
  nearPlaceMsg('', '查詢中…');
  let list=[];
  try{
    const url='https://nominatim.openstreetmap.org/search?format=json&limit=5&accept-language=zh-TW'
      +'&countrycodes=tw&q='+encodeURIComponent(q);
    const res=await fetch(url,{headers:{'Accept':'application/json'}});
    if(!res.ok) throw new Error('HTTP '+res.status);
    list=await res.json();
  }catch(e){
    if(seq!==NEAR_PLACE_SEQ) return;
    nearPlaceMsg('alert','查不到地點（網路或服務暫時有問題），也可以直接在地圖上點一個位置。');
    return;
  }
  if(seq!==NEAR_PLACE_SEQ) return;
  if(!list.length){ nearPlaceMsg('alert',`找不到「${q}」，換個說法試試（例如加上縣市）。`); return; }
  if(list.length===1){ usePlace(list[0]); return; }
  nearPlaceMsg('', '找到幾個地方，選一個：');
  $('#nearPlaceHits').innerHTML=list.map((p,i)=>
    `<button type="button" class="merge-hit near-place-hit" data-i="${i}">${esc(String(p.display_name||'').split(',')[0])}
      <small>${esc(p.display_name||'')}</small></button>`).join('');
  $$('#nearPlaceHits .near-place-hit').forEach(b=>b.onclick=()=>usePlace(list[Number(b.dataset.i)]));
}
function usePlace(p){
  const lat=Number(p.lat), lng=Number(p.lon);
  if(!isFinite(lat)||!isFinite(lng)) return;
  const name=String(p.display_name||'').split(',')[0].trim()||'指定的地點';
  $('#nearPlaceHits').innerHTML='';
  nearPlaceMsg('', `已經改成查「${name}」附近。`);
  setNearCenter(lat, lng, name);
  if(NEAR_MAP) NEAR_MAP.setView([lat,lng], Math.max(NEAR_MAP.getZoom()||14, 14));
}
$('#btnNearPlace').onclick=()=>{
  const wrap=$('#nearPlaceWrap');
  const open=wrap.classList.contains('hidden');
  wrap.classList.toggle('hidden', !open);
  $('#btnNearPlace').textContent = open ? '收起' : '換地點';
  if(open) $('#nearPlaceQ').focus();
};
$('#btnNearPlaceGo').onclick=searchNearPlace;
// 嵐：「地圖功能在輸入的時候不會自動捲動輸入框」——手機鍵盤一跳出來就把它蓋住了。
// 聚焦後等鍵盤動畫跑完再把它捲到畫面中間。
$('#nearPlaceQ').addEventListener('focus', ()=>{
  setTimeout(()=>$('#nearPlaceQ')?.scrollIntoView({behavior:'smooth', block:'center'}), 320);
});
$('#nearPlaceQ').addEventListener('keydown', e=>{
  if(e.key==='Enter'){ e.preventDefault(); searchNearPlace(); }
});
$('#nearKm').onchange=e=>{
  NEAR.km=Number(e.target.value)||3;
  try{ localStorage.setItem('sxr_near_km', String(NEAR.km)); }catch{}
  syncNearMapCenter(false);
  loadNear();
};
$('#sort').addEventListener('input',()=>{ if(NEAR.active) NEAR.sortTouched=true; });

/* ---- 套用中的篩選：攤在列表上面，每一個都可以單獨拿掉 ----

   celine（2026-10-17，問卷回饋）：「手機介面下列表頁清除篩選位置不明顯，
   是否現在是套用篩選的狀態也不夠明顯」。

   在這之前，收起篩選面板之後唯一的線索是「篩選」按鈕上的一個數字——看得出
   「有幾個」，看不出「是哪些」，而且要拿掉其中一個就得重新打開面板、在一長串
   開關裡找。「清除篩選」那顆也埋在面板最下面。

   問卷「你遇過哪些問題」第二名是「優惠太多看不完」（64 人、22%）：篩選看不見、
   不好拿掉，就等於沒有在用。 ---- */
const FILTER_SETS={
  region:{set:()=>activeRegion, sel:'#regionChips'},
  district:{set:()=>activeDistrict, sel:'#districtChips'},
  mem:   {set:()=>activeMemType, sel:'#memChips'},
  cat:   {set:()=>activeCat,     sel:'#cats'},
  free:  {set:()=>activeFree,    sel:'#freeChips'},
  timing:{set:()=>activeTiming,  sel:'#timingChips'},
  spend: {set:()=>activeSpend,   sel:'#spendChips'},
  catEx: {set:()=>activeCatEx,   sel:'#catsEx', label:v=>`不看${v}`},
};
/* 拿掉一個值，面板裡對應的 chip 也要跟著彈起來——不然重新打開面板會看到
   「這裡還按著，但列表已經沒在篩了」。整組空掉時把「全部」那顆按下去。 */
function dropFilterValue(kind, value){
  const f=FILTER_SETS[kind]; if(!f) return;
  const st=f.set(); st.delete(value);
  $$(`${f.sel} .chip`).forEach(c=>{
    if(c.dataset.v===value) c.setAttribute('aria-pressed','false');
    if(c.dataset.v==='') c.setAttribute('aria-pressed', String(st.size===0));
  });
}
function activeFilterChips(){
  const out=[];
  const q=$('#q').value.trim();
  if(q) out.push({label:`搜尋「${q}」`, drop:()=>{ $('#q').value=''; }});
  for(const kind of Object.keys(FILTER_SETS))
    for(const v of FILTER_SETS[kind].set())
      out.push({label:(FILTER_SETS[kind].label||(x=>x))(v), drop:()=>dropFilterValue(kind, v)});
  const box=(id,label,on=true)=>{
    if($(id).checked!==on) return;
    out.push({label, drop:()=>{ $(id).checked=!on; }});
  };
  box('#fVerified','已查證');
  box('#fLive','含過期的', false);          // 預設是勾著的，沒勾才算一個條件
  box('#fReported','近 90 天有人用');
  box('#fHasComments','有留言');
  box('#fNoCompanion','一人也能用');
  box('#fTransferable','不用本人證件');
  box('#fNoAdvance','不用提前加入');
  box('#fNeedAdvance','需要提前加入');
  box('#fNextMonth','用到下個月');
  { const r=monthRange(); if(r) out.push({label:monthRangeLabel(r), drop:()=>{ $('#fMonthFrom').value=''; $('#fMonthTo').value=''; }}); }
  if($('#fHideUsed').checked && hideUsedAvail()) out.push({label:'隱藏我用過的', drop:()=>{ $('#fHideUsed').checked=false; }});
  if(hoursOn()) out.push({label:hoursLabel(), drop:()=>{ HOURS_F.mode=''; buildHoursControls(); }});
  if($('#fExactRegion').checked && activeRegion.size)
    out.push({label:'不含全台', drop:()=>{ $('#fExactRegion').checked=false; }});
  return out;
}
function renderActiveFilters(){
  const box=$('#activeFilters'); if(!box) return;
  const chips=activeFilterChips();
  box.classList.toggle('hidden', !chips.length);
  if(!chips.length){ box.innerHTML=''; return; }
  box.innerHTML=`<span class="af-label">篩選中</span>`
    + chips.map((c,i)=>`<button type="button" class="af-chip" data-i="${i}"
        aria-label="拿掉「${esc(c.label)}」這個條件">${esc(c.label)}<span class="x" aria-hidden="true">✕</span></button>`).join('')
    + `<button type="button" class="af-chip af-clear" id="afClearAll">全部清除</button>`;
  $$('#activeFilters .af-chip[data-i]').forEach(b=>{
    b.onclick=()=>{ chips[Number(b.dataset.i)].drop(); syncExactRegionToggle(); render(); };
  });
  $('#afClearAll').onclick=()=>$('#btnClearFilters').click();
}

/* ---- 「這一筆有沒有通過目前的篩選」----------------------------------
   原本只寫在 render() 的 filter 裡面，所以地圖畫點時完全不看篩選——篩了
   「台北市＋餐飲」再開附近，地圖上還是全部（celine：「附近功能也要可以套用
   到篩選」）。抽出來兩邊共用。

   附近自己的條件（半徑內、只看收藏）**不**放進來：地圖的點是用畫面範圍查
   出來的，跟列表用的 NEAR.byOffer 不是同一組資料，混在一起只會互相擋掉。

   回傳一個 closure 而不是每筆都重讀一次控制項：一個畫面最多畫 500 個點，
   每個點都重讀八九個 DOM 值的話，拖動地圖就會頓。 ---- */
/* 「不用提前加入」：資料講得清楚的才算。三商巧福那種「需提前：0 天」但說明寫
   「需提前加入 APP」的，照說明——說明是人寫的、天數常常是預設值。 */
/* v180：「沒寫」跟「寫了但不符合」分開——「資料沒寫的也列出來」只放行前者 */
function advanceUnknown(o){
  return o.advanceDays==null && o.membershipType!=='none' && !/(需|須)(提前|先)/.test(String(o.advanceNote||''));
}
const hideUsedAvail=()=>!!me && MY_USED_OFFER_IDS.size>0;
function syncFilterExtras(){
  $('#fHideUsedWrap')?.classList.toggle('hidden', !hideUsedAvail());
  const strictOn=$('#fNoAdvance').checked || $('#fNeedAdvance').checked || $('#fTransferable').checked || activeSpend.size>0 || hoursOn();
  $('#fKeepUnknownWrap')?.classList.toggle('hidden', !strictOn);
}
/* v203 楊晴：「當月至下個月都能用」。沒有獨立欄位，但效期都寫在文字裡、寫法很固定：
   「生日該月份至隔月月底」「效期到生日隔月月底」「生日當月至次月7日」「生日當日起 60 天內」。
   2026-11-20 拿線上 575 筆對過：抓到 23 筆，沒有誤判（「次月壽星會在 5 月發送」「前 2 個月加入」
   「365 天內消費滿」這種講的不是效期，都不會中）。 */
const NEXT_MONTH_RES=[
  /(生日|該月|當月)[^。；，,\n]{0,14}(至|到)[^。；，,\n]{0,3}(隔月|次月|下個?月)/,
  /生日(當日|當天)?起\s*([6-9]\d|[1-9]\d{2})\s*天/,
  /(到|至)\s*生日\s*(隔月|次月|下個?月)/,
];
function nextMonthOk(o){
  const t=[o.validity,o.offer,o.conditions,o.advanceNote].map(x=>String(x||'')).join(' ');
  return NEXT_MONTH_RES.some(r=>r.test(t));
}
/* ---- v203 有效月份（日曆月份區間）----
   celine：「篩選多一個選有效期限月份的功能，可以選區間」。
   - 有寫活動起訖日（valid_from／valid_until）的：活動期間跟選的月份有重疊就算。
     年份照「接下來的那幾個月」算：今天 11 月選 1～2 月，是明年的 1～2 月。
   - 生日優惠（大多數）：照「我的」填的生日月份，生日那個月能用；用得到下個月的（nextMonthOk）多算一個月。
     沒填生日就推不出來——這種先不擋，篩選底下講一句。
   - 跨年（12 月～1 月）照樣可以選。 */
function monthRange(){
  const a=+($('#fMonthFrom')?.value||0);
  if(!a) return null;
  const b=+($('#fMonthTo')?.value||0)||a;
  const ms=[]; let m=a;
  for(let i=0;i<12;i++){ ms.push(m); if(m===b) break; m=m%12+1; }
  return {a, b, ms};
}
function monthRangeLabel(r){ return r.a===r.b?`${r.a} 月能用`:`${r.a}～${r.b} 月能用`; }
function offerDatedRange(o){ return !!(o.validFrom||o.validUntil); }
function offerBdayBased(o){ return !(o.validityType==='fixed' && offerDatedRange(o)); }
/* true／false；生日優惠但不知道生日月份時回 null（不擋） */
function offerInMonths(o, r, bm, today=TODAY){
  if(offerDatedRange(o)){
    const cm=today.getMonth()+1, cy=today.getFullYear();
    const y1=(r.ms.includes(cm) || r.a>=cm) ? cy : cy+1;
    const start=new Date(y1, r.a-1, 1), end=new Date(y1+(r.b<r.a?1:0), r.b, 0);
    const from=o.validFrom?new Date(o.validFrom+'T00:00:00'):null;
    const until=o.validUntil?new Date(o.validUntil+'T00:00:00'):null;
    if((from && from>end) || (until && until<start)) return false;
  }
  if(!offerBdayBased(o)) return true;
  if(!bm) return null;
  const ms=[bm]; if(nextMonthOk(o)) ms.push(bm%12+1);
  return ms.some(m=>r.ms.includes(m));
}
function syncMonthNote(){
  const r=monthRange(), note=$('#monthNote'); if(!note) return;
  const bm=+($('#bmonth')?.value||0);
  const show=!!r && !bm;
  note.classList.toggle('hidden', !show);
  if(show) note.textContent='在「我的」填了生日，才算得出一般生日優惠在哪幾個月能用；現在只篩有寫活動日期的。';
  if(r && bm) note.classList.add('hidden');
}
/* v205 楊晴：「可以也篩選出需要提前加入的嗎」。跟 noAdvanceOk 一樣只收資料講得清楚的：
   說明寫了「需／須提前、先」，或提前天數 > 0。沒寫的照「資料沒寫的也列出來」那顆決定。 */
function needAdvanceOk(o){
  return /(需|須)(提前|先)/.test(String(o.advanceNote||'')) || o.advanceDays>0;
}
/* ---- v209 藏起來的店家 ----
   問卷（Jummmp 12/05）：「希望可以有篩選將不顯示的店家不出現在地圖上（比如星巴克 屈臣氏 這些）」。
   「不看的分類」是整類，這裡是一家一家：詳情裡按「🙈 不想看到這家」，清單跟地圖（共用 filterPredicate）
   都拿掉。照品牌名記（同一個品牌在不同縣市有好幾筆，一次藏掉）。只記在這台裝置。 */
const HIDE_KEY='sxr_hidden_brands';
var HIDDEN_BRANDS=new Set();   // var：開站時 render() 可能比這一行先跑（見下面幾處 ||）
try{ const a=JSON.parse(localStorage.getItem(HIDE_KEY)||'[]'); if(Array.isArray(a)) HIDDEN_BRANDS=new Set(a.map(String)); }catch{}
function saveHiddenBrands(){ try{ localStorage.setItem(HIDE_KEY, JSON.stringify([...HIDDEN_BRANDS])); }catch{} }
function setBrandHidden(brand, on){
  brand=String(brand||''); if(!brand) return;
  on ? HIDDEN_BRANDS.add(brand) : HIDDEN_BRANDS.delete(brand);
  saveHiddenBrands();
  render();
  if(typeof NEAR_MAP!=='undefined' && NEAR_MAP) paintNearPins();
  logEvent('brand_hide',{on:on?1:0});
}
function renderHiddenBrands(){
  const row=$('#hiddenBrandsRow'); if(!row || !HIDDEN_BRANDS) return;
  row.classList.toggle('hidden', !HIDDEN_BRANDS.size);
  $('#hiddenBrandChips').innerHTML=[...HIDDEN_BRANDS].map(b=>
    `<button type="button" class="chip" data-hb="${esc(b)}" aria-label="把「${esc(b)}」放回來">${esc(b)} ✕</button>`).join('');
  $$('#hiddenBrandChips [data-hb]').forEach(c=>c.onclick=()=>{ setBrandHidden(c.dataset.hb,false); showToast(`「${c.dataset.hb}」放回來了`); });
}
/* v214 問卷（Jummmp 12/08）：「加入會員的連結（例如 line 官網之類的）」。不另外開欄位（要跑 SQL、Worker 也要改）：
   「會員取得方式」那格本來就能打字，貼網址進去，詳情裡就變成可以點的「加入會員 ↗」。只接受 http／https（safeHref）。 */
function memberKv(text){
  const t=String(text||'');
  if(!t) return `<div class="sub-item"><b>會員取得</b><span class="fact-v">—</span></div>`;
  const parts=t.split(/(https?:\/\/[^\s，、；;）)]+)/i);
  const html=parts.map(x=>{
    const u=safeHref(x);
    return u ? `<a href="${esc(u)}" target="_blank" rel="noopener nofollow">加入會員 ↗</a>` : esc(x);
  }).join('');
  return `<div class="sub-item"><b>會員取得</b><span class="fact-v">${html}</span></div>`;
}
function noAdvanceOk(o){
  const note=String(o.advanceNote||'');
  if(/(需|須)(提前|先)/.test(note)) return false;
  if(o.membershipType==='none') return !(o.advanceDays>0);   // 不用會員，但要預約的不算「直接去」
  return o.advanceDays===0;
}
/* 大家實際花多少（v164 offer_spend_summary）。篩選跟卡片只用 3 人以上回報過的——
   一兩個人的花費差太多，拿來分區間會誤導。 */
let SPEND=new Map(), SPEND_TRIED=false;
const SPEND_MIN_N=3;
const SPEND_BUCKETS=['平均花 $100 內','平均花 $100～300','平均花 $300～500','平均花 $500 以上'];
function spendBucket(avg){
  return avg<=100?SPEND_BUCKETS[0]:avg<=300?SPEND_BUCKETS[1]:avg<=500?SPEND_BUCKETS[2]:SPEND_BUCKETS[3];
}
function spendOf(o){ const x=SPEND.get(String(o.id)); return x && x.n>=SPEND_MIN_N ? x : null; }
async function loadSpendSummary(){
  if(SPEND_TRIED || !LIVE) return;
  SPEND_TRIED=true;
  /* v183：每個人開站都問一次（一小時 925 次＋同樣多的 OPTIONS），而每個人拿到的都一樣——
     先拿 Worker 快取的（/spend，30 分鐘一份）；Worker 還沒更新或失敗才直接問。 */
  let data=await edgeFetch('/spend');
  if(!Array.isArray(data)){
    const r=await sb.rpc('offer_spend_summary',{p_min:1});
    if(r.error) return;                           // v164 還沒跑：沒有這一組篩選，其他照常
    data=r.data;
  }
  if(!Array.isArray(data)) return;
  SPEND=new Map(data.map(r=>[String(r.offer_id), {n:Number(r.n), avg:Number(r.avg_spent),
    min:Number(r.min_spent), max:Number(r.max_spent)}]));
  buildControls(); render();
}
/* ---- v178 營業時間篩選 ----------------------------------------------
   celine：「掃各家的營業時間，篩選多一個可以選時間」。
   分店營業時間在資料庫（offer_stores.open_week，一週裡的分鐘區間），全台一萬多家
   不下載到手機上——選了時間才問一次 offers_open_at：「這個時間，哪幾筆優惠至少有
   一家分店開著」（選了縣市就只看那幾個縣市的分店）。同一個時間＋縣市問過就記著。
   「現在有開」以 15 分鐘為一格，免得每分鐘都重問。
   查不到營業時間的優惠（純線上、Google 上沒寫）不列出，件數寫在「N / M 筆」那行。 */
let HOURS_AVAIL=false, HOURS_TRIED=false;
const HOURS_CACHE=new Map(), HOURS_PENDING=new Set();
const DOW_ZH=['週日','週一','週二','週三','週四','週五','週六'];
function twNow(){
  const d=new Date(Date.now()+8*3600e3);     // 營業時間都是台灣時間，不管手機設在哪個時區
  return {dow:d.getUTCDay(), min:d.getUTCHours()*60+d.getUTCMinutes()};
}
const fmtHM=m=>`${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;
/* v179：投稿的人填的營業時間（offers.hours）跟著優惠一起下載，直接在手機上算，不用問資料庫；
   分店的（v178，Google 抓的）有資料才去問。同一筆兩邊都有的話，以投稿填的為準。 */
function hoursRowAvail(){ return HOURS_AVAIL || OFFERS.some(o=>isWeekHours(o.hours)); }
function hoursOn(){ return hoursRowAvail() && (HOURS_F.mode==='now' || HOURS_F.mode==='at'); }
function hoursMow(){
  if(HOURS_F.mode==='now'){ const n=twNow(); return n.dow*1440+Math.floor(n.min/15)*15; }
  if(HOURS_F.mode==='at') return HOURS_F.dow*1440+HOURS_F.min;
  return null;
}
function hoursCounties(){ return [...activeRegion].filter(r=>COUNTIES.includes(r)&&r!=='全台').sort(); }
function hoursKey(){ return `${hoursMow()}|${hoursCounties().join(',')}`; }
function hoursLabel(){
  if(HOURS_F.mode==='now') return '現在有開';
  if(HOURS_F.mode==='at') return `${DOW_ZH[HOURS_F.dow]} ${fmtHM(HOURS_F.min)} 有開`;
  return '';
}
async function loadHoursAvail(){
  if(HOURS_TRIED || !LIVE) return;
  HOURS_TRIED=true;
  /* v195：這一支每次打開都問（offer_stores 一天 492 次的大宗）。答案一旦是「有」就不會變回「沒有」，
     記在這台裝置上一天。 */
  let known=false;
  try{ known=Date.now()-Number(localStorage.getItem('sxr_hours_avail')||0)<24*60*60*1000; }catch{}
  if(known) HOURS_AVAIL=true;
  else {
    // 只問「有沒有任何一家分店有營業時間」——v178 沒跑（沒有這個欄位）或還沒匯入，整列不出現
    const {data,error}=await sb.from('offer_stores').select('offer_id').not('open_week','is',null).limit(1);
    HOURS_AVAIL=!error && Array.isArray(data) && data.length>0;
    if(HOURS_AVAIL) try{ localStorage.setItem('sxr_hours_avail', String(Date.now())); }catch{}
  }
  buildHoursControls();
  if(HOURS_F.mode) render();
}
async function fetchHoursOpen(key){
  if(HOURS_CACHE.has(key) || HOURS_PENDING.has(key)) return;
  HOURS_PENDING.add(key);
  const [mow, cs]=key.split('|');
  const {data,error}=await sb.rpc('offers_open_at',{p_mow:Number(mow), p_counties:cs?cs.split(','):null});
  HOURS_PENDING.delete(key);
  HOURS_CACHE.set(key, (error || !Array.isArray(data))
    ? {err:zhErr(error||'讀不到營業時間')}
    : {map:new Map(data.map(r=>[String(r.offer_id), !!r.is_open]))});
  render();
}
/* ---- v202 行政區 ----------------------------------------------------
   問卷（11/18）：「希望加入近哪個捷運站、哪一區（ex 士林區、信義區等等）做搜尋，
   不然光找台北市很難分辨。」台北市一選就是三百多筆。

   行政區不用另外填：每一家分店都有 Google 地圖的地址，資料庫從地址抓出「內湖區」
   （schema_v202 的 offer_districts）。只在選了「一個」縣市時才問那個縣市，
   回來的是 {"內湖區":[優惠編號…], …}，幾 KB；同一台裝置記一天。
   問不到（函式還沒建、連不上）就整列不出現，其他篩選照舊。
   捷運站不另外做：「附近」本來就能輸入站名、照距離排。 ---- */
const DIST_CACHE=new Map(), DIST_PENDING=new Set(), DIST_LS='sxr_districts_v1';
let DIST_SIG='';
function districtCounty(){
  if(activeRegion.size!==1) return null;
  const r=[...activeRegion][0];
  return (r!=='__none__' && r!=='全台' && COUNTIES.includes(r)) ? r : null;
}
function distFromJson(o){
  const byOffer=new Map();
  for(const [d,ids] of Object.entries(o||{})){
    if(!Array.isArray(ids)) continue;
    for(const id of ids){ const k=String(id); if(!byOffer.has(k)) byOffer.set(k,new Set()); byOffer.get(k).add(d); }
  }
  return {byOffer, names:Object.keys(o||{})};
}
async function fetchDistricts(county){
  if(DIST_CACHE.has(county) || DIST_PENDING.has(county)) return;
  let all={};
  try{ all=JSON.parse(localStorage.getItem(DIST_LS)||'{}')||{}; }catch{ all={}; }
  const c=all[county];
  if(c && c.d && Date.now()-Number(c.at||0)<24*60*60*1000){
    DIST_CACHE.set(county, distFromJson(c.d)); render(); return;
  }
  DIST_PENDING.add(county);
  let data=null, error=null;
  try{ ({data,error}=await sb.rpc('offer_districts',{p_county:county})); }catch(e){ error=e; }
  DIST_PENDING.delete(county);
  if(error || !data || typeof data!=='object' || Array.isArray(data)){
    DIST_CACHE.set(county,{none:true});
  } else {
    DIST_CACHE.set(county, distFromJson(data));
    try{ all[county]={at:Date.now(), d:data}; localStorage.setItem(DIST_LS, JSON.stringify(all)); }catch{}
  }
  render();
}
/* null＝不適用（沒選、選了好幾個縣市、還沒連上）；{loading}；{none}＝問不到；{byOffer,names} */
function districtState(){
  const county=districtCounty();
  if(!county || !LIVE || !sb) return null;
  const c=DIST_CACHE.get(county);
  if(!c){ fetchDistricts(county); return {loading:true}; }
  return c;
}
function syncDistrictRow(){
  const county=districtCounty();
  if(county!==DIST_FOR){ activeDistrict.clear(); DIST_FOR=county; }   // 換縣市，上一個縣市的行政區不帶過去
  const row=$('#districtRow'); if(!row) return;
  const st=districtState();
  if(st && st.none) activeDistrict.clear();
  const show=!!st && !st.none && (st.loading || st.names.length>0);
  row.classList.toggle('hidden', !show);
  if(!show){ DIST_SIG=''; return; }
  const sig=`${county}|${st.loading?'…':st.names.length}|${OFFERS.length}|${[...activeDistrict].sort().join(',')}`;
  if(sig===DIST_SIG) return;
  DIST_SIG=sig;
  const box=$('#districtChips');
  if(st.loading){ box.innerHTML='<span class="dist-loading">讀取行政區…</span>'; return; }
  const n=d=>OFFERS.filter(o=>st.byOffer.get(String(o.id))?.has(d)).length;
  const items=st.names.map(d=>[d,n(d)]).filter(x=>x[1]>0)
    .sort((a,b)=>b[1]-a[1] || a[0].localeCompare(b[0],'zh-Hant'));
  box.innerHTML=[['全部行政區','']].concat(items.map(([d,k])=>[`${d}（${k}）`,d]))
    .map(([label,v])=>`<button type="button" class="chip" data-v="${esc(v)}"
      aria-pressed="${v===''?activeDistrict.size===0:activeDistrict.has(v)}">${esc(label)}</button>`).join('');
  box.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{
    const v=b.dataset.v;
    if(v==='') activeDistrict.clear();
    else activeDistrict.has(v)?activeDistrict.delete(v):activeDistrict.add(v);
    render();
  });
}

/* 篩選用：null＝沒在篩；{loading}＝還在問（先不擋，問回來會再畫一次）；{map}／{err} */
function hoursState(){
  if(!hoursOn()) return null;
  if(!HOURS_AVAIL) return {map:new Map()};      // 沒有分店營業時間：只看投稿填的
  const key=hoursKey(), c=HOURS_CACHE.get(key);
  if(!c){ fetchHoursOpen(key); return {loading:true}; }
  return c;
}
function setHoursMode(v){
  HOURS_F.mode=v;
  if(v==='at' && HOURS_F.dow==null){
    const n=twNow();                           // 預設：今天、下一個整點或半點
    const m=Math.ceil(n.min/30)*30;
    HOURS_F.dow=m>=1440?(n.dow+1)%7:n.dow; HOURS_F.min=m%1440;
  }
  buildHoursControls(); render();
}
function buildHoursControls(){
  const row=$('#hoursRow'); if(!row) return;
  const avail=hoursRowAvail();
  row.classList.toggle('hidden', !avail);
  if(!avail) return;
  const opts=[['不限',''],['現在有開','now'],['指定時間','at']];
  $('#hoursChips').innerHTML=opts.map(([l,v])=>
    `<button type="button" class="chip" data-v="${v}" aria-pressed="${HOURS_F.mode===v}">${l}</button>`).join('');
  $$('#hoursChips .chip').forEach(b=>b.onclick=()=>setHoursMode(b.dataset.v));
  const at=HOURS_F.mode==='at';
  $('#hoursAtPick').classList.toggle('hidden', !at);
  if(at){
    const today=twNow().dow;
    // 從週一排到週日，今天標出來
    $('#hoursDay').innerHTML=[1,2,3,4,5,6,0].map(d=>
      `<option value="${d}"${d===HOURS_F.dow?' selected':''}>${DOW_ZH[d]}${d===today?'（今天）':''}</option>`).join('');
    $('#hoursTime').innerHTML=Array.from({length:48},(_,i)=>i*30).map(m=>
      `<option value="${m}"${m===HOURS_F.min?' selected':''}>${fmtHM(m)}</option>`).join('');
    $('#hoursDay').onchange=()=>{ HOURS_F.dow=Number($('#hoursDay').value); render(); };
    $('#hoursTime').onchange=()=>{ HOURS_F.min=Number($('#hoursTime').value); render(); };
  }
}
/* 「N / M 筆」後面那一段：選了營業時間的話，講清楚現在是用哪個時間、幾筆查不到 */
function hoursCountNote(base){
  const st=hoursState(); if(!st) return '';
  if(st.loading) return `　🕒 ${hoursLabel()}（查營業時間中…）`;
  if(st.err) return `　🕒 營業時間讀不到：${st.err}`;
  const unknown=OFFERS.filter(o=>base(o) && !isWeekHours(o.hours) && !st.map.has(String(o.id))).length;
  return `　🕒 ${hoursLabel()}`+(!unknown?'':$('#fKeepUnknown').checked
    ?`（含 ${unknown} 筆沒寫營業時間的）`:`（另有 ${unknown} 筆查不到營業時間，沒列出）`);
}

function filterPredicate(opts={}){
  const q=$('#q').value.trim().toLowerCase();
  const onlyV=$('#fVerified').checked, hideX=$('#fLive').checked, onlyR=$('#fReported').checked;
  const onlyC=$('#fHasComments').checked, noCompanion=$('#fNoCompanion').checked;
  const onlyTransferable=$('#fTransferable').checked, noAdvance=$('#fNoAdvance').checked;
  const needAdvance=$('#fNeedAdvance').checked;
  const nextMonth=$('#fNextMonth').checked;
  const mRange=monthRange(), myBm=+($('#bmonth')?.value||0);
  const exactRegion=$('#fExactRegion').checked && activeRegion.size>0;
  const cat=activeCat, free=activeFree, timing=activeTiming, mem=activeMemType, region=activeRegion;
  const spend=activeSpend;
  const hrs=opts.skipHours?null:hoursState();
  const hrsMap=hrs&&hrs.map, hrsMow=hrsMap?hoursMow():null;
  const keepUnknown=$('#fKeepUnknown').checked;
  const hideUsed=$('#fHideUsed').checked && hideUsedAvail(), catEx=activeCatEx;
  const dist=activeDistrict.size?districtState():null, distSel=[...activeDistrict];
  const hiddenB=HIDDEN_BRANDS||new Set();
  return o=>{
    if(hiddenB.size && hiddenB.has(o.brand)) return false;   // v209 藏起來的店家
    if(hrsMap){
      const id=String(o.id);
      if(isWeekHours(o.hours)){ if(!weekOpen(o.hours, hrsMow)) return false; }
      else if(hrsMap.has(id)){ if(hrsMap.get(id)!==true) return false; }
      else if(!keepUnknown) return false;
    }
    if(hideUsed && MY_USED_OFFER_IDS.has(String(o.id))) return false;
    if(catEx.size && catEx.has(o.category)) return false;
    if(noAdvance && !noAdvanceOk(o) && !(keepUnknown && advanceUnknown(o))) return false;
    if(needAdvance && !needAdvanceOk(o) && !(keepUnknown && advanceUnknown(o))) return false;
    if(nextMonth && !nextMonthOk(o)) return false;
    if(mRange && offerInMonths(o, mRange, myBm)===false) return false;
    if(spend.size){ const x=spendOf(o);
      if(x ? !spend.has(spendBucket(x.avg)) : !keepUnknown) return false; }
    if(cat.size&&!cat.has(o.category)) return false;
    if(free.size&&!free.has(o.freeTier)) return false;
    if(timing.size&&!timing.has(o.timing)) return false;
    if(mem.size&&!mem.has(o.membershipType)) return false;
    if(noCompanion&&o.requiresCompanion) return false;
    if(onlyTransferable && o.transferable!=='yes' && !(keepUnknown && (o.transferable||'unknown')==='unknown')) return false;
    if(region.size){
      const ok=[...region].some(r=>r==='__none__'
        ? !o.regions.length
        : matchRegion(o,r,exactRegion));
      if(!ok) return false;
    }
    // v202：行政區看分店地址。還在問的時候先不擋（問回來會再畫一次）
    if(dist && dist.byOffer){
      const ds=dist.byOffer.get(String(o.id));
      if(!ds || !distSel.some(d=>ds.has(d))) return false;
    }
    if(onlyV&&!o.verified) return false;
    if(hideX&&o.validUntil&&dUntil(o.validUntil)<0) return false;
    if(onlyR&&!(o.lastUsedOn&&dSince(o.lastUsedOn)<=90)) return false;
    if(onlyC&&!o.commentCount) return false;
    // 搜尋也吃集團名，這樣打「王品」還是能一次找到旗下所有品牌
    if(q){const h=[o.brand,o.groupName,o.offer,o.membership,o.conditions,o.category,o.regions.join(' '),o.regionNote]
      .join(' ').toLowerCase(); if(!h.includes(q)) return false;}
    return true;
  };
}
function render(){
  syncDistrictRow(); syncMonthNote(); renderHiddenBrands();
  if(!window.__SXR_NO_EGGS){ eggSearch($('#q').value); eggBdayMonth(); }   // v212 小彩蛋
  eggCountdown();   // v213 生日倒數（測試環境裡會自己藏起來）
  const q=$('#q').value.trim().toLowerCase();
  const onlyV=$('#fVerified').checked, hideX=$('#fLive').checked, onlyR=$('#fReported').checked;
  const onlyC=$('#fHasComments').checked, noCompanion=$('#fNoCompanion').checked;
  const onlyTransferable=$('#fTransferable').checked;
  // 沒有選縣市的時候這顆沒有意義，所以只在選了縣市時才出現（見 syncExactRegionToggle）
  const exactRegion=$('#fExactRegion').checked && activeRegion.size>0;
  let sortBy=$('#sort').value;
  // 「離我最近」只有附近模式拿到距離資料時才有意義。重新整理後 saveFilters 會把排序
  // 還原成 distance，但座標刻意不存、附近模式是關的，這時退回預設排序，不然列表會亂序。
  if(sortBy==='distance'&&!(NEAR.active&&NEAR.byOffer)){ sortBy='value'; if(!NEAR.active) $('#sort').value='value'; }

  const activeCount = (q?1:0)+activeRegion.size+activeDistrict.size+activeMemType.size+activeCat.size+activeFree.size+activeTiming.size
    +activeSpend.size+($('#fNoAdvance').checked?1:0)+($('#fNeedAdvance').checked?1:0)+($('#fNextMonth').checked?1:0)+(monthRange()?1:0)+(hoursOn()?1:0)
    +activeCatEx.size+($('#fHideUsed').checked&&hideUsedAvail()?1:0)
    +(onlyV?1:0)+(!hideX?1:0)+(onlyR?1:0)+(onlyC?1:0)+(noCompanion?1:0)+(onlyTransferable?1:0)
    +(exactRegion?1:0);
  $('#btnClearFilters').classList.toggle('hidden',!activeCount);
  $('#filterBadge').textContent=activeCount;
  $('#filterBadge').classList.toggle('hidden',!activeCount);
  $('#btnOpenFilter').classList.toggle('active',!!activeCount);
  renderActiveFilters();

  const pass=filterPredicate();
  let list=OFFERS.filter(o=>{
    if(onlyNewActive&&!NEW_OFFER_IDS.has(o.id)) return false;
    if(NEAR.active&&NEAR.byOffer&&!NEAR.byOffer.has(String(o.id))) return false;
    if(NEAR.active&&NEAR.wishOnly&&!WISH.has(String(o.id))) return false;
    if(NEAR.active&&NEAR.usedOnly&&!MY_USED_OFFER_IDS.has(String(o.id))) return false;
    return pass(o);
  });

  const bn=(a,b)=>a.brand.localeCompare(b.brand,'zh-Hant');
  list.sort((a,b)=>{
    if(sortBy==='distance'){
      const A=NEAR.byOffer.get(String(a.id))?.distance_m??Infinity, B=NEAR.byOffer.get(String(b.id))?.distance_m??Infinity;
      return A-B||bn(a,b);
    }
    if(sortBy==='brand') return bn(a,b);
    if(sortBy==='trust') return trustOf(a)-trustOf(b)||bn(a,b);
    if(sortBy==='value') return (b.valueTwd||0)-(a.valueTwd||0)||bn(a,b);
    if(sortBy==='comments') return (b.commentCount||0)-(a.commentCount||0)||bn(a,b);
    if(sortBy==='usage') return (b.reportCount||0)-(a.reportCount||0)||bn(a,b);
    if(sortBy==='newest') return new Date(b.createdAt||0)-new Date(a.createdAt||0)||bn(a,b);
    // 沒人評分的排最後，不要讓 null 混在高分裡面
    if(sortBy==='rating'){ const A=a.ratingCount?a.ratingAvg:-1, B=b.ratingCount?b.ratingAvg:-1;
      return B-A||(b.ratingCount||0)-(a.ratingCount||0)||bn(a,b); }
    if(sortBy==='wished') return (b.wishCount||0)-(a.wishCount||0)||bn(a,b);
    if(sortBy==='trending'){
      // 「最近最多人使用」：近 90 天有人回報的優先，同樣是近期的再比總回報次數；
      // 這樣熱門但很久沒人回報的優惠不會一直卡在最上面。
      const rA=a.lastUsedOn&&dSince(a.lastUsedOn)<=90, rB=b.lastUsedOn&&dSince(b.lastUsedOn)<=90;
      if(rA&&!rB) return -1; if(!rA&&rB) return 1;
      if(rA&&rB) return (b.reportCount||0)-(a.reportCount||0)
        || (new Date(b.lastUsedOn)-new Date(a.lastUsedOn)) || bn(a,b);
      return bn(a,b);
    }
    if(sortBy==='fresh'){ if(!a.lastUsedOn&&!b.lastUsedOn) return bn(a,b);
      if(!a.lastUsedOn) return 1; if(!b.lastUsedOn) return -1;
      return new Date(b.lastUsedOn)-new Date(a.lastUsedOn); }
    if(sortBy==='expiry'){ const A=dUntil(a.validUntil),B=dUntil(b.validUntil);
      if(A==null&&B==null) return bn(a,b); if(A==null) return 1; if(B==null) return -1; return A-B; }
    return daysOf(b)-daysOf(a)||bn(a,b);
  });

  syncExactRegionToggle();
  syncFilterExtras();
  const sum=list.filter(o=>o.valueTwd).reduce((a,o)=>a+o.valueTwd,0);
  /* v194 UX 檢查：「隱藏過期」預設勾著，一打開就是「555 / 560 筆」，篩選按鈕卻顯示 0——
     看起來像少了 5 筆資料。講一句是誰藏的。 */
  const expiredN=$('#fLive').checked ? OFFERS.filter(o=>o.validUntil&&dUntil(o.validUntil)<0).length : 0;
  $('#count').textContent=`${list.length} / ${OFFERS.length} 筆`
    +(expiredN?`（${expiredN} 筆已過期沒列出）`:'')
    +(HIDDEN_BRANDS&&HIDDEN_BRANDS.size?`（藏起來 ${HIDDEN_BRANDS.size} 家）`:'')
    +(activeRegion.size?`　${[...activeRegion].filter(r=>r!=='__none__').join('、')}${
        $('#fExactRegion')?.checked?'（不含全台）':'含全台'}`:'')
    +(activeDistrict.size?` ${[...activeDistrict].join('、')}`:'')+(sum?`　合計約 ${nt(sum)}`:'')+(NEAR.active&&NEAR.byOffer?`　📍 ${NEAR.km} 公里內`:'')
    +hoursCountNote(filterPredicate({skipHours:true}));
  $('#empty').classList.toggle('hidden',list.length>0);
  // 搜尋沒結果時，使用者常常不知道是「真的沒有」還是「被篩選 chips 擋住了」。
  // 這裡只用關鍵字（忽略地區/類別/會員等篩選條件）再撈一次，如果其實有東西、
  // 只是被篩選排除，就明講並提供「只清除篩選、保留搜尋」的按鈕。
  if(!list.length){
    const searchOnlyCount = q
      ? OFFERS.filter(o=>[o.brand,o.groupName,o.offer,o.membership,o.conditions,o.category,
          o.regions.join(' '),o.regionNote].join(' ').toLowerCase().includes(q)).length
      : OFFERS.length;
    const blockedByFilters = activeCount>(q?1:0) && searchOnlyCount>0;
    if(blockedByFilters){
      $('#emptyTitle').textContent = q ? `「${q}」找得到，但被篩選條件擋住了` : '有優惠符合，但被篩選條件擋住了';
      $('#emptySub').textContent = `不算篩選的話有 ${searchOnlyCount} 筆符合，試試看只清除篩選條件`;
      $('#btnEmptyClearFilters').classList.remove('hidden');
    }else{
      $('#emptyTitle').textContent='沒有符合條件的優惠';
      $('#emptySub').textContent='試試看調整篩選條件，或換個關鍵字搜尋';
      $('#btnEmptyClearFilters').classList.add('hidden');
    }
    if(NEAR.active&&NEAR.byOffer&&!blockedByFilters){
      $('#emptyTitle').textContent=`${NEAR.km} 公里內還沒有找到有優惠的分店`;
      $('#emptySub').textContent='試試把距離調大，或打開地圖換個地方查';
    }
  }

  $('#grid').classList.toggle('anim-in', !FIRST_PAINT_DONE);
  FIRST_PAINT_DONE=true;
  // 嵐：「往下滑一滑網頁都會出錯，無法顯示」。原本一次把符合條件的優惠全部畫出來
  // （三百多張卡片、上萬個節點），iPad／手機記憶體吃緊時 Safari 會直接把整頁重載。
  // 改成一次畫 30 張，滑到底再接著畫下一批（下面 paintGridChunk）。
  GRID_LIST=list; GRID_SHOWN=0;
  $('#grid').innerHTML='';
  paintGridChunk();
  renderPlanner();
  renderReminders();
  saveFilters();
  updateSortTriggerLabel();
}

// 每一張優惠卡片的 HTML
function offerCardHtml(o, idx){
  const isAdmin=!!myProfile?.is_admin;
  return ((o,idx)=>{
    const ex=expText(o), pu=pulseText(o);
    /* v194 UX 檢查：會員類型本身就是「需達等級」（星巴克）時，後面再接「．需達等級」
       就變成「需達等級．需達等級」。一樣的字不重複講。 */
    const memLabel=MEM_LABEL[o.membershipType]||'會員';
    const cost0=o.membershipCost==='spend'?'需消費紀錄':o.membershipCost==='tier'?'需達等級':'';
    const cost=cost0 && cost0!==memLabel ? '．'+cost0 : '';
    const wished=WISH.has(String(o.id));
    const nearSt=NEAR.active&&NEAR.byOffer?NEAR.byOffer.get(String(o.id)):null;
    return `<article class="card" data-id="${esc(o.id)}" style="--i:${idx}">
      ${NEW_OFFER_IDS.has(o.id)?'<span class="new-ribbon">NEW</span>':''}
      <div class="chead"><h3>${esc(o.brand)}</h3>
        ${o.valueTwd?`<span class="val">約 ${nt(o.valueTwd)}</span>`:''}
        <button class="wish" data-id="${esc(o.id)}" aria-pressed="${wished}" title="加入待辦清單" type="button">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round"><path d="M19 21 12 16l-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z"/></svg>
        </button></div>
      <div class="row" style="gap:5px">
        ${o.timing.includes('當日')?`<span class="flag today">${esc(o.timing)}</span>`
          :`<span class="flag">${esc(o.timing)}</span>`}
        ${nextMonthOk(o)?'<span class="flag" title="生日月過了，下個月還能用">用到下個月</span>':''}
        ${o.freeTier==='free_no_min'?'<span class="flag free">免費・無低消</span>':
          o.freeTier==='free_min'?`<span class="flag">免費・需消費${o.minSpend!=null?`（低消 ${nt(o.minSpend)}）`:''}</span>`:
          o.freeTier==='bogo'?'<span class="flag">買一送一</span>':
          /* 「折扣」本來什麼都不標，180 筆長得一模一樣。讀得出折數就寫出來。 */
          o.freeTier==='discount'?`<span class="flag">折扣${discountLabel(o.offer)?'・'+esc(discountLabel(o.offer)):''}</span>`:
          /* 「其他」不替它分類——但讀得出折數的話，那個數字本身是事實，寫出來無妨 */
          discountLabel(o.offer)?`<span class="flag">${esc(discountLabel(o.offer))}</span>`:''}
        ${/* 嵐：「讓人知道去這家店領生日優惠大概會花多少錢」。免費・需消費以外的類型
             （買一送一、折扣）有低消也要寫出來，上面那一格只處理「免費・需消費」。 */''}
        ${(o.minSpend!=null && o.freeTier!=='free_min')?`<span class="flag hide-lean">低消 ${nt(o.minSpend)}</span>`:''}
        <span class="flag hide-lean">${esc(memLabel)}${cost}</span>
        ${o.verified?'<span class="flag ok-flag hide-lean">已查證</span>':'<span class="flag alert">未查證</span>'}
        ${o.ratingCount?`<span class="flag star hide-lean">★ ${o.ratingAvg}（${o.ratingCount}）</span>`:''}
        <span class="flag hide-lean">已用 ${o.reportCount||0} 次</span>
        ${(()=>{ const x=spendOf(o);
          if(x) return `<span class="flag hide-lean" title="${x.n} 人回報過這次花多少">大家平均花 ${nt(x.avg)}</span>`;
          return o.expectedSpend!=null ? `<span class="flag hide-lean" title="投稿的人估的">預計花 ${nt(o.expectedSpend)}</span>` : ''; })()}
        ${MY_USED_OFFER_IDS.has(String(o.id))?'<span class="flag ok-flag">✓ 你已回報過</span>':''}
        ${WL_REG.has(String(o.id))?'<span class="flag ok-flag">✓ 你已註冊會員</span>':''}
        ${o.requiresCompanion?'<span class="flag alert">需同行</span>':''}
      </div>
      <p class="offer">${esc(o.offer)}</p>
      <div class="meta">
        ${o.groupName?`<span>${esc(o.groupName)}</span>`:''}
        <span class="regions-txt">${o.regions.length?esc(o.regions.join('、')):'地區未確認'}</span>
        <span><i class="catdot" style="--c:${CAT_COLOR[o.category]||'var(--ink-3)'}"></i>${esc(o.category)}</span>
      </div>
      <div class="line${o.advanceDays==null?' warn':''}">${advText(o)}</div>
      ${o.advanceNote?`<div class="meta">${esc(o.advanceNote)}</div>`:''}
      ${ex?`<div class="line${ex.startsWith('剩')||ex.startsWith('已結束')?' warn':''}">${esc(ex)}</div>`:''}
      ${pu?`<div class="line">${esc(pu)}</div>`:''}
      ${nearSt?`<div class="line near-line">📍 最近分店 <b>${esc(fmtDistance(nearSt.distance_m))}</b>・${esc(nearSt.name)}${
        nearSt.stores_within>1?`（${NEAR.km} 公里內共 ${nearSt.stores_within} 家）`:''}<a class="near-nav" href="${esc(mapsLink(nearSt))}"
        target="_blank" rel="noopener">導航↗</a></div>`:''}
      <dl class="kv">
        <dt>條件</dt><dd>${esc(o.conditions||'—')}</dd>
        <dt>期限</dt><dd>${esc(o.validity||'—')}</dd>
        ${o.regionNote?`<dt>門市</dt><dd>${esc(o.regionNote)}</dd>`:''}
      </dl>
      <div class="cfoot">
        <button class="btn sm act-report" data-id="${esc(o.id)}">${ICONS.check}我用過了</button>
        <button class="btn sm act-thread" data-id="${esc(o.id)}">${ICONS.chat}詳情${o.commentCount?`（${o.commentCount}）`:''}</button>
        <a class="btn sm act-map" href="${esc(mapsSearchUrl(o))}" target="_blank" rel="noopener"
          title="用 Google 地圖找附近的分店">📍 地圖</a>
        ${isAdmin?`<button class="btn sm act-verify" data-id="${esc(o.id)}" data-v="${o.verified?'0':'1'}">${
            o.verified?'取消查證':'標記已查證'}</button>
          <button class="btn sm act-adminedit" data-id="${esc(o.id)}">編輯</button>`
          :(me?`<button class="btn sm act-suggest" data-id="${esc(o.id)}">建議修改</button>`:'')}
        ${o.bestSource&&safeHref(o.bestSource.url)?`<span class="src">${esc(o.bestSource.tierLabel||TIER_LABEL[o.bestSource.tier])}
          <a href="${esc(safeHref(o.bestSource.url))}" target="_blank" rel="noopener nofollow">來源↗</a></span>`:''}
      </div>
      </article>`;
  })(o, idx);
}

/* ---- 分批畫卡片 ----
   一次 30 張；滑到列表底部附近就自動接著畫下一批（IntersectionObserver），
   也留一顆「再看更多」按鈕給不支援或沒捲動的情況。 ---- */
const GRID_PAGE=30;
let GRID_LIST=[], GRID_SHOWN=0, gridMoreTimer=null, GRID_IO=null;
function paintGridChunk(){
  const grid=$('#grid'); if(!grid) return;
  const next=GRID_LIST.slice(GRID_SHOWN, GRID_SHOWN+GRID_PAGE);
  if(next.length){
    grid.insertAdjacentHTML('beforeend', next.map((o,i)=>offerCardHtml(o, GRID_SHOWN+i)).join(''));
    GRID_SHOWN+=next.length;
  }
  wireGridCards();
  const rest=GRID_LIST.length-GRID_SHOWN;
  const more=$('#gridMore'), btn=$('#btnGridMore');
  if(more && btn){
    more.classList.toggle('hidden', rest<=0);
    btn.textContent=`再看 ${Math.min(GRID_PAGE, rest)} 筆（還有 ${rest} 筆）`;
  }
  // 畫完一批之後再看一次：螢幕很高（iPad 橫著看）時一批填不滿畫面，要再補一批
  if(rest>0) requestAnimationFrame(maybePaintMore);
  else requestAnimationFrame(()=>{ try{ eggListEnd(); }catch{} });   // v213 全部畫完了，看看是不是捲到底
  // 捲動事件之外再加一層 IntersectionObserver（兩個都有，哪個先到都行；瀏覽器不支援就只靠捲動）
  if(GRID_IO) GRID_IO.disconnect();
  const sentinel=$('#gridSentinel');
  if(rest>0 && sentinel && typeof IntersectionObserver==='function'){
    GRID_IO=new IntersectionObserver(es=>{ if(es.some(e=>e.isIntersecting)) paintGridChunk(); }, {rootMargin:'600px 0px'});
    GRID_IO.observe(sentinel);
  }
}
// 滑到離列表底部 600px 以內就接著畫下一批。用捲動事件而不是 IntersectionObserver——
// 後者在某些環境不會觸發，一旦失效使用者就會卡在只看得到 30 筆。
function maybePaintMore(){
  if(GRID_SHOWN>=GRID_LIST.length) return;
  const sentinel=$('#gridSentinel'); if(!sentinel) return;
  if($('#tab-browse').classList.contains('hidden')) return;
  if(sentinel.getBoundingClientRect().top <= window.innerHeight+600) paintGridChunk();
}
window.addEventListener('scroll', ()=>{
  clearTimeout(gridMoreTimer);
  gridMoreTimer=setTimeout(maybePaintMore, 80);
}, {passive:true});
window.addEventListener('resize', maybePaintMore, {passive:true});
$('#btnGridMore').onclick=()=>paintGridChunk();
function wireGridCards(){
  $$('.act-report').forEach(b=>b.onclick=e=>{e.stopPropagation();openReport(b.dataset.id);});
  $$('.act-thread').forEach(b=>b.onclick=e=>{e.stopPropagation();openDetail(b.dataset.id);});
  // 地圖連結直接開新分頁，不要順便觸發整張卡片「點了開詳情」
  $$('.act-map').forEach(a=>a.onclick=e=>{ e.stopPropagation(); markMapTipDone(); });
  renderMapTip();
  $$('.act-adminedit').forEach(b=>b.onclick=e=>{e.stopPropagation();startEditOffer(b.dataset.id,true);});
  $$('.act-suggest').forEach(b=>b.onclick=e=>{e.stopPropagation();startEditOffer(b.dataset.id,false,true);});
  $$('.act-verify').forEach(b=>b.onclick=e=>{e.stopPropagation();setVerified(b.dataset.id,b.dataset.v==='1');});
  $$('.wish').forEach(b=>b.onclick=e=>{ e.stopPropagation(); toggleWish(b.dataset.id,b); });
  // 點導航連結不要順便打開整張卡片的詳情
  $$('.near-nav').forEach(a=>a.onclick=e=>e.stopPropagation());
  // 整張卡片都可以點開詳情——按鈕的 click 都有 stopPropagation，不會互相打架
  $$('#grid .card').forEach(c=>c.onclick=()=>openDetail(c.dataset.id));
}

// 「註冊死線」現在移到「我的」分頁，用個人資料存的生日算，不再跟著瀏覽頁的
// 地區篩選變動——這樣才不會因為使用者在「優惠」分頁換了地區，回「我的」看
// 死線時數字莫名其妙變來變去。
// 死線區塊可以收起來——有些人看過一次就知道了，每次進「我的」都要滑過那一大塊
// 有點煩，收起的狀態存 localStorage，記得住下次還是收著。
function applyDlCollapsed(){
  const collapsed = localStorage.getItem('sxr_dl_collapsed')==='1';
  $('#planner').classList.toggle('dl-collapsed', collapsed);
  const btn=$('#btnDlCollapse');
  btn.setAttribute('aria-expanded', String(!collapsed));
  btn.textContent = collapsed ? '展開' : '收起';
}
$('#btnDlCollapse').onclick=()=>{
  const collapsed = $('#planner').classList.contains('dl-collapsed');
  localStorage.setItem('sxr_dl_collapsed', collapsed ? '0' : '1');
  applyDlCollapsed();
};
applyDlCollapsed();

function renderPlanner(){
  const m=+$('#bmonth').value, d=+$('#bday').value, box=$('#planner');
  if(!m){ box.classList.remove('on'); return; }
  box.classList.add('on');
  applyDlCollapsed();
  const t=new Date(TODAY.getFullYear(),m-1,d||1);
  if(t<TODAY) t.setFullYear(TODAY.getFullYear()+1);
  const f=x=>`${x.getMonth()+1}/${x.getDate()}`;
  const left=Math.round((t-TODAY)/864e5);
  // 「當日」= 只有生日當天能用；「當月＋當日」整月都能用，只是當天更優惠，不算進去
  const todayOnly=OFFERS.filter(o=>o.timing==='當日').length;
  $('#plannerSub').textContent=
    `生日 ${f(t)}${d?'':'（未選日期，以該月 1 日估算）'}　還有 ${left} 天`
    +`　其中 ${todayOnly} 筆只有生日當天能用，錯過就沒了`;
  const w=OFFERS.filter(o=>typeof o.advanceDays==='number'&&o.advanceDays>0)
    .sort((a,b)=>b.advanceDays-a.advanceDays);
  // 30 天那批幾乎都是「建議提前一個月入會」的通則性猜測，不是品牌白紙黑字的規定。
  // 把它們跟真正有明訂天數的死線分開，硬死線才醒目列出，其餘收合成一句，
  // 免得 28 行清單把整個版面吃掉。
  const hard=w.filter(o=>o.advanceDays!==30), soft=w.filter(o=>o.advanceDays===30);
  // v164 待辦清單裡勾了「已註冊會員」的，這裡標出來、變淡——死線對它已經不重要了
  const regd=id=>WL_ROWS.some(w=>String(w.offer_id)===String(id) && w.registered);
  const dlRow=o=>{
    const dl=new Date(t); dl.setDate(dl.getDate()-o.advanceDays);
    const past=dl<TODAY, reg=regd(o.id);
    return `<div class="dl dl-click${past&&!reg?' past':''}${reg?' dl-registered':''}" data-oid="${esc(o.id)}" style="cursor:pointer">
      <span>${esc(o.brand)}　提前 ${o.advanceDays} 天${reg?'<span class="dl-reg">✓ 已註冊</span>':''}</span>
      <b>${f(dl)} 前</b></div>`;
  };
  const softDate=(()=>{const x=new Date(t);x.setDate(x.getDate()-30);return f(x);})();
  $('#deadlines').innerHTML =
    (hard.length?`<div class="dl-head">有明確規定的死線（${hard.length}）</div>`+hard.map(dlRow).join('')
      :'<div class="dl-head">目前沒有明確規定死線的品牌</div>')
    + `<div class="dl"><span>其餘 ${soft.length+1} 項多為「建議提前入會」，沒有硬性規定</span>
         <b>${softDate} 前入會較保險</b></div>`
    + (soft.length?`<button type="button" class="sub-toggle" id="btnSoftDl" aria-expanded="false"
         style="margin-top:8px">看這 ${soft.length} 個建議提前入會的品牌 ${ICONS.chevron}</button>
       <div class="sub-list hidden" id="softDlList">
         ${soft.map(o=>`<div class="sub-item dl-click" data-oid="${esc(o.id)}" style="cursor:pointer">
           <b>${esc(o.brand)}</b><span>${esc(o.advanceNote||'建議提前一個月入會')}</span></div>`).join('')}
       </div>`:'');
  const sb2=$('#btnSoftDl');
  if(sb2) sb2.onclick=()=>{
    const open=sb2.getAttribute('aria-expanded')!=='true';
    sb2.setAttribute('aria-expanded',String(open));
    $('#softDlList').classList.toggle('hidden',!open);
  };
  // 死線清單裡的每一筆都能直接點進去看該優惠的完整細節，不用自己再回優惠分頁找。
  $$('#planner .dl-click').forEach(row=>row.onclick=()=>{
    const id=row.dataset.oid;
    if(id) openDetail(id);
  });
}

/* ---- 「我的」分頁的提醒區塊：生日快到了 + 收藏的優惠快過期了 ----
   兩個都是「拉回訪」用的提醒，跟上面「註冊死線」的死線提醒不同──死線
   是「你可能來不及入會」，這裡是「你已經收藏／快生日了，別忘了用」。
   生日提醒每個生日週期只提醒一次（關掉就記住，下一年生日才會再跳出來），
   收藏到期提醒沒有關閉按鈕，因為每筆優惠到期日不同，關一次沒意義。 ---- */
function renderReminders(){
  const box=$('#remindersPanel'), body=$('#remindersBody');
  if(!box||!body) return;
  let html='';
  const m=+($('#bmonth')?.value||0), d=+($('#bday')?.value||0);
  if(m){
    const t=new Date(TODAY.getFullYear(),m-1,d||1);
    if(t<TODAY) t.setFullYear(TODAY.getFullYear()+1);
    const left=Math.round((t-TODAY)/864e5);
    if(left<=14){
      const dismissKey=`sxr_bday_soon_dismissed_${t.getFullYear()}-${m}-${d||1}`;
      if(!localStorage.getItem(dismissKey)){
        const wishCount=[...WISH].filter(id=>OFFERS.some(o=>String(o.id)===id)).length;
        html+=`<div class="new-banner" id="bdaySoonBanner" style="margin-bottom:10px">
          <span class="nb-icon" aria-hidden="true">🎂</span>
          <div style="flex:1">生日還有 <b>${left}</b> 天！${wishCount?`收藏清單裡還有 ${wishCount} 筆優惠沒用，`:''}趁現在安排一下吧。</div>
          <button type="button" class="btn plain" id="btnDismissBdaySoon">知道了</button>
        </div>`;
      }
    }
  }
  // 第二組生日（家人／另一半）快到了也提醒一次
  const at=altBdayDate();
  if(at){
    const aleft=Math.round((at-TODAY)/864e5);
    const akey=`sxr_alt_bday_dismissed_${at.getFullYear()}-${ALT_B.month}-${ALT_B.day||1}`;
    if(aleft<=14 && !localStorage.getItem(akey)){
      html+=`<div class="new-banner" id="altBdaySoonBanner" style="margin-bottom:10px">
        <span class="nb-icon" aria-hidden="true">🎁</span>
        <div style="flex:1">${esc(altTagName())}的生日還有 <b>${aleft}</b> 天，要幫他找優惠嗎？</div>
        <button type="button" class="btn plain" id="btnDismissAltBday">知道了</button>
      </div>`;
    }
  }
  /* 嵐：「九月份過期的，可以讓他們在月底前收到（提醒）」。
     「當月」型的生日優惠沒有明確到期日，但對生日月在這個月的人來說，過了月底就沒了；
     有寫到期日、而且就落在這個月的也一起算。月底前 7 天才跳，免得整個月都在催。 */
  const monthEnd=new Date(TODAY.getFullYear(), TODAY.getMonth()+1, 0);
  const daysToMonthEnd=Math.round((monthEnd-TODAY)/864e5);
  const myBdayMonth=+($('#bmonth')?.value||0);
  if(daysToMonthEnd<=7){
    const thisYm=ISO(TODAY).slice(0,7);
    const endingSoon=OFFERS.filter(o=>{
      if(!WISH.has(String(o.id))) return false;
      if(o.validUntil) return String(o.validUntil).slice(0,7)===thisYm;
      // 沒寫到期日的「當月」型優惠：只有生日月正好是這個月的人會過期
      return myBdayMonth===TODAY.getMonth()+1 && /當月/.test(o.timing||'');
    });
    if(endingSoon.length){
      html+=`<div class="new-banner" style="margin-bottom:10px">
        <span class="nb-icon" aria-hidden="true">⏳</span>
        <div style="flex:1">${TODAY.getMonth()+1} 月只剩 <b>${daysToMonthEnd}</b> 天，
          待辦清單裡有 <b>${endingSoon.length}</b> 個優惠這個月底就結束了，再不用就沒了。</div>
      </div>
      <div class="sub-list" style="margin-bottom:10px">
        ${endingSoon.slice(0,8).map(o=>`<div class="sub-item dl-click" data-oid="${esc(o.id)}" style="cursor:pointer">
          <b>${esc(o.brand)}</b><span>${esc(o.validUntil?o.validUntil+' 到期':'當月有效，過了月底就沒了')}</span></div>`).join('')}
      </div>`;
    }
  }
  const expiring = OFFERS.filter(o=>WISH.has(String(o.id)) && o.validUntil)
    .map(o=>({...o, daysLeft: Math.round((new Date(o.validUntil+'T00:00:00')-TODAY)/864e5)}))
    .filter(o=>o.daysLeft>=0 && o.daysLeft<=14)
    .sort((a,b)=>a.daysLeft-b.daysLeft);
  if(expiring.length){
    html+=`<div class="sub-list">
      <div class="dl-head">收藏中即將到期的優惠（${expiring.length}）</div>
      ${expiring.map(o=>`<div class="sub-item dl-click" data-oid="${esc(o.id)}" style="cursor:pointer">
        <b>${esc(o.brand)}</b><span>還剩 ${o.daysLeft} 天　${esc(o.validUntil)} 到期</span></div>`).join('')}
    </div>`;
  }
  body.innerHTML=html;
  box.classList.toggle('hidden', !html);
  const dw=$('#btnDismissBdaySoon');
  if(dw) dw.onclick=()=>{
    const m2=+($('#bmonth')?.value||0), d2=+($('#bday')?.value||0);
    if(!m2) return;
    const t2=new Date(TODAY.getFullYear(),m2-1,d2||1);
    if(t2<TODAY) t2.setFullYear(TODAY.getFullYear()+1);
    localStorage.setItem(`sxr_bday_soon_dismissed_${t2.getFullYear()}-${m2}-${d2||1}`,'1');
    renderReminders();
  };
  const da=$('#btnDismissAltBday');
  if(da) da.onclick=()=>{
    const t3=altBdayDate(); if(!t3) return;
    localStorage.setItem(`sxr_alt_bday_dismissed_${t3.getFullYear()}-${ALT_B.month}-${ALT_B.day||1}`,'1');
    renderReminders();
  };
  $$('#remindersPanel .dl-click').forEach(row=>row.onclick=()=>{
    const id=row.dataset.oid; if(id) openDetail(id);
  });
}

['#fVerified','#fLive','#fReported','#fHasComments','#fNoCompanion','#fTransferable','#fNoAdvance','#fNeedAdvance','#fNextMonth','#fMonthFrom','#fMonthTo','#fExactRegion','#sort',
 '#fHideUsed','#fKeepUnknown']
  .forEach(s=>$(s).addEventListener('input',render));
// v205「不用提前加入」「需要提前加入」二選一（兩顆都勾等於什麼都看不到）
$('#fNoAdvance').addEventListener('change', ()=>{ if($('#fNoAdvance').checked && $('#fNeedAdvance').checked){ $('#fNeedAdvance').checked=false; render(); } });
$('#fNeedAdvance').addEventListener('change', ()=>{ if($('#fNeedAdvance').checked && $('#fNoAdvance').checked){ $('#fNoAdvance').checked=false; render(); } });
// 搜尋框單獨處理：勾選框一次只觸發一次沒差，但打字是每個按鍵都觸發一次
// render()（整個卡片格線重建 + 存一次篩選狀態到 localStorage），品牌名稱
// 打長一點、卡片一多，就會感覺到明顯的頓挫。加個短 debounce，等打完再重繪。
/* celine：「手機介面輸入搜尋的時候常常顯示無結果，電腦比較沒有這種問題」。
   原因是注音／拼音輸入法：還在選字的時候瀏覽器就一直送 input 事件，
   欄位裡是「ㄕㄡ」「shou」這種還沒組好的字，拿去比對當然一筆都找不到，
   畫面就閃「沒有符合的優惠」。桌機打字多半一次就是完整的字，所以比較少遇到。
   解法是照 IME 的 composition 事件：選字中不重畫，選完（compositionend）再比對一次。 */
let qDebounceTimer=null, Q_COMPOSING=false;
$('#q').addEventListener('compositionstart',()=>{ Q_COMPOSING=true; });
$('#q').addEventListener('compositionend',()=>{
  Q_COMPOSING=false;
  clearTimeout(qDebounceTimer);
  qDebounceTimer=setTimeout(render,120);
});
$('#q').addEventListener('input',()=>{
  if(Q_COMPOSING) return;          // 還在選字，先不要比對
  clearTimeout(qDebounceTimer);
  qDebounceTimer=setTimeout(render,200);
});

$('#btnClearFilters').onclick=()=>{
  $('#q').value='';
  $('#fVerified').checked=false; $('#fLive').checked=true; $('#fReported').checked=false;
  $('#fHasComments').checked=false; $('#fNoCompanion').checked=false; $('#fTransferable').checked=false;
  $('#fExactRegion').checked=false; $('#fNoAdvance').checked=false; $('#fNeedAdvance').checked=false; $('#fNextMonth').checked=false;
  $('#fMonthFrom').value=''; $('#fMonthTo').value='';
  $('#fHideUsed').checked=false; $('#fKeepUnknown').checked=false; activeCatEx.clear();
  activeCat.clear(); activeFree.clear(); activeTiming.clear(); activeRegion.clear(); activeMemType.clear();
  activeSpend.clear(); activeDistrict.clear();
  HOURS_F.mode=''; buildHoursControls();
  $$('#timingChips .chip, #freeChips .chip, #cats .chip, #regionChips .chip, #memChips .chip, #spendChips .chip, #catsEx .chip')
    .forEach(c=>c.setAttribute('aria-pressed',c.dataset.v===''));
  render();
};

// 跟上面 #btnClearFilters 幾乎一樣，差別是「不清掉搜尋框」——用在「搜尋有找到，
// 但被篩選擋住了」那個提示，使用者通常還是想看剛剛搜的關鍵字，只是想拿掉篩選。
$('#btnEmptyClearFilters').onclick=()=>{
  $('#fVerified').checked=false; $('#fLive').checked=true; $('#fReported').checked=false;
  $('#fHasComments').checked=false; $('#fNoCompanion').checked=false; $('#fTransferable').checked=false;
  $('#fExactRegion').checked=false; $('#fNoAdvance').checked=false; $('#fNeedAdvance').checked=false; $('#fNextMonth').checked=false;
  $('#fMonthFrom').value=''; $('#fMonthTo').value='';
  $('#fHideUsed').checked=false; $('#fKeepUnknown').checked=false; activeCatEx.clear();
  activeCat.clear(); activeFree.clear(); activeTiming.clear(); activeRegion.clear(); activeMemType.clear();
  activeSpend.clear(); activeDistrict.clear();
  HOURS_F.mode=''; buildHoursControls();
  $$('#timingChips .chip, #freeChips .chip, #cats .chip, #regionChips .chip, #memChips .chip, #spendChips .chip, #catsEx .chip')
    .forEach(c=>c.setAttribute('aria-pressed',c.dataset.v===''));
  render();
};

$('#btnOnlyNew').onclick=()=>{
  onlyNewActive=!onlyNewActive;
  $('#btnOnlyNew').classList.toggle('active',onlyNewActive);
  $('#btnOnlyNew').textContent = onlyNewActive?'顯示全部':'只看新的';
  render();
};
$('#btnDismissNew').onclick=()=>{
  $('#newOffersBanner').classList.add('hidden');
  if(onlyNewActive){ onlyNewActive=false; render(); }
};

/* ---- 手機篩選底部彈出視窗 ---- */
const isMobile=()=>window.matchMedia
  ? window.matchMedia('(max-width:768px)').matches
  : window.innerWidth<=768;
function openFilterSheet(){
  $('#filterSheet').classList.add('open'); $('#filterBackdrop').classList.add('open');
  loadHoursAvail();     // v183：打開篩選才問有沒有分店營業時間（問過就不再問）
  // 只有手機的底部彈出視窗需要鎖背景捲動；桌機是就地展開的區塊，鎖了反而不能捲頁
  // 同理，也只有手機的彈出視窗需要「按返回鍵關視窗」——不然按返回鍵會被
  // 誤判成要離開網站／App，跳出「再按一次返回鍵可以離開」的提示，卻沒把
  // 篩選視窗關掉，使用者會覺得返回鍵沒反應。
  if(isMobile()){ document.body.style.overflow='hidden'; pushDlgHistory(); }
}
function closeFilterSheet(){
  $('#filterSheet').classList.remove('open'); $('#filterBackdrop').classList.remove('open');
  document.body.style.overflow='';
  consumeDlgHistory();
}
function toggleFilterSheet(){
  $('#filterSheet').classList.contains('open')?closeFilterSheet():openFilterSheet();
}

/* ---- 手機排序底部彈出視窗：跟篩選共用同一套 .controls/.controls-backdrop
   開關機制，選項本身直接從 #sort 的 <option> 讀出來，不用兩邊各維護一份
   排序清單。 ---- */
function renderSortOptions(){
  const cur=$('#sort').value;
  $('#sortOptions').innerHTML = $$('#sort option').map(opt=>`
    <button type="button" class="sort-opt${opt.value===cur?' on':''}" data-v="${esc(opt.value)}">
      <span>${esc(opt.textContent)}</span>
      ${opt.value===cur?'<svg class="chk" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>':''}
    </button>`).join('');
  $$('#sortOptions .sort-opt').forEach(b=>b.onclick=()=>{
    $('#sort').value=b.dataset.v;
    $('#sort').dispatchEvent(new Event('input',{bubbles:true}));
    closeSortSheet();
  });
}
function updateSortTriggerLabel(){
  const sel=$('#sort'); const label=$('#sortTriggerLabel');
  if(!sel||!label) return;
  label.textContent = sel.options[sel.selectedIndex]?.textContent || '排序';
}
function openSortSheet(){
  renderSortOptions();
  $('#sortSheet').classList.add('open'); $('#sortBackdrop').classList.add('open');
  if(isMobile()){ document.body.style.overflow='hidden'; pushDlgHistory(); }
}
function closeSortSheet(){
  $('#sortSheet').classList.remove('open'); $('#sortBackdrop').classList.remove('open');
  document.body.style.overflow='';
  consumeDlgHistory();
}
$('#btnOpenSort').onclick=openSortSheet;
$('#btnCloseSort').onclick=closeSortSheet;
$('#sortBackdrop').onclick=closeSortSheet;

$('#lbPeriod').onchange=()=>{
  const monthly=$('#lbPeriod').value==='month';
  $('#lbMonthWrap').classList.toggle('hidden',!monthly);
  if(monthly && !$('#lbMonth').value) $('#lbMonth').value=ISO(new Date()).slice(0,7);
  loadBoard();
};
$('#lbMonth').onchange=loadBoard;
$('#btnOpenFilter').onclick=toggleFilterSheet;
$('#btnCloseFilter').onclick=closeFilterSheet;
$('#filterBackdrop').onclick=closeFilterSheet;

/* ===================================================================== */
const CMT_SHOW=8;   // 留言超過這個數量先收合，避免討論串把視窗拉得太長
/* 嵐：「留言太多要可以一次滑到底，也要有摺疊留言的功能，太長了」「一開始可以只看到有
   留言的，只有已使用的不用特別標（如果使用數＞10）」 */
const REP_QUIET_OVER=10;   // 回報超過這麼多筆，沒寫字的先收成一行
const TXT_CLAMP=140;       // 超過這麼多字的留言／回報備註先摺起來
function clampHtml(text, cls){
  const t=String(text||'');
  return t.length>TXT_CLAMP
    ? `<div class="${cls} clamp">${esc(t)}</div><button type="button" class="txt-more">展開全文</button>`
    : `<div class="${cls}">${esc(t)}</div>`;
}
let dtlId=null;
// 目前這筆優惠「大家實際花多少」的彙總（{n,avg,min,max}），沒人填就是 null
let DTL_SPEND=null;
// 留言送出後「要不要順便回報使用結果」的提示，原本是 confirm() 系統彈窗，
// 太容易被當成一般跳窗按掉、根本沒看清楚在問什麼。改成留言區裡一個常駐的
// 提示卡片，openDetail() 重繪畫面時如果偵測到剛剛送出留言的是這一筆，就把
// 卡片插進去；點「我用過了」或叉掉才會消失，不會自動不見。
let POST_COMMENT_REPORT_PROMPT_ID=null;
// 反過來的方向：送出使用回報（第一次「我用過了」，不是編輯舊回報）以後，
// 也順勢問一句要不要留言分享心得，或者這筆優惠內容有沒有需要修正的地方——
// 跟上面留言→回報的提示同一套「常駐卡片」做法，不用 confirm() 系統跳窗。
let POST_REPORT_PROMPT_ID=null;
// 留言／使用回報只在點「留言」按鈕打開的獨立視窗裡看得到，
// 主列表卡片上完全不顯示留言內容，只有一個帶數字的按鈕。
/* 卡片點任一處都會開這個視窗：上半部是這筆優惠的完整內容（手機電腦一致，
   不像卡片上會被截斷），下半部才是使用回報與留言。 */
// 管理員審核前直接改過投稿內容的話，投稿人自己（或管理員）看細節時要能看到
// 「被改了哪」，欄位名稱對照沿用跟「修改建議」新舊對照一樣的 EDIT_FIELD_LABEL。
function adminEditDiffHtml(o){
  if(!o.adminEditDiff) return '';
  const canSee = myProfile?.is_admin || (me && o.submittedBy===me.id);
  if(!canSee) return '';
  const label=k=>(typeof EDIT_FIELD_LABEL!=='undefined'&&EDIT_FIELD_LABEL[k])||k;
  const fmt=v=>(typeof fmtEditVal!=='undefined')?fmtEditVal(v):String(v??'—');
  const rows=Object.entries(o.adminEditDiff).map(([k,v])=>
    `<div class="sub-item"><b>${esc(label(k))}</b><span>
       <span style="color:var(--ink-3);text-decoration:line-through">${esc(fmt(v.from))}</span>
       　→　<span style="color:var(--free);font-weight:700">${esc(fmt(v.to))}</span></span></div>`).join('');
  return `<div class="sub-list" style="margin-top:8px">
    <div class="dl-head">管理員審核時調整了以下欄位</div>${rows}
  </div>`;
}
// 上架後的修改歷史：誰都看得到，跟「adminEditDiffHtml」（只有投稿人／管理員
// 看得到的「審核前 vs 發布」對照）不一樣，這裡是「發布之後又被改了什麼」，
// 資料來自 offer_edit_history（schema_v40），不管是管理員直接編輯還是核可
// 使用者建議修改，資料庫 trigger 都會自動記一筆，前端純顯示不用自己算 diff。
function editHistoryHtml(rows){
  if(!rows || !rows.length) return '';
  const label=k=>(typeof EDIT_FIELD_LABEL!=='undefined'&&EDIT_FIELD_LABEL[k])||k;
  const fmtVal=v=>{
    if(v==null||v==='') return '—';
    if(Array.isArray(v)) return v.length?v.join('、'):'—';
    if(v===true) return '是'; if(v===false) return '否';
    return String(v);
  };
  const rowsHtml=rows.map(h=>{
    const changes=Object.entries(h.changes||{}).map(([k,v])=>
      `<div style="margin-top:2px"><span style="color:var(--ink-2)">${esc(label(k))}</span>
        <span style="color:var(--ink-3);text-decoration:line-through">${esc(fmtVal(v.from))}</span>
        　→　<span style="color:var(--free);font-weight:700">${esc(fmtVal(v.to))}</span></div>`).join('');
    return `<div class="sub-item">
      <b>${esc(fmtDT(h.created_at))}</b>
      <span style="color:var(--ink-3);font-size:.78rem">${esc(h.actor_name||'管理員')}${h.reason?'．'+esc(h.reason):''}</span>
      <div style="font-size:.82rem">${changes}</div>
    </div>`;
  }).join('');
  /* 嵐：「修改歷史也可以收合」。這一段會隨著每次改版一直長，擺在詳情視窗
     中間很佔位置，但它又是「想查的時候一定要找得到」的東西。用原生的
     <details>：預設收著、點一下展開，不用自己寫任何 JS 或狀態。 */
  return `<details class="sub-list hist-fold" style="margin-top:8px">
    <summary class="dl-head">修改歷史（${rows.length}）</summary>${rowsHtml}
  </details>`;
}
// celine 回饋：店家如果有人新增修改建議，要能夠在詳細頁面看得到——之前
// 只有 1) 管理員審核區塊 2) 登入後首頁的「待審投稿/修改建議」全站預覽區
// 看得到，優惠自己的詳情彈窗完全沒顯示。這裡跟 editHistoryHtml（已套用的
// 修改歷史）並列放在同一顆彈窗，讓人一眼看到「已經有人提過同樣的建議」，
// 不用再重複投稿一次。新舊對照沿用跟全站預覽區同一套 editDiffRowsHtml。
function pendingOfferEditsHtml(rows){
  if(!rows || !rows.length) return '';
  const cards=rows.map(e=>{
    const diff=editDiffRowsHtml(e);
    return `<div class="sub-item" style="display:block">
      <div class="meta"><span>提議者：${esc(e.proposed_by_name||'匿名')}</span>
        <span>${esc(fmtD(e.created_at))}</span></div>
      ${e.reason?`<div style="margin-top:4px;font-size:.82rem;color:var(--ink-2)">原因：${esc(e.reason)}</div>`:''}
      ${diff||'<div class="hint" style="margin-top:6px">（沒有偵測到欄位差異）</div>'}
    </div>`;
  }).join('');
  return `<div class="sub-list" style="margin-top:8px">
    <div class="dl-head">目前有 ${rows.length} 筆待審的修改建議</div>${cards}
  </div>`;
}
/* ---- 在 Google 地圖找附近分店 ----
   celine 回饋：多一個連到 Google Map 的按鈕。這顆不需要任何分店資料（「附近」功能要的
   分店座標還在 feature/geo 分支、要整個做完才上線），就是用品牌名稱開 Google 地圖搜尋——
   Google 會用使用者自己手機的位置排出附近的分店，所以現在就能上線。
   品牌名稱先整理過再拿去搜：「紅茶老爹(限板橋裕民店)」要搜「紅茶老爹 板橋裕民店」，只搜
   品牌會跳出一堆不適用的分店；「屋莎洋食鬆餅屋（Woosa）」這種括號裡的英文名去掉，免得
   搜尋字太長反而找不到。只適用一個縣市的優惠順便帶縣市（避免跳到外縣市的同名店）；
   全台或多個縣市就不帶，交給 Google 用使用者位置判斷。 ---- */
/* ---- 「📍 地圖」的功能介紹小卡 ----
   celine：地圖按鈕要有個地方介紹一下，不然沒人知道有這顆。做成列表最上面一句話＋
   箭頭指向卡片上的按鈕，看過就不用再看：按 ✕、或真的按過地圖按鈕，就永久收起來。 ---- */
function mapTipDone(){
  try{ return !!localStorage.getItem('sxr_map_tip_done'); }catch{ return true; }
}
function markMapTipDone(){
  try{ localStorage.setItem('sxr_map_tip_done','1'); }catch{}
  $('#mapTipBanner')?.classList.add('hidden');
}
function renderMapTip(){
  const el=$('#mapTipBanner'); if(!el) return;
  // 列表是空的（搜尋沒結果／還沒載入）時不用講，旁邊根本沒有卡片可以指
  const hasCards=!!$('#grid')?.querySelector('.card');
  el.classList.toggle('hidden', mapTipDone() || !hasCards);
}
$('#btnDismissMapTip').onclick=markMapTipDone;

function mapsSearchQuery(o){
  let brand=String(o?.brand||'');
  const only=brand.match(/[（(]\s*限\s*([^）)]*)[）)]/);
  brand=brand.replace(/[（(][^）)]*[）)]/g,' ');
  if(only) brand+=' '+only[1].trim();
  brand=brand.replace(/\s+/g,' ').trim();
  const regs=(o?.regions||[]).filter(r=>r&&r!=='全台');
  // 品牌名稱本身已經含縣市（「台中長榮桂冠酒店」vs 地區「台中市」）就不重複帶，比對時去掉市／縣字尾
  const county=regs.length===1?regs[0]:'';
  return county && !brand.includes(county.replace(/[市縣]$/,'')) ? `${brand} ${county}` : brand;
}
function mapsSearchUrl(o){
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsSearchQuery(o))}`;
}

function offerFactsHtml(o){
  if(!o) return '';
  const ex=expText(o), pu=pulseText(o);
  const kv=(k,v)=>`<div class="sub-item"><b>${esc(k)}</b><span class="fact-v">${esc(v??'—')}</span></div>`;
  return `<div class="dtl-facts">
    <div class="row" style="gap:5px;margin-bottom:8px">
      ${o.timing.includes('當日')?`<span class="flag today">${esc(o.timing)}</span>`
        :`<span class="flag">${esc(o.timing)}</span>`}
      ${nextMonthOk(o)?'<span class="flag" title="生日月過了，下個月還能用">用到下個月</span>':''}
      ${o.freeTier==='free_no_min'?'<span class="flag free">免費・無低消</span>':
        o.freeTier==='free_min'?'<span class="flag">免費・需消費</span>':
          o.freeTier==='bogo'?'<span class="flag">買一送一</span>':
          o.freeTier==='discount'?`<span class="flag">折扣${discountLabel(o.offer)?'・'+esc(discountLabel(o.offer)):''}</span>`:
          discountLabel(o.offer)?`<span class="flag">${esc(discountLabel(o.offer))}</span>`:''}
      ${o.minSpend!=null?`<span class="flag">低消 ${nt(o.minSpend)}</span>`:''}
      <span class="flag">${esc(MEM_LABEL[o.membershipType]||'會員')}</span>
      ${o.verified?'<span class="flag ok-flag">已查證</span>':'<span class="flag alert">未查證</span>'}
      ${o.valueTwd?`<span class="flag">約 ${nt(o.valueTwd)}</span>`:''}
      ${o.requiresCompanion?'<span class="flag alert">需同行</span>':''}
      ${o.transferable==='yes'?'<span class="flag free">免出示證件</span>':''}
    </div>
    <div class="sub-list">
      ${kv('優惠內容',o.offer)}
      ${kv('同行需求',o.requiresCompanion?'需要同行者才能用（例如內用買一送一）':'一個人也能用')}
      ${kv('本人出示證件',TRANSFER_LABEL[o.transferable]||TRANSFER_LABEL.unknown)}
      ${kv('使用條件',o.conditions||'—')}
      ${o.minSpend!=null?kv('低消',`${nt(o.minSpend)}（規定最低消費）`):''}
      ${o.expectedSpend!=null?kv('預計花費',`${nt(o.expectedSpend)}（投稿的人估的，實際看下面「大家實際花」）`):''}
      ${(isWeekHours(o.hours)||o.hoursNote)?kv('營業時間',hoursDetailText(o)):''}
      ${/* 嵐：「每人平均消費……讓人知道大概會花多少錢」。低消是規定，這一行是大家
           實際回報的，沒人填就不出現（寧可沒有，也不要給一個樣本數 1 的平均） */''}
      ${DTL_SPEND && DTL_SPEND.n ? kv('大家實際花',
        `平均 ${nt(DTL_SPEND.avg)}（${DTL_SPEND.n} 筆回報${DTL_SPEND.min!==DTL_SPEND.max
          ? `，${nt(DTL_SPEND.min)}～${nt(DTL_SPEND.max)}`:''}）`) : ''}
      ${kv('期限',o.validity||'—')}
      ${memberKv(o.membership)}
      ${kv('需提前',advText(o))}
      ${o.advanceNote?kv('提前說明',o.advanceNote):''}
      ${kv('適用地區',(o.regions.length?o.regions.join('、'):'未確認')+(o.regionNote?'　'+o.regionNote:''))}
      ${o.groupName?kv('所屬集團',o.groupName):''}
      ${ex?kv('檔期',ex):''}
      ${pu?kv('使用狀況',pu):''}
      ${o.status&&o.status!=='approved'?kv('狀態',({pending:'待審核',rejected:'未採用',archived:'已下架'})[o.status]||o.status):''}
      ${o.reviewNote?kv('審核備註',o.reviewNote):''}
    </div>
    ${adminEditDiffHtml(o)}
    ${o.brand?`<div class="row" style="margin-top:10px">
      <a class="btn sm dtl-map" onclick="markMapTipDone()" href="${esc(mapsSearchUrl(o))}" target="_blank" rel="noopener"
        title="用 Google 地圖找附近的分店">📍 在 Google 地圖找附近分店</a></div>`:''}
    ${(o.sources&&o.sources.length)?`<div class="meta" style="margin-top:8px">
      ${o.sources.filter(s=>safeHref(s&&s.url)).map(s=>`<span>${esc(s.tierLabel||TIER_LABEL[s.tier]||'來源')}
        <a href="${esc(safeHref(s.url))}" target="_blank" rel="noopener nofollow">連結↗</a></span>`).join('')}
    </div>`:''}
  </div>`;
}

/* ---- 使用回報、留言按愛心（v61 原本是 👍，v88 改成愛心）----
   celine 回饋：「不知道能不能幫回報人或是分享經驗的人按讚，有些他們提供的資訊很好、很想
   按讚」。按鈕一開始是隱藏的，等數字查回來才顯示——資料庫還沒跑 v61（表不存在）的話查詢
   會失敗，這時整個功能就不出現，不會變成一顆按了只會噴錯的按鈕。
   自己的回報／留言看得到幾顆愛心但不能按（資料庫也會擋）；沒登入按下去提示登入。
   按下去先改畫面再送出，失敗才改回來，手機上按了立刻有反應。
   v88 只改外觀與文案，資料表還是 report_likes／comment_likes（不用再跑 SQL）。 ---- */
function likeBtnHtml(kind, x){
  const own = !!(me && x.user_id===me.id);
  return `<button type="button" class="btn sm like-btn hidden" data-kind="${kind}" data-id="${esc(String(x.id))}"
    data-owner="${own?'1':''}" aria-pressed="false"><span class="like-ic">♡</span> <span class="like-n">0</span></button>`;
}
function setLikeBtn(b, n, mine){
  b.querySelector('.like-n').textContent = n;
  // 空心／實心分開，不用只靠顏色看出按過沒按過
  b.querySelector('.like-ic').textContent = mine ? '♥' : '♡';
  b.setAttribute('aria-pressed', String(mine));
  b.setAttribute('aria-label', `愛心 ${n}`);
  b.classList.toggle('on', mine);
  b.title = b.dataset.owner ? '不能幫自己按愛心' : mine ? '收回愛心' : '這則很有幫助';
}
async function loadHelpfulLikes(root, reports, comments, pre){
  const rIds=(reports||[]).map(x=>x.id), cIds=(comments||[]).map(x=>x.id);
  const none=Promise.resolve({data:[],error:null});
  // v184：詳情一次拿齊（offer_detail_bundle）的話愛心已經在裡面了，不用再問兩次
  const [rl,cl]=pre ? [{data:pre.rl,error:null},{data:pre.cl,error:null}] : await Promise.all([
    rIds.length ? sb.from('report_likes').select('report_id,user_id').in('report_id',rIds) : none,
    cIds.length ? sb.from('comment_likes').select('comment_id,user_id').in('comment_id',cIds) : none]);
  if(rl.error || cl.error) return;
  const tally=(rows,key)=>{
    const m=new Map();
    (rows||[]).forEach(x=>{
      const k=String(x[key]), e=m.get(k)||{n:0,mine:false};
      e.n++; if(me && x.user_id===me.id) e.mine=true;
      m.set(k,e);
    });
    return m;
  };
  const maps={report:tally(rl.data,'report_id'), comment:tally(cl.data,'comment_id')};
  root.querySelectorAll('.like-btn').forEach(b=>{
    const e=maps[b.dataset.kind].get(b.dataset.id)||{n:0,mine:false};
    setLikeBtn(b, e.n, e.mine);
    b.disabled = !!b.dataset.owner;
    b.classList.remove('hidden');
    b.onclick = ev=>{ ev.stopPropagation(); toggleHelpfulLike(b); };
  });
}
async function toggleHelpfulLike(b){
  if(!me){ alert('登入後就可以幫有幫助的回報和留言按愛心。'); return; }
  if(b.dataset.owner) return;
  const isReport = b.dataset.kind==='report';
  const table = isReport ? 'report_likes' : 'comment_likes';
  const col = isReport ? 'report_id' : 'comment_id';
  const id = Number(b.dataset.id);
  const wasOn = b.getAttribute('aria-pressed')==='true';
  const n = Number(b.querySelector('.like-n').textContent)||0;
  setLikeBtn(b, Math.max(0, n+(wasOn?-1:1)), !wasOn);
  b.disabled = true;
  const {error} = wasOn
    ? await sb.from(table).delete().eq(col,id).eq('user_id',me.id)
    : await sb.from(table).insert({[col]:id, user_id:me.id});
  b.disabled = false;
  if(error){ setLikeBtn(b, n, wasOn); alert('按愛心失敗：'+zhErr(error)); }
}

/* 評分元件（rateHtml/dtlStars）本來就一直顯示在詳情視窗裡，不用另外生一套
   新的回饋表單——這裡只是捲過去、短暫發光提醒使用者「就是這裡」。
   詳情視窗的「評分」按鈕跟「用過的店給個星等」那張小卡片共用。 */
function flashRateBox(root){
  const box=root?.querySelector('.rate-box');
  if(!box) return;
  box.scrollIntoView({behavior:'smooth',block:'center'});
  box.classList.remove('rate-highlight'); void box.offsetWidth;
  box.classList.add('rate-highlight');
  setTimeout(()=>box.classList.remove('rate-highlight'),1600);
}
/* v184：詳情要的東西一次拿齊。這支叫不到（schema_v184 還沒跑）的話，這次造訪之後都不再試，
   直接走原本分開查的路；其他錯誤（網路一時不通）只是這一次退回去。 */
let DETAIL_BUNDLE_OK=true;
/* v195：沒登入的人看到的詳情每個人都一樣（offer_detail_bundle 是 security invoker，
   anon 讀到的就是公開的那一份），交給 Worker 的 /detail 存 10 分鐘大家共用。
   11/16～17 一天 offer_detail_bundle 2,443 次，是瀏覽器直接打 Supabase 的第一名。
   登入的人照樣直接問（有自己的評分、剛留的言要馬上看到）。
   Worker 還沒更新（404）就這次造訪不再試，改回直接問。 */
let DETAIL_EDGE_OK=true;
async function detailFromEdge(id){
  if(me || !edgeApi() || !DETAIL_EDGE_OK) return null;
  try{
    const r=await fetch(`${edgeApi()}/detail?id=${Number(id)}`);
    if(r.status===404){ DETAIL_EDGE_OK=false; return null; }
    if(!r.ok) return null;
    const j=await r.json();
    const d=j?.data;
    return d && ['comments','reports','history','names','report_likes','comment_likes'].every(k=>Array.isArray(d[k])) ? d : null;
  }catch{ return null; }
}
async function loadDetailBundle(id){
  if(!DETAIL_BUNDLE_OK || !/^\d+$/.test(String(id))) return null;
  const edge=await detailFromEdge(id);
  if(edge) return edge;
  try{
    const {data,error}=await sb.rpc('offer_detail_bundle',{p_offer_id:Number(id)});
    if(error){
      if(/offer_detail_bundle|PGRST202|42883|does not exist|schema cache/i.test(`${error.code||''} ${error.message||''}`))
        DETAIL_BUNDLE_OK=false;
      return null;
    }
    const ok=data && ['comments','reports','history','names','report_likes','comment_likes'].every(k=>Array.isArray(data[k]));
    return ok ? data : null;
  }catch{ return null; }
}
/* v195：登入的人每點開一筆詳情，就另外問一次「這筆有沒有待審的修改建議」——
   11/16～17 一天 970 次。待審的修改建議全站加起來才幾筆，改成一次拿全部（5 分鐘內共用），
   點開哪一筆就從裡面挑。自己剛送出修改建議時清掉，下次點開會重拿。 */
let PENDING_EDITS_ALL=null, PENDING_EDITS_AT=0;
const PENDING_EDITS_TTL_MS=5*60*1000;
async function pendingEditsFor(id){
  if(!me) return null;
  if(!PENDING_EDITS_ALL || Date.now()-PENDING_EDITS_AT>PENDING_EDITS_TTL_MS){
    const {data,error}=await sb.from('offer_edits_pending_preview').select('*')
      .order('created_at',{ascending:false}).limit(300);
    if(error) return (await sb.from('offer_edits_pending_preview').select('*').eq('offer_id',id)
      .order('created_at',{ascending:false})).data;
    PENDING_EDITS_ALL=data||[]; PENDING_EDITS_AT=Date.now();
  }
  return PENDING_EDITS_ALL.filter(e=>String(e.offer_id)===String(id));
}
function forgetPendingEdits(){ PENDING_EDITS_ALL=null; PENDING_EDITS_AT=0; }
async function openDetail(id, fallback=null, focusRate=false){
  if(!LIVE){ alert(offlineMsg('讀不到留言')); return; }
  dtlId=id;
  // 一般卡片點進來的都在 OFFERS（已上架）裡找得到；「我的投稿」「已通過清單」
  // 這種管理／自助視角，項目可能還是待審或未上架，OFFERS 裡沒有，就用呼叫端
  // 已經拿到的原始資料（fromRow() 轉過的）當備援，內容照樣完整可看。
  const o=OFFERS.find(x=>String(x.id)===String(id)) || fallback;
  // 管理員在詳情頁也看得到編號（要合併／刪除／回報問題時用得上）
  $('#dtlBrand').innerHTML=esc(o?.brand||'')
    +(myProfile?.is_admin?` <span class="oid">#${esc(String(id))}</span>`:'');
  $('#dtlOffer').textContent=o?.offer||'';
  const dtlWishBtn=$('#btnDtlWish');
  dtlWishBtn.dataset.id=id;
  dtlWishBtn.setAttribute('aria-pressed', String(WISH.has(String(id))));
  // 管理員點進詳細頁常常是想順手改內容（例如看到過期資訊），之前只能回審核
  // 分頁的清單找到同一筆才能編輯，現在詳細頁直接放一顆「編輯（管理員）」，
  // 對已上架的優惠直接進管理員編輯模式，不用再繞回清單裡找。
  const dtlEditBtn=$('#dtlAdminEdit');
  dtlEditBtn.classList.toggle('hidden', !(myProfile?.is_admin && o?.status==='approved'));
  dtlEditBtn.onclick=()=>{ $('#dlgDetail').close(); startEditOffer(id, true, false); };
  /* 「我用過了」：先把詳情關掉再開回報視窗。兩個 <dialog> 疊著開的話，
     手機上回報那張會被詳情的捲動鎖住，按鈕點得到但畫面推不動。 */
  $('#btnDtlReport').onclick=()=>{ $('#dlgDetail').close(); openReport(id); };
  // v209 不想看到這家（再按一次放回來）
  const hideBtn=$('#btnDtlHide');
  if(hideBtn){
    const hid=!!o?.brand && HIDDEN_BRANDS.has(o.brand);
    hideBtn.classList.toggle('hidden', !o?.brand);
    hideBtn.textContent = hid ? '👀 放回清單' : '🙈 不想看到這家';
    hideBtn.onclick=()=>{
      const on=!HIDDEN_BRANDS.has(o.brand);
      setBrandHidden(o.brand, on);
      $('#dlgDetail').close();
      showToast(on ? `「${o.brand}」藏起來了，清單跟地圖都不會出現。要放回來在篩選裡「藏起來的」` : `「${o.brand}」放回來了`);
    };
  }
  // 刪除：清單上找不到的舊優惠，從詳情頁也刪得掉（已通過清單只列最新 200 筆）
  const dtlDelBtn=$('#dtlAdminDelete');
  dtlDelBtn.classList.toggle('hidden', !myProfile?.is_admin);
  dtlDelBtn.onclick=async()=>{
    if(!await adminDeleteOffer(id)) return;
    $('#dlgDetail').close();
    loadOffers(true).then(render);
    if(myProfile?.is_admin) loadApproved();
  };
  const body=$('#dtlBody');
  DTL_SPEND=null;   // 這一筆的「大家實際花多少」，等下面的回報撈回來才算得出來
  // 先保留跟「留言＋評分區都載入完成」差不多的高度，
  // 免得留言／評分資料回來後視窗一次跳一大截（拖累 CLS）。
  body.innerHTML=offerFactsHtml(o)+'<div class="thread" style="min-height:min(260px,40vh)">載入中…</div>';
  $('#dlgDetail').showModal(); pushDlgHistory();
  const isAdmin=!!myProfile?.is_admin;
  /* v184：點開一筆詳情原本要分開問 6 張表（留言、回報、修改歷史、暱稱、兩種愛心），每個再加
     一個 OPTIONS——11/10 早上一小時 2,968 個請求裡佔了約 1,090 個。有 offer_detail_bundle
     （schema_v184）就一次拿齊；叫不到（SQL 還沒跑、或這次失敗）就照原本分開查。
     待審的修改建議只有登入的人看得到（那張 view 只給 authenticated），還是另外問。 */
  const bundle=await loadDetailBundle(id);
  if(dtlId!==id) return;
  let c, r, myR, eh, pe, preNames=null, preLikes=null;
  if(bundle){
    c=bundle.comments; r=bundle.reports; eh=bundle.history; myR={score:bundle.my_score};
    preNames=bundle.names; preLikes={rl:bundle.report_likes, cl:bundle.comment_likes};
    pe=me ? await pendingEditsFor(id) : null;
  } else [{data:c},{data:r},{data:myR},{data:eh},{data:pe}]=await Promise.all([
    sb.from('comments').select('id,body,created_at,is_hidden,user_id')
      .eq('offer_id',id).order('created_at',{ascending:false}).limit(50),
    // spent_twd（實際花多少，v81）用 select('*') 帶回來——明列欄位的話，
    // 還沒跑 v81 的站台會因為「沒有這一欄」整支查詢失敗，連留言都看不到
    sb.from('usage_reports').select('*')
      .eq('offer_id',id).order('used_on',{ascending:false}).limit(30),
    me? sb.from('offer_ratings').select('score').eq('offer_id',id).eq('user_id',me.id).maybeSingle()
      : Promise.resolve({data:null}),
    // 上架後的修改歷史，誰都看得到（跟優惠內容本身一樣是公開資訊）——
    // 舊資料庫還沒跑 schema_v40 的話 data 會是 null/undefined，
    // 下面渲染時用 (eh||[]) 接住就好，不影響其他區塊正常顯示。
    sb.from('offer_edit_history').select('changes,reason,actor_name,created_at')
      .eq('offer_id',id).order('created_at',{ascending:false}).limit(10),
    // 這筆優惠目前是否有待審的修改建議（celine 回饋：之前只有管理員審核區
    // 跟首頁全站預覽區看得到，詳情彈窗完全沒顯示）。offer_edits_pending_
    // preview 只開放給登入使用者（跟全站預覽區同一個權限），未登入時不查，
    // 直接當作沒有資料，不影響其他區塊照常顯示。
    me? sb.from('offer_edits_pending_preview').select('*').eq('offer_id',id)
      .order('created_at',{ascending:false})
      : Promise.resolve({data:null})]);
  if(dtlId!==id) return;   // 使用者手快，已經切到別筆了，這批結果就不用了
  // v44 把 profiles 的讀取權限收緊成只能看自己那列，comments／usage_reports
  // 不能再直接 embed profiles(display_name) 撈到「別人」的暱稱（會變 null）。
  // 改成另外查一次 profiles_public（只公開暱稱/頭像，不含生日等敏感欄位）
  // 再自己 merge 回去，下面渲染邏輯（x.profiles?.display_name）維持不變。
  const uids=[...new Set([...(c||[]).map(x=>x.user_id),...(r||[]).map(x=>x.user_id)].filter(Boolean))];
  let nameMap={};
  if(preNames) nameMap=Object.fromEntries(preNames.map(p=>[p.id,p]));
  else if(uids.length){
    const {data:pp}=await sb.from('profiles_public').select('id,display_name').in('id',uids);
    nameMap=Object.fromEntries((pp||[]).map(p=>[p.id,p]));
  }
  (c||[]).forEach(x=>x.profiles=nameMap[x.user_id]||null);
  (r||[]).forEach(x=>x.profiles=nameMap[x.user_id]||null);
  // 嵐：「讓人知道去這家店領生日優惠大概會花多少錢」。有人填了「這次花多少」
  // 才算，失敗的那幾筆不算（沒領到的花費不代表領優惠要花多少）。
  const spends=(r||[]).filter(x=>x.result!=='failed' && Number.isFinite(Number(x.spent_twd)))
    .map(x=>Number(x.spent_twd));
  DTL_SPEND = spends.length ? {
    n:spends.length,
    avg:Math.round(spends.reduce((a,b)=>a+b,0)/spends.length),
    min:Math.min(...spends), max:Math.max(...spends)} : null;
  // 上面只撈了最近 30 筆回報。有全部的彙總（v164）就用全部的——跟卡片、篩選同一個數字
  if(SPEND.has(String(id))) DTL_SPEND=SPEND.get(String(id));
  const myScore=myR?.score||0;
  const R={success:['成功','ok'],partial:['部分','partial'],failed:['失敗','fail']};
  const cmts=c||[];
  const cmtHtml=x=>{
    const mine = me && x.user_id===me.id;
    return `<div class="cmt${x.is_hidden?' hidden-cmt':''}" data-cid="${x.id}">
      <div class="who">${esc(x.profiles?.display_name||'匿名')}${adminEmailBtnHtml(x.user_id)}　${esc(fmtD(x.created_at))}
        ${x.is_hidden?'<span class="flag alert" style="margin-left:6px">已隱藏</span>':''}
        <span style="margin-left:auto;display:flex;gap:4px">
        ${x.is_hidden?'':likeBtnHtml('comment',x)}
        ${isAdmin?`<button class="btn sm cm-hide" data-cid="${x.id}" data-hide="${x.is_hidden?'0':'1'}"
          style="padding:2px 8px;font-size:.72rem">${x.is_hidden?'取消隱藏':'隱藏'}</button>`:''}
        ${(mine||isAdmin)?`<button class="btn sm cm-del" data-cid="${x.id}"
          style="padding:2px 8px;font-size:.72rem;border-color:var(--alert-line);color:var(--alert)">刪除</button>`:''}
        </span>
      </div>
      ${clampHtml(x.body,'body')}</div>`;
  };
  const shown=cmts.slice(0,CMT_SHOW), rest=cmts.slice(CMT_SHOW);
  const rateHtml=`<div class="rate-box">
    <div class="rate-head">
      <b>民眾評分</b>
      ${o?.ratingCount?`<span class="rate-avg">★ ${o.ratingAvg} / 5　<span class="lbl">${o.ratingCount} 人評分</span></span>`
        :'<span class="lbl">還沒有人評分</span>'}
    </div>
    ${me?`<div class="stars" id="dtlStars" data-id="${esc(id)}">
      ${[1,2,3,4,5].map(n=>`<button type="button" class="star-btn${n<=myScore?' on':''}" data-s="${n}"
        title="${n} 星">★</button>`).join('')}
      <span class="lbl" id="dtlStarMsg">${myScore?`你給了 ${myScore} 星`:'點星星評分'}</span>
      ${myScore?'<button type="button" class="btn sm" id="dtlUnrate" style="margin-left:6px">取消評分</button>':''}
    </div>`:'<div class="lbl">登入後可以評分</div>'}
  </div>`;
  const showCommentReportPrompt = POST_COMMENT_REPORT_PROMPT_ID===id;
  POST_COMMENT_REPORT_PROMPT_ID=null;
  const showReportFollowupPrompt = POST_REPORT_PROMPT_ID===id;
  POST_REPORT_PROMPT_ID=null;
  const repRowsHtml=list=>list.map(x=>`<div class="rep rep-full"><span>${esc(x.used_on)}</span>
      <span class="${R[x.result][1]}">${R[x.result][0]}</span>
      ${x.saved_twd?`<span>省 ${nt(x.saved_twd)}</span>`:''}
      ${x.store?`<span style="color:var(--ink-3)">${esc(x.store)}</span>`:''}
      <span style="color:var(--ink-3);font-size:.75rem;margin-left:auto">${esc(x.profiles?.display_name||'匿名')}</span>
      ${likeBtnHtml('report',x)}
      ${me&&x.user_id===me.id?`<button type="button" class="btn sm dtl-rep-edit" data-rid="${esc(x.id)}"
        style="padding:2px 8px;font-size:.72rem">編輯</button>`:''}
      ${x.note?clampHtml(x.note,'rep-note'):''}
    </div>`).join('');
  const nRep=(r||[]).length;
  // v165「我要能直接看到我在這家店花了多少跟省多少」：詳情裡也寫出來
  const mine=me ? myShopRows().find(x=>String(x.offer_id)===String(id)) : null;
  const mineHtml=mine?`<div class="my-shop-here">你在這家用了 ${mine.n} 次：${moneyLine(mine.spent, mine.filled, mine.n, mine.saved)}</div>`:'';
  body.innerHTML=offerFactsHtml(o)+pendingOfferEditsHtml(pe||[])+editHistoryHtml(eh||[])+mineHtml+rateHtml+`<div class="thread">
    ${(nRep||cmts.length)?`<div class="thread-bar">
      <span>使用回報 ${nRep>=30?'最近 30':nRep} 筆・留言 ${cmts.length} 則</span>
      <button type="button" class="btn sm th-fold" aria-expanded="true">收起</button>
      <button type="button" class="btn sm th-bottom">↓ 到最下面</button></div>`:''}
    <div class="thread-prompts">
    ${showCommentReportPrompt?`<div class="new-banner" id="postCommentReportPrompt" style="margin-bottom:10px">
      <span class="nb-icon" aria-hidden="true">✅</span>
      <div style="flex:1">留言送出了！要不要順便回報一下你用過的結果？</div>
      <button type="button" class="btn sm primary" id="btnInlineReport">我用過了</button>
      <button type="button" class="btn plain" id="btnDismissCommentPrompt" aria-label="關閉提示">✕</button>
    </div>`:''}
    ${showReportFollowupPrompt?(()=>{
      /* celine：「記得提醒使用完優惠可以評分」。本來評分只是句子裡三件事的其中一件，
         看起來跟「留言」「建議修改」一樣重。
         三種人要講三種話——**沒有評分按鈕的人就不要跟他說「給它幾顆星」**：
           還沒評分的會員 → 整句只講評分
           已經評過的會員 → 問留言
           訪客（評分要登入）→ 問留言 */
      const canRate = !!me && !MY_RATED.has(String(id));
      const line = canRate ? '<b>用得還順利嗎？給它幾顆星</b>，別人就知道值不值得跑一趟。'
                           : '要不要留個言說說好不好用？';
      return `<div class="new-banner" id="postReportFollowupPrompt" style="margin-bottom:10px">
      <span class="nb-icon" aria-hidden="true">✅</span>
      <div style="flex:1">回報送出了！${line}</div>
      ${canRate?`<button type="button" class="btn sm primary" id="btnInlineRate">評分</button>`:''}
      <button type="button" class="btn sm${canRate?'':' primary'}" id="btnInlineComment">留言</button>
      ${me?`<button type="button" class="btn sm" id="btnInlineSuggestEdit">建議修改</button>`:''}
      <button type="button" class="btn plain" id="btnDismissReportPrompt" aria-label="關閉提示">✕</button>
    </div>`;})():''}
    </div><div class="thread-body">
    ${(()=>{
      const rs=r||[];
      // 回報很多的時候，只寫了「用過了」、沒寫字的收成一行統計；有寫字的照樣列出來
      const quietMode=rs.length>REP_QUIET_OVER;
      const loud=quietMode?rs.filter(x=>x.note):rs, quiet=quietMode?rs.filter(x=>!x.note):[];
      const cnt=k=>quiet.filter(x=>x.result===k).length;
      return repRowsHtml(loud)
        + (quiet.length?`<div class="rep-quiet-sum">另外 ${quiet.length} 筆只回報了用過、沒寫字
            （成功 ${cnt('success')}${cnt('partial')?`・部分 ${cnt('partial')}`:''}${cnt('failed')?`・失敗 ${cnt('failed')}`:''}）
            <button type="button" class="btn sm rep-quiet-show">列出來</button></div>
          <div class="rep-quiet hidden">${repRowsHtml(quiet)}</div>`:'')
        + (rs.length?'':'<div style="color:var(--ink-3);padding:5px 0">還沒有使用回報</div>');
    })()}
    <div class="cmt-list">${shown.map(cmtHtml).join('')}</div>
    ${rest.length?`<div class="cmt-rest hidden">${rest.map(cmtHtml).join('')}</div>
      <button class="btn sm cm-more" style="margin:4px 0">顯示全部 ${cmts.length} 則留言</button>`:''}
    ${!cmts.length?'<div style="color:var(--ink-3);padding:5px 0;font-size:.83rem">還沒有留言，第一個分享使用經驗吧</div>':''}
    </div>
    ${me?`<div class="field" style="margin-top:9px">
      <textarea class="ci" maxlength="800" placeholder="分享使用經驗"></textarea>
      <button class="btn sm primary cs" data-id="${esc(id)}" style="margin-top:5px">送出留言</button></div>`
     :'<div style="color:var(--ink-3);padding:6px 0">登入後可留言</div>'}</div>`;
  // DORIS 回饋：「送出後沒辦法修改再補充內容」。其實「我的」分頁的「我的使用回報」
  // 點進去就能編輯／刪除，但那個 panel 預設收合，大家又是在詳情頁看到自己的回報，
  // 自然會想在這裡改。自己的那幾筆直接給一顆「編輯」，開的是同一個回報視窗。
  loadHelpfulLikes(body, r, cmts, preLikes);
  body.querySelectorAll('.dtl-rep-edit').forEach(btn=>btn.onclick=()=>{
    const x=(r||[]).find(v=>String(v.id)===btn.dataset.rid);
    if(x) openReport(id, {...x, offers:{brand:o?.brand, offer:o?.offer}});
  });
  const more=body.querySelector('.cm-more');
  if(more) more.onclick=()=>{ body.querySelector('.cmt-rest').classList.remove('hidden'); more.remove(); };
  const quietBtn=body.querySelector('.rep-quiet-show');
  if(quietBtn) quietBtn.onclick=()=>{ body.querySelector('.rep-quiet').classList.remove('hidden'); quietBtn.closest('.rep-quiet-sum').remove(); };
  body.querySelectorAll('.txt-more').forEach(b=>b.onclick=()=>{
    b.previousElementSibling?.classList.remove('clamp'); b.remove();
  });
  const fold=body.querySelector('.th-fold');
  if(fold) fold.onclick=()=>{
    const open=fold.getAttribute('aria-expanded')!=='true';
    fold.setAttribute('aria-expanded', String(open));
    fold.textContent=open?'收起':'展開';
    body.querySelector('.thread-body').classList.toggle('hidden', !open);
  };
  // 一次滑到底：最下面是留言框（沒登入就是「登入後可留言」那一行）
  const toBottom=body.querySelector('.th-bottom');
  if(toBottom) toBottom.onclick=()=>{
    const last=body.querySelector('.thread').lastElementChild;
    last?.scrollIntoView({behavior:'smooth', block:'end'});
    body.querySelector('.ci')?.focus({preventScroll:true});
  };
  const inlineReportBtn=body.querySelector('#btnInlineReport');
  if(inlineReportBtn) inlineReportBtn.onclick=()=>{ body.querySelector('#postCommentReportPrompt')?.remove(); openReport(id); };
  const dismissPromptBtn=body.querySelector('#btnDismissCommentPrompt');
  if(dismissPromptBtn) dismissPromptBtn.onclick=()=>body.querySelector('#postCommentReportPrompt')?.remove();
  const inlineRateBtn=body.querySelector('#btnInlineRate');
  if(inlineRateBtn) inlineRateBtn.onclick=()=>{
    body.querySelector('#postReportFollowupPrompt')?.remove();
    flashRateBox(body);
  };
  // 從「用過的店給個星等」那張小卡片進來的，直接把人帶到評分那一格
  if(focusRate) setTimeout(()=>flashRateBox(body), 120);
  const inlineCommentBtn=body.querySelector('#btnInlineComment');
  if(inlineCommentBtn) inlineCommentBtn.onclick=()=>{
    body.querySelector('#postReportFollowupPrompt')?.remove();
    const ta=body.querySelector('.ci'); if(ta) ta.focus();
  };
  const inlineSuggestBtn=body.querySelector('#btnInlineSuggestEdit');
  if(inlineSuggestBtn) inlineSuggestBtn.onclick=()=>{
    body.querySelector('#postReportFollowupPrompt')?.remove();
    $('#dlgDetail').close();
    startEditOffer(id,false,true);
  };
  const dismissReportPromptBtn=body.querySelector('#btnDismissReportPrompt');
  if(dismissReportPromptBtn) dismissReportPromptBtn.onclick=()=>body.querySelector('#postReportFollowupPrompt')?.remove();
  [...body.querySelectorAll('.star-btn')].forEach(b=>b.onclick=async()=>{
    const score=Number(b.dataset.s);
    const {error}=await sb.from('offer_ratings')
      .upsert({offer_id:Number(id), user_id:me.id, score},{onConflict:'offer_id,user_id'});
    if(error){
      $('#dtlStarMsg').textContent=pubErrText(error,'評分失敗：',/relation|does not exist/i); return;
    }
    [...body.querySelectorAll('.star-btn')].forEach(x=>x.classList.toggle('on',Number(x.dataset.s)<=score));
    $('#dtlStarMsg').textContent=`你給了 ${score} 星`;
    if(!body.querySelector('#dtlUnrate')){
      const m=document.createElement('button'); m.type='button'; m.id='dtlUnrate'; m.className='btn sm';
      m.style.marginLeft='6px'; m.textContent='取消評分'; m.onclick=unrateHandler;
      $('#dtlStarMsg').insertAdjacentElement('afterend', m);
    }
    MY_RATED.add(String(id));
    renderRatedCta(); renderMyReports();
    await refreshOffers([id]); render(); renderTopRated();
  });
  async function unrateHandler(){
    const btn=body.querySelector('#dtlUnrate'); if(btn) btn.disabled=true;
    const {error}=await sb.from('offer_ratings').delete().eq('offer_id',Number(id)).eq('user_id',me.id);
    if(error){ if(btn) btn.disabled=false; alert('取消評分失敗：'+zhErr(error)); return; }
    [...body.querySelectorAll('.star-btn')].forEach(x=>x.classList.remove('on'));
    $('#dtlStarMsg').textContent='點星星評分';
    if(btn) btn.remove();
    MY_RATED.delete(String(id));
    renderRatedCta(); renderMyReports();
    await refreshOffers([id]); render(); renderTopRated();
  }
  const unrateBtn=body.querySelector('#dtlUnrate');
  if(unrateBtn) unrateBtn.onclick=unrateHandler;
  wireAdminEmailBtns(body);   // 留言旁的信封鈕（只有管理員看得到）
  [...body.querySelectorAll('.cm-hide')].forEach(b=>b.onclick=async()=>{
    b.disabled=true;
    const {error}=await sb.from('comments').update({is_hidden:b.dataset.hide==='1'}).eq('id',b.dataset.cid);
    if(error){ alert('操作失敗：'+zhErr(error)); b.disabled=false; return; }
    openDetail(id);
  });
  [...body.querySelectorAll('.cm-del')].forEach(b=>b.onclick=async()=>{
    if(!confirm('確定刪除這則留言？')) return;
    b.disabled=true;
    const {error}=await sb.from('comments').delete().eq('id',b.dataset.cid);
    if(error){ alert('刪除失敗：'+zhErr(error)); b.disabled=false; return; }
    openDetail(id);
    refreshOffers([id]).then(render);
  });
  const s=body.querySelector('.cs');
  if(s) s.onclick=async()=>{
    const ta=body.querySelector('.ci'), val=ta.value.trim();
    if(!val) return; s.disabled=true;
    const {error}=await sb.from('comments').insert({offer_id:Number(id),user_id:me.id,body:val});
    s.disabled=false;
    if(error){ alert('留言失敗：'+zhErr(error)); return; }
    // 會留言分享心得的人，多半是真的用過了，順勢問一句要不要順便回報。
    // 原本用 confirm() 系統跳窗問，太容易被當一般彈窗按掉、沒看清楚在問
    // 什麼；改成 openDetail() 重繪時插入留言區裡的常駐提示卡片。
    POST_COMMENT_REPORT_PROMPT_ID=id;
    openDetail(id);
    refreshOffers([id]).then(render);   // 背景同步卡片上的留言數徽章（v210：只抓這一筆）
  };
}
$('#btnDtlClose').onclick=()=>$('#dlgDetail').close();
$('#btnDtlX').onclick=()=>$('#dlgDetail').close();
// 分享連結：帶 ?offer=ID 查詢字串（不是 hash——hash 已經被 OAuth 導回時用來帶
// error/token，另外 pushDlgHistory() 也在用瀏覽器紀錄做「返回鍵關視窗」，
// 用 hash 存 offer id 容易互相打架，query string 完全不相干，比較安全）。
// 對方打開連結後，boot 流程裡的 openDeepLinkedOffer() 會自動幫他把這張卡片
// 的詳情打開。
$('#btnDtlShare').onclick=async()=>{
  const btn=$('#btnDtlShare');
  if(!dtlId) return;
  const url=`${location.origin}${location.pathname}?offer=${encodeURIComponent(dtlId)}`;
  try{
    await navigator.clipboard.writeText(url);
    btn.classList.add('copied');
    setTimeout(()=>btn.classList.remove('copied'),1500);
  }catch{
    prompt('複製失敗，手動複製這個連結：', url);
  }
};
$('#btnDtlWish').onclick=e=>{
  e.stopPropagation();
  const btn=$('#btnDtlWish');
  if(!btn.dataset.id) return;
  toggleWish(btn.dataset.id, btn);
};

/* ---- 手機上按「返回」要能關掉彈出視窗，而不是直接離開網站／App ----
   開視窗時多推一筆歷史紀錄，按返回鍵會先「消耗」這筆紀錄並觸發 popstate，
   我們攔截起來把視窗關掉；反過來如果是按 X／關閉鍵手動關的，
   也要把這筆多出來的歷史紀錄吐掉，不然使用者之後按返回會卡住要按兩次。 ---- */
let DLG_HISTORY_PUSHED=false;
function pushDlgHistory(){
  if(!DLG_HISTORY_PUSHED){ history.pushState({sxrDialog:true},''); DLG_HISTORY_PUSHED=true; }
}
/* 用按鈕關掉視窗時，這裡自己呼叫 history.back() 把那筆紀錄吐掉——那一次
   popstate 是我們自己造成的，不是使用者按了返回鍵。

   本來沒有分開：旗標先清成 false 再 back()，popstate 進來時看到「沒有視窗開著」，
   就當成使用者在最上層按返回，跳出「再按一次返回鍵可以離開」**而且把離開的開關
   打開兩秒**。所以從 v49 起，用按鈕關掉**任何一個**視窗（最常用的優惠詳情也是）
   都會閃那一行；手機上「關掉、再按一下返回」這個再自然不過的動作，就直接把
   網站／App 關掉了。v157 寫行程的「加店家」時在瀏覽器裡看到才發現。 */
let DLG_SELF_BACK=false;
function consumeDlgHistory(){
  if(DLG_HISTORY_PUSHED){ DLG_HISTORY_PUSHED=false; DLG_SELF_BACK=true; history.back(); }
}
/* ---- 彈出視窗打開時鎖住背景的捲動位置 ----
   嵐：「用 iPad 瀏覽時，點開其中一筆關掉後又會跑到最上面」。iOS／iPadOS Safari 開 <dialog>
   會把背後的頁面捲回頂端，關掉之後也回不來。做法是打開時把 body 固定住（position:fixed
   配 top:-捲動位置），關掉時還原並捲回原來的位置——桌機瀏覽器本來就不會跳，這樣做也沒有副作用。
   每個 <dialog> 的 showModal 都包一層，不用每個呼叫點各改一次。 ---- */
/* 關掉視窗之後會 history.back()（consumeDlgHistory），瀏覽器預設會「幫你」把捲動位置
   還原成當初離開那一頁時記下來的值。我們是先 showModal()（body 變成 position:fixed，
   文件的捲動位置等於 0）才 pushState()，所以瀏覽器記到的是 0——按「關閉」之後它就把頁面
   捲回最上面，把我們剛剛還原好的位置蓋掉。celine：「按關閉鈕一直跳回去頁面最上面」。
   捲動位置本來就由 unlockBodyScroll() 自己管，直接關掉瀏覽器的自動還原。 */
try{ if('scrollRestoration' in history) history.scrollRestoration='manual'; }catch{}
let SCROLL_LOCK_Y=0, SCROLL_LOCKS=0;
function lockBodyScroll(){
  if(SCROLL_LOCKS++) return;
  SCROLL_LOCK_Y=window.scrollY||document.documentElement.scrollTop||0;
  const b=document.body;
  b.dataset.scrollLocked='1';
  b.style.position='fixed'; b.style.top=`-${SCROLL_LOCK_Y}px`;
  b.style.left='0'; b.style.right='0'; b.style.width='100%';
}
function unlockBodyScroll(){
  if(!SCROLL_LOCKS || --SCROLL_LOCKS) return;
  const b=document.body;
  delete b.dataset.scrollLocked;
  b.style.position=''; b.style.top=''; b.style.left=''; b.style.right=''; b.style.width='';
  const y=SCROLL_LOCK_Y;
  window.scrollTo(0, y);
  // 保險：有些瀏覽器在 fixed→static 那一瞬間文件高度還沒算完，scrollTo 會被夾到別的位置；
  // 下一個影格再補一次（已經在對的位置就不會有任何視覺變化）。
  requestAnimationFrame(()=>{ if(Math.abs((window.scrollY||0)-y)>2) window.scrollTo(0,y); });
}
$$('dialog').forEach(d=>{
  const open=d.showModal.bind(d), close=d.close.bind(d);
  // 解鎖走兩條路：程式呼叫 close()、或使用者按 ESC（close 事件）。用一個旗標避免解兩次，
  // 也避免某些瀏覽器不派送 close 事件時解不開。
  const release=()=>{ if(d.dataset.scrollLocked){ delete d.dataset.scrollLocked; unlockBodyScroll(); } };
  d.showModal=()=>{
    if(d.open) return;   // 已經開著就不要再開一次（重複呼叫會丟例外，鎖會多加一層）
    lockBodyScroll();
    d.dataset.scrollLocked='1';
    try{ open(); }catch(e){ release(); throw e; }
  };
  d.close=(...a)=>{ close(...a); release(); };
  d.addEventListener('close', release);
  /* celine：「下次吧好像關不掉 POPUP」。
     視窗裡的「下次吧」是 <form method="dialog"> 的送出鈕——瀏覽器會把視窗關掉，
     但在真機上量到它**沒有派送 close 事件**（規格說要派送）。於是所有掛在 close
     上的收尾都不會跑：body 還停在 lockBodyScroll() 設的 position:fixed，整頁卡住
     不能捲，多推的那筆歷史紀錄也沒吐掉。畫面看起來就是「按了也關不掉」。
     自己補派一次，掛在 close 上的東西就照原樣生效；瀏覽器自己有派送的話，
     release() 已經把 scrollLocked 清掉，這裡就不會重複派。 */
  d.addEventListener('submit', e=>{
    const f=e.target;
    if(!f || f.tagName!=='FORM') return;
    if((f.getAttribute('method')||'').toLowerCase()!=='dialog') return;
    setTimeout(()=>{ if(!d.open && d.dataset.scrollLocked) d.dispatchEvent(new Event('close')); }, 0);
  });
});

/* ---- 沒有彈出視窗要關的時候，按返回鍵不要直接把整個 App／頁面關掉，
   要連續按兩次才真的離開——跟對話框那組歷史紀錄共用同一個 popstate
   事件，用 DLG_HISTORY_PUSHED 判斷這次返回是不是對話框的。 ---- */
let EXIT_ARMED=false, exitArmTimer=null;
history.pushState({sxrBase:true},'');
function showExitHint(){
  const t=document.createElement('div');
  t.className='toast'; t.textContent='再按一次返回鍵可以離開';
  t.style.justifyContent='center'; t.style.textAlign='center';
  document.body.appendChild(t);
  setTimeout(()=>t.remove(),1600);
}
// 通用的短暫提示條，跟上面「再按一次返回鍵」共用同一顆 .toast 樣式，
// 給不需要使用者操作、看過就消失的小提示用（例如成就徽章點下去的說明）。
function showToast(msg, ms=2600){
  const t=document.createElement('div');
  t.className='toast'; t.textContent=msg;
  t.style.justifyContent='center'; t.style.textAlign='center';
  document.body.appendChild(t);
  setTimeout(()=>t.remove(),ms);
}
window.addEventListener('popstate', ()=>{
  // 自己 back() 造成的那一次：什麼都不做（見 consumeDlgHistory）
  if(DLG_SELF_BACK){ DLG_SELF_BACK=false; return; }
  if(DLG_HISTORY_PUSHED){
    DLG_HISTORY_PUSHED=false;
    [$('#dlgDetail'),$('#dlgReport'),$('#dlgFeedback'),$('#dlgNotif'),$('#dlgSharePreview'),
     $('#dlgCoffee'),$('#dlgBulkAdd'),$('#dlgBadgeUnlock'),
     // v153「推薦一個地點」、v156「加店家」當初沒列進來：手機按返回鍵關不掉它們
     $('#dlgVenueSuggest'),$('#dlgPlanAdd'),$('#dlgWhatsNew'),$('#dlgPromo')].forEach(d=>{ if(d?.open) d.close(); });
    // 手機篩選／排序底部彈出視窗不是 <dialog>，沒有原生 close 事件，
    // 這裡直接呼叫對應的關閉函式（DLG_HISTORY_PUSHED 已經是 false，
    // 函式裡再呼叫一次 consumeDlgHistory() 會被自己的保護擋掉，不會重複觸發）。
    if($('#filterSheet').classList.contains('open')) closeFilterSheet();
    if($('#sortSheet').classList.contains('open')) closeSortSheet();
    return;
  }
  if(EXIT_ARMED){ EXIT_ARMED=false; clearTimeout(exitArmTimer); return; } // 兩秒內第二次按，放行讓它真的離開
  EXIT_ARMED=true;
  history.pushState({sxrBase:true},'');
  showExitHint();
  clearTimeout(exitArmTimer);
  exitArmTimer=setTimeout(()=>{ EXIT_ARMED=false; },2000);
});
$('#dlgDetail').addEventListener('close', consumeDlgHistory);
$('#dlgReport').addEventListener('close', consumeDlgHistory);
$('#dlgFeedback').addEventListener('close', consumeDlgHistory);
// 通知視窗漏掛這個，關掉之後 DLG_HISTORY_PUSHED 卡在 true、多推的那筆
// history 紀錄永遠沒被消耗，手機返回鍵第一下會被這筆幽靈紀錄吃掉、
// 畫面沒反應，要按第二次才會看到預期行為，跟其他三個視窗補齊。
$('#dlgNotif').addEventListener('close', consumeDlgHistory);
$('#dlgSharePreview').addEventListener('close', consumeDlgHistory);
// 咖啡視窗當初也漏掛（它開場有 pushDlgHistory），症狀跟通知視窗一樣
$('#dlgCoffee').addEventListener('close', consumeDlgHistory);
$('#dlgPromo').addEventListener('close', consumeDlgHistory);
/* 場館的「一鍵加入」（v145）跟解鎖徽章（v147）開場都有 pushDlgHistory()，
   當初也漏掛——症狀跟上面那兩個一樣：返回鍵第一下會被幽靈紀錄吃掉。 */
$('#dlgBulkAdd').addEventListener('close', consumeDlgHistory);
$('#dlgBadgeUnlock').addEventListener('close', consumeDlgHistory);
$('#dlgVenueSuggest').addEventListener('close', consumeDlgHistory);
$('#dlgPlanAdd').addEventListener('close', consumeDlgHistory);

/* ---- 問題回報／建議：訪客也能填，不用登入。不收信箱了——處理完成後改用
   站內通知（notifications 表）回覆登入的送出者，見 admin_resolve_feedback()
   這個 RPC；訪客沒有帳號收不到通知，表單上會提示。 ---- */
const FB_TYPE_UI={
  bug:        ['問題回報','問題描述 *','在哪一頁、做了什麼操作、發生了什麼問題，越具體越好'],
  suggestion: ['功能建議','建議內容 *','想要什麼功能、覺得哪裡可以更好用，越具體越好'],
  duplicate:  ['回報重複的優惠','重複的是哪兩筆 *','例如：「#41 再睡5分鐘」跟「#391 再睡五分鐘」是同一家'],
};
function paintFbType(){
  const [title,label,ph]=FB_TYPE_UI[$('#fbType').value]||FB_TYPE_UI.bug;
  $('#fbDlgTitle').textContent=title;
  $('#fbMsgLabel').textContent=label;
  $('#fbMsg').placeholder=ph;
}
$('#fbType').onchange=paintFbType;
function openFeedback(type='bug', prefill=''){
  $('#fbType').value=type; paintFbType();
  $('#fbMsg').value=prefill; $('#fbMsgBox').innerHTML='';
  $('#fbLoggedInHint').classList.toggle('hidden', !me);
  $('#fbGuestHint').classList.toggle('hidden', !!me);
  $('#dlgFeedback').showModal(); pushDlgHistory();
  // 帶了內容進來就把游標放到最後面，讓人直接接著打「跟哪一筆重複」
  const ta=$('#fbMsg');
  if(prefill){ ta.focus(); try{ ta.setSelectionRange(prefill.length, prefill.length); }catch{} }
  /* v214：12/9 有人一天按了 12 次「這筆重複了」，每一則都沒寫跟哪一筆重複、站上也都只有一筆——
     看起來是想把不想看的店家藏起來。把真正的按鈕講出來。 */
  if(type==='duplicate') note($('#fbMsgBox'),'',
    '寫一下是跟哪一筆重複（店名或 # 編號）。只是不想看到這家的話，在優惠詳情按「🙈 不想看到這家」就好。');
  FB_PREFILL=prefill||'';
}
let FB_PREFILL='';
$('#btnFeedback').onclick=()=>openFeedback('bug');
// 詳情視窗裡的「🔁 這筆重複了」：先把是哪一筆填好，使用者只要補「跟誰重複」
$('#btnDtlDup').onclick=()=>{
  if(!dtlId) return;
  // 待審投稿那種 OFFERS 裡找不到的，就用標題上的店名（後面可能帶 #編號，去掉）
  const o=OFFERS.find(x=>String(x.id)===String(dtlId))
    || {id:dtlId, brand:$('#dtlBrand').textContent.trim().replace(/\s*#\d+$/,'')};
  $('#dlgDetail').close();
  openFeedback('duplicate', `#${o.id} ${o.brand} 這筆跟別筆重複：`);
};
$('#btnFbCancel').onclick=()=>$('#dlgFeedback').close();
$('#btnFbSubmit').onclick=async()=>{
  if(!LIVE){ note($('#fbMsgBox'),'alert','現在連不上資料庫，沒辦法送出，晚點再試。'); return; }
  const message=$('#fbMsg').value.trim();
  if(!message){ note($('#fbMsgBox'),'alert','請簡單描述一下內容。'); return; }
  // v214：重複回報只有帶進來的那一句、沒補跟哪一筆，不送（管理員認不出來要併哪兩筆）
  if($('#fbType').value==='duplicate' && /重複[：:]\s*$/.test(message)){   // 「重複：」後面什麼都沒寫
    note($('#fbMsgBox'),'alert','還沒寫跟哪一筆重複喔。只是不想看到這家的話，在優惠詳情按「🙈 不想看到這家」。');
    return;
  }
  const btn=$('#btnFbSubmit'); btn.disabled=true;
  const row={ user_id: me?.id||null, type:$('#fbType').value, message,
    page: location.hash||location.pathname, ua: navigator.userAgent.slice(0,300) };
  // v74 加了 session_id（同一台裝置一小時最多 5 筆，擋機器人灌爆後台）；
  // 還沒跑 v74 的站台沒有這一欄，送不進去就拿掉再送一次。
  let {error}=await sb.from('site_feedback').insert({...row, session_id:SESSION_ID});
  if(error && /session_id|column|schema cache/i.test(error.message||''))
    ({error}=await sb.from('site_feedback').insert(row));
  // 'duplicate' 這個類型要 v80 才認得（type 的 check constraint）。還沒跑的站台
  // 會被擋下來，退回 'bug' 並在內文前面標 [重複]，至少不會讓使用者白填一次。
  if(error && row.type==='duplicate' && /check constraint|violates|type/i.test(error.message||'')){
    const fallback={...row, type:'bug', message:'[重複] '+row.message};
    ({error}=await sb.from('site_feedback').insert({...fallback, session_id:SESSION_ID}));
    if(error && /session_id|column|schema cache/i.test(error.message||''))
      ({error}=await sb.from('site_feedback').insert(fallback));
  }
  btn.disabled=false;
  if(error){
    note($('#fbMsgBox'),'alert',esc(pubErrText(error,'送出失敗：'))); return;
  }
  note($('#fbMsgBox'),'good','✓ 已收到，謝謝提供！');
  setTimeout(()=>$('#dlgFeedback').close(), 900);
};

/* ---- 回報 ----
   同一個 dialog 兩用：openReport(offerId) 是新增，openReport(offerId, existing) 是點
   「我的使用回報」列表進來的編輯／看細項模式，帶第二個參數就代表在編輯。 */
let repId=null, editingReportId=null;
async function openReport(id, existing=null){
  if(!LIVE){ alert(offlineMsg('沒辦法送出回報')); return; }
  // DORIS 回饋：「環球購物有兩筆，結果我兩筆都回報使用，省下的錢也重複計算了」。
  // 資料庫只擋「同一天對同一筆回報兩次」（unique offer_id,user_id,used_on），換個
  // 日期、或同一家店剛好有兩張卡片，都擋不住。今年已經回報過這筆（或同品牌的
  // 另一張卡片）的話，先問要不要改成編輯原本那一筆——不直接擋，因為一年內真的
  // 用兩次是合法的（例如一筆是生日當月、一筆是整年可用的點數）。
  if(!existing && me) existing = await askEditPreviousReport(id) || null;
  // 未登入也讓人先填——填完按送出時才問要不要登入，
  // 一進來就擋掉會讓人不知道自己錯過了什麼。
  repId=id; editingReportId=existing?.id||null;
  $('#repGuest').classList.toggle('hidden',!!me);
  const o=OFFERS.find(x=>String(x.id)===String(id));
  const brand=existing?.offers?.brand||o?.brand||'';
  const offerText=existing?.offers?.offer||o?.offer||'';
  $('#repTitle').textContent=editingReportId?'編輯使用回報':'回報使用狀況';
  $('#repBrand').textContent=brand?`${brand}${offerText?' — '+offerText.slice(0,50):''}`:'';
  const metaEl=$('#repMeta');
  if(existing){ metaEl.textContent=`建立於 ${esc(fmtD(existing.created_at))}`; metaEl.classList.remove('hidden'); }
  else metaEl.classList.add('hidden');
  $('#repDate').value = existing?.used_on || ISO(new Date()); $('#repDate').max=ISO(new Date());
  $('#repResult').value = existing?.result || 'success';
  const defVal = existing ? (existing.saved_twd??'') : (o?.valueTwd ?? '');
  $('#repSaved').value = defVal;
  $('#repSavedHint').textContent = (!existing&&o?.valueTwd)
    ? `預設帶入估算值 ${nt(o.valueTwd)}，可依實際情況修改` : '不確定就留空';
  $('#repStore').value=existing?.store||''; $('#repNote').value=existing?.note||'';
  /* LiChiee 回報：「在我的使用回報介面裡編輯使用過的品牌，這次總共花了多少（元）
     記錄的金額無法顯示」。原因是撈「我的使用回報」那兩支查詢的欄位清單裡
     **漏掉 spent_twd**，所以 existing.spent_twd 永遠是 undefined，欄位開起來是空的。
     更糟的是空的送出去會變成 null——等於每編輯一次回報，就把原本填的金額清掉一次。
     欄位補上去就好。 */
  $('#repSpent').value = existing?.spent_twd ?? '';
  setRepScore(MY_SCORES.get(String(id)) || 0);   // 評過的要帶回原本給的星等，不然看起來像沒評過
  syncRepRateField();
  $('#btnDeleteReport').classList.toggle('hidden',!editingReportId);
  $('#btnSaveReport').textContent=editingReportId?'更新':'送出';
  $('#dlgReport').showModal(); pushDlgHistory();
}
/* ---- 回報表單裡的推薦指數（celine：「使用回報可以輸入星等，是推薦指數」）----
   剛用完當下最知道好不好，以前卻要等送出之後才被問一次，錯過就沒人再提。
   這裡只負責收分數，真正寫進資料庫跟詳情視窗那顆星星走同一條路（upsert
   offer_ratings），所以兩邊混著用不會打架。 */
let repScore=0;
function setRepScore(n){
  repScore=Number(n)||0;
  $$('#repStars .star-btn').forEach(b=>b.classList.toggle('on', Number(b.dataset.s)<=repScore));
  $('#repStarMsg').textContent = repScore ? `${repScore} 星` : '會不會推薦別人去';
  $('#btnRepStarClear').classList.toggle('hidden', !repScore);
}
/* 回報「失敗」時把這一欄收起來——沒用到的東西沒什麼好推薦，
   留著只會逼人填一個沒意義的分數。 */
function syncRepRateField(){
  const failed=$('#repResult').value==='failed';
  $('#repRateField').classList.toggle('hidden', failed);
  if(failed) setRepScore(0);
}
$$('#repStars .star-btn').forEach(b=>b.onclick=()=>setRepScore(b.dataset.s));
$('#btnRepStarClear').onclick=()=>setRepScore(0);
$('#repResult').addEventListener('change', syncRepRateField);

$('#btnSaveReport').onclick=async e=>{
  e.preventDefault();
  const sv=$('#repSaved').value, sp=$('#repSpent').value;
  const p={used_on:$('#repDate').value, result:$('#repResult').value,
    saved_twd: sv===''?null:Number(sv), store:$('#repStore').value.trim(), note:$('#repNote').value.trim(),
    spent_twd: sp===''?null:Number(sp)};
  if(!p.used_on){ alert('請選擇使用日期'); return; }
  // 未登入的人到這一步才問：先把填好的內容暫存起來，登入回來自動送出
  if(!me){
    try{ sessionStorage.setItem('sxr_pending_report',JSON.stringify({offer_id:repId, ...p})); }catch{}
    if(confirm('回報要記在你的帳號底下才能累積「省下多少」。\n現在用 Google 登入嗎？（剛剛填的內容會幫你留著）')){
      $('#btnLogin').click();
    }
    return;
  }
  let error;
  const isNewReport=!editingReportId;
  // spent_twd 要 v81 才有這一欄；還沒跑的站台拿掉它再送一次，不要讓人白填一張表
  const noSpend=({spent_twd, ...rest})=>rest;
  const missingCol=e=>/spent_twd|column|schema cache/i.test(e?.message||'');
  if(editingReportId){
    ({error}=await sb.from('usage_reports').update(p).eq('id',editingReportId).eq('user_id',me.id));
    if(error && missingCol(error))
      ({error}=await sb.from('usage_reports').update(noSpend(p)).eq('id',editingReportId).eq('user_id',me.id));
  }else{
    ({error}=await sb.from('usage_reports').insert({...p, offer_id:Number(repId), user_id:me.id}));
    if(error && missingCol(error))
      ({error}=await sb.from('usage_reports').insert({...noSpend(p), offer_id:Number(repId), user_id:me.id}));
  }
  if(error){ alert(error.code==='23505'?'你今天已經回報過這筆優惠了。':'回報失敗：'+zhErr(error)); return; }
  /* 推薦指數跟回報分開存（offer_ratings 是獨立的表，同一家店只會有一列）。
     寫失敗不要連累回報——回報本身已經存好了，為了一顆星把整張表退回來
     只會讓人重填一次。分數沒變就不用白打一次 API。 */
  if(repScore && MY_SCORES.get(String(repId))!==repScore){
    const {error:rErr}=await sb.from('offer_ratings')
      .upsert({offer_id:Number(repId), user_id:me.id, score:repScore},{onConflict:'offer_id,user_id'});
    if(!rErr){
      MY_RATED.add(String(repId)); MY_SCORES.set(String(repId), repScore);
      logEvent('rate_submit', {from:'report_form', score:repScore});
    }
  }
  if(isNewReport) surveyAfterFirst('report');
  const justReportedId=repId;
  $('#dlgReport').close();
  await refreshOffers([justReportedId]); render(); loadMyStuff(); loadSiteStats(true); loadMyUsedOffers();
  // 嵐回饋：送出使用回報以後，也順勢問一句要不要留言分享心得或提出修改建議——
  // 只有「第一次回報」才問，編輯舊回報（例如改個備註）不用每次都被問一輪。
  if(isNewReport){ POST_REPORT_PROMPT_ID=justReportedId; openDetail(justReportedId); }
};
$('#btnDeleteReport').onclick=async()=>{
  if(!editingReportId) return;
  if(!confirm('確定刪除這筆回報？')) return;
  const {error}=await sb.from('usage_reports').delete().eq('id',editingReportId).eq('user_id',me.id);
  if(error){ alert('刪除失敗：'+zhErr(error)); return; }
  const delOffer=MY_REPORTS.find(r=>String(r.id)===String(editingReportId))?.offer_id;   // v210：只重抓那一筆
  $('#dlgReport').close();
  if(delOffer!=null) await refreshOffers([delOffer]); else await loadOffers(true);
  render(); loadMyStuff(); loadSiteStats(true); loadMyUsedOffers();
};

// 找「今年已經回報過的同一筆／同品牌另一張卡片」。品牌比對沿用投稿查重的
// normBrand，但只在比較短的那個名字至少 4 個字時才接受「包含」關係——
// 「Global Mall 環球購物中心」跟「環球購物中心」要算同一家，「王品」跟
// 「王品牛排」卻是不同品牌，太短的名字只接受完全相同。
function sameBrandOfferIds(id){
  const me0=OFFERS.find(x=>String(x.id)===String(id));
  const ids=new Set([Number(id)]);
  const a=normBrand(me0?.brand);
  if(a) OFFERS.forEach(x=>{
    const b=normBrand(x.brand);
    if(!b || x.status!=='approved') return;
    const short=a.length<=b.length?a:b, long=a.length<=b.length?b:a;
    if(a===b || (short.length>=4 && long.includes(short))) ids.add(Number(x.id));
  });
  return [...ids].filter(n=>Number.isFinite(n));
}
async function askEditPreviousReport(id){
  const ids=sameBrandOfferIds(id);
  const {data,error}=await sb.from('usage_reports')
    .select('id,used_on,result,saved_twd,spent_twd,store,note,created_at,offer_id')
    .eq('user_id',me.id).in('offer_id',ids).gte('used_on',`${new Date().getFullYear()}-01-01`)
    .order('used_on',{ascending:false}).limit(1);
  const prev=(!error&&data||[])[0];
  if(!prev) return null;
  const po=OFFERS.find(x=>String(x.id)===String(prev.offer_id));
  const brand=po?.brand||'這筆優惠';
  const other=String(prev.offer_id)!==String(id);
  const ok=confirm(`你在 ${prev.used_on} 已經回報過「${brand}」了${prev.saved_twd?`（省 ${nt(prev.saved_twd)}）`:''}`
    +`${other?'——那是同一家店的另一張優惠卡片':''}。\n\n`
    +'同一次使用回報兩次，「我省下多少」跟排行榜都會重複計算。\n'
    +'按「確定」改成編輯原本那一筆；按「取消」照樣新增一筆（例如今年真的又用了一次）。');
  return ok ? {...prev, offers:{brand:po?.brand||'', offer:po?.offer||''}} : null;
}

/* ===================================================================== */
function paintSubmitGate(){
  const g=$('#submitGate'), f=$('#submitForm');
  const lock=m=>{ note(g,'alert',m); f.classList.add('hidden'); };
  if(!LIVE) return lock('離線示範模式無法投稿。請先解決上方列出的問題。');
  if(!me) return lock('請先用右上角的 <b>Google 登入</b>。');
  if(myProfile?.is_banned) return lock('你的帳號已被停用。');
  g.innerHTML=''; f.classList.remove('hidden');
}
function guessTier(u){ let h='';
  try{h=new URL(u).hostname.replace(/^www\./,'').toLowerCase();}catch{return 3;}
  if(/threads\.(net|com)|instagram\.com|facebook\.com|x\.com/.test(h)) return 4;
  if(/businesstoday\.com\.tw|dailyview\.tw|udn\.com|ettoday\.net|ltn\.com\.tw|chinatimes\.com/.test(h)) return 2;
  return 3; }

let editingOfferId=null, editingAsAdmin=false, editingAsSuggestion=false, origOfferForDiff=null, editingWasPending=false;
/* ---- 資料來源：可新增多筆（最多 5 筆），第一筆必填不能移除 ---- */
function addSourceRow(url='', tier=3){
  const list=$('#sourcesList');
  if(list.children.length>=5) return;
  const first=list.children.length===0;
  const row=document.createElement('div');
  row.className='src-row two';
  row.style.cssText='margin-bottom:8px';
  row.innerHTML=`
    <input type="url" class="src-url" placeholder="https://…">
    <div class="row" style="gap:6px;align-items:center">
      <select class="src-tier" style="flex:1">
        <option value="1">品牌官方</option><option value="2">新聞媒體</option>
        <option value="3">部落格懶人包</option><option value="4">社群貼文</option>
        <option value="5">其他</option>
      </select>
      ${first?'':'<button type="button" class="btn sm src-remove" title="移除來源">移除</button>'}
    </div>`;
  list.appendChild(row);
  row.querySelector('.src-url').value=url;
  row.querySelector('.src-tier').value=String(tier||3);
  row.querySelector('.src-url').addEventListener('input',e=>{
    const v=e.target.value.trim(); if(v) row.querySelector('.src-tier').value=String(guessTier(v)); });
  const rm=row.querySelector('.src-remove');
  if(rm) rm.onclick=()=>row.remove();
  $('#btnAddSource').classList.toggle('hidden', list.children.length>=5);
}
$('#btnAddSource').onclick=()=>addSourceRow('',3);
function fillSourceRows(sources){
  $('#sourcesList').innerHTML='';
  const list=(sources&&sources.length)?sources:[{url:'',tier:3}];
  list.forEach(s=>addSourceRow(s.url||'', s.tier||3));
}
function collectSources(){
  return $$('#sourcesList .src-row').map(row=>{
    const url=row.querySelector('.src-url').value.trim();
    const tier=Number(row.querySelector('.src-tier').value||3);
    if(!url) return null;
    return {url, title:(()=>{try{return new URL(url).hostname.replace(/^www\./,'');}
      catch{return url.slice(0,60);}})(), tier, tierLabel:TIER_LABEL[tier], checked:ISO(new Date())};
  }).filter(Boolean);
}

/* ---- v179 營業時間編輯器（投稿／編輯／建議修改共用一份）----------------------
   資料庫存的是一週裡的分鐘區間 [[開,關],…]（週日 00:00＝0，跟 v178 分店的同一套）；
   畫面上是一天一列：週一 11:00–21:00 ［＋一段］［公休］。
   一天的一段用 [開, 關]（當天的第幾分鐘）表示，關 ≤ 開＝過午夜（00:00–00:00＝整天）。 */
const HE_ORDER=[1,2,3,4,5,6,0];             // 畫面從週一排到週日
let HE={on:false, all24:false, days:null, note:''};
const heDefaultDays=()=>{ const d={}; for(let i=0;i<7;i++) d[i]=[[660,1260]]; return d; };   // 11:00–21:00
const heCopy=x=>JSON.parse(JSON.stringify(x));
function isWeekHours(h){
  return Array.isArray(h) && h.length>0 && h.every(x=>Array.isArray(x) && x.length===2
    && Number.isInteger(x[0]) && Number.isInteger(x[1]) && x[0]>=0 && x[1]<=10080 && x[0]<x[1]);
}
/* 區間 → 一天一列 */
function hoursToDays(h){
  if(!isWeekHours(h)) return null;
  let rs=h.map(x=>[x[0],x[1]]).sort((a,b)=>a[0]-b[0]);
  if(rs.length===1 && rs[0][0]===0 && rs[0][1]===10080) return {all24:true, days:heDefaultDays()};
  // 週六跨到週日的那段存的時候拆成兩段（尾巴在週日 00:00 開頭），接回去
  if(rs.length>1 && rs[0][0]===0 && rs[rs.length-1][1]===10080){
    const head=rs.shift(); rs[rs.length-1]=[rs[rs.length-1][0], 10080+head[1]];
  }
  const days={}; for(let i=0;i<7;i++) days[i]=[];
  const put=(a,b)=>{ const d=Math.floor(a/1440); days[d%7].push([a-d*1440, (b-d*1440)%1440]); };
  for(let [a,b] of rs){
    if(b-a>1440 && a%1440){ const nx=(Math.floor(a/1440)+1)*1440; put(a,nx); a=nx; }
    while(b-a>1440){ put(a,a+1440); a+=1440; }
    put(a,b);
  }
  return {all24:false, days};
}
/* 一天一列 → 區間（排好、相連的接起來）。一段都沒有＝null */
function daysToHours(all24, days){
  if(all24) return [[0,10080]];
  const out=[];
  for(let d=0; d<7; d++) for(const [o,c] of (days[d]||[])){
    if(!Number.isFinite(o) || !Number.isFinite(c)) continue;
    const a=d*1440+o, b=d*1440+(c<=o?c+1440:c);
    if(b>10080){ out.push([a,10080]); out.push([0,b-10080]); } else out.push([a,b]);
  }
  if(!out.length) return null;
  out.sort((x,y)=>x[0]-y[0]);
  const m=[];
  for(const r of out){ if(m.length && r[0]<=m[m.length-1][1]) m[m.length-1][1]=Math.max(m[m.length-1][1],r[1]); else m.push(r); }
  return m;
}
const hmToMin=v=>{ const t=/^(\d{1,2}):(\d{2})/.exec(v||''); return t?Number(t[1])*60+Number(t[2]):NaN; };
const segText=([o,c])=>(o===0&&c===0)?'24 小時':`${fmtHM(o)}–${c===0?'24:00':fmtHM(c)}`;
/* 給人看的：「週一至週五 11:00–21:00」「週六、週日 10:00–22:00」「週二 公休」 */
function hoursLines(h){
  const p=hoursToDays(h); if(!p) return [];
  if(p.all24) return ['24 小時營業'];
  const txt=d=>p.days[d].length ? p.days[d].map(segText).join('、') : '公休';
  const out=[]; let i=0;
  while(i<7){
    let j=i; while(j+1<7 && txt(HE_ORDER[j+1])===txt(HE_ORDER[i])) j++;
    const a=DOW_ZH[HE_ORDER[i]], b=DOW_ZH[HE_ORDER[j]];
    out.push(`${j===i?a:j===i+1?`${a}、${b}`:`${a}至${b}`} ${txt(HE_ORDER[i])}`);
    i=j+1;
  }
  return out;
}
const weekOpen=(h,mow)=>isWeekHours(h) && h.some(([a,b])=>mow>=a && mow<b);
function nowMow(){ const n=twNow(); return n.dow*1440+n.min; }
/* 詳情那一格：現在有沒有開＋每天的時間＋補充 */
function hoursDetailText(o){
  const lines=hoursLines(o.hours);
  const head=lines.length ? (weekOpen(o.hours, nowMow()) ? '🟢 現在營業中' : '⚪ 現在休息中') : '';
  return [head, ...lines, o.hoursNote?`（${o.hoursNote}）`:''].filter(Boolean).join('\n');
}
/* 資料庫有 offers.hours 這一欄（schema_v179 跑過）才把編輯器放出來——不然看得到、
   填得了，送出時卻被默默拿掉。打開「新增」那一頁時問一次，只要一欄一列。 */
let HOURS_COL=null;
async function probeHoursCol(){
  if(HOURS_COL!==null || !LIVE) return;
  HOURS_COL=false;
  const {error}=await sb.from('offers').select('hours').limit(1);
  HOURS_COL=!error;
  $('#fHoursField')?.classList.toggle('hidden', !HOURS_COL);
}
function setHoursEditor(h, note){
  const p=hoursToDays(h);
  HE={on:!!p || !!note, all24:!!p&&p.all24, days:p?p.days:heDefaultDays(), note:note||''};
  renderHoursEditor();
}
function readHoursEditor(){
  if(!HE.on) return {hours:null, hours_note:null};
  return {hours:daysToHours(HE.all24, HE.days), hours_note:(HE.note||'').trim()||null};
}
function renderHoursEditor(){
  const box=$('#hoursEditor'); if(!box) return;
  if(!HE.on){
    box.innerHTML='<button type="button" class="btn sm" id="heStart">＋ 填營業時間</button>';
    $('#heStart').onclick=()=>{ HE={on:true, all24:false, days:heDefaultDays(), note:HE.note||''}; renderHoursEditor(); };
    return;
  }
  const dayRow=d=>{
    const segs=HE.days[d]||[];
    return `<div class="he-day" data-d="${d}"><span class="he-dn">${DOW_ZH[d]}</span>
      ${segs.length ? `<span class="he-segs">${segs.map((sg,i)=>`<span class="he-seg">
          <input type="time" class="he-t" data-d="${d}" data-i="${i}" data-k="0" value="${fmtHM(sg[0])}" aria-label="${DOW_ZH[d]}開門">
          –<input type="time" class="he-t" data-d="${d}" data-i="${i}" data-k="1" value="${fmtHM(sg[1])}" aria-label="${DOW_ZH[d]}打烊">
          ${i>0?`<button type="button" class="btn sm plain he-x" data-d="${d}" data-i="${i}" aria-label="拿掉${DOW_ZH[d]}這一段">✕</button>`:''}
        </span>`).join('')}</span>` : '<span class="he-off">公休</span>'}
      <span class="he-btns">
        ${segs.length && segs.length<3?`<button type="button" class="btn sm plain he-add" data-d="${d}" title="中午有休息的話，分兩段填">＋一段</button>`:''}
        <button type="button" class="btn sm plain he-tog" data-d="${d}">${segs.length?'公休':'有開'}</button>
      </span></div>`;
  };
  box.innerHTML=`<label class="toggle"><input type="checkbox" id="he24"${HE.all24?' checked':''}> 24 小時營業</label>
    ${HE.all24?'':HE_ORDER.map(dayRow).join('')}
    <div class="row he-acts">
      ${HE.all24?'':'<button type="button" class="btn sm" id="heCopyMon">週一的時間套用到每一天</button>'}
      <button type="button" class="btn sm plain" id="heClear">不填營業時間</button>
    </div>
    <input type="text" id="heNote" maxlength="120" placeholder="補充（選填）：例如 各分店不同、國定假日公休" value="${esc(HE.note||'')}">`;
  $('#he24').onchange=e=>{ HE.all24=e.target.checked; renderHoursEditor(); };
  $('#heClear').onclick=()=>{ HE={on:false, all24:false, days:null, note:''}; renderHoursEditor(); };
  $('#heNote').oninput=e=>{ HE.note=e.target.value; };
  if($('#heCopyMon')) $('#heCopyMon').onclick=()=>{
    for(let d=0; d<7; d++) HE.days[d]=heCopy(HE.days[1]||[]);
    renderHoursEditor();
  };
  $$('#hoursEditor .he-t').forEach(inp=>inp.onchange=()=>{
    const v=hmToMin(inp.value); if(!Number.isFinite(v)) return;
    HE.days[inp.dataset.d][inp.dataset.i][Number(inp.dataset.k)]=v;
  });
  $$('#hoursEditor .he-add').forEach(b=>b.onclick=()=>{ HE.days[b.dataset.d].push([1020,1260]); renderHoursEditor(); });  // 17:00–21:00
  $$('#hoursEditor .he-x').forEach(b=>b.onclick=()=>{ HE.days[b.dataset.d].splice(Number(b.dataset.i),1); renderHoursEditor(); });
  $$('#hoursEditor .he-tog').forEach(b=>b.onclick=()=>{
    const d=b.dataset.d;
    HE.days[d]=HE.days[d].length ? [] : heCopy((HE.days[1]&&HE.days[1].length)?HE.days[1]:[[660,1260]]);
    renderHoursEditor();
  });
}

function resetSubmitForm(){
  $('#submitForm').reset();
  HE={on:false, all24:false, days:null, note:''}; renderHoursEditor();
  $$('#fRegions .chip').forEach(c=>c.setAttribute('aria-pressed','false'));
  fillSourceRows([]);
  $('#submitMsg').innerHTML='';
  editingOfferId=null; editingAsAdmin=false; editingAsSuggestion=false; origOfferForDiff=null; editingWasPending=false;
  $('#fEditReasonField').classList.add('hidden');
  $('#fEditReason').required=false;
  setMoreFields(true);
  setSubmitRequired(true);
  $('#submitTitle').textContent='新增一筆優惠';
  $('#submitSub').textContent='送出後進入待審，管理員核可才會公開。每人每天上限 10 筆。';
  $('#btnSubmitOffer').textContent='送出待審';
  $('#btnCancelEdit').classList.add('hidden');
  $('#brandDupHint').classList.add('hidden');
}
$('#btnReset').onclick=resetSubmitForm;
renderHoursEditor();
$('#btnCancelEdit').onclick=resetSubmitForm;

/* ---- 「補充更多細節」收合區 ---- */
function setMoreFields(open){
  $('#moreFields').classList.toggle('hidden',!open);
  $('#btnMoreFields').setAttribute('aria-expanded',String(open));
  $('#btnMoreFields').textContent = open?'收起選填欄位':'展開選填欄位（優惠價值、會員取得方式、檔期…）';
}
/* v166 必填的四格：新投稿才擋。編輯、修改建議都不擋——舊資料很多格是空的，
   改一個錯字不該被逼著補四格。星號跟著藏，不然看到 * 卻送得出去會以為壞了。 */
const SUBMIT_REQUIRED=['advance_days','min_spend','expected_spend','conditions'];
function setSubmitRequired(on){
  const f=$('#submitForm').elements;
  SUBMIT_REQUIRED.forEach(n=>{ if(f[n]) f[n].required=on; });
  $$('#submitForm .req-mark').forEach(m=>m.classList.toggle('hidden', !on));
}
$('#btnMoreFields').onclick=()=>setMoreFields($('#moreFields').classList.contains('hidden'));

// 「我的投稿」待審項目點「編輯」、管理員在卡片上點「編輯」、或一般人點「建議修改」，
// 都呼叫這個：帶著原始資料切到「新增」分頁，表單照樣填好，送出時走不同路徑：
//   asAdmin=true      → 管理員直接改已上架的優惠，不檢查 status、update 也不限定 submitted_by
//   asSuggestion=true → 一般人對「已上架」優惠提修改建議，送出後進 offer_edits 等審核，
//                        不會直接動到 offers 本身
//   都不是            → 自己編輯自己還在待審的投稿
async function startEditOffer(id, asAdmin=false, asSuggestion=false){
  if(!LIVE) return;
  const {data:o,error}=await sb.from('offers').select('*').eq('id',id).single();
  if(error||!o){ alert('讀取失敗：'+((error?zhErr(error):'找不到這筆投稿'))); return; }
  if(!asAdmin && !asSuggestion && o.status!=='pending'){ alert('已經審核過的投稿不能再編輯，如果想改，請用「建議修改」。'); return; }
  /* v143 把「新增」從底部分頁拿掉之後，這裡原本是去點那顆分頁按鈕——按鈕沒了
     就變成 null，一按「編輯」整支就炸掉（t24 抓到的）。改走 showSection。
     t64 有一條會掃全站，確保沒有人再去點不存在的分頁。 */
  showSection('submit');
  editingOfferId=id; editingAsAdmin=asAdmin; editingAsSuggestion=asSuggestion;
  editingWasPending = asAdmin && o.status==='pending';
  $('#brandDupHint').classList.add('hidden');
  origOfferForDiff=(asSuggestion||editingWasPending)?o:null;
  $('#submitTitle').textContent = asAdmin?`編輯優惠（管理員）— ${esc(o.brand)}`
    :asSuggestion?`建議修改 — ${esc(o.brand)}`:'編輯投稿';
  $('#submitSub').textContent = editingWasPending?'改完存檔後這筆還是「待審核」，回到「審核」分頁核可即可。'
    :asAdmin?'直接更新已上架的內容，不會變回待審。'
    :asSuggestion?'這是已經上架的優惠，改好的地方會送給管理員審核，通過才會真的套用到頁面上。'
    :'修改後重新送出，一樣要等管理員審核。';
  $('#btnSubmitOffer').textContent = asSuggestion?'送出建議':'更新';
  $('#btnCancelEdit').classList.remove('hidden');
  $('#fEditReasonField').classList.toggle('hidden',!asSuggestion);
  $('#fEditReason').required=asSuggestion;
  const f=$('#submitForm').elements;
  f.brand.value=o.brand||''; f.category.value=o.category||''; f.offer.value=o.offer||'';
  f.timing.value=o.timing||o.offer_window||'當月'; f.value_twd.value=o.value_twd??'';
  f.min_spend.value=o.min_spend??''; f.expected_spend.value=o.expected_spend??'';
  setSubmitRequired(false);
  f.membership_type.value=o.membership_type||''; f.free_tier.value=o.free_tier||'';
  f.advance_days.value=o.advance_days??''; f.membership.value=o.membership||'';
  f.conditions.value=o.conditions||''; f.valid_from.value=o.valid_from||''; f.valid_until.value=o.valid_until||'';
  $('#fRequiresCompanion').checked=!!o.requires_companion;
  f.transferable.value=o.transferable||'unknown';
  fillSourceRows(o.sources||[]);
  const regs=new Set(o.regions||[]);
  $$('#fRegions .chip').forEach(c=>c.setAttribute('aria-pressed',String(regs.has(c.dataset.r))));
  setHoursEditor(o.hours, o.hours_note);
  setMoreFields(true);   // 編輯時把補充欄位打開，不然帶進來的值會被藏起來看不到
  $('#submitMsg').innerHTML='';
  window.scrollTo({top:0,behavior:'smooth'});
}

/* ---- 品牌名稱即時查重：打字時就先提醒，不用等填完整張表單送出才發現已經有了 ----
   編輯／建議修改模式不用檢查（本來就是針對現有那筆在改），只有全新投稿才比對。 */
let brandDupTimer=null;
function renderBrandDupHint(){
  const box=$('#brandDupHint');
  if(editingOfferId){ box.className='dup-hint hidden'; return; }
  const found=findSimilarBrand($('#fBrand').value);
  if(!found){ box.className='dup-hint hidden'; box.innerHTML=''; return; }
  const {kind,items}=found;
  box.className='dup-hint';
  if(kind==='approved'){
    // 列出全部符合的（最多 3 張）並附上優惠內容——只寫店名的話，站上同一個品牌
    // 有好幾張時根本分不出來該對哪一張提建議。
    box.innerHTML=`站上已經有${items.length>1?` ${items.length} 筆`:''}看起來是同一家的優惠，${
      items.length>1?'要改的是其中一筆嗎？':'是同一家店嗎？'}
      <div class="dup-list">${items.map(o=>`
        <button type="button" class="dup-pick" data-id="${esc(String(o.id))}">
          <b>#${esc(String(o.id))}　${esc(o.brand)}</b>
          <small>${esc(o.offer||'')}</small>
          <span class="dup-go">改成對這筆提修改建議 →</span>
        </button>`).join('')}</div>
      <div class="dup-foot">確定是不同家（同名不同品牌），直接往下填就好。</div>`;
    $$('#brandDupHint .dup-pick').forEach(b=>b.onclick=()=>startEditOffer(b.dataset.id, false, true));
  }else{
    box.innerHTML=`已經有人投稿${items.length>1?` ${items.length} 筆`:''}看起來是同一家的了，還在等審核：<div
      class="dup-list">${items.map(o=>`<div class="dup-pend"><b>${esc(o.brand)}</b>
        <small>${esc(o.offer||'')}</small></div>`).join('')}</div>
      <div class="dup-foot">內容不一樣的話還是可以送出，審核時會兩筆一起看。</div>`;
  }
}
$('#fBrand').addEventListener('input',()=>{
  clearTimeout(brandDupTimer);
  brandDupTimer=setTimeout(renderBrandDupHint, 350);
});

// 「建議修改」跟「管理員編輯待審投稿記變動」都要比對「改之前 vs 改之後」抓出
// 真的變動的欄位——celine 回饋：只改「適用縣市」，填了修改原因還是被「沒有
// 偵測到任何欄位變動」擋下來送不出去。根因是這份比對清單原本只列了 8 個
// 欄位（brand/offer/conditions/membership/timing/advance_days/value_twd/
// valid_until），漏掉 regions（適用縣市）、category、membership_type、
// free_tier、valid_from、requires_companion、transferable、sources 這些
// 補充欄位——只改到清單外的欄位，patch 永遠是空的。改成用同一份完整清單，
// 任何一項變動都抓得到；regions／sources 是陣列，不能直接用 !== 比（陣列
// 參考不同就永遠判定「不同」，或整個沒被比到），另外寫 sameOfferVal 處理。
const OFFER_DIFF_FIELDS=['brand','category','offer','membership','membership_type','free_tier',
  'advance_days','value_twd','min_spend','expected_spend','timing','conditions','valid_from','valid_until',
  'requires_companion','transferable','regions','sources','hours','hours_note'];
function offerDiffVal(src,k){
  if(k==='timing') return src.timing||src.offer_window||null;
  const v=src[k];
  return v===undefined?null:v;
}
function sameOfferVal(a,b){
  if(Array.isArray(a)||Array.isArray(b)){
    const norm=x=>(x||[]).map(v=>(v&&typeof v==='object')?JSON.stringify(v):String(v)).sort();
    return JSON.stringify(norm(a))===JSON.stringify(norm(b));
  }
  return (a??null)===(b??null);
}

$('#submitForm').onsubmit=async e=>{
  e.preventDefault();
  const b=$('#btnSubmitOffer'); b.disabled=true;
  const fd=new FormData(e.target);
  const regions=$$('#fRegions .chip').filter(c=>c.getAttribute('aria-pressed')==='true').map(c=>c.dataset.r);
  // 適用縣市是一排自製的 chip，不是 <input>，瀏覽器的 required 管不到，自己擋。
  // （celine：「必填要多加地點及證件」；證件那格是 <select>，預設就有值，不用另外擋）
  if(!regions.length){
    b.disabled=false;
    note($('#submitMsg'),'alert','請選「適用縣市」——全國連鎖選「全台」就好。');
    $('#fRegions').scrollIntoView({block:'center',behavior:'smooth'});
    return;
  }
  const sources=collectSources();
  const url=sources[0]?.url||'', tier=sources[0]?.tier||3;
  // 資料來源改成建議填寫、不是強制——有人是到現場用餐才知道有生日優惠，
  // 完全沒有網頁資訊可以填，硬性要求反而逼人塞個不相關的連結充數。留空
  // 時跳一個可以取消的提醒，鼓勵補上但不擋著不讓送出。
  if(!url){
    const proceed=confirm('沒有填資料來源網址——有的話請附上，方便管理員查證，也能提醒下一個看到的人資訊有沒有跑掉。\n\n如果真的沒有任何網頁資訊（比如是現場才知道的優惠），按「確定」可以直接送出；不然按「取消」回去補上來源。');
    if(!proceed){ b.disabled=false; return; }
  }
  const ad=fd.get('advance_days'), vt=fd.get('value_twd'), tm=fd.get('timing')||'當月';
  const ms=fd.get('min_spend'), es=fd.get('expected_spend');
  const row={
    brand:fd.get('brand').trim(), category:fd.get('category'), regions,
    offer:fd.get('offer').trim(), membership:(fd.get('membership')||'').trim(),
    membership_type:fd.get('membership_type'), free_tier:fd.get('free_tier'),
    advance_days: ad===''?null:Number(ad), value_twd: vt===''?null:Number(vt),
    min_spend: (ms===''||ms==null)?null:Number(ms),
    expected_spend: (es===''||es==null)?null:Number(es),
    timing: tm, offer_window: tm,
    conditions:(fd.get('conditions')||'').trim(),
    valid_from:fd.get('valid_from')||null, valid_until:fd.get('valid_until')||null,
    validity_type: fd.get('valid_until')?'fixed':'rolling',
    requires_companion: fd.get('requires_companion')==='on',
    transferable: fd.get('transferable')||'unknown',
    sources, ...readHoursEditor()};
  if(HE.on && !HE.all24 && !row.hours){
    b.disabled=false;
    note($('#submitMsg'),'alert','營業時間每一天都是「公休」——不知道營業時間的話，按「不填營業時間」就好。');
    $('#hoursEditor').scrollIntoView({block:'center',behavior:'smooth'});
    return;
  }
  const editing=editingOfferId, asAdmin=editingAsAdmin, asSuggestion=editingAsSuggestion, wasPending=editingWasPending;
  // 全新投稿（不是編輯/建議修改）才檢查重複——這裡是送出前最後一道防線，
  // 打字時應該已經先在 renderBrandDupHint() 提醒過一次了，這裡再擋一次是
  // 防呆（例如貼上文字沒觸發 input 事件），順便也擋「別人剛好在投同一家、
  // 還在審核中」的情況（品牌名比對現在跟即時提示共用 findSimilarBrand）。
  if(!editing){
    const found=findSimilarBrand(row.brand);
    if(found?.kind==='approved'){
      const it=found.item, snip=String(it.offer||'').replace(/\s+/g,' ').slice(0,40);
      const goEdit=confirm(`站上已經有「#${it.id} ${it.brand}」了${snip?`：\n${snip}${(it.offer||'').length>40?'…':''}`:''}\n\n`
        +`是同一家店的話，比較好的做法是對這一筆提修改建議，資料會集中在同一張，不會變成兩張半滿的。\n\n`
        +`按「確定」改成對「${it.brand}」提出修改建議；按「取消」照原本這樣新增一筆。`);
      if(goEdit){ b.disabled=false; startEditOffer(found.item.id, false, true); return; }
    }else if(found?.kind==='pending'){
      const proceed=confirm(`已經有人投稿「${found.item.brand}」了，還在等審核，你這筆是不是同一家店？\n\n`
        +`按「確定」還是照原本這樣送出（管理員審核時會一起看到兩筆一起比對）；按「取消」先不送出。`);
      if(!proceed){ b.disabled=false; return; }
    }
  }
  let error;
  if(editing&&asSuggestion){
    const reason=(fd.get('edit_reason')||'').trim();
    if(!reason){ b.disabled=false; note($('#submitMsg'),'alert','請填修改原因，讓管理員知道為什麼要改。'); return; }
    // url 是否為空在上面已經用 confirm() 問過、放行過了，這裡不用再擋一次。
    const orig=origOfferForDiff||{};
    const patch={};
    OFFER_DIFF_FIELDS.forEach(k=>{
      const newV=offerDiffVal(row,k), oldV=offerDiffVal(orig,k);
      if(!sameOfferVal(newV,oldV)) patch[k]=newV;
    });
    if(!Object.keys(patch).length){ b.disabled=false; note($('#submitMsg'),'alert','沒有偵測到任何欄位變動，改點內容再送出。'); return; }
    forgetPendingEdits();
    ({error}=await sb.from('offer_edits').insert({
      offer_id:Number(editing), proposed_by:me.id, patch, reason, source_url:url, source_tier:tier}));
  }else if(editing&&asAdmin){
    // 管理員在核可前直接改了投稿人原本填的內容——把改了哪裡記下來，
    // 這樣投稿人自己在「我的投稿」點開細節時看得到「被改了哪」，不會一頭霧水。
    if(wasPending&&origOfferForDiff){
      const orig=origOfferForDiff;
      const diff={};
      OFFER_DIFF_FIELDS.forEach(k=>{
        const newV=offerDiffVal(row,k), oldV=offerDiffVal(orig,k);
        if(!sameOfferVal(newV,oldV)) diff[k]={from:oldV,to:newV};
      });
      row.admin_edit_diff = Object.keys(diff).length ? diff : null;
    }
    ({error}=await sb.from('offers').update(row).eq('id',editing));
  }else if(editing){
    ({error}=await sb.from('offers').update(row).eq('id',editing).eq('submitted_by',me.id));
  }else{
    ({error}=await sb.from('offers').insert({...row, status:'pending', verified:false, submitted_by:me.id}));
  }
  // schema_v166／v179 還沒跑：offers 沒有那幾欄（預計花費、營業時間），拿掉再送一次
  for(let tries=0; error && !asSuggestion && tries<3; tries++){
    const msg=error.message||'';
    const drop=['expected_spend','hours_note','hours'].filter(k=>k in row && new RegExp(`\\b${k}\\b`).test(msg));
    if(!drop.length) break;
    drop.forEach(k=>{ delete row[k]; });
    if(editing&&asAdmin) ({error}=await sb.from('offers').update(row).eq('id',editing));
    else if(editing) ({error}=await sb.from('offers').update(row).eq('id',editing).eq('submitted_by',me.id));
    else ({error}=await sb.from('offers').insert({...row, status:'pending', verified:false, submitted_by:me.id}));
  }
  b.disabled=false;
  if(error){
    note($('#submitMsg'),'alert', error.message.includes('row-level security')
      ?(asSuggestion?'送出被擋下，可能帳號被停用了。':editing?'更新被擋下，這筆可能已經審核過了。':'送出被擋下。可能今天已投滿 10 筆，或帳號被停用。')
      :esc(pubErrText(error,'送出失敗：',/relation|does not exist|offer_edits/i))); return; }
  resetSubmitForm();
  note($('#submitMsg'),'good', asSuggestion?'已送出修改建議，等待管理員審核，通過才會真的改到頁面上。'
    :editing?(asAdmin?(wasPending?'已更新，這筆還在待審核，回「審核」分頁可以核可了。':'已更新。'):'已更新，等待審核。'):'已送出，等待審核。可到「我的」查看狀態。');
  logEvent(asSuggestion?'suggest_edit':editing?'edit_offer':'submit');
  if(asAdmin){
    await loadOffers(true); render();
    if(wasPending){ $('.tab[data-tab="admin"]').click(); loadPending(); loadPendingEdits(); loadRejected(); loadApproved(); }
  } else if(asSuggestion){ loadPendingEditsPreview(); }
  else { loadMyStuff(); }
};

/* ===================================================================== */
$('#optLeaderboard').onchange=async e=>{
  if(!LIVE||!me) return;
  const {error}=await sb.from('profiles').update({show_on_leaderboard:e.target.checked}).eq('id',me.id);
  forgetProfile();   // 自己改過了，快取裡那一份已經過期
  if(error){ alert('設定失敗：'+zhErr(error)); e.target.checked=!e.target.checked; }
};

/* ---- 修改暱稱 ---- */
$('#btnSaveNickname').onclick=async()=>{
  if(!LIVE) return;
  if(!me){ note($('#nicknameMsg'),'alert','要先登入才能儲存暱稱。'); promptMineLogin(); return; }
  const v=$('#fNickname').value.trim();
  if(!v){ note($('#nicknameMsg'),'alert','暱稱不能空白。'); return; }
  const btn=$('#btnSaveNickname'); btn.disabled=true;
  const {error}=await sb.from('profiles').update({display_name:v}).eq('id',me.id);
  forgetProfile();   // 自己改過了，快取裡那一份已經過期
  btn.disabled=false;
  if(error){ note($('#nicknameMsg'),'alert','儲存失敗：'+esc(zhErr(error))); return; }
  myProfile = myProfile ? {...myProfile, display_name:v} : myProfile;
  note($('#nicknameMsg'),'good','✓ 暱稱已更新。');
  paintAuth(); renderMyDebug();
};

/* ---- 生日：存到 profiles，用來預設帶入「註冊死線」計算，不用每次都重選 ---- */
// 生日也要刪得掉（嵐）：清空兩個下拉再存回去
$('#btnClearBirthday').onclick=()=>{
  $('#bmonth').value=''; $('#bday').value='';
  $('#btnSaveBirthday').click();
};
$('#btnSaveBirthday').onclick=async()=>{
  if(!LIVE) return;
  if(!me){ note($('#birthdayMsg'),'alert','生日先幫你算好註冊死線了，但要登入才能存起來、下次不用重選。'); promptMineLogin(); return; }
  const m=$('#bmonth').value?Number($('#bmonth').value):null;
  const d=$('#bday').value?Number($('#bday').value):null;
  const btn=$('#btnSaveBirthday'); btn.disabled=true;
  const {error}=await sb.from('profiles').update({birth_month:m, birth_day:d}).eq('id',me.id);
  forgetProfile();   // 自己改過了，快取裡那一份已經過期
  btn.disabled=false;
  if(error){
    note($('#birthdayMsg'),'alert',esc(pubErrText(error,'儲存失敗：',/relation|does not exist|column/i))); return; }
  myProfile = myProfile ? {...myProfile, birth_month:m, birth_day:d} : myProfile;
  note($('#birthdayMsg'),'good','✓ 生日已更新。');
  renderPlanner();
  renderReminders();
};

/* ---- 通用「成果圖卡」產生器：畫一張直式圖卡（品牌識別 + 標題 + 幾行數字），
   有 Web Share API（手機瀏覽器多半支援、電腦版 Chrome 大多不支援）就直接叫
   出系統分享面板；不支援就退回下載圖片，使用者自己存起來分享。刻意做成
   通用函式，「省錢成果」跟「排行榜名次」共用同一套畫圖邏輯，只是傳入的
   標題／數字不同。 ---- */
/* 畫一張圖卡並回傳 blob（不開視窗）。
   opts: {emoji, title, sub, lines:[{label,value}], footer, filename} */
async function drawStatsCard(opts){
  const W=760, scale=2;
  const LINE_H=140;                 // 每一行（小字標籤 + 大字數值）佔的高度
  const rows=opts.lines||[];
  /* 高度本來寫死 980：排行榜一次畫 5 個名次（5×140=700，從 y=390 開始畫到 1090）
     就超出畫布——第 5 名被切掉一半，頁尾那行字還壓在它身上（celine：「分享榜單跑版」）。
     改成先用一個不畫東西的 context 量一次版面（標題會不會折行、小字接在哪），
     算出內容真正要多高，再開那麼高的畫布。只有一兩行的舊圖卡算出來還是 980，
     一模一樣，不會因為這次修改變了樣子。 */
  const layout=(ctx)=>{
    ctx.font='700 42px system-ui,-apple-system,"Noto Sans TC",sans-serif';
    const titleBottom=wrapCenterText(ctx, opts.title||'', W/2, 280, W-120, 52, false);
    /* v205 楊晴（11/22）：「次數排行榜的分享頁面，那個標題會被換行卡到下面的字」。
       titleBottom 是標題最後一行的「基準線」，42px 的字往下還有一截；原本只讓 16px，
       小字（22px）的上緣就疊進標題第二行。改成讓 44px——標題只有一行時算出來是 324，
       還是取 326，舊圖卡一模一樣。 */
    const subY=opts.sub ? Math.max(titleBottom+44, 326) : 0;
    return {titleBottom, subY, bodyTop: opts.sub ? Math.max(390, subY+64) : 390};
  };
  const L=layout(document.createElement('canvas').getContext('2d'));
  const H=Math.max(980, L.bodyTop + rows.length*LINE_H + 40);
  const canvas=document.createElement('canvas');
  canvas.width=W*scale; canvas.height=H*scale;
  const ctx=canvas.getContext('2d');
  ctx.scale(scale,scale);

  const grad=ctx.createLinearGradient(0,0,0,H);
  grad.addColorStop(0,'#1d0a0c'); grad.addColorStop(1,'#0e1512');
  ctx.fillStyle=grad; ctx.fillRect(0,0,W,H);

  ctx.fillStyle='#e8483c';
  ctx.globalAlpha=.12;
  ctx.beginPath(); ctx.arc(W-60,80,180,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(40,H-100,220,0,Math.PI*2); ctx.fill();
  ctx.globalAlpha=1;

  ctx.textAlign='center';
  ctx.fillStyle='#fff';
  ctx.font='600 26px system-ui,-apple-system,"Noto Sans TC",sans-serif';
  ctx.fillText('🎂 壽星日 Birthday Deals', W/2, 90);

  ctx.font='72px system-ui,-apple-system,"Noto Sans TC",sans-serif';
  ctx.fillText(opts.emoji||'🎉', W/2, 210);

  ctx.font='700 42px system-ui,-apple-system,"Noto Sans TC",sans-serif';
  ctx.fillStyle='#fff';
  wrapCenterText(ctx, opts.title||'', W/2, 280, W-120, 52);

  // 嵐：「分享頁面都要標年份日期」。期間（2026 年 10 月／第 40 週／總累積）跟
  // 製作日期寫在標題下面一行小字——沒有這行的話，圖卡傳出去隔幾個月再看，
  // 根本分不出是哪一段期間的成績。
  let y=L.bodyTop;
  if(opts.sub){
    ctx.font='500 22px system-ui,-apple-system,"Noto Sans TC",sans-serif';
    ctx.fillStyle='#b9a7a5';
    ctx.fillText(opts.sub, W/2, L.subY);
  }
  rows.forEach(line=>{
    ctx.font='500 22px system-ui,-apple-system,"Noto Sans TC",sans-serif';
    ctx.fillStyle='#c9b8b6';
    ctx.fillText(line.label, W/2, y);
    ctx.font='700 54px system-ui,-apple-system,"Noto Sans TC",sans-serif';
    ctx.fillStyle='#e8483c';
    ctx.fillText(line.value, W/2, y+64);
    y+=LINE_H;
  });

  ctx.font='500 20px system-ui,-apple-system,"Noto Sans TC",sans-serif';
  ctx.fillStyle='#8f8482';
  ctx.fillText(opts.footer||'一起找生日優惠，去 birthdaydeals.celine-fu-work.workers.dev', W/2, H-50);

  return await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
}

/* 分享一張（或多張可切換的）圖卡。
   shareStatsCard(opts)                     → 單張
   shareStatsCard([{key,label,...opts}, …]) → 多張，預覽視窗上方可以切換
                                              （嵐：「可以換成依照次數算的跟金額算的兩種」）

   畫完先開預覽視窗，確認過再手動按分享或儲存——之前是畫完直接跳系統分享面板，
   使用者完全沒看過長怎樣就傳出去了。 */
let SHARE_URL_POOL=[];
async function shareStatsCard(optsOrList, activeKey){
  const list=Array.isArray(optsOrList)?optsOrList:[optsOrList];
  if(!list.length) return;
  const dlg=$('#dlgSharePreview'), tabs=$('#sharePreviewTabs');
  // 上一次開預覽留下來的 blob URL 先收乾淨
  SHARE_URL_POOL.forEach(u=>URL.revokeObjectURL(u)); SHARE_URL_POOL=[];
  let current=null, blob=null, url=null;

  const paint=async(opts)=>{
    current=opts;
    blob=await drawStatsCard(opts);
    if(!blob) return false;
    url=URL.createObjectURL(blob); SHARE_URL_POOL.push(url);
    $('#sharePreviewImg').src=url;
    tabs.classList.toggle('hidden', list.length<2);
    tabs.innerHTML = list.length<2 ? '' : list.map(v=>
      `<button type="button" class="btn sm share-var${v===opts?' primary':''}" data-k="${esc(v.key||v.label||'')}">${esc(v.label||'這一張')}</button>`).join('');
    $$('#sharePreviewTabs .share-var').forEach(b=>b.onclick=()=>{
      const next=list.find(v=>String(v.key||v.label||'')===b.dataset.k);
      if(next && next!==current) paint(next);
    });
    return true;
  };
  const first=list.find(v=>activeKey && v.key===activeKey) || list[0];
  if(!await paint(first)) return;
  dlg.showModal(); pushDlgHistory();
  dlg.addEventListener('close', ()=>{
    SHARE_URL_POOL.forEach(u=>URL.revokeObjectURL(u)); SHARE_URL_POOL=[];
  }, {once:true});

  const download=()=>{
    const a=document.createElement('a'); a.href=url; a.download=(current.filename||'card')+'.png';
    document.body.appendChild(a); a.click(); a.remove();
  };
  $('#btnSharePreviewSave').onclick=download;
  $('#btnSharePreviewShare').onclick=async()=>{
    const filename=(current.filename||'card')+'.png';
    const file = typeof File!=='undefined' ? new File([blob], filename, {type:'image/png'}) : null;
    if(file && navigator.canShare && navigator.canShare({files:[file]})){
      try{ await navigator.share({files:[file], title:current.title, text:current.footer}); dlg.close(); }
      catch(e){ if(!(e && e.name==='AbortError')) alert('分享失敗，改用「儲存圖片」存下來手動傳送。'); }
      // AbortError（使用者自己取消系統分享面板）就留著預覽視窗，讓他可以
      // 改點「儲存圖片」，不要直接關掉害他要整個重來一次。
      return;
    }
    // 桌機瀏覽器大多不支援 Web Share API 的檔案分享，退回下載。
    download();
    dlg.close();
  };
}
/* draw=false 只算版面不畫（決定畫布要多高時先量一次用的） */
function wrapCenterText(ctx, text, cx, y, maxW, lh, draw=true){
  const chars=String(text).split('');
  let line='', lines=[];
  for(const ch of chars){
    const test=line+ch;
    if(ctx.measureText(test).width>maxW && line){
      /* v205：有空格就切在空格，「第 3 名」才不會被拆成「第／3 名」 */
      const base=line.replace(/\s+$/,''), sp=base.lastIndexOf(' ');
      if(sp>0 && sp>=base.length/2){ lines.push(base.slice(0,sp)); line=line.slice(sp+1)+ch; }
      else { lines.push(base); line=ch; }
    }
    else line=test;
  }
  if(line) lines.push(line);
  lines=lines.slice(0,2);
  if(draw) lines.forEach((l,i)=>ctx.fillText(l, cx, y+i*lh));
  return y+(lines.length-1)*lh;   // 最後一行的基準線，下面那行小字要接在這之後
}

/* ---- 「自上次來訪省了多少」——用 PREV_SEEN_AT（checkNewOffers() 覆蓋掉
   last_seen_at 之前留下的舊值）當分界，只算這段期間新增的成功回報。
   沒有上次來訪紀錄（新用戶/第一次登入）或這段期間沒有成功回報就不顯示，
   避免對新用戶顯示一個沒意義的「$0」。
   獨立成函式、進出兩個地方都會呼叫：loadMyStuff() 抓到 MY_REPORTS 時呼叫一次，
   boot() 裡 checkNewOffers() 跑完、PREV_SEEN_AT 才真的有值時再呼叫一次——
   兩支是各自獨立的非同步流程，先跑完的那個當下 PREV_SEEN_AT 不一定就緒，
   單靠 loadMyStuff() 裡呼叫一次會漏掉「PREV_SEEN_AT 比 MY_REPORTS 晚到」的情況。 ---- */
function renderSavingsSinceVisit(){
  const sinceBox=$('#savingsSinceVisit');
  if(!sinceBox) return;
  let html='';
  if(PREV_SEEN_AT){
    const since=MY_REPORTS.filter(r=>r.result==='success' && r.created_at && r.created_at>PREV_SEEN_AT);
    const sum=since.reduce((a,r)=>a+(r.saved_twd||0),0);
    if(since.length && sum>0){
      html=`<div class="new-banner" style="margin-bottom:10px">
        <span class="nb-icon" aria-hidden="true">💰</span>
        <div style="flex:1">距離上次來訪，你又省下了 <b>${nt(sum)}</b>（${since.length} 筆成功回報）！</div>
      </div>`;
    }
  }
  sinceBox.innerHTML=html;
  sinceBox.classList.toggle('hidden', !html);
}

/* ---- 成就徽章：純粹用 my_savings 這個 view 已經有的欄位算門檻，不用多開表。
   故意分兩軸（用過幾次 / 省了多少 / 用過幾個品牌），達成感比單一門檻豐富，
   也讓「還沒省很多但常回報」的人也有東西可以解鎖，不是只有金額大戶才有徽章。 ---- */
// metric/unit/threshold 是為了「點徽章看為什麼得到」這個功能額外補的——
// 原本 check() 就夠畫格子，但沒辦法從 check() 反推「你現在多少、門檻多少」
// 這種話講給人聽，所以拆出 metric（目前數值）跟 threshold（門檻）分開存。
const BADGE_DEFS=[
  {id:'first',icon:'🎉',label:'初體驗',hint:'首次成功回報',metric:sv=>sv.success_count||0,unit:'次',threshold:1,check:sv=>(sv.success_count||0)>=1},
  {id:'regular',icon:'🔥',label:'常客',hint:'成功回報滿 10 次',metric:sv=>sv.success_count||0,unit:'次',threshold:10,check:sv=>(sv.success_count||0)>=10},
  {id:'gourmet',icon:'👑',label:'老饕',hint:'成功回報滿 30 次',metric:sv=>sv.success_count||0,unit:'次',threshold:30,check:sv=>(sv.success_count||0)>=30},
  {id:'save500',icon:'💵',label:'小資達人',hint:'累積省下滿 $500',metric:sv=>sv.saved_total||0,unit:'元',threshold:500,check:sv=>(sv.saved_total||0)>=500},
  {id:'save2k',icon:'💰',label:'省錢高手',hint:'累積省下滿 $2,000',metric:sv=>sv.saved_total||0,unit:'元',threshold:2000,check:sv=>(sv.saved_total||0)>=2000},
  {id:'save5k',icon:'🏆',label:'省錢大戶',hint:'累積省下滿 $5,000',metric:sv=>sv.saved_total||0,unit:'元',threshold:5000,check:sv=>(sv.saved_total||0)>=5000},
  {id:'brands5',icon:'🗺️',label:'跑遍各家',hint:'用過 5 個不同品牌',metric:sv=>sv.brands_used||0,unit:'個品牌',threshold:5,check:sv=>(sv.brands_used||0)>=5},
  {id:'brands10',icon:'🌟',label:'品牌收藏家',hint:'用過 10 個不同品牌',metric:sv=>sv.brands_used||0,unit:'個品牌',threshold:10,check:sv=>(sv.brands_used||0)>=10},
];
/* nt() 自己會加上 $，所以原本一律 `nt(val)+unit` 會印成「$500元」「$3次」。
   金額用 nt()（跟條件寫的「滿 $500」一致），次數跟品牌數只要純數字加單位。 */
const badgeAmt=(b,v)=> b.unit==='元' ? nt(v) : nt2(v)+b.unit;
/* ---- 解鎖新徽章要跳出來（celine 指定）----------------------------------
   只在「這次才拿到」的時候跳。拿過哪些記在這台裝置上（分帳號）。

   為什麼第一次要先安靜地建檔：這個功能上線以前拿到的徽章，在任何裝置上都
   沒有紀錄。如果把「沒紀錄」當成「剛解鎖」，更新上線後第一次打開「我的」
   會一次噴八個——那不是恭喜，那是當機。所以沒有紀錄時只記下現況、不恭喜，
   之後多出來的才跳。

   記在 localStorage 而不是資料庫：要存進資料庫得多開一個欄位、改 schema，
   而這件事猜錯的代價只是「換一台裝置可能再恭喜你一次」。代價可以接受，
   所以不值得為它動資料表。 ---- */
function badgeSeenKey(){ return 'sxr_badges_seen'+(me?.id?('_'+me.id):''); }
function loadBadgeSeen(){
  try{
    const a=JSON.parse(localStorage.getItem(badgeSeenKey())||'null');
    return Array.isArray(a) ? new Set(a.map(String)) : null;   // null＝還沒建檔
  }catch{ return null; }
}
function saveBadgeSeen(set){
  try{ localStorage.setItem(badgeSeenKey(), JSON.stringify([...set])); }catch{}
}
let BADGE_QUEUE=[];
function noteBadgeUnlocks(earned, sv){
  if(!sv) return;
  const seen=loadBadgeSeen();
  if(seen===null){ saveBadgeSeen(new Set(earned.map(b=>b.id))); return; }
  const fresh=earned.filter(b=>!seen.has(b.id));
  /* 只增不減：資料事後被修正、徽章掉回未解鎖，也不要之後再恭喜一次 */
  earned.forEach(b=>seen.add(b.id));
  saveBadgeSeen(seen);
  if(!fresh.length) return;
  BADGE_QUEUE=fresh.map(b=>({...b, val:b.metric(sv)}));
  showBadgeUnlockSoon();
}
/* 擠不下一張卡片的時候就只講一句——徽章已經記成「看過」了，不能整個吞掉 */
function badgeUnlockToast(){
  if(!BADGE_QUEUE.length) return;
  const names=BADGE_QUEUE.map(b=>b.icon+' '+b.label).join('、');
  BADGE_QUEUE=[];
  showToast('順便解鎖了新徽章：'+names+'（在「我的」看得到）', 4200);
}
/* 不跟別的視窗疊在一起：送出使用回報之後會先自動開「優惠詳情」問星等，
   這張卡等那邊關掉再出來。兩個 showModal 疊起來技術上做得到，但使用者會看到
   一張卡壓在另一張上面，關掉之後底下還有一張，像是沒關掉。
   生日卡片是例外——那天螢幕上已經有一場了，不跟它搶，改成一句提示。 */
function showBadgeUnlockSoon(tries){
  tries=tries||0;
  if(!BADGE_QUEUE.length) return;
  const dlg=$('#dlgBadgeUnlock');
  if(!dlg) return;
  const cheer=$('#bdayCheer');
  if(cheer && !cheer.classList.contains('hidden')) return badgeUnlockToast();
  const other=[...document.querySelectorAll('dialog')].find(d=>d.open && d!==dlg);
  if(other){
    /* 正常情況靠 close 事件，關掉就馬上跳。但真機上量到有瀏覽器**不派送**
       close（見上面 <dialog> 那段的補救），光等事件會把這次恭喜整個吞掉——
       而徽章已經記成「看過」，不會再有第二次機會。所以再加一道定時重試。
       等超過一分鐘就改成一句提示，不要過了半天才突然跳一張卡出來。 */
    if(!tries) other.addEventListener('close',()=>showBadgeUnlockSoon(),{once:true});
    if(tries<75){ setTimeout(()=>showBadgeUnlockSoon(tries+1), 800); return; }
    return badgeUnlockToast();
  }
  const list=BADGE_QUEUE; BADGE_QUEUE=[];
  $('#buHero').textContent = list.length===1 ? list[0].icon : '🎉';
  $('#buTitle').textContent = list.length===1 ? '解鎖新徽章！' : `解鎖 ${list.length} 個新徽章！`;
  $('#buSub').textContent = '回報使用狀況累積出來的，徽章都收在「我的」。';
  $('#buList').innerHTML = list.map(b=>`<div class="bu-row">
      <span class="b-icon" aria-hidden="true">${b.icon}</span>
      <div><b>${esc(b.label)}</b><div class="bu-why">${esc(b.hint)}（目前 ${badgeAmt(b,b.val)}）</div></div>
    </div>`).join('');
  dlg.showModal(); pushDlgHistory();
  logEvent('badge_unlock', {ids:list.map(b=>b.id).join(','), n:list.length});
}
function renderBadges(sv){
  const panel=$('#badgesPanel'), body=$('#badgesBody');
  if(!panel||!body) return;
  if(!sv){ panel.classList.add('hidden'); return; }
  const earned=BADGE_DEFS.filter(b=>b.check(sv));
  panel.classList.toggle('hidden', earned.length===0 && (sv.success_count||0)===0);
  noteBadgeUnlocks(earned, sv);
  body.innerHTML=BADGE_DEFS.map((b,i)=>{
    const got=b.check(sv);
    return `<div class="badge ${got?'earned':'locked'}" data-badge-i="${i}" role="button" tabindex="0">
      <span class="b-icon" aria-hidden="true">${b.icon}</span>
      <span class="b-label">${esc(b.label)}</span>
      <span class="b-hint">${got?'已解鎖':esc(b.hint)}</span>
    </div>`;
  }).join('');
  // 嵐回饋：徽章點下去看不到為什麼得到這個。已解鎖的原本只顯示「已解鎖」，
  // 沒有講條件；改成點一下（或鍵盤 Enter/Space）用 toast 講清楚「達成條件＋
  // 目前數值」，沒解鎖的則講「還差多少」，比單看格子上那行小字更完整。
  $$('#badgesBody .badge').forEach(el=>{
    const b=BADGE_DEFS[Number(el.dataset.badgeI)];
    const val=b.metric(sv), got=b.check(sv);
    const msg=got
      ? `${b.icon} ${b.label}——${b.hint}，你已經達成了！（目前 ${badgeAmt(b,val)}）`
      : `${b.icon} ${b.label}——${b.hint}，你目前 ${badgeAmt(b,val)}，還差 ${badgeAmt(b,Math.max(0,b.threshold-val))}解鎖`;
    el.onclick=()=>showToast(msg,3200);
    el.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); showToast(msg,3200); } });
  });
}

/* 我已經評過哪幾筆——拿來算「用過但還沒給星等」的那幾家（見 unratedUsed()）。
   本來跟「我的」那一包綁在一起，但排行榜的「還沒評分」提示跟優惠詳情裡的星等
   在哪一頁都看得到，所以這一支留在開場，其餘的切到「我的」才載。 */
/* 收起來的管理員區塊，打開才去載。鍵是 panel 的 id，值是那一塊的載入函式。
   沒列在這裡的（例如公告、通知）本來就不用另外查。 */
async function loadAutoApproved(){
  const box=$('#autoApprovedBody'); if(!box) return;
  // 離線／還沒連上就不要去碰 sb（它那時候是 null）
  if(!LIVE || !sb){ box.innerHTML='<div class="hint">連上資料庫之後才看得到。</div>'; return; }
  box.innerHTML='<div class="hint">載入中…</div>';
  const {data,error}=await sb.rpc('admin_auto_approved',{p_days:14});
  if(error){
    const missing=/admin_auto_approved|does not exist|schema cache/i.test(error.message);
    box.innerHTML='<div class="hint">'+(missing
      ? '還沒啟用（要先跑 schema_v144_auto_approve.sql）。'
      : '載入失敗：'+esc(zhErr(error)))+'</div>';
    return;
  }
  loadAutoAppliedEdits();
  if(!data||!data.length){
    box.innerHTML='<div class="hint">最近 14 天沒有自動上架的新投稿。</div>'; return;
  }
  box.innerHTML=data.map(r=>`<div class="rep rep-full">
    <span>${esc(fmtD(r.reviewed_at))}</span>
    <b style="flex:1 1 auto;min-width:0">${esc(r.brand)}</b>
    <span style="color:var(--ink-3);font-size:.78rem">${esc(r.submitter)}</span>
    <button type="button" class="btn sm aa-detail" data-id="${esc(String(r.id))}">細節</button>
    <button type="button" class="btn sm aa-undo" data-id="${esc(String(r.id))}"
      style="border-color:var(--alert-line);color:var(--alert)">退回</button>
    <div class="rep-note">${esc(r.offer)}</div>
  </div>`).join('');
  $$('#autoApprovedBody .aa-detail').forEach(b2=>b2.onclick=()=>openDetail(b2.dataset.id));
  $$('#autoApprovedBody .aa-undo').forEach(b2=>b2.onclick=async()=>{
    if(!confirm('把這筆退回待審？使用者會看不到它。')) return;
    // 退回就是走原本那條審核路徑，不用新東西
    const {error}=await sb.rpc('review_offer',
      {p_offer_id:Number(b2.dataset.id), p_status:'pending', p_verified:false, p_note:'自動上架後由管理員退回'});
    if(error){ alert('退回失敗：'+zhErr(error)); return; }
    loadAutoApproved(); loadOffers(true).then(render); loadPending();
  });
}

/* 自動套用的修改建議。v162 還沒跑就沒有這支，安靜地不出現。
   還原＝把那筆建議改之前的那幾欄原樣套回去（資料庫在自動套用時就記下來了）。 */
async function loadAutoAppliedEdits(){
  const box=$('#autoEditsBody'); if(!box || !LIVE || !sb) return;
  const {data,error}=await sb.rpc('admin_auto_applied_edits',{p_days:14});
  if(error){ box.innerHTML=''; return; }
  const rows=data||[];
  box.innerHTML='<div style="font-size:.8rem;font-weight:700;color:var(--ink-3);margin-bottom:4px">修改建議（自動套用）</div>'
    +(rows.length ? rows.map(r=>`<div class="rep rep-full">
      <span>${esc(fmtD(r.reviewed_at))}</span>
      <b style="flex:1 1 auto;min-width:0">${esc(r.brand)}</b>
      <span style="color:var(--ink-3);font-size:.78rem">${esc(r.proposer)}</span>
      <button type="button" class="btn sm ae-detail" data-id="${esc(String(r.offer_id))}">細節</button>
      ${r.reverted ? '<span class="flag">已還原</span>'
        : `<button type="button" class="btn sm ae-undo" data-id="${esc(String(r.id))}"
          style="border-color:var(--alert-line);color:var(--alert)">還原</button>`}
      <div class="rep-note">改了：${esc(r.fields||'')}</div>
    </div>`).join('') : '<div class="hint">最近 14 天沒有自動套用的修改建議。</div>');
  box.querySelectorAll('.ae-detail').forEach(b=>b.onclick=()=>openDetail(b.dataset.id));
  box.querySelectorAll('.ae-undo').forEach(b=>b.onclick=async()=>{
    if(!confirm('把這筆修改還原成改之前的樣子？')) return;
    const {error}=await sb.rpc('admin_revert_auto_edit',{p_edit_id:Number(b.dataset.id)});
    if(error){ alert('還原失敗：'+zhErr(error)); return; }
    loadAutoAppliedEdits(); loadOffers(true).then(render);
  });
}

const PANEL_LOADER={
  pnlAutoApproved:   ()=>loadAutoApproved(),
  // 這一塊自己就五支 RPC（統計、走勢、生日分布、使用時段、在線人數），
  // 是整個審核分頁最貴的一塊——而它是「看的」，不是「要處理的」
  pnlDash:           ()=>loadAdminDashboard(),
  pnlApproved:       ()=>loadApproved(),
  pnlRejected:       ()=>loadRejected(),
  pnlUsageReports:   ()=>loadUsageReportsAdmin(),
  pnlAdminSettings:  ()=>loadAdminSettings(),
  pnlSiteFlags:      ()=>renderSiteFlagsPanel(),
  pnlMerge:          ()=>renderMergePanel(),
  pnlCoffeeStats:    ()=>{ loadCoffeeStats(); loadLinkStats(); },
  pnlEventStats:     ()=>loadEventStats(),
  pnlVenuesAdmin:    ()=>loadVenueAdmin(),
  pnlSurvey:         ()=>loadSurveyAdmin(),
};
const PANEL_FILLED=new Set();
function fillPanel(id){
  if(PANEL_FILLED.has(id) || !PANEL_LOADER[id]) return;
  if(!myProfile?.is_admin || !LIVE) return;   // 還沒確認是管理員就先不要查
  PANEL_FILLED.add(id);
  try{ PANEL_LOADER[id](); }catch{}
}

/* 「我的」那一頁本來要打四支（省下多少、我的回報、審核中的投稿、審核中的修改建議）。
   v124 的 my_dashboard() 一次回一包，四支變一支。

   還沒跑 v124 的站台不會壞：呼叫失敗就讓那三支各自去查自己的，跟以前一模一樣
   （它們都接受「已經拿到的資料」，拿不到才自己查）。 */
async function loadMyTab(){
  if(!LIVE||!me) return;
  let d=null;
  try{
    const {data,error}=await sb.rpc('my_dashboard');
    if(!error && data && typeof data==='object') d=data;
  }catch{}
  loadMyStuff(d);
  loadPendingPreview(d?d.pending||[]:null);
  loadPendingEditsPreview(d?d.pending_edits||[]:null);
}
async function loadMyRatings(pre){
  if(!LIVE||!me) return;
  const {data} = Array.isArray(pre) ? {data:pre}
    : await sb.from('offer_ratings').select('offer_id,score').eq('user_id',me.id);
  MY_RATED=new Set((data||[]).map(r=>String(r.offer_id)));
  MY_SCORES=new Map((data||[]).map(r=>[String(r.offer_id), r.score]));
  renderRatedCta();
  maybeShowRateNudge();
}
/* 「審核」分頁的紅點：那一包十幾支查詢改成切過去才載之後，這一支要留下來，
   不然看不到「有幾筆待審」——那顆紅點是整個審核流程的入口。
   用 head+count 只回一個數字，不把整批待審資料拉下來。 */
async function loadPendingBadge(){
  if(!LIVE||!myProfile?.is_admin) return;
  const {count,error}=await sb.from('offers').select('id',{count:'exact', head:true})
    .eq('status','pending');
  if(error) return;
  const n=count||0;
  [$('#pendCount'), $('#pendQueueCount')].forEach(el=>{
    if(!el) return;
    el.textContent=n; el.classList.toggle('hidden', !n);
  });
  /* 「一趟用最多：地點」那一塊預設收著（它最貴的那支查詢要分群 11,473 家分店），
     所以待審幾個用這支便宜的 count 單獨拿——不然有人推薦了也沒人知道。
     v153 還沒跑的話這支不存在，安靜跳過。 */
  const {data:vs}=await sb.rpc('admin_venue_suggestion_count');
  const el=$('#vsPendCount');
  if(el && typeof vs==='number'){ el.textContent=vs; el.classList.toggle('hidden', !vs); }
}
/* 只算有填「這次花多少」的那幾次——沒填的不能當 0，不然花費會被低估、看起來比較划算 */
function renderMySpent(){
  const el=$('#mySpent'); if(!el) return;
  const filled=MY_REPORTS.filter(x=>x.result!=='failed' && x.spent_twd!=null && x.spent_twd!=='');
  const others=MY_REPORTS.filter(x=>x.result!=='failed').length-filled.length;
  if(!filled.length){
    el.innerHTML = MY_REPORTS.length
      ? '<p class="hint my-spent-line">回報時填「這次花多少」，就算得出你實際花了多少、划不划算。</p>' : '';
    return;
  }
  const spent=filled.reduce((a,x)=>a+Number(x.spent_twd||0),0);
  const saved=filled.reduce((a,x)=>a+Number(x.saved_twd||0),0);
  /* 只拿「有填花多少」的那幾次來比——沒填的那幾次省下的錢放進來，會讓人看起來比實際划算。
     所以這裡的「省」會比上面合計那一列小，句子裡講清楚是哪幾次。 */
  const verdict = !spent ? `一毛都沒花，省下 ${nt(saved)}。`
    : saved>=spent ? `每花 1 元，省下 ${(saved/spent).toFixed(1)} 元。`
    : `省下的比花的少——有些店的生日優惠要消費才拿得到。`;
  el.innerHTML=`<p class="hint my-spent-line">划不划算：有填「這次花多少」的 ${filled.length} 次，
    花 ${nt(spent)}、省 ${nt(saved)}，${verdict}${others>0?`（另外 ${others} 次沒填，沒算進來）`:''}</p>`;
}
async function loadMyStuff(pre){
  if(!LIVE||!me) return;
  if($('#fNickname')&&document.activeElement!==$('#fNickname')) $('#fNickname').value=myProfile?.display_name||'';
  const {data:sv} = pre ? {data:pre.savings||null}
    : await sb.from('my_savings').select('*').eq('user_id',me.id).maybeSingle();
  /* v167 celine：「我省下多少的金額方塊太多了」。四個方塊（累積、今年、成功次數、用過品牌）
     收成一個大數字＋一行字；今年跟累積一樣的時候（多數人都是第一年用）不重複寫。 */
  $('#mySavings').innerHTML = sv ? `
    <div class="hero"><div class="v">${nt(sv.saved_total)}</div><div class="k">累積省下</div>
      <div class="hero-sub">${[
        Number(sv.saved_this_year)!==Number(sv.saved_total)?`今年 ${nt(sv.saved_this_year)}`:'',
        `成功 ${sv.success_count} 次`, `${sv.brands_used} 個品牌`].filter(Boolean).join('・')}</div>
      ${Number(sv.saved_total)>=COFFEE_SAVED_MIN?`<p class="hero-coffee coffee-entry${SITE_FLAGS.show_coffee?'':' hidden'}">覺得它幫上忙的話，
        <button type="button" data-coffee-from="savings">請我喝杯咖啡 ☕</button></p>`:''}</div>`
    : '<div style="color:var(--ink-3);font-size:.86rem">還沒有回報紀錄。到「優惠」分頁按「我用過了」開始記錄。</div>';
  renderBadges(sv);
  const shareBtn=$('#btnShareSavings');
  if(shareBtn){
    shareBtn.classList.toggle('hidden', !sv || !sv.saved_total);
    // 嵐：「分享都要能選區間」「標年份日期」——累積跟今年兩張可以切換
    const yr=new Date().getFullYear();
    shareBtn.onclick=()=>shareStatsCard([
      {key:'all', label:'總累積',
       emoji:'💰', title:'我靠生日優惠省下了',
       sub:shareSub('總累積'),
       lines:[{label:'累積省下', value:nt(sv.saved_total)},
              {label:'成功使用次數', value:String(sv.success_count)+' 次'},
              {label:'用過品牌', value:String(sv.brands_used)+' 家'}],
       footer:'一起找生日優惠，去壽星日看看吧', filename:'我的省錢成果_總累積'},
      {key:'year', label:`${yr} 年`,
       emoji:'💰', title:`${yr} 年我靠生日優惠省下了`,
       sub:shareSub(`${yr} 年`),
       lines:[{label:`${yr} 年省下`, value:nt(sv.saved_this_year)},
              {label:'累積省下', value:nt(sv.saved_total)}],
       footer:'一起找生日優惠，去壽星日看看吧', filename:`我的省錢成果_${yr}`},
    ]);
  }

  const R={success:['成功','ok'],partial:['部分','partial'],failed:['失敗','fail']};
  const {data:reps} = pre ? {data:pre.reports||[]}
    : await sb.from('usage_reports')
      .select('id,used_on,result,saved_twd,spent_twd,store,note,created_at,offer_id,offers(id,brand,offer,timing,value_twd)')
      .eq('user_id',me.id).order('used_on',{ascending:false});
  MY_REPORTS=reps||[];
  renderMyReports(R);
  renderMySpent();
  if(!maybeShowRateNudge()) maybeShowOneLine();

  renderSavingsSinceVisit();

  renderMyWishlist();

  const S={pending:'待審核',approved:'已核可',rejected:'未採用',archived:'已下架'};
  const {data:mine}=await sb.from('offers').select('*').eq('submitted_by',me.id).order('created_at',{ascending:false});
  // 用跟卡片一樣的 fromRow() 轉成 openDetail() 看得懂的形狀，「細節」才能直接開
  // 完整彈出視窗，不用另外自己拼一份精簡版的欄位清單。
  MY_OFFERS=(mine||[]).map(fromRow);
  $('#myOffers').innerHTML=MY_OFFERS.map(o=>`
    <div class="rej-row" style="border-top:1px solid var(--line);padding:10px 0">
      <div class="rep" style="padding:0">
        <span>${esc(fmtD(o.createdAt))}</span><b style="flex:1 1 auto;min-width:0">${esc(o.brand)}</b>
        <span class="${o.status==='pending'?'partial':o.status==='approved'?'ok':o.status==='rejected'?'fail':''}">${S[o.status]||o.status}</span>
        <button class="btn sm mo-detail" type="button" data-id="${o.id}">細節</button>
        ${o.status==='pending'?`<button class="btn sm eo" data-id="${o.id}">編輯</button>
          <button class="btn sm mo-cancel" data-id="${o.id}">取消投稿</button>`:''}
        ${o.status==='rejected'?`<button class="btn sm mo-delete" data-id="${o.id}"
          style="border-color:var(--alert-line);color:var(--alert)">刪除</button>`:''}
      </div>
      ${o.reviewNote?`<div style="font-size:.8rem;color:var(--ink-3);margin-top:3px">審核備註：${esc(o.reviewNote)}</div>`:''}
    </div>`).join('')
    ||'<div style="color:var(--ink-3);font-size:.86rem">還沒有投稿紀錄。</div>';
  $$('.eo').forEach(b=>b.onclick=()=>startEditOffer(b.dataset.id));
  $$('.mo-detail').forEach(b=>b.onclick=()=>{
    const o=MY_OFFERS.find(x=>String(x.id)===String(b.dataset.id));
    openDetail(b.dataset.id, o);
  });
  $$('.mo-cancel').forEach(b=>b.onclick=async()=>{
    if(!confirm('確定要取消這筆投稿嗎？取消後就不會進入審核了。')) return;
    b.disabled=true;
    const {error}=await sb.from('offers').delete().eq('id',b.dataset.id).eq('submitted_by',me.id).eq('status','pending');
    if(error){ b.disabled=false;
      alert(pubErrText(error,'取消失敗：',/relation|does not exist|policy/i)); return; }
    loadMyStuff();
  });
  $$('.mo-delete').forEach(b=>b.onclick=async()=>{
    if(!confirm('確定要刪除這筆被退回的投稿紀錄嗎？刪掉就沒了。')) return;
    b.disabled=true;
    const {error}=await sb.from('offers').delete().eq('id',b.dataset.id).eq('submitted_by',me.id).eq('status','rejected');
    if(error){ b.disabled=false;
      alert(pubErrText(error,'刪除失敗：',/relation|does not exist|policy/i)); return; }
    loadMyStuff();
  });
  renderMySubmitHistory();
  loadMyFeedback();
}
let MY_OFFERS=[];

/* ---- 行程（v156）---------------------------------------------------
   celine：「可以寫日期、跟排當天要去哪間店、跟可以寫備註、跟調順序」。

   一趟（plans）底下掛幾家店（plan_items），只有本人看得到。
   跟待辦清單是兩件事：待辦清單是「想用的優惠」整年累積；行程是「某一天要去
   哪幾家、照什麼順序」，用完就過去了。店從待辦清單挑，也可以搜全部的。

   「哪一間分店」寫在那一家的備註裡，不做選單：同一個品牌在台北有十幾家，
   選單會是一條很長的清單，而人心裡想的通常是「那棟的那一家」，打字比挑快。

   寫入都是「先改畫面、再送資料庫」：改日期、打備註不該要等一個來回才看得到。
   送失敗才退回去，並且講出來。 */
let PLANS=null, PLANS_ERR='', PLANS_OWNER=null, PLAN_OPEN=null;
/* v161 多了段落（heading）跟公開（is_public／shared_at）。v161 還沒跑的話這幾欄不存在、
   整句查詢會失敗——那就退回 v156 那一句（見 loadPlans），行程照常，只是沒有段落跟分享。 */
const PLAN_COLS_V156='id,plan_date,title,note,created_at,plan_items(id,offer_id,note,sort_order,done)';
let PLAN_COLS='id,plan_date,title,note,created_at,is_public,shared_at,'
  +'plan_items(id,offer_id,heading,note,sort_order,done)';
let PLAN_V161=true, PLAN_EXAMPLE_FILTER=true;
const PLAN_WD='日一二三四五六';
function planToday(){
  const d=new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}
function planDateLabel(s){
  if(!s) return '還沒定日期';
  const [y,m,d]=String(s).split('-').map(Number);
  return `${m}/${d}（${PLAN_WD[new Date(y,m-1,d).getDay()]}）`;
}
async function loadPlans(){
  const box=$('#planBody'); if(!box) return;
  if(!LIVE){ box.innerHTML='<div class="hint">'+esc(offlineMsg('看不到行程'))+'</div>'; return; }
  if(!me){ PLANS=null; PLANS_OWNER=null; renderPlans(); return; }
  const owner=me.id;
  /* v162 的範例行程掛在第一個管理員帳號底下——那個人自己的「我的行程」不該看到它們。
     v162 還沒跑就沒有 is_example 這一欄，那時候也還沒有範例，不篩就好。 */
  let q=sb.from('plans').select(PLAN_COLS);
  if(PLAN_EXAMPLE_FILTER) q=q.eq('is_example', false);
  const {data,error}=await q.order('plan_date',{ascending:true}).limit(100);
  if(error && PLAN_EXAMPLE_FILTER && /is_example/i.test(error.message||'')){
    PLAN_EXAMPLE_FILTER=false; return loadPlans();
  }
  // 載到一半換了帳號：這份是上一個人的，丟掉
  if(me?.id!==owner) return;
  if(error && PLAN_V161 && /is_public|shared_at|heading|column/i.test(error.message||'')){
    PLAN_V161=false; PLAN_COLS=PLAN_COLS_V156;
    return loadPlans();
  }
  if(error){
    PLANS=null; PLANS_OWNER=null;
    PLANS_ERR=/plans|plan_items|does not exist|schema cache|relationship/i.test(error.message||'')
      ? 'missing' : zhErr(error);
    renderPlans(); return;
  }
  PLANS_ERR=''; PLANS_OWNER=owner;
  PLANS=(data||[]).map(p=>{
    const {plan_items, ...rest}=p;
    return {...rest, items:(plan_items||[]).slice().sort((a,b)=>a.sort_order-b.sort_order||a.id-b.id)};
  });
  renderPlans();
}
/* 換帳號（同一個分頁登出再登入另一個人）的時候，手上那份是上一個人的行程——
   只認「載的時候是誰」，不是「現在有沒有一份」。 */
function plansReady(){ return !!PLANS && !!me && PLANS_OWNER===me.id; }
function planStops(p){ return p.items.filter(i=>i.offer_id!=null); }
function planItemsDone(p){ return planStops(p).filter(i=>i.done).length; }
function renderPlans(){
  const box=$('#planBody'); if(!box || !LIVE) return;
  if(PLAN_MAP){ PLAN_MAP.remove(); PLAN_MAP=null; }   // 容器要被換掉了，先收乾淨
  if(!me){
    box.innerHTML='<div class="hint">登入之後就能排行程：哪一天、去哪幾間店、照什麼順序。'
      +'右上角可以用 Google 登入。</div>';
    return;
  }
  // 站務的事不寫在這裡（celine：「其他人不該看到這個」）——要跑哪一支寫在 MIGRATIONS.md
  if(PLANS_ERR==='missing'){ box.innerHTML='<div class="hint">這個功能還沒開放，晚點再試試看。</div>'; return; }
  if(PLANS_ERR){ box.innerHTML='<div class="note alert">讀不到行程：'+esc(PLANS_ERR)+'</div>'; return; }
  if(!plansReady()){ box.innerHTML='<div class="hint">載入中…</div>'; return; }

  /* 排法：還沒到的照日期（最近的在最上面）→ 還沒定日期的 → 過去的收進最下面。
     打開這一頁的人要找的幾乎都是「下一趟」，不是去年那一趟。 */
  const today=planToday();
  const upcoming=PLANS.filter(p=>p.plan_date && p.plan_date>=today)
    .sort((a,b)=>a.plan_date.localeCompare(b.plan_date)||a.id-b.id);
  const undated=PLANS.filter(p=>!p.plan_date).sort((a,b)=>b.id-a.id);
  const past=PLANS.filter(p=>p.plan_date && p.plan_date<today)
    .sort((a,b)=>b.plan_date.localeCompare(a.plan_date)||b.id-a.id);

  box.innerHTML='<button type="button" class="btn primary" id="btnPlanNew">＋ 排一趟</button>'
    +(PLANS.length ? '' : '<div class="hint" style="margin-top:10px">還沒有任何一趟。'
      +'按上面那顆開始排：先定日期，再從待辦清單挑要去的店。</div>')
    +upcoming.map(planCardHtml).join('')
    +undated.map(planCardHtml).join('')
    +(past.length ? `<details class="plan-past"${past.some(p=>p.id===PLAN_OPEN)?' open':''}>`
        +`<summary>過去的（${past.length}）</summary>${past.map(planCardHtml).join('')}</details>` : '');
  wirePlans(box);
}
function planCardHtml(p){
  const open=PLAN_OPEN===p.id, n=planStops(p).length, d=planItemsDone(p);
  return `<div class="plan" data-plan="${p.id}">
    <button type="button" class="plan-head" data-popen="${p.id}" aria-expanded="${open}">
      <span class="plan-date${p.plan_date?'':' none'}">${esc(planDateLabel(p.plan_date))}</span>
      <span class="plan-title">${esc(p.title||'')}</span>
      ${p.is_public?'<span class="plan-pub">公開中</span>':''}
      <span class="plan-n">${n} 家${d?` · ${d} 完成`:''}</span>
    </button>
    ${open?planBodyHtml(p):''}
  </div>`;
}
function planBodyHtml(p){
  const offer=id=>OFFERS.find(o=>String(o.id)===String(id));
  let stopNo=0;
  const moveBtns=(it,i)=>`<div class="pi-move">
            <button type="button" class="btn sm" data-iup="${it.id}"${i===0?' disabled':''} aria-label="往前">↑</button>
            <button type="button" class="btn sm" data-idown="${it.id}"${i===p.items.length-1?' disabled':''} aria-label="往後">↓</button>
            <button type="button" class="btn sm" data-idel="${it.id}" aria-label="從這一趟拿掉">✕</button>
          </div>`;
  const items=p.items.map((it,i)=>{
    /* 段落（v161）：嵐的例子是「免費一路拿拿拿」「一個人也可以吃到飽」——一趟裡分幾段，
       每段一個標題跟一段說明。標題下面到下一個標題之前的店，就是那一段的。 */
    if(it.offer_id==null) return `<li class="pi pi-head" data-item="${it.id}">
      <div class="pi-main">
        <input class="pi-hinput" data-ihead="${it.id}" maxlength="40" value="${esc(it.heading||'')}"
          placeholder="段落標題，例如：上午・免費一路拿" aria-label="段落標題">
        <input class="pi-note" data-inote="${it.id}" maxlength="200" value="${esc(it.note||'')}"
          placeholder="這一段的說明（可以不寫）" aria-label="這一段的說明">
        <div class="pi-act">${moveBtns(it,i)}</div>
      </div>
    </li>`;
    const o=offer(it.offer_id);
    stopNo++;
    return `<li class="pi${it.done?' done':''}" data-item="${it.id}">
      <span class="pi-no">${stopNo}</span>
      <div class="pi-main">
        ${o ? `<button type="button" class="pi-brand" data-odetail="${esc(String(o.id))}">${esc(o.brand)}</button>
               <div class="pi-offer">${esc(String(o.offer||'').slice(0,60))}</div>`
            : '<div class="pi-brand">（這筆優惠已經下架）</div><div class="pi-offer"></div>'}
        <input class="pi-note" data-inote="${it.id}" maxlength="200" value="${esc(it.note||'')}"
          placeholder="哪一間、幾點、要注意什麼" aria-label="這一家的備註">
        <div class="pi-act">
          <label class="pi-done"><input type="checkbox" data-idone="${it.id}"${it.done?' checked':''}>完成</label>
          ${moveBtns(it,i)}
        </div>
      </div>
    </li>`;
  }).join('');
  return `<div class="plan-body">
    <div class="two">
      <div class="field"><label>日期</label>
        <input type="date" data-pdate="${p.id}" value="${esc(p.plan_date||'')}"></div>
      <div class="field"><label>名稱</label>
        <input data-ptitle="${p.id}" maxlength="40" value="${esc(p.title||'')}" placeholder="例如：南西一日"></div>
    </div>
    <div class="field"><label>整趟的備註</label>
      <textarea data-pnote="${p.id}" maxlength="500"
        placeholder="幾點出門、跟誰去、要帶什麼證件…">${esc(p.note||'')}</textarea></div>
    ${p.items.length ? `<ol class="plan-items">${items}</ol>`
      : '<div class="hint" style="margin:10px 0">還沒有店。按「加店家」從待辦清單挑。</div>'}
    ${PLAN_MAP_FOR===p.id ? `<div class="plan-map-bar"><label for="planCenter${p.id}">以哪裡為中心</label>
        <select id="planCenter${p.id}">${planCenterOptions(p)}</select></div>
      <div class="venue-map plan-map" id="planMap${p.id}"></div>
      <p class="hint" id="planMapHint${p.id}" style="margin:4px 0 0"></p>` : ''}
    <div class="row" style="gap:8px;flex-wrap:wrap">
      <button type="button" class="btn sm primary" data-padd="${p.id}">＋ 加店家</button>
      ${PLAN_V161 ? `<button type="button" class="btn sm" data-psec="${p.id}">＋ 段落</button>` : ''}
      ${planStops(p).length ? `<button type="button" class="btn sm" data-pmap="${p.id}">${PLAN_MAP_FOR===p.id?'收起地圖':'看地圖'}</button>` : ''}
      <button type="button" class="btn sm" data-pdel="${p.id}" style="margin-left:auto">刪掉這一趟</button>
    </div>
    ${PLAN_V161 ? `<div class="plan-share">
      <label class="toggle" style="margin:0"><input type="checkbox" data-ppub="${p.id}"${p.is_public?' checked':''}>
        公開給大家看</label>
      <p class="hint">${p.is_public
        ? '已經出現在「大家的行程」。名字用你的暱稱；沒選擇上排行榜的話顯示「匿名壽星」。關掉就收回來。'
        : '打開之後別人看得到這一趟（店家、段落、備註），可以收藏或一鍵變成他的。日期不會顯示。'}</p>
    </div>` : ''}
  </div>`;
}
function planErrMsg(e){
  // 上限是資料庫的 trigger 丟的，訊息本身就是中文（100 趟、40 家），照抄
  return /最多/.test(e?.message||'') ? e.message : '沒存到：'+(e?.message||'連不上');
}
/* 先改畫面再送；失敗就把畫面改回去。undo 是「改回去」那一步。 */
async function planSave(q, undo){
  const {error}=await q;
  if(error){ undo&&undo(); renderPlans(); showToast(planErrMsg(error)); return false; }
  return true;
}
const findPlan=id=>PLANS?.find(p=>p.id===Number(id));
const findItem=id=>{
  for(const p of PLANS||[]){ const it=p.items.find(i=>i.id===Number(id)); if(it) return [p,it]; }
  return [null,null];
};
function wirePlans(box){
  $('#btnPlanNew').onclick=newPlan;
  box.querySelectorAll('[data-popen]').forEach(b=>b.onclick=()=>{
    const id=Number(b.dataset.popen);
    PLAN_OPEN = PLAN_OPEN===id ? null : id;
    renderPlans();
  });
  box.querySelectorAll('[data-pdate]').forEach(el=>el.onchange=()=>{
    const p=findPlan(el.dataset.pdate); if(!p) return;
    const old=p.plan_date; p.plan_date=el.value||null;
    renderPlans();                 // 日期一變，排的位置也會變
    planSave(sb.from('plans').update({plan_date:p.plan_date}).eq('id',p.id), ()=>{ p.plan_date=old; });
  });
  box.querySelectorAll('[data-ptitle]').forEach(el=>el.onchange=()=>{
    const p=findPlan(el.dataset.ptitle); if(!p) return;
    const old=p.title; p.title=el.value.trim().slice(0,40)||null;
    const head=box.querySelector(`[data-popen="${p.id}"] .plan-title`);
    if(head) head.textContent=p.title||'';
    planSave(sb.from('plans').update({title:p.title}).eq('id',p.id), ()=>{ p.title=old; });
  });
  box.querySelectorAll('[data-pnote]').forEach(el=>el.onchange=()=>{
    const p=findPlan(el.dataset.pnote); if(!p) return;
    const old=p.note; p.note=el.value.slice(0,500)||null;
    planSave(sb.from('plans').update({note:p.note}).eq('id',p.id), ()=>{ p.note=old; });
  });
  box.querySelectorAll('[data-inote]').forEach(el=>el.onchange=()=>{
    const [,it]=findItem(el.dataset.inote); if(!it) return;
    const old=it.note; it.note=el.value.slice(0,200)||null;
    planSave(sb.from('plan_items').update({note:it.note}).eq('id',it.id), ()=>{ it.note=old; });
  });
  box.querySelectorAll('[data-ihead]').forEach(el=>el.onchange=()=>{
    const [,it]=findItem(el.dataset.ihead); if(!it) return;
    const v=el.value.trim().slice(0,40);
    // 段落標題不能空：清空就退回原本的字（資料庫那一欄的 check 也擋著）
    if(!v){ el.value=it.heading||''; return; }
    const old=it.heading; it.heading=v;
    planSave(sb.from('plan_items').update({heading:v}).eq('id',it.id), ()=>{ it.heading=old; });
  });
  box.querySelectorAll('[data-psec]').forEach(b=>b.onclick=()=>addPlanSection(Number(b.dataset.psec)));
  box.querySelectorAll('[data-ppub]').forEach(el=>el.onchange=()=>togglePlanPublic(Number(el.dataset.ppub), el));
  box.querySelectorAll('[data-idone]').forEach(el=>el.onchange=()=>{
    const [,it]=findItem(el.dataset.idone); if(!it) return;
    it.done=el.checked; renderPlans();
    planSave(sb.from('plan_items').update({done:it.done}).eq('id',it.id), ()=>{ it.done=!el.checked; });
  });
  box.querySelectorAll('[data-iup]').forEach(b=>b.onclick=()=>movePlanItem(b.dataset.iup,-1));
  box.querySelectorAll('[data-idown]').forEach(b=>b.onclick=()=>movePlanItem(b.dataset.idown,1));
  box.querySelectorAll('[data-idel]').forEach(b=>b.onclick=()=>{
    const [p,it]=findItem(b.dataset.idel); if(!it) return;
    const at=p.items.indexOf(it);
    p.items.splice(at,1); renderPlans();
    planSave(sb.from('plan_items').delete().eq('id',it.id), ()=>{ p.items.splice(at,0,it); });
  });
  box.querySelectorAll('[data-odetail]').forEach(b=>b.onclick=()=>openDetail(b.dataset.odetail));
  box.querySelectorAll('[data-padd]').forEach(b=>b.onclick=()=>openPlanAdd(Number(b.dataset.padd)));
  box.querySelectorAll('[data-pmap]').forEach(b=>b.onclick=()=>togglePlanMap(Number(b.dataset.pmap)));
  if(PLAN_MAP_FOR!=null){
    const sel=$('#planCenter'+PLAN_MAP_FOR);
    if(sel){ sel.value=PLAN_CENTER[PLAN_MAP_FOR]||sel.value; sel.onchange=()=>{
      PLAN_CENTER[PLAN_MAP_FOR]=sel.value; paintPlanMap(findPlan(PLAN_MAP_FOR)); }; }
    paintPlanMap(findPlan(PLAN_MAP_FOR));
  }
  box.querySelectorAll('[data-pdel]').forEach(b=>b.onclick=async()=>{
    const p=findPlan(b.dataset.pdel); if(!p) return;
    if(!confirm(`刪掉「${planDateLabel(p.plan_date)}${p.title?' '+p.title:''}」這一趟嗎？裡面的 ${p.items.length} 家會一起刪掉。`)) return;
    const at=PLANS.indexOf(p);
    PLANS.splice(at,1); PLAN_OPEN=null; renderPlans();
    planSave(sb.from('plans').delete().eq('id',p.id), ()=>{ PLANS.splice(at,0,p); });
  });
}
/* 加一個段落：接在最後面，標題先給一個，游標直接放進去讓人改 */
async function addPlanSection(pid){
  const p=findPlan(pid); if(!p) return;
  const sort_order=p.items.reduce((m,i)=>Math.max(m,i.sort_order),-1)+1;
  const {data,error}=await sb.from('plan_items').insert({plan_id:p.id, heading:'新的一段', sort_order})
    .select('id,offer_id,heading,note,sort_order,done').single();
  if(error){ showToast(planErrMsg(error)); return; }
  p.items.push(data);
  renderPlans();
  const inp=$(`[data-ihead="${data.id}"]`); if(inp){ inp.focus(); inp.select(); }
  logEvent('plan_section',{});
}
/* 公開／收回。公開要有名稱——「大家的行程」那一頁是用名稱在認的，一排「（沒有名稱）」
   誰都不會點。被停權的人公開不了：資料庫的 RLS 擋，這裡只負責把訊息講清楚。 */
async function togglePlanPublic(pid, el){
  const p=findPlan(pid); if(!p) return;
  const on=el.checked;
  if(on && !(p.title||'').trim()){
    el.checked=false;
    showToast('先幫這一趟取個名稱，大家才知道它在排什麼');
    $(`[data-ptitle="${p.id}"]`)?.focus();
    return;
  }
  if(on && !planStops(p).length){ el.checked=false; showToast('先加幾家店再公開'); return; }
  const old={is_public:p.is_public, shared_at:p.shared_at};
  p.is_public=on;
  if(on) p.shared_at=new Date().toISOString();
  renderPlans();
  const ok=await planSave(sb.from('plans').update({is_public:on, shared_at:p.shared_at}).eq('id',p.id),
    ()=>{ Object.assign(p, old); });
  if(ok){
    showToast(on?'公開了，在「大家的行程」看得到':'收回來了');
    SHARED=null; loadShared();
    logEvent('plan_share',{on:on?1:0});
  }
}
async function newPlan(){
  const btn=$('#btnPlanNew'); if(btn) btn.disabled=true;
  const {data,error}=await sb.from('plans').insert({user_id:me.id})
    .select('id,plan_date,title,note,created_at').single();
  if(btn) btn.disabled=false;
  if(error){ showToast(planErrMsg(error)); return; }
  PLANS.push({...data, items:[]});
  PLAN_OPEN=data.id;
  renderPlans();
  // 新的一趟第一件事是定日期
  $(`[data-pdate="${data.id}"]`)?.focus();
  logEvent('plan_create',{});
}
/* 調順序：跟「版面設定」同一種上下箭頭。換完之後整份重新編號（0,1,2…），
   只送真的變了的那幾筆——通常就是對調的那兩筆。重新編號是為了不要累積出
   兩筆同樣的 sort_order（加店家時是接在最大值後面，刪掉中間的會留洞）。 */
function movePlanItem(itemId, dir){
  const [p,it]=findItem(itemId); if(!it) return;
  const i=p.items.indexOf(it), j=i+dir;
  if(j<0 || j>=p.items.length) return;
  const before=p.items.map(x=>[x, x.sort_order]);
  [p.items[i], p.items[j]]=[p.items[j], p.items[i]];
  const changed=[];
  p.items.forEach((x,k)=>{ if(x.sort_order!==k){ x.sort_order=k; changed.push(x); } });
  renderPlans();
  if(!changed.length) return;
  const undo=()=>{
    before.forEach(([x,so])=>{ x.sort_order=so; });
    p.items.sort((a,b)=>a.sort_order-b.sort_order||a.id-b.id);
  };
  Promise.all(changed.map(x=>sb.from('plan_items').update({sort_order:x.sort_order}).eq('id',x.id)))
    .then(rs=>{
      const bad=rs.find(r=>r.error);
      if(bad){ undo(); renderPlans(); showToast(planErrMsg(bad.error)); }
    });
}

/* ---- 大家的行程（v161）----------------------------------------------
   公開的行程，不審核（celine：「公開給所有人看的內容不用審核」）。底線擋在資料庫：
   被停權的人公開不了、停權之後也不再出現；管理員可以收回或刪掉公開的。

   每一趟可以（celine：「行程可以分享收藏跟一鍵加入的功能」）：
     · ♡ 收藏——之後勾「只看我收藏的」就找得到
     · 加進我的行程——整趟複製一份給你（段落、店家、備註都一起），之後怎麼改都是你的
     · 店家加進待辦清單——用「一趟用最多」那張勾選清單，不想要的取消勾
   沒跑 v161：shared_plans() 不存在，整塊不出現。 */
let SHARED=null, SHARED_OPEN=null;
const SHARED_ITEMS=new Map();
async function loadShared(){
  const panel=$('#pnlShared'); if(!panel || !LIVE) return;
  const {data,error}=await sb.rpc('shared_plans',{p_limit:60});
  if(error){ panel.classList.add('hidden'); return; }
  SHARED=data||[];
  panel.classList.remove('hidden');
  renderShared();
}
function renderShared(){
  const box=$('#sharedBody'); if(!box || !SHARED) return;
  const only=!!$('#sharedSavedOnly')?.checked;
  const list=SHARED.filter(p=>!only || p.saved);
  if(!SHARED.length){
    box.innerHTML='<div class="hint">還沒有人公開行程。排好一趟之後，在那一趟最下面打開「公開給大家看」，就會出現在這裡。</div>';
    return;
  }
  if(!list.length){ box.innerHTML='<div class="hint">你還沒收藏任何一趟。</div>'; return; }
  box.innerHTML=list.map(p=>`<div class="plan" data-shared="${p.id}">
    <button type="button" class="plan-head" data-sopen="${p.id}" aria-expanded="${SHARED_OPEN===p.id}">
      ${p.is_example?'<span class="plan-pub">範例</span>':''}
      <span class="plan-title" style="font-weight:800;color:var(--ink)">${esc(p.title||'（沒有名稱）')}</span>
      <span class="plan-n">${p.n_stops} 家 · ♡ ${p.n_saves}</span>
      <span class="shared-by">${p.mine?'你的':esc(p.author||'')}</span>
    </button>
    ${SHARED_OPEN===p.id?sharedBodyHtml(p):''}
  </div>`).join('');
  box.querySelectorAll('[data-sopen]').forEach(b=>b.onclick=()=>{
    const id=Number(b.dataset.sopen);
    SHARED_OPEN = SHARED_OPEN===id ? null : id;
    renderShared();
    if(SHARED_OPEN===id) logEvent('shared_open',{id});
  });
  box.querySelectorAll('[data-odetail]').forEach(b=>b.onclick=()=>openDetail(b.dataset.odetail));
  box.querySelectorAll('[data-ssave]').forEach(b=>b.onclick=()=>toggleSharedSave(Number(b.dataset.ssave)));
  box.querySelectorAll('[data-scopy]').forEach(b=>b.onclick=()=>copySharedPlan(Number(b.dataset.scopy)));
  box.querySelectorAll('[data-swish]').forEach(b=>b.onclick=()=>wishSharedPlan(Number(b.dataset.swish)));
  box.querySelectorAll('[data-sunpub]').forEach(b=>b.onclick=()=>adminSharedAction(Number(b.dataset.sunpub),'unpublish'));
  box.querySelectorAll('[data-sdel]').forEach(b=>b.onclick=()=>adminSharedAction(Number(b.dataset.sdel),'delete'));
  if(SHARED_OPEN!=null && !SHARED_ITEMS.has(SHARED_OPEN)) loadSharedItems(SHARED_OPEN);
}
$('#sharedSavedOnly').onchange=()=>{
  if($('#sharedSavedOnly').checked && !me){
    $('#sharedSavedOnly').checked=false;
    showToast('收藏要先登入，右上角可以用 Google 登入'); return;
  }
  renderShared();
};
async function loadSharedItems(id){
  const {data,error}=await sb.from('plan_items').select('id,offer_id,heading,note,sort_order')
    .eq('plan_id',id).order('sort_order',{ascending:true});
  SHARED_ITEMS.set(id, error ? [] : (data||[]).slice().sort((a,b)=>a.sort_order-b.sort_order||a.id-b.id));
  if(SHARED_OPEN===id) renderShared();
}
function sharedBodyHtml(p){
  const items=SHARED_ITEMS.get(p.id);
  if(!items) return '<div class="plan-body"><div class="hint" style="margin:10px 0">載入中…</div></div>';
  let n=0;
  const rows=items.map(it=>{
    if(it.offer_id==null) return `<li class="pi pi-head"><div class="pi-main">
        <div class="pi-h">${esc(it.heading||'')}</div>
        ${it.note?`<div class="pi-note-ro">${esc(it.note)}</div>`:''}</div></li>`;
    const o=OFFERS.find(x=>String(x.id)===String(it.offer_id));
    n++;
    return `<li class="pi"><span class="pi-no">${n}</span><div class="pi-main">
        ${o ? `<button type="button" class="pi-brand" data-odetail="${esc(String(o.id))}">${esc(o.brand)}</button>
               <div class="pi-offer">${esc(String(o.offer||'').slice(0,60))}</div>`
            : '<div class="pi-brand">（這筆優惠已經下架）</div>'}
        ${it.note?`<div class="pi-note-ro">${esc(it.note)}</div>`:''}</div></li>`;
  }).join('');
  const left=sharedOfferIds(p.id).filter(id=>!WISH.has(id)).length;
  return `<div class="plan-body">
    ${p.note?`<p class="shared-note">${esc(p.note)}</p>`:''}
    ${items.length?`<ol class="plan-items">${rows}</ol>`:'<div class="hint" style="margin:10px 0">這一趟是空的。</div>'}
    <div class="row" style="gap:8px;flex-wrap:wrap">
      ${p.mine?'':`<button type="button" class="btn sm${p.saved?' primary':''}" data-ssave="${p.id}"
        aria-pressed="${!!p.saved}">${p.saved?'♥ 已收藏':'♡ 收藏'}</button>`}
      <button type="button" class="btn sm" data-scopy="${p.id}">加進我的行程</button>
      <button type="button" class="btn sm" data-swish="${p.id}"${left?'':' disabled'}>${left
        ? `店家加進待辦清單（${left}）` : '店家都在待辦清單裡了'}</button>
      ${myProfile?.is_admin && !p.mine && !p.is_example ? `<button type="button" class="btn sm" data-sunpub="${p.id}"
        style="margin-left:auto">取消公開</button>
        <button type="button" class="btn sm" data-sdel="${p.id}">刪除</button>` : ''}
    </div></div>`;
}
function sharedOfferIds(id){
  return (SHARED_ITEMS.get(id)||[]).filter(i=>i.offer_id!=null).map(i=>String(i.offer_id));
}
async function toggleSharedSave(id){
  const p=SHARED?.find(x=>x.id===id); if(!p) return;
  if(!me){ showToast('收藏要先登入，右上角可以用 Google 登入'); return; }
  const on=!p.saved;
  p.saved=on; p.n_saves=Math.max(0,(p.n_saves||0)+(on?1:-1));
  renderShared();
  const {error}= on
    ? await sb.from('plan_saves').insert({user_id:me.id, plan_id:id})
    : await sb.from('plan_saves').delete().eq('user_id',me.id).eq('plan_id',id);
  if(error){
    p.saved=!on; p.n_saves=Math.max(0,(p.n_saves||0)+(on?-1:1));
    renderShared(); showToast('沒存到：'+zhErr(error)); return;
  }
  logEvent('shared_save',{on:on?1:0});
}
/* 整趟複製一份：新的一趟是你的、私人的（不會跟著原作者改，也不會自己公開出去）。
   日期不複製——那是原作者那一天。 */
async function copySharedPlan(id){
  const p=SHARED?.find(x=>x.id===id); if(!p) return;
  if(!me){ showToast('排行程要先登入，右上角可以用 Google 登入'); return; }
  if(!SHARED_ITEMS.has(id)) await loadSharedItems(id);
  const items=SHARED_ITEMS.get(id)||[];
  const {data:np,error}=await sb.from('plans')
    .insert({user_id:me.id, title:(p.title||'').slice(0,40)||null, note:p.note||null})
    .select('id').single();
  if(error){ showToast(planErrMsg(error)); return; }
  if(items.length){
    const rows=items.map((it,k)=>({plan_id:np.id, offer_id:it.offer_id, heading:it.heading||null,
      note:it.note||null, sort_order:k}));
    const r=await sb.from('plan_items').insert(rows);
    if(r.error){ showToast(planErrMsg(r.error)); }
  }
  PLAN_OPEN=np.id;
  await loadPlans();
  $('#pnlPlans')?.scrollIntoView({behavior:'smooth', block:'start'});
  showToast('加進「我的行程」了，可以自己改日期跟順序');
  logEvent('shared_copy',{id});
}
/* 店家加進待辦清單：用「一趟用最多」那張勾選清單（v145），標題換成這一趟的名字 */
async function wishSharedPlan(id){
  const p=SHARED?.find(x=>x.id===id); if(!p) return;
  if(!SHARED_ITEMS.has(id)) await loadSharedItems(id);
  const key='plan:'+id;
  VENUE_OFFERS.set(key, sharedOfferIds(id));
  openBulkAdd(key, p.title||'這一趟');
}
async function adminSharedAction(id, what){
  const p=SHARED?.find(x=>x.id===id); if(!p || !myProfile?.is_admin) return;
  const msg = what==='delete'
    ? `刪掉「${p.title||'這一趟'}」嗎？作者那邊也會一起不見，救不回來。`
    : `把「${p.title||'這一趟'}」收回來嗎？作者那邊還在，只是不公開了。`;
  if(!confirm(msg)) return;
  const {error}= what==='delete'
    ? await sb.from('plans').delete().eq('id',id)
    : await sb.from('plans').update({is_public:false}).eq('id',id);
  if(error){ showToast('沒有成功：'+zhErr(error)); return; }
  SHARED_OPEN=null; SHARED=null; loadShared();
  showToast(what==='delete'?'刪掉了':'收回了');
}

/* ---- 行程的地圖（v160）----------------------------------------------
   嵐：「行程旁邊可以串地圖」。

   難的地方：行程裡的一家是「一個優惠」，不是「一間分店」——星巴克在台北有上百家，
   要畫哪一家？做法是先定一個**中心**，每一家取離中心最近的那間分店：
     · 預設中心＝這一趟的店最多落在其中的那個商圈（排行程的人多半就是照商圈排的）
     · 也可以改成別的商圈，或「我現在的位置」
   「離中心最近的分店」用「附近」那邊現成的 nearest_offer_stores（一次一個請求，
   每個優惠回一間最近的），不用新的資料。30 公里內都找不到的列在地圖下面。

   地圖上的編號就是清單上的編號（第幾站），用虛線照順序連起來。 */
let PLAN_MAP=null, PLAN_MAP_FOR=null;
const PLAN_CENTER={};                 // 每一趟上次選的中心（這一次開站內記得就好）
const PLAN_NEAR_CACHE=new Map();      // 中心 → nearest_offer_stores 的結果，切來切去不重查
function planCenterOptions(p){
  const ids=new Set(planStops(p).map(i=>String(i.offer_id)));
  const ranked=(VENUES||[]).map(v=>({v, n:[...(VENUE_PAIRS?.get(v.id)||[])].filter(x=>ids.has(x)).length}))
    .sort((a,b)=>b.n-a.n || (b.v.offer_count||0)-(a.v.offer_count||0));
  return ranked.map(({v,n})=>`<option value="v${v.id}">${esc(v.name)}${n?`（${n} 家在裡面）`:''}</option>`).join('')
    + '<option value="here">我現在的位置</option>';
}
function togglePlanMap(pid){
  PLAN_MAP_FOR = PLAN_MAP_FOR===pid ? null : pid;
  if(PLAN_MAP_FOR!=null && !VENUES) loadVenues();      // 中心的選項要用到商圈
  if(PLAN_MAP_FOR!=null) loadVenuePairs().then(()=>{ if(PLAN_MAP_FOR===pid) renderPlans(); });
  renderPlans();
  logEvent('plan_map',{on:PLAN_MAP_FOR!=null?1:0});
}
function planCenterPoint(pid){
  const val=$('#planCenter'+pid)?.value||'';
  if(val==='here') return new Promise(res=>{
    if(!navigator.geolocation){ res(null); return; }
    navigator.geolocation.getCurrentPosition(
      p=>res({lat:p.coords.latitude, lng:p.coords.longitude, key:'here'}),
      ()=>res(null), {timeout:8000, maximumAge:300000});
  });
  const v=(VENUES||[]).find(x=>'v'+x.id===val);
  return Promise.resolve(v ? {lat:v.lat, lng:v.lng, key:val} : null);
}
async function paintPlanMap(p){
  if(PLAN_MAP){ PLAN_MAP.remove(); PLAN_MAP=null; }
  if(!p) return;
  const el=$('#planMap'+p.id), hint=$('#planMapHint'+p.id);
  if(!el) return;
  if(!await loadLeaflet()){ el.remove(); if(hint) hint.textContent='地圖載入失敗，晚點再試一次。'; return; }
  const c=await planCenterPoint(p.id);
  if(!document.body.contains(el)) return;               // 等的時候已經收起來／重畫了
  if(!c){ if(hint) hint.textContent='拿不到中心點（定位被關掉的話，改選一個商圈）。'; return; }
  let rows=PLAN_NEAR_CACHE.get(c.key);
  if(!rows){
    // v210：先用靜態分店檔算（30 公里內每筆優惠最近的一家），讀不到才問資料庫
    const local=await nearestFromTiles(c.lat, c.lng, 30);
    const {data,error}=local ? {data:local, error:null}
      : await sb.rpc('nearest_offer_stores',{p_lat:c.lat, p_lng:c.lng, p_km:30});
    if(error){ if(hint) hint.textContent=pubErrText(error,'找分店失敗：',/function|does not exist/i,'地圖暫時讀不到，晚點再試。'); return; }
    rows=data||[];
    if(c.key!=='here') PLAN_NEAR_CACHE.set(c.key, rows);   // 「我現在的位置」會變，不記
  }
  if(!document.body.contains(el)) return;
  const byOffer=new Map(rows.map(r=>[String(r.offer_id), r]));
  if(PLAN_MAP){ PLAN_MAP.remove(); PLAN_MAP=null; }
  const m=L.map(el,{scrollWheelZoom:false}).setView([c.lat,c.lng],15);
  PLAN_MAP=m;
  venueMapTiles(m);
  const pts=[], missing=[];
  planStops(p).forEach((it,i)=>{
    const o=OFFERS.find(x=>String(x.id)===String(it.offer_id));
    const st=byOffer.get(String(it.offer_id));
    if(!st){ missing.push(o?.brand||'（已下架）'); return; }
    pts.push([st.lat,st.lng]);
    L.marker([st.lat,st.lng],{icon:L.divIcon({className:'', iconSize:[24,24], iconAnchor:[12,12],
        html:`<span class="plan-pin${it.done?' done':''}">${i+1}</span>`})})
      .bindPopup(`<b>${i+1}. ${esc(o?.brand||'')}</b><br><span style="font-size:.8rem">${esc(st.name)}</span><br>`
        +`<a href="${esc(mapsLink(st))}" target="_blank" rel="noopener" style="font-size:.8rem">導航↗</a>`)
      .addTo(m);
  });
  if(pts.length>1) L.polyline(pts,{color:'#e8483c', weight:2, dashArray:'4 6', opacity:.8}).addTo(m);
  setTimeout(()=>{
    if(PLAN_MAP!==m) return;
    m.invalidateSize();
    if(pts.length) m.fitBounds(L.latLngBounds(pts).pad(0.2), {maxZoom:17});
  },0);
  if(hint) hint.textContent = missing.length
    ? `這${missing.length>1?'幾':''}家在 30 公里內找不到分店：${missing.join('、')}`
    : '每一家取離中心最近的那間分店。點編號看是哪一間、可以導航。';
}

/* ---- 更新動畫（v162）------------------------------------------------
   celine：「把這幾版更新統一做個動畫展示」「要可以按快轉或跳過，至少維持一周都會跳出來，
   然後最後要引導說對更新內容細節有興趣可以看更新紀錄（顯示更新紀錄的位置）」

   · 什麼時候跳：WHATSNEW 的那一週內，一打開網站就跳；**看完或按「跳過」之後就不再跳**
     （每次打開都跳的話，看過的人會很煩）。錯過的人在更新紀錄那裡有一顆「看這一波更新的動畫」。
   · 快轉：自己每 5 秒換一張；「下一張」或點畫面右半邊直接跳下一張，左半邊回上一張。
   · 最後一張是「更新紀錄在哪裡」的實際畫面，按「帶我去看」直接打開那一塊、捲過去、框起來。
   · 畫面是網站自己的截圖（whatsnew-01.jpg…），要打開視窗才去載，平常不吃流量。
   · 生日卡片、別的視窗開著的時候不跳；跳了的話，這一次就不再問定位、不跳更新通知，
     不要一打開網站連跳三個視窗。 */
const WHATSNEW={id:'v162', from:'2026-10-30', until:'2026-11-06', dur:5200, scenes:[
  {t:'右下角的「＋投稿」', d:'每一頁都按得到，不用再滑到清單最底下。', x:85, y:87.5},
  {t:'「我的」整理過了', d:'使用回報排第一個；整頁從 18 塊收成 13 塊。', x:32, y:27},
  {t:'全台商圈地圖', d:'顏色越深、圈越大，裡面越多家。切縣市就跳過去。', x:56, y:23},
  {t:'照你的待辦清單推薦', d:'你收藏的優惠，去哪個商圈一趟用得最多。', x:50, y:34},
  {t:'點開一個商圈', d:'每一家分店在哪裡都看得到；想要的勾起來再加入。', x:50, y:28.5},
  {t:'排一趟行程', d:'日期、要去哪幾家、段落、備註，↑↓ 調順序。', x:36, y:20.5},
  {t:'行程看地圖', d:'每一家取最近的分店，照順序編號連起來。', x:52, y:24},
  {t:'大家的行程', d:'先看範例：免費一路拿拿拿、生日當天最省行程…可以收藏、一鍵加進來。', x:20, y:31},
  {t:'推薦一個地點', d:'裡面有哪幾家，搜尋站上有的、打勾就好。', x:14, y:53},
  {t:'想看每一版改了什麼？', d:'都在「我的」→「關於壽星日」→「更新紀錄」。', x:50, y:54, last:true},
]};
const WN_KEY='sxr_whatsnew_'+WHATSNEW.id;
let WN_AT=0, WN_TIMER=null, WN_PAUSED=false;
function whatsNewActive(){
  const d=new Date();
  const today=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  return today>=WHATSNEW.from && today<=WHATSNEW.until;
}
function whatsNewDone(){ try{ return !!localStorage.getItem(WN_KEY); }catch{ return false; } }
function markWhatsNewDone(how){ try{ localStorage.setItem(WN_KEY, how); }catch{} }
/* ---- v203 好康地圖的視窗 ----
   v203b celine：「好康地圖通知 這個月都出現」。11/30 前每次打開網站都跳：
   - 按過「去好康地圖」的（PROMO_KEY，記在這台裝置）→ 不再跳，他已經去過了
   - 按「下次再說」→ 下次打開還會跳
   - 同一個分頁裡重新整理、切來切去不重跳（sessionStorage），不然會一直擋在前面 */
const PROMO_HAOKANG={id:'haokang1120', from:'2026-11-20', until:'2026-11-30'};
const PROMO_KEY='sxr_promo_'+PROMO_HAOKANG.id;
const PROMO_SESSION_KEY='sxr_promo_seen_'+PROMO_HAOKANG.id;
function promoActive(now=new Date()){
  const d=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
  return d>=PROMO_HAOKANG.from && d<=PROMO_HAOKANG.until;
}
function promoDone(){
  try{ return !!localStorage.getItem(PROMO_KEY) || !!sessionStorage.getItem(PROMO_SESSION_KEY); }
  catch{ return true; }   // 存不了就不跳，免得每次都跳
}
function maybeShowPromo(){
  if(window.__SXR_NO_PROMO) return false;   // 測試環境照真實日期會跳，預設關掉（見 jstest/harness.js）
  if(!promoActive() || promoDone()) return false;
  if(!$('#bdayCheer')?.classList.contains('hidden')) return false;
  if([...document.querySelectorAll('dialog')].some(d=>d.open)) return false;
  try{ sessionStorage.setItem(PROMO_SESSION_KEY, '1'); }catch{}
  $('#dlgPromo').showModal(); pushDlgHistory();
  logEvent('promo_open',{id:PROMO_HAOKANG.id});
  return true;
}
$('#btnPromoGo').addEventListener('click', ()=>{
  try{ localStorage.setItem(PROMO_KEY, String(Date.now())); }catch{}   // 去過了，之後不再跳
  setTimeout(()=>$('#dlgPromo').close(), 0);
});

/* 開場呼叫：跳了回 true（呼叫的人就不要再跳別的） */
function maybeShowWhatsNew(){
  if(!whatsNewActive() || whatsNewDone()) return false;
  if(!$('#bdayCheer')?.classList.contains('hidden')) return false;
  if([...document.querySelectorAll('dialog')].some(d=>d.open)) return false;
  openWhatsNew('auto');
  return true;
}
function openWhatsNew(from){
  const bars=$('#wnBars');
  bars.innerHTML=WHATSNEW.scenes.map(()=>'<i></i>').join('');
  bars.style.setProperty('--wn-dur', WHATSNEW.dur+'ms');
  WN_PAUSED=false;
  $('#dlgWhatsNew').showModal(); pushDlgHistory();
  showWhatsNewScene(0);
  logEvent('whatsnew_open',{from});
}
function showWhatsNewScene(i){
  const n=WHATSNEW.scenes.length;
  WN_AT=Math.max(0, Math.min(n-1, i));
  const sc=WHATSNEW.scenes[WN_AT];
  const img=$('#wnShot');
  img.src=`whatsnew-${String(WN_AT+1).padStart(2,'0')}.jpg`;
  img.alt=sc.t;
  // 換圖時重播淡入：先拿掉動畫、排一次版、再加回去
  img.style.animation='none'; void img.offsetWidth; img.style.animation='';
  /* 截圖是 375×812 用 contain 放進框裡，左右（或上下）會留白——圈圈要對準的是**截圖**
     上的位置，不是框的百分比，不然靠邊的（右下角的投稿鈕）會落到截圖外面 */
  const tap=$('#wnTap');
  tap.classList.remove('on');
  const st=$('#wnStage'), W=st.clientWidth, H=st.clientHeight, ratio=375/812;
  let w=W, h=W/ratio; if(h>H){ h=H; w=H*ratio; }
  tap.style.left=((W-w)/2 + w*sc.x/100)+'px';
  tap.style.top=((H-h)/2 + h*sc.y/100)+'px';
  setTimeout(()=>tap.classList.add('on'), 450);
  $('#wnT').textContent=sc.t;
  $('#wnD').textContent=sc.d;
  $('#wnCount').textContent=`${WN_AT+1} / ${n}`;
  $$('#wnBars i').forEach((b,k)=>{ b.classList.toggle('done',k<WN_AT); b.classList.toggle('on',k===WN_AT); });
  // 進度條要從頭播：重新插一次
  const cur=$$('#wnBars i')[WN_AT]; if(cur){ cur.classList.remove('on'); void cur.offsetWidth; cur.classList.add('on'); }
  $('#btnWnPrev').disabled = WN_AT===0;
  const next=$('#btnWnNext');
  next.textContent = sc.last ? '帶我去看更新紀錄' : '下一張 ›';
  $('#btnWnSkip').textContent = sc.last ? '關閉' : '跳過';
  clearTimeout(WN_TIMER);
  // 最後一張停住，等人決定要不要去看
  if(!sc.last && !WN_PAUSED) WN_TIMER=setTimeout(()=>showWhatsNewScene(WN_AT+1), WHATSNEW.dur);
}
function closeWhatsNew(how){
  clearTimeout(WN_TIMER);
  markWhatsNewDone(how);
  $('#dlgWhatsNew').close();
}
/* 最後一張的「帶我去看」：切到「我的」、打開「關於壽星日」、捲到更新紀錄、框兩秒 */
function goToUpdates(){
  closeWhatsNew('done');
  logEvent('whatsnew_go',{});
  showSection('mine');
  const p=$('#siteUpdatesPanel'), outer=p?.closest('.panel');
  if(outer?.classList.contains('collapsed')) outer.querySelector('h2')?.click();
  setTimeout(()=>{
    p?.scrollIntoView({behavior:'smooth', block:'center'});
    if(p){ p.style.transition='box-shadow .3s'; p.style.boxShadow='0 0 0 3px var(--accent)';
      p.style.borderRadius='10px'; setTimeout(()=>{ p.style.boxShadow=''; }, 2400); }
  }, 150);
}
$('#btnWnNext').onclick=()=>{
  if(WHATSNEW.scenes[WN_AT].last) return goToUpdates();
  showWhatsNewScene(WN_AT+1);
  if(WHATSNEW.scenes[WN_AT].last) logEvent('whatsnew_done',{});
};
$('#btnWnPrev').onclick=()=>showWhatsNewScene(WN_AT-1);
$('#btnWnHitNext').onclick=()=>{ if(!WHATSNEW.scenes[WN_AT].last) $('#btnWnNext').click(); };
$('#btnWnHitPrev').onclick=()=>showWhatsNewScene(WN_AT-1);
$('#btnWnSkip').onclick=()=>{
  const last=WHATSNEW.scenes[WN_AT].last;
  if(!last) logEvent('whatsnew_skip',{at:WN_AT+1});
  closeWhatsNew(last?'done':'skip');
};
$('#btnWnReplay').onclick=()=>openWhatsNew('replay');
$('#btnWnReplay').classList.toggle('hidden', !whatsNewActive());
// 用手機返回鍵關掉也算「不想看」：記下來，下次打開不再跳
$('#dlgWhatsNew').addEventListener('close', ()=>{
  clearTimeout(WN_TIMER);
  if(!whatsNewDone()) markWhatsNewDone('back');
  consumeDlgHistory();
});

/* ---- 挑優惠：可以搜尋、可以打勾 ---------------------------------
   行程的「加店家」跟推薦地點的「裡面有哪幾家」共用這一個（celine：「建議有
   搜尋功能跟核可打勾，可以直接搜尋系統有的然後添加」）。

   沒打字的時候列「預設的那一份」（行程用待辦清單——排行程就是從想用的裡面挑；
   推薦地點沒有合理的預設，就空著叫人打字），打字搜全部的優惠。
   勾過的會留著：搜一個、勾、再搜下一個再勾，**下一次換搜尋字時勾過的浮到最上面**，
   不用記自己勾了哪幾家。不在勾的當下就重排——手指底下那一格突然跑掉很煩。
   勾的順序就是交出去的順序：排行程的人多半是照要去的順序勾。 */
function mountOfferPicker(box, opts={}){
  const st={picks:new Set(), exclude:new Set((opts.exclude||[]).map(String))};
  const LIMIT=40;
  box.innerHTML='<input type="search" class="op-search" placeholder="搜尋品牌或優惠"'
    +' autocomplete="off" aria-label="搜尋品牌或優惠">'
    +'<p class="hint op-sub" style="margin:6px 0 0"></p><div class="pa-list op-list"></div>';
  const inp=box.querySelector('.op-search'), sub=box.querySelector('.op-sub'),
        list=box.querySelector('.op-list');
  const byId=id=>OFFERS.find(o=>String(o.id)===id);
  const changed=()=>opts.onChange&&opts.onChange(st.picks.size);
  function paint(){
    const raw=inp.value.trim(), q=raw.toLowerCase();
    const found = q
      ? OFFERS.filter(o=>!st.exclude.has(String(o.id))
          && `${o.brand||''} ${o.offer||''}`.toLowerCase().includes(q)).slice(0,LIMIT)
      : (opts.base?opts.base():[]).filter(o=>!st.exclude.has(String(o.id)));
    const picked=[...st.picks].map(byId).filter(Boolean);
    const rows=picked.concat(found.filter(o=>!st.picks.has(String(o.id))));
    sub.textContent = q
      ? `搜尋「${raw}」：${found.length} 筆${found.length>=LIMIT?`（只列前 ${LIMIT} 筆，打多一點字縮小範圍）`:''}`
      : (found.length ? (opts.baseLabel?opts.baseLabel(found.length):'')
                      : (opts.emptyLabel||'打字搜尋站上已經有的優惠，勾起來就好。'));
    list.innerHTML = rows.map(o=>{
      const id=String(o.id);
      return `<label class="pa-row"><input type="checkbox" data-pa="${esc(id)}"${st.picks.has(id)?' checked':''}>
        <span class="pa-brand">${esc(o.brand)}</span>
        <span class="pa-offer">${esc(String(o.offer||'').slice(0,40))}</span>
        ${MY_USED_OFFER_IDS.has(id)?'<span class="flag">用過了</span>':''}</label>`;
    }).join('') || (q ? '<div class="hint" style="padding:10px">找不到。</div>' : '');
    list.classList.toggle('hidden', !list.innerHTML);
    list.querySelectorAll('[data-pa]').forEach(cb=>cb.onchange=()=>{
      cb.checked ? st.picks.add(cb.dataset.pa) : st.picks.delete(cb.dataset.pa);
      changed();
    });
  }
  inp.oninput=paint;
  paint(); changed();
  return {
    picks:()=>[...st.picks],
    offers:()=>[...st.picks].map(byId).filter(Boolean),
    focus:()=>inp.focus(),
  };
}

/* ---- 加店家 ---- */
let PA=null;   // {planId, picker}
function openPlanAdd(planId){
  const plan=findPlan(planId); if(!plan) return;
  PA={planId, picker:null};
  PA.picker=mountOfferPicker($('#paPicker'), {
    exclude:planStops(plan).map(i=>i.offer_id),
    base:()=>OFFERS.filter(o=>WISH.has(String(o.id))),
    baseLabel:n=>`你的待辦清單裡、還沒排進這一趟的（${n}）。要找別的就打字搜尋。`,
    emptyLabel:'待辦清單裡沒有可以加的了。打字搜尋全部的優惠。',
    onChange:paintPlanAddBtn,
  });
  $('#dlgPlanAdd').showModal(); pushDlgHistory();
}
function paintPlanAddBtn(n){
  const b=$('#btnPaAdd'); if(!b) return;
  b.disabled=!n; b.textContent = n ? `加入（${n} 家）` : '加入';
}
$('#btnPaCancel').onclick=()=>$('#dlgPlanAdd').close();
$('#btnPaAdd').onclick=async()=>{
  const plan=PA && findPlan(PA.planId), ids=PA?.picker?.picks()||[];
  if(!plan || !ids.length) return;
  const base=plan.items.reduce((m,i)=>Math.max(m,i.sort_order),-1)+1;
  const rows=ids.map((oid,k)=>({plan_id:plan.id, offer_id:Number(oid), sort_order:base+k}));
  const b=$('#btnPaAdd'); b.disabled=true;
  const {data,error}=await sb.from('plan_items').insert(rows)
    .select('id,offer_id,note,sort_order,done');
  if(error){ paintPlanAddBtn(ids.length); showToast(planErrMsg(error)); return; }
  plan.items.push(...(data||[]));
  plan.items.sort((a,c)=>a.sort_order-c.sort_order||a.id-c.id);
  PLAN_OPEN=plan.id;
  $('#dlgPlanAdd').close();
  renderPlans();
  logEvent('plan_add',{n:rows.length});
};

/* 自己推薦過的地點：就列在「一趟用最多」那一塊下面，不另外開一塊——
   你是在這裡送出的，當然也在這裡看它後來怎麼了。 */
const VS_STATUS={pending:['⏳ 等著看過',''], accepted:['✓ 收下了','ok'], published:['✓ 已上架','ok'],
                 rejected:['— 這次沒收','partial']};
async function loadMyVenueSuggestions(){
  const box=$('#myVenueSuggests');
  if(!box) return;
  if(!LIVE||!me){ box.innerHTML=''; return; }
  let {data,error}=await sb.from('venue_suggestions')
    .select('id,name,county,status,created_at,published')
    .eq('user_id',me.id).order('created_at',{ascending:false}).limit(20);
  if(error){   // v204 的 published 欄還沒有：退回原本那一句
    ({data,error}=await sb.from('venue_suggestions')
      .select('id,name,county,status,created_at')
      .eq('user_id',me.id).order('created_at',{ascending:false}).limit(20));
  }
  // 表還沒建起來：整塊安靜地不出現，不要在公開頁面放一行紅字
  if(error){ box.innerHTML=''; return; }
  const rows=data||[];
  if(!rows.length){ box.innerHTML=''; return; }
  box.innerHTML='<div style="margin-top:14px;border-top:1px solid var(--line);padding-top:10px">'
    +'<div style="font-size:.8rem;color:var(--ink-3);font-weight:700;margin-bottom:6px">你推薦過的地點</div>'
    +rows.map(r=>{
      const [label,cls]=VS_STATUS[r.published?'published':r.status]||VS_STATUS.pending;
      return `<div class="row" style="gap:8px;align-items:baseline;font-size:.84rem;padding:3px 0">
        <span style="font-weight:700">${esc(r.name)}</span>
        <span style="color:var(--ink-3)">${esc(r.county||'')}</span>
        <span class="${cls}" style="margin-left:auto;font-size:.78rem">${label}</span>
      </div>`;
    }).join('')+'</div>';
}

/* ---- 「我送出過的」的三顆小分頁（v154）------------------------------
   三份清單在 loadMyTab() 時本來就一起載好了——它們以前是三塊各自收著的面板，
   載入時機完全沒變——所以切換只動 class，不重新查資料。記住上次看哪一格。 */
const REC_KEY='sxr_my_record_tab';
function showMyRecord(which){
  const tabs=$$('#myRecordsPanel .rec-tab');
  if(!tabs.length) return;
  // 要切去的那一格被藏起來了（沒有資料）：改去第一個看得見的
  if(!tabs.some(b=>b.dataset.rec===which && !b.classList.contains('hidden')))
    which=(tabs.find(b=>!b.classList.contains('hidden'))||tabs[0]).dataset.rec;
  tabs.forEach(b=>{
    const on=b.dataset.rec===which;
    b.classList.toggle('on', on);
    b.setAttribute('aria-selected', on?'true':'false');
    $('#rec'+b.dataset.rec)?.classList.toggle('on', on);
  });
  try{ localStorage.setItem(REC_KEY, which); }catch{}
}
const REC_DEFAULT='Offers';    // v165 使用回報搬去「我省下多少」，這裡剩投稿跟問題回報
/* 一筆都沒有的那一格，連分頁鈕都不要出現——一顆點下去是空的按鈕，比少一顆還糟。
   loadMyFeedback() 有三條路會把 #myFeedbackPanel 藏起來（沒登入、v73 沒跑、
   一筆都沒有），與其三個地方各補一行，不如直接看它的 class 有沒有變：
   以後加第四條路也不用回來改這裡。 */
function paintMyRecordTabs(){
  const fb=$('#myFeedbackPanel');
  const fbTab=$('#myRecordsPanel .rec-tab[data-rec="Feedback"]');
  if(fbTab) fbTab.classList.toggle('hidden', !!fb?.classList.contains('hidden'));
  const cur=$$('#myRecordsPanel .rec-tab').find(b=>b.classList.contains('on'));
  showMyRecord(cur?.dataset.rec || REC_DEFAULT);
}
$$('#myRecordsPanel .rec-tab').forEach(b=>b.onclick=()=>showMyRecord(b.dataset.rec));
if($('#myFeedbackPanel') && typeof MutationObserver==='function')
  new MutationObserver(paintMyRecordTabs)
    .observe($('#myFeedbackPanel'), {attributes:true, attributeFilter:['class']});
(()=>{ let v=REC_DEFAULT; try{ v=localStorage.getItem(REC_KEY)||REC_DEFAULT; }catch{} showMyRecord(v); })();

/* ---- 「我的」→ 我回報過的問題（schema_v73）----
   嵐：「我填寫過的回報問題，要可以出現在我的頁面」。送出之後只有管理員看得到，
   自己完全不知道處理到哪了。v73 多開一條「只讀自己那幾筆」的權限，這裡就查得到。
   訪客送的沒有帳號可以對應，本來就查不到，不顯示這個區塊。 ---- */
const MY_FB_STATUS={open:['⏳ 未完成',''], in_progress:['🔧 修改中','partial'], resolved:['✓ 已完成','ok']};
async function loadMyFeedback(){
  const panel=$('#myFeedbackPanel'), box=$('#myFeedback'), cnt=$('#myFbCount');
  if(!panel||!box) return;
  if(!LIVE||!me){ panel.classList.add('hidden'); return; }
  const {data,error}=await sb.from('site_feedback')
    .select('id,type,message,status,admin_reply,created_at')
    .eq('user_id',me.id).order('created_at',{ascending:false}).limit(50);
  if(error){
    // v73 還沒跑：讀不到自己的那幾筆，直接把區塊收起來，不要在「我的」放一塊紅字
    panel.classList.add('hidden');
    return;
  }
  const rows=data||[];
  panel.classList.toggle('hidden', !rows.length);
  cnt.textContent=rows.length; cnt.classList.toggle('hidden', !rows.length);
  box.innerHTML=rows.map(f=>{
    const [label,cls]=MY_FB_STATUS[f.status]||MY_FB_STATUS.open;
    return `<div class="rej-row" style="border-top:1px solid var(--line);padding:10px 0">
      <div class="row" style="align-items:baseline;gap:6px">
        <span class="flag${f.type==='suggestion'?' ok-flag':''}">${esc(FB_TYPE_LABEL[f.type||'bug'])}</span>
        <span class="${cls}" style="font-size:.8rem">${label}</span>
        <span style="margin-left:auto;color:var(--ink-3);font-size:.78rem">${esc(fmtD(f.created_at))}</span>
      </div>
      <div style="margin-top:4px;font-size:.86rem;white-space:pre-wrap;overflow-wrap:anywhere">${esc(f.message)}</div>
      ${f.admin_reply?`<div style="margin-top:6px;font-size:.82rem;color:var(--ink-2);
        background:var(--line-soft);border-radius:var(--r-xs);padding:7px 9px;
        white-space:pre-wrap;overflow-wrap:anywhere">回覆：${esc(f.admin_reply)}</div>`:''}
    </div>`;
  }).join('');
}

/* ---- 「新增」分頁：先讓人看一下自己之前投過什麼，避免重複投稿 ---- */
function renderMySubmitHistory(){
  const panel=$('#mySubmitHistoryPanel');
  if(!MY_OFFERS.length){ panel.style.display='none'; return; }
  panel.style.display='';
  const S={pending:'待審核',approved:'已核可',rejected:'未採用',archived:'已下架'};
  const rowHtml=o=>`<div class="rep" style="padding:6px 0">
    <span>${esc(fmtD(o.createdAt))}</span><b style="flex:1 1 auto;min-width:0">${esc(o.brand)}</b>
    <span class="${o.status==='pending'?'partial':o.status==='approved'?'ok':o.status==='rejected'?'fail':''}">${S[o.status]||o.status}</span>
  </div>`;
  $('#mySubmitCount').textContent=MY_OFFERS.length; $('#mySubmitCount').classList.remove('hidden');
  renderCollapsibleList($('#mySubmitHistory'), MY_OFFERS, 5, 'mySubmitRest', rowHtml);
  wireShowMore($('#mySubmitHistory'));
}

/* ---- 清單過長時只先顯示前幾筆，其餘收在「顯示全部」按鈕後面 ---- */
// 「顯示全部」原本一次全部展開，長榜單（排行榜、大家都在用什麼…）一次
// 全展開反而更難捲動找東西。改成分批：預設只留 visible 筆（呼叫端目前
// 都傳 5），「載入更多」一次只多掀開 10 筆，不是一次全展開；全部掀完後
// 按鈕變「收合」，再點一次整批收回去、退回預設的 5 筆，不用重新整理。
const COLLAPSIBLE_BATCH = 10;
// 「再看10筆」跟旁邊小小的「收合」文字連結包在一起——展開到一半（比如
// 還有第2、3批沒掀開）也能直接點「收合」收回去，不用先把剩下的批次都
// 點完才能收合。「收合」連結預設藏著，掀開第一批之後才會出現。
function moreBtnHtml(moreId, totalBatches, restLen){
  return `<div class="lb-more-actions">
    <button class="btn sm lb-showmore" type="button" data-target="${moreId}" data-batches="${totalBatches}"
      data-shown="0" data-rest="${restLen}" aria-expanded="false">再看 10 筆（還有 ${restLen} 筆）</button>
    <button class="lb-collapse hidden" type="button" data-target="${moreId}">收合</button>
  </div>`;
}
function renderCollapsibleTable(el, theadRow, entries, visible, moreId, emptyMsg){
  if(!entries.length){ el.innerHTML = emptyMsg; return; }
  const shown = entries.slice(0,visible).join('');
  const rest = entries.slice(visible);
  const batches=[];
  for(let i=0;i<rest.length;i+=COLLAPSIBLE_BATCH) batches.push(rest.slice(i,i+COLLAPSIBLE_BATCH));
  const batchBlocks = batches.map((b,i)=>
    `<tbody class="lb-more hidden" id="${moreId}-${i}">${b.join('')}</tbody>`).join('');
  const moreBtn = batches.length ? moreBtnHtml(moreId, batches.length, rest.length) : '';
  el.innerHTML = `<table class="lb"><thead><tr>${theadRow}</tr></thead><tbody>${shown}</tbody>${batchBlocks}</table>${moreBtn}`;
}
// 分批「載入更多」按鈕：還沒展開完就一次多掀開一批（10 筆），全部展開後
// 按鈕變成「收合」，再點一次把所有批次整批收回去、按鈕文字退回原本的
// 「再看 10 筆」，狀態全部記在按鈕自己的 data-* 屬性上，不用額外的變數。
// 旁邊的「收合」連結不管展開到第幾批，點下去都是直接收合回最初的狀態。
// 沒有 data-batches 的按鈕（例如管理員的使用回報清單、排行榜品牌明細）
// 維持舊行為——單一區塊一次全部展開／收合，不用跟著改分批。
function wireToggleButton(btn){
  const moreId=btn.dataset.target;
  const totalBatches=Number(btn.dataset.batches||0);
  if(!totalBatches){
    const closedText=btn.textContent;
    btn.onclick=()=>{
      const t=document.getElementById(moreId);
      if(!t) return;
      const open=btn.getAttribute('aria-expanded')!=='true';
      t.classList.toggle('hidden',!open);
      btn.setAttribute('aria-expanded',String(open));
      btn.textContent=open?'收合':closedText;
    };
    return;
  }
  const restTotal=Number(btn.dataset.rest||0);
  const collapseLink = btn.parentElement?.querySelector('.lb-collapse');
  const collapseAll=()=>{
    for(let i=0;i<totalBatches;i++){ const t=document.getElementById(`${moreId}-${i}`); if(t) t.classList.add('hidden'); }
    btn.dataset.shown='0';
    btn.setAttribute('aria-expanded','false');
    btn.textContent=`再看 10 筆（還有 ${restTotal} 筆）`;
    collapseLink?.classList.add('hidden');
  };
  btn.onclick=()=>{
    let shown=Number(btn.dataset.shown||0);
    const fullyOpen=btn.getAttribute('aria-expanded')==='true';
    if(fullyOpen){
      // 已經全部展開，這次點擊是收合：把每一批都藏回去，狀態歸零。
      collapseAll();
      return;
    }
    // 掀開下一批（最多 10 筆）。
    const t=document.getElementById(`${moreId}-${shown}`);
    if(t) t.classList.remove('hidden');
    shown++; btn.dataset.shown=String(shown);
    const remaining=restTotal-shown*COLLAPSIBLE_BATCH;
    if(shown>=totalBatches){
      btn.setAttribute('aria-expanded','true');
      btn.textContent='收合';
    } else {
      btn.textContent=`再看 10 筆（還有 ${remaining} 筆）`;
    }
    collapseLink?.classList.remove('hidden');
  };
  if(collapseLink) collapseLink.onclick=collapseAll;
}
// 跟 renderCollapsibleTable 同一套分批邏輯，但給非 <table> 的清單用
// （每筆用呼叫端傳進來的 rowHtml 排版函式畫成任意 HTML，不限 <tr>）。
function renderCollapsibleList(box, list, visible, moreId, rowHtml, emptyMsg){
  if(!list.length){ box.innerHTML=emptyMsg||''; return; }
  const shown=list.slice(0,visible).map(rowHtml).join('');
  const rest=list.slice(visible);
  const batches=[];
  for(let i=0;i<rest.length;i+=COLLAPSIBLE_BATCH) batches.push(rest.slice(i,i+COLLAPSIBLE_BATCH));
  const batchBlocks=batches.map((b,i)=>
    `<div class="hidden" id="${moreId}-${i}">${b.map(rowHtml).join('')}</div>`).join('');
  const moreBtn=batches.length ? moreBtnHtml(moreId, batches.length, rest.length) : '';
  box.innerHTML=shown+batchBlocks+moreBtn;
}
function wireShowMore(root){
  root.querySelectorAll('.lb-showmore').forEach(wireToggleButton);
}

// 管理員排行榜 email：原本(#217)是「長按頭貼 550ms」才顯示，嵐回饋改成
// 「點頭貼」就要看得到（長按在手機上很容易變成選取文字／跳出系統選單，
// 而且不點下去根本不知道可以按）。改成單純 click 切換顯示／隱藏，並且
// stopPropagation 擋掉外層「點這一列展開品牌明細」的既有互動，不會按一下
// 頭貼結果整列跟著展開。email 一樣預設藏著，要按才出現，不會一直曝露。
function wireEmailPeek(root){
  root.querySelectorAll('.who-avatar[data-email]').forEach(el=>{
    // 頭貼現在包在 .who-main 裡面（跟暱稱同一層，方便暱稱單獨縮寫），
    // email 那個 span 是外層 .who 的子項、跟 .who-main 平級，
    // 所以要往上找到 .who 再找 email，不能只看 el 自己的 parentElement。
    const emailSpan=el.closest('.who')?.querySelector('.who-email');
    if(!emailSpan) return;
    el.title='點一下看註冊信箱';
    el.addEventListener('click',e=>{
      e.stopPropagation();
      emailSpan.classList.toggle('hidden');
    });
    // celine 回饋：打開信箱之後收不回去。頭貼再點一次其實收得回去，但信箱文字出現後大家
    // 直覺是點那串文字把它收起來——之前點文字沒反應（還會冒泡去展開整列）。
    emailSpan.style.cursor='pointer';
    emailSpan.title='點一下收起來';
    emailSpan.onclick=e=>{ e.stopPropagation(); emailSpan.classList.add('hidden'); };
  });
}

/* ---- 管理員查註冊信箱（留言、最近動態等「只有 user_id、沒有 email 欄位」
   的地方共用）----
   嵐回饋：管理員點頭貼要可以看到這個人的註冊 gmail，不管是留言還是排行榜。
   排行榜那邊的 email 是隨著榜單一起批次查好、預先藏在 .who-email 裡（見
   attachAdminEmails）；留言這類清單沒有那一層，所以改成「按了才查」——
   點下去才呼叫 admin_user_emails()（schema_v48 就有的通用 RPC，本來就只有
   管理員能執行），查完直接把按鈕換成信箱文字。查過的存在 cache 裡，同一個
   人第二次點不用再打一次 API。非管理員完全不會產生這顆按鈕。 ---- */
const ADMIN_EMAIL_CACHE=new Map();
function adminEmailBtnHtml(uid){
  if(!myProfile?.is_admin || !uid) return '';
  return `<button type="button" class="btn plain admin-email-btn" data-uid="${esc(String(uid))}"
    title="看這個人的註冊信箱" aria-label="看這個人的註冊信箱"
    style="padding:0 4px;font-size:.78rem;color:var(--ink-3);line-height:1">✉</button>`;
}
// 回傳信箱字串；這個人真的沒有信箱回 null；查詢失敗回 undefined。
// 失敗「不」存進 cache——之前連失敗也存成 null，網路閃一下之後這個人永遠顯示
// 「查不到信箱」，要重新整理頁面才會再查（HANDOFF 記過的已知小瑕疵）。
async function adminLookupEmail(uid){
  if(ADMIN_EMAIL_CACHE.has(uid)) return ADMIN_EMAIL_CACHE.get(uid);
  const {data,error}=await sb.rpc('admin_user_emails',{p_ids:[uid]});
  if(error) return undefined;
  const email = (data||[])[0]?.email || null;
  ADMIN_EMAIL_CACHE.set(uid,email);
  return email;
}
function wireAdminEmailBtns(root){
  (root||document).querySelectorAll('.admin-email-btn').forEach(b=>{
    if(b.dataset.wired) return;
    b.dataset.wired='1';
    b.setAttribute('aria-expanded','false');
    b.onclick=async e=>{
      // 留言列本身通常是可點的（會開對應優惠的詳情），按信封不要順便觸發。
      e.stopPropagation();
      // celine 回饋：管理員打開別人的信箱之後就收不回去。原本查完直接把信封鈕 replaceWith
      // 成信箱文字，按鈕從畫面上消失，當然沒有東西可以再點。改成信封鈕一直留著，信箱文字
      // 插在旁邊：再點一次信封、或點信箱文字，都會收起來；再打開走 cache，不會重打 API。
      const shown=b.nextElementSibling?.classList.contains('admin-email-peek') ? b.nextElementSibling : null;
      if(shown){
        shown.remove();
        b.setAttribute('aria-expanded','false');
        b.title='看這個人的註冊信箱';
        return;
      }
      b.disabled=true;
      const email=await adminLookupEmail(b.dataset.uid);
      b.disabled=false;
      const span=document.createElement('span');
      span.className='who-email admin-email-peek';
      span.style.flexBasis='auto';
      span.style.cursor='pointer';
      span.title='點一下收起來';
      span.textContent = email===undefined ? '（查詢失敗，再點一次信封重試）' : (email||'（查不到信箱）');
      span.onclick=ev=>{ ev.stopPropagation(); b.click(); };
      b.after(span);
      b.setAttribute('aria-expanded','true');
      b.title='收起信箱';
    };
  });
}

// ---- 管理員專用：排行榜（省錢／貢獻度）上榜者的 email，方便聯絡/查證 ----
// 本月／本週榜的 rows 本來就帶 user_id（前端要拿來比對「哪一列是我」），
// 直接查 admin_user_emails() 就好。「全部時間」榜的 view 為了隱私沒有
// 回傳 user_id，改呼叫 allIdsRpc（跟 view 同一套排序/篩選邏輯算出來的
// rank -> user_id 對照表），用 rank 對回去，再一起查 email。非管理員
// 或未連線 Supabase 時直接跳過，rows 完全不會被加上 email 欄位。
async function attachAdminEmails(rows, monthly, weekly, allIdsRpc){
  if(!LIVE || !myProfile?.is_admin || !rows.length) return;
  let ids;
  if(monthly||weekly){
    ids = [...new Set(rows.map(r=>r.user_id).filter(Boolean))];
  } else {
    const {data:idRows,error} = await sb.rpc(allIdsRpc);
    if(error||!idRows) return;
    const rankMap = new Map(idRows.map(x=>[x.rnk, x.user_id]));
    rows.forEach(r=>{ r.user_id = rankMap.get(r.rank) || null; });
    ids = [...new Set(rows.map(r=>r.user_id).filter(Boolean))];
  }
  if(!ids.length) return;
  const {data:emails,error:e2} = await sb.rpc('admin_user_emails',{p_ids:ids});
  if(e2||!emails) return;
  const emailMap = new Map(emails.map(x=>[x.id, x.email]));
  rows.forEach(r=>{ if(r.user_id) r.email = emailMap.get(r.user_id) || null; });
}

async function loadBoard(){
  if(!LIVE){
    $('#lbBody').innerHTML='<div style="color:var(--ink-3);font-size:.86rem">排行榜要連上資料庫之後才看得到。</div>';
    $('#popBody').innerHTML=''; $('#boardStats').innerHTML=''; $('#wishBody').innerHTML='';
    loadContribBoard(); return;
  }
  const period=$('#lbPeriod').value; // 'all' | 'month' | 'week'
  const monthly=period==='month';
  const weekly=period==='week';
  const ym=$('#lbMonth').value || ISO(new Date()).slice(0,7);
  const wk=isoWeekStr(new Date());
  let lbQuery, prevPeriodQuery=Promise.resolve({data:null});
  if(monthly){
    lbQuery=sb.from('leaderboard_monthly').select('*').eq('ym',ym)
      .order('saved_total',{ascending:false}).limit(50);
  } else if(weekly){
    lbQuery=sb.from('leaderboard_weekly').select('*').eq('iso_week',wk)
      .order('saved_total',{ascending:false}).limit(50);
  } else {
    lbQuery=sb.from('leaderboard').select('*');
  }
  // 名次升降：跟「上一期」（上個月／上週）比對名次變化。用 user_id 比對——
  // 本月/本週榜的 view 本身就有回傳 user_id，這個不受隱私限制（跟排行榜
  // 本身給不給看是兩回事）。全部時間榜另外用 leaderboard_prev（見下方
  // allTimeLbPrev），比法不一樣所以分開處理。
  if(monthly){
    // 用「選到的 ym」往前推一個月，不是永遠用今天的上個月——不然挑過去
    // 月份時，名次升降箭頭會拿系統當下的上個月來比，比錯期間。
    prevPeriodQuery=sb.from('leaderboard_monthly').select('user_id,saved_total')
      .eq('ym',prevYmStr(ym)).order('saved_total',{ascending:false}).limit(50);
  } else if(weekly){
    prevPeriodQuery=sb.from('leaderboard_weekly').select('user_id,saved_total')
      .eq('iso_week',prevIsoWeekStr(wk)).order('saved_total',{ascending:false}).limit(50);
  }
  // 洞察分析用的三組資料：近 30 天走勢＋近 6 個月月份分布（usage_reports
  // 本身就對所有人開放讀取，不用另外開 view，抓半年份一次涵蓋兩張圖表）、
  // 本月／上月各自的月排行（用來算成長率）。
  const nowYm = ISO(new Date()).slice(0,7);
  const prevYmDate = new Date(); prevYmDate.setDate(1); prevYmDate.setMonth(prevYmDate.getMonth()-1);
  const prevYm = ISO(prevYmDate).slice(0,7);
  const trendSince = ISO(new Date(Date.now()-179*864e5));
  const yearSince = ISO(new Date(Date.now()-365*864e5));
  BOARD_CHARTS=[];
  /* 先拿邊緣快取那一包（大家共用、10 分鐘一份）。拿得到的欄位就不打 Supabase；
     拿不到（Worker 掛了、或 config.js 沒設 OFFERS_API）每一項各自退回原本的查詢。
     「本月／本週」是跟著使用者選的期間變的，不在那一包裡，照樣直接查。 */
  const bundle=await boardBundle();
  const allTime=!monthly && !weekly;
  const [{data:lb,error:lbErr},{data:pop},{data:wish},{data:trendRows},{data:allTimeLb},{data:usedRows},{data:prevPeriodRows},{data:popPrev},{data:wishPrev},{data:allTimeLbPrev},{data:boardSiteStats},{data:onlineNow,error:onlineErr},{data:hourRows,error:hourErr},{data:wishConv}]=await Promise.all([
    allTime ? bundled(bundle,'lbAll',()=>lbQuery) : lbQuery,
    // 之前這裡砍到只留前 20 名，但 popular_offers 這張 view 本身就已經排好
    // 「熱門前 50 家」了——多這層 20 的限制沒有任何好處，只會讓「站台數據」
    // 那邊拿它加總出來的金額/次數比實際少，看起來跟「洞察分析」對不起來。
    // 拉到跟 view 本身的上限一致，資料才完整。
    bundled(bundle,'pop',()=>sb.from('popular_offers').select('*').limit(50)),
    bundled(bundle,'wish',()=>sb.from('most_wished').select('*').limit(15)),
    // offer_id 是給「最近使用最多次」用的（renderPopBody）——這份資料本來就抓了
    // 近 180 天的所有回報，多帶一欄就不用為了那個排序再打一次 API。
    // celine：「省下金額感覺都不對，沒更新到」。原本這裡是把近半年的原始回報全部
    // 撈到瀏覽器再自己加總，但 PostgREST 有 max-rows 上限（這個專案是 1000），
    // `.limit(8000)` 根本沒用——2100 多筆只回 1000 筆，而且沒有 order by，
    // 回來的是資料表的實體順序（實測第一筆是 id 1239、第二筆是 id 3），
    // 等於隨機拿一半去畫圖，最近幾天剛好沒被抓到，走勢圖就貼著 0。
    // 改成在資料庫算好每天的彙總再回傳（最多 180 列），順便少傳一大包資料。
    fetchUsageDaily(180, trendSince, bundle?.usageDaily).then(rows=>({data:rows})),
    // 「大家累積省下」要固定代表全部人、近一年的總量，不能跟著排行榜的
    // 「本月／全部」切換一起變動——不然選「本月」時這個數字會突然縮水，
    // 看起來又像另一個對不起來的 bug。!monthly 時 lbQuery 本來就是抓
    // 這張 view，不用再多打一次一樣的查詢。
    // 本來只有「本月」分頁才查這張全站 view。但「上榜人數」「平均每人省下」原本是拿畫面上的
    // 排行榜列表（只抓前 50 名）算的，人一多就永遠卡在 50——嵐：上限就是那個數字的話，
    // 寫成站台數據會誤導。改成兩種分頁都查完整的 leaderboard view 來算。
    bundled(bundle,'savedAll',()=>sb.from('leaderboard').select('saved_total').limit(5000)),
    // 「被使用過的店家數」之前是拿 popular_offers（熱門前 50 家）反查，優惠一多
    // 家數超過 50 就會被低估、看起來卡在某個數字不動。這裡直接查 usage_reports
    // 本身（對所有人開放讀取，不受 50 家上限），近一年、成功回報過的，才是真數字。
    // 同一個 max-rows 的坑：`.limit(5000)` 也只會回 1000 筆。改用 v82 的彙總
    // （一筆優惠一列），家數才是真的。
    fetchOfferUsage(365, bundle?.offerUsage).then(rows=>({data:rows})),
    prevPeriodQuery,
    // 「大家都在用什麼」／「最多人收藏」的名次升降：這兩張榜沒有本月/本週
    // 分期的概念，改跟「7 天前」比（schema_v49，view 內部用 created_at
    // 當切點）。舊站台（還沒跑過 v49）這裡會 error，data 是 null，
    // 下面用 Array.isArray 判斷是否有拿到資料，拿不到就跳過箭頭，不會壞。
    bundled(bundle,'popPrev',()=>sb.from('popular_offers_prev').select('*')),
    bundled(bundle,'wishPrev',()=>sb.from('most_wished_prev').select('*')),
    // 省錢排行榜「全部時間」分頁的名次升降（schema_v53），同一套「跟 7
    // 天前比」邏輯，只是全部時間榜不回傳 user_id（隱私設計），改用
    // display_name 比對，見下面 allTimeHasPrev 那段。月/週分頁不需要這筆，
    // 但一起打影響不大，故不特別跳過。
    allTime ? bundled(bundle,'lbAllPrev',()=>sb.from('leaderboard_prev').select('display_name,saved_total').order('saved_total',{ascending:false}).limit(100)) : Promise.resolve({data:null}),
    // 嵐回饋：排行榜也想看到即時在線人數／平台總瀏覽人次／使用時段分布，
    // 這三個原本只有管理員儀表板看得到（schema_v55 開了公開版 RPC，見
    // renderBoardStats() 跟 renderBoardHoursChart()）。site_stats 本來就
    // 是公開 view，直接查就好，不用另外開權限。
    // 走跟優惠頁同一份快取（見 siteStats()）——這裡本來直接查 site_stats，
    // 等於每次切到排行榜就再掃一次 site_events。
    siteStats().then(data=>({data})),
    sb.rpc('site_online_now'),
    bundled(bundle,'hourDist',()=>sb.rpc('site_usage_hour_distribution',{p_days:30})),
    // 嵐：「能顯示收藏到使用的轉換率嗎」。wishlist 的 RLS 是「只看得到自己的」，
    // 前端配不出「誰收藏了什麼、後來有沒有去用」，所以交給 v74 的函式在資料庫算，
    // 只回三個彙總數字。還沒跑 v74 的站台會 error，下面用 ?. 接住就好。
    bundled(bundle,'wishConv',()=>sb.rpc('site_wish_conversion'))
  ]);
  if(lbErr && monthly){
    $('#lbBody').innerHTML=`<div class="note alert">${esc(pubErrText(lbErr,'讀取本月排行失敗：',undefined,PUB_NOT_READY))}</div>`;
  }
  if(lbErr && weekly){
    $('#lbBody').innerHTML=`<div class="note alert">${esc(pubErrText(lbErr,'讀取本週排行失敗：',undefined,PUB_NOT_READY))}</div>`;
  }
  const allTimeSavedRows = monthly ? (allTimeLb||[]) : (lb||[]);
  // 「最多人收藏」跟「7 天前」比名次升降（見 schema_v49 的註解）。用
  // offer_id 比對，不是 user_id——這兩張榜本來就是「依優惠排名」，不是
  // 「依使用者排名」。
  const wishHasPrev = Array.isArray(wishPrev);
  const wishPrevRankMap = new Map();
  (wishPrev||[]).forEach((r,i)=>{ if(!wishPrevRankMap.has(r.offer_id)) wishPrevRankMap.set(r.offer_id,i+1); });
  (wish||[]).forEach((r,i)=>{ r.prevRank = wishPrevRankMap.has(r.offer_id)?wishPrevRankMap.get(r.offer_id):null; });
  renderMostWished(wish||[], wishHasPrev);
  // 切到排行榜就先把「最近 30 天」那份備好（預設的天數），之後切天數才去查
  POP_USAGE_CACHE=new Map();
  renderBoardStats(lb||[], pop||[], allTimeSavedRows, usedRows||[], boardSiteStats, onlineErr?null:onlineNow, trendRows||[], wishConv);
  startBoardOnlineRefresh();
  renderBoardHoursChart(hourErr?null:hourRows);
  renderCategoryBreakdown(pop||[]);
  renderSavingsTrend(trendRows||[], trendSince);
  renderMonthlyBreakdown(trendRows||[]);
  setMomRows(trendRows||[], trendSince);
  renderTypeBreakdown(pop||[]);
  renderMemberBreakdown(pop||[]);
  renderWeekdayBreakdown(trendRows||[]);
  loadWeekdayVisits();   // 這一張不擋排行榜，抓回來自己補上去
  renderTopRated();
  // 月／週排行沒有 rank 欄位，這裡自己補上名次
  if((monthly||weekly) && lb) lb.forEach((r,i)=>r.rank=i+1);
  // 附上「上一期名次」，畫面上才能顯示升降——本月/本週跟「上個月/上週」比。
  const prevRankMap=new Map();
  (prevPeriodRows||[]).forEach((r,i)=>{ if(!prevRankMap.has(r.user_id)) prevRankMap.set(r.user_id,i+1); });
  if((monthly||weekly) && lb) lb.forEach(r=>{ r.prevRank = prevRankMap.has(r.user_id)?prevRankMap.get(r.user_id):null; });
  // 全部時間分頁（預設一打開就是這頁）原本完全沒有「上一期」可比，改跟
  // 「7 天前」比（schema_v53，同 popular_offers_prev／most_wished_prev
  // 那一套）。舊站台（還沒跑過 v53）allTimeLbPrev 會是 null，
  // Array.isArray 判斷失敗就跳過箭頭，不會壞。全部時間榜不回傳 user_id
  // （隱私設計），改用 display_name 比對——這也是畫面上原本找「哪一列是
  // 我」用的同一套近似比對法，見下面 myRow 那段的註解。
  const allTimeHasPrev = !(monthly||weekly) && Array.isArray(allTimeLbPrev);
  if(allTimeHasPrev){
    const namePrevRankMap=new Map();
    allTimeLbPrev.forEach((r,i)=>{ if(!namePrevRankMap.has(r.display_name)) namePrevRankMap.set(r.display_name,i+1); });
    (lb||[]).forEach(r=>{ r.prevRank = namePrevRankMap.has(r.display_name)?namePrevRankMap.get(r.display_name):null; });
  }
  LB_ROWS=lb||[]; LB_MONTHLY=monthly; LB_WEEKLY=weekly; LB_YM=ym; LB_HAS_PREV=(monthly||weekly)||allTimeHasPrev;
  if(!((monthly||weekly) && lbErr)){
    await attachAdminEmails(LB_ROWS, monthly, weekly, 'admin_leaderboard_all_ids');
    renderLbBody();
  }

  // 「大家都在用什麼」跟「7 天前」比名次升降，同一套 offer_id 比對邏輯。
  const popHasPrev = Array.isArray(popPrev);
  const popPrevRankMap = new Map();
  (popPrev||[]).forEach((r,i)=>{ if(!popPrevRankMap.has(r.offer_id)) popPrevRankMap.set(r.offer_id,i+1); });
  POP_ROWS=(pop||[]).map((r,i)=>({...r, rank:i+1,
    prevRank:popPrevRankMap.has(r.offer_id)?popPrevRankMap.get(r.offer_id):null}));
  POP_HAS_PREV=popHasPrev;
  renderPopBody();
  loadRecentActivity();
  loadContribBoard();
}

/* ---- 省錢排行榜的列表渲染獨立出來：勾選「隱藏匿名使用者」時不用重新打 API，
   直接拿已經抓回來的資料在前端過濾重畫就好。 ---- */
let LB_ROWS=[], LB_MONTHLY=false, LB_WEEKLY=false, LB_YM='', LB_HAS_PREV=false;
// 名次升降的小箭頭：跟上一期（上個月／上週）比對，進步用綠色向上箭頭、
// 退步用紅色向下箭頭、平手用一橫線，這一期才剛上榜（上一期沒有）就寫 NEW。
// 抽成通用函式，省錢排行榜／貢獻度排行榜共用同一套邏輯跟樣式。
function rankDeltaHtml(hasPrev, prevRank, rank){
  if(!hasPrev) return '';
  if(prevRank==null) return '<span class="rk-delta new" title="上一期沒上榜">NEW</span>';
  const diff=prevRank-rank;
  if(diff>0) return `<span class="rk-delta up" title="比上一期進步 ${diff} 名">▲${diff}</span>`;
  if(diff<0) return `<span class="rk-delta down" title="比上一期退步 ${-diff} 名">▼${-diff}</span>`;
  return `<span class="rk-delta same" title="名次跟上一期一樣">－</span>`;
}
function rankChangeHtml(r){ return rankDeltaHtml(LB_HAS_PREV, r.prevRank, r.rank); }
// 嵐：排行榜都多一個選項，可以只看「最近前進名次最多」的店家跟人。
// 進步幾名＝上一期名次 − 這一期名次；上一期沒上榜的（NEW）當作從榜外（最後一名再後面）衝上來。
// 只留真的有往前進的，照進步幅度排；名次數字維持原本的名次，不重編。
function rankClimbRows(rows){
  const outside=Math.max(rows.length, ...rows.map(r=>r.prevRank||0))+1;
  return rows.map(r=>({...r, climb:(r.prevRank==null?outside:r.prevRank)-r.rank}))
    .filter(r=>r.climb>0)
    .sort((a,b)=>(b.climb-a.climb)||(a.rank-b.rank));
}
function climbEmptyMsg(hasPrev){
  return `<div style="color:var(--ink-3);font-size:.86rem">${hasPrev
    ?'這段期間沒有人（店家）的名次往前進。':'這一期還沒有可以比較的上一期名次。'}</div>`;
}
// 嵐：所有排行榜都要讓使用者知道自己是第幾名。用 my_board_rank()（schema_v67）直接在資料庫算，
// 名次在 50 名以後、或自己沒公開暱稱也找得到。v67 還沒跑時退回「在抓回來的名單裡找自己」。
async function showMyBoardRank(el, board, period, key, fallback, unit, after){
  if(!el) return;
  const done=d=>{ if(typeof after==='function') after(d); };
  if(!LIVE || !me || !sb){ el.classList.add('hidden'); done(null); return; }
  const seq=(el._seq=(el._seq||0)+1);
  let data=null, error=null;
  try{ ({data,error}=await sb.rpc('my_board_rank',{p_board:board, p_period:period, p_key:key||null})); }
  catch(e){ error=e; }
  if(seq!==el._seq) return;
  let d = (!error && data) ? data : (fallback ? {rank:fallback.rank, total:null, value:fallback.value} : null);
  if(error && !fallback){ el.classList.add('hidden'); done(null); return; }
  el.classList.remove('hidden');
  const val = d ? unit(Number(d.value)||0) : '';
  // 嵐：「不同區間都能看到自己第幾名」＋「排行榜可以切成 PR 值」——這一行每一種
  // 排行榜、每一種區間都會出現，所以 PR 直接寫在這裡，不用切換（名次跟 PR 一起看）
  const pr = d ? prOf(d.rank, d.total) : null;
  el.innerHTML = d && d.rank
    ? `🎯 你目前排第 <b>${d.rank}</b> 名${d.total?`（共 ${d.total} 人${pr!=null?`，PR ${pr}、贏過 ${pr}% 的人`:''}）`:''}　${val}`
    : (board==='savings'
      ? '🎯 你這一期還沒上榜——回報一次成功使用就會出現在排行榜上。'
      : '🎯 你這一期還沒上榜——投稿新優惠或修改建議被核可，就會出現在排行榜上。');
  // 名次是資料庫算的，所以就算你不在畫面上這份名單裡（名次很後面）也分享得出去
  // ——嵐：「不同月份的排行也要可以按分享，不同週也是」
  done(d && d.rank ? d : null);
}
/* 嵐：「排行榜可以切成 PR 值」。
   PR＝贏過多少百分比的人。用 (總人數 − 名次) ÷ (總人數 − 1)：第一名是 99（台灣的
   PR 習慣上最高就是 99，不寫 100），最後一名是 1。只有一個人的時候沒得比，不顯示。 */
function prOf(rank, total){
  if(!rank || !total || total<2) return null;
  return Math.max(1, Math.min(99, Math.round((total-rank)/(total-1)*100)));
}
/* 名次在畫面這份名單之外（例如第 80 名）的人，用資料庫算出來的名次做分享卡。
   拿得到的只有名次、總人數、值（省下金額），沒有成功次數，所以這張只有一種版本。 */
function wireRankShareFromRpc(d){
  const wrap=$('#myRankShareWrap'), btn=$('#btnShareRank');
  if(!wrap||!btn) return;
  wrap.classList.remove('hidden');
  const pr=prOf(d.rank, d.total);
  btn.onclick=()=>shareStatsCard({
    emoji:d.rank<=3?'🏆':'🎉',
    title:`${lbPeriodLabel()}省錢排行榜 第 ${d.rank} 名`,
    sub:shareSub(),
    lines:[{label:'累積省下', value:nt(Number(d.value)||0)}]
      .concat(d.total?[{label:'參加人數', value:`${d.total} 人`}]:[])
      .concat(pr!=null?[{label:`PR 值・贏過 ${pr}% 的人`, value:String(pr)}]:[]),
    footer:'一起找生日優惠，去壽星日看看吧',
    filename:`我的排名_${lbPeriodSlug()}`});
}
/* 目前看的是哪一段期間——分享卡的標題跟檔名都要寫清楚（嵐：「並且標月份」）。
   LB_YM 是 YYYY-MM；本週用當週的 ISO 週數（跟 leaderboard_weekly 同一套）。 */
function lbPeriodLabel(){
  if(LB_MONTHLY) return `${(LB_YM||'').replace(/^(\d{4})-(\d{2})$/,'$1 年 $2 月')} `;
  if(LB_WEEKLY) return `${isoWeekStr(new Date()).replace(/^(\d{4})-W(\d+)$/,'$1 年第 $2 週')} `;
  return '總累積 ';
}
function lbPeriodSlug(){
  if(LB_MONTHLY) return LB_YM||'month';
  if(LB_WEEKLY) return isoWeekStr(new Date());
  return '總累積';
}
/* 分享圖卡標題下面那行小字（嵐：「分享頁面都要標年份日期」）：
   期間 ＋ 製作日期。圖卡傳出去之後隔一陣子再看，才知道是哪一段期間、哪天做的。 */
function shareSub(periodLabel){
  const p=(periodLabel!=null?periodLabel:lbPeriodLabel()).trim();
  return `${p}　${ISO(new Date())} 製作`;
}
/* 貢獻度排行榜的區間字樣，跟省錢榜同一套寫法 */
function contribPeriodLabel(){
  if(CONTRIB_MONTHLY) return `${(CONTRIB_YM||'').replace(/^(\d{4})-(\d{2})$/,'$1 年 $2 月')} `;
  if(CONTRIB_WEEKLY) return `${isoWeekStr(new Date()).replace(/^(\d{4})-W(\d+)$/,'$1 年第 $2 週')} `;
  return '總累積 ';
}
function contribPeriodSlug(){
  if(CONTRIB_MONTHLY) return CONTRIB_YM||'month';
  if(CONTRIB_WEEKLY) return isoWeekStr(new Date());
  return '總累積';
}
function renderLbBody(){
  const hideAnon=$('#lbHideAnon').checked;
  const showPr=!!$('#lbShowPr')?.checked;
  const sortMode=$('#lbSortBy').value;
  const sortByCount=sortMode==='count';
  let rows=hideAnon ? LB_ROWS.filter(r=>!String(r.display_name||'').startsWith('匿名使用者')) : LB_ROWS;
  // 預設名次是視圖依金額排好的；改成「依成功次數」時前端重新排序＋重編名次，
  // 這樣省最多錢的人跟用最勤的人可以是不同排名，不會誰都只看得到金額那一套。
  if(sortByCount){
    rows=[...rows].sort((a,b)=>(b.success_count-a.success_count)||(b.saved_total-a.saved_total));
    rows=rows.map((r,i)=>({...r, rank:i+1}));
  }
  const allRows=rows;
  if(sortMode==='climb') rows=rankClimbRows(rows);
  const lbTotal=allRows.length;
  const rkText=r=>{
    const pr=showPr?prOf(r.rank,lbTotal):null;
    return pr==null ? String(r.rank) : `<span class="pr" title="贏過 ${pr}% 的人">PR ${pr}</span>`;
  };
  const lbEntries=rows.map((r,i)=>`<tr class="lb-row" data-lb="${i}"><td class="rk ${r.rank<=3?'top':''}">${rkText(r)}${LB_HAS_PREV?`<br>${rankChangeHtml(r)}`:''}</td>
      <td><div class="who"><div class="who-main">${r.avatar_url?`<img class="avatar who-avatar" ${r.email?'data-email="1"':''} ${avatarImgAttrs(r.avatar_url)} alt="">`
        :`<span class="initial who-avatar" ${r.email?'data-email="1"':''}>${esc((r.display_name||'壽')[0])}</span>`}
        <span class="who-name">${esc(r.display_name||'壽星')}</span></div>${r.email?`<span class="who-email hidden">（${esc(r.email)}）</span>`:''}</div></td>
      <td class="amt${sortByCount?' lb-primary':''}">${r.success_count} 次</td>
      <td>${r.brands_used}<span class="lb-chev">▾</span></td>
      <td class="amt${sortByCount?'':' lb-primary'}">${nt(r.saved_total)}</td></tr>
      <tr class="lb-detail hidden" data-lbd="${i}"><td colspan="5">
        ${(r.brands&&r.brands.length)?brandChipsHtml(r.brands,i):'<span style="color:var(--ink-3);font-size:.82rem">還沒有成功回報的店家</span>'}
      </td></tr>`);
  renderCollapsibleTable($('#lbBody'), `<th class="rk">${showPr?'PR':'#'}</th><th>使用者</th><th>成功</th><th>品牌</th><th class="amt">累積省下</th>`,
    lbEntries, 5, 'lb-more-rows',
    sortMode==='climb' ? climbEmptyMsg(LB_HAS_PREV) :
    `<div style="color:var(--ink-3);font-size:.86rem">${hideAnon&&LB_ROWS.length?'隱藏匿名使用者後這裡暫時空的，取消勾選可以看全部。':
      LB_MONTHLY?`${esc(LB_YM)} 這個月還沒有人上榜。`:LB_WEEKLY?'這一週還沒有人上榜。':'還沒有人上榜。回報「我用過了」並填成功，就會出現在這裡。'}</div>`);
  wireShowMore($('#lbBody'));
  wireEmailPeek($('#lbBody'));
  $$('.lb-row').forEach(row=>row.onclick=()=>{
    const det=document.querySelector(`.lb-detail[data-lbd="${row.dataset.lb}"]`);
    det.classList.toggle('hidden'); row.classList.toggle('open',!det.classList.contains('hidden'));
  });
  $$('.brand-showmore').forEach(wireToggleButton);
  // 品牌明細展開後點 chip 直接看優惠詳情，不用跑去「優惠」分頁搜尋同一個名字。
  $$('.lb-brand-chip').forEach(c=>c.onclick=e=>{ e.stopPropagation(); openDetail(c.dataset.oid); });

  // 「我的名次」／「分享我的排名」都需要先找出「哪一列是我」。本月／本週榜的
  // view 本身有回傳 user_id，可以精準比對；全部時間榜沒有回傳 user_id
  // （隱私考量，看不到是誰），只能退回「暱稱唯一比對」這個近似法——同名
  // 或使用者自己選擇不公開暱稱時就找不到，這是已知限制，不是 bug。
  const myName=myProfile?.display_name;
  let myRow=null;
  if(LIVE && me){
    if(LB_MONTHLY||LB_WEEKLY){
      myRow=allRows.find(r=>r.user_id===me.id)||null;
    } else if(myName && myProfile?.show_on_leaderboard){
      const nameMatches=allRows.filter(r=>r.display_name===myName);
      if(nameMatches.length===1) myRow=nameMatches[0];
    }
  }
  // 名次很後面的話，要一直往下滑或按「顯示全部」才找得到自己排第幾，體感
  // 很差——不管名次在不在目前展開顯示的範圍內，都直接告訴他排第幾名。
  const rankBanner=$('#myRankBanner');
  if(rankBanner){
    if(sortByCount){
      // 依成功次數排的名次是前端重排的，資料庫那支是照金額算，這時候維持在名單裡找自己
      if(myRow){
        rankBanner.classList.remove('hidden');
        rankBanner.innerHTML=`🎯 你目前排第 <b>${myRow.rank}</b> 名　累積省下 ${nt(myRow.saved_total)}　成功 ${myRow.success_count} 次`;
      } else rankBanner.classList.add('hidden');
    } else {
      showMyBoardRank(rankBanner, 'savings', LB_MONTHLY?'month':LB_WEEKLY?'week':'all',
        LB_MONTHLY?LB_YM:LB_WEEKLY?isoWeekStr(new Date()):null,
        myRow?{rank:myRow.rank, value:myRow.saved_total}:null, v=>`累積省下 ${nt(v)}`,
        // 名次很後面、不在畫面這份名單裡的人，也要分享得出去
        d=>{ if(!myRow && d) wireRankShareFromRpc(d); });
    }
  }
  const shareWrap=$('#myRankShareWrap'), shareBtn=$('#btnShareRank');
  if(shareWrap && shareBtn){
    if(myRow){
      shareWrap.classList.remove('hidden');
      // 嵐：「你的分享都要能選區間」「標年份日期」「可以換成依照次數算的跟金額算的兩種」
      // → 同一次分享給兩張可切換的圖卡：一張以金額為主角、一張以次數為主角。
      //   金額那張的名次是榜上的名次；次數那張要另外照次數重排才算得出名次，
      //   不然會變成「用金額的名次配次數的數字」。
      const pr=prOf(myRow.rank, lbTotal);
      const byCount=[...allRows].sort((a,b)=>(b.success_count-a.success_count)||(b.saved_total-a.saved_total));
      const myCountRank=byCount.findIndex(r=>r===myRow)+1;
      const prCount=prOf(myCountRank, lbTotal);
      shareBtn.onclick=()=>shareStatsCard([
        {key:'amount', label:'依金額',
         emoji:myRow.rank<=3?'🏆':'🎉',
         title:`${lbPeriodLabel()}省錢排行榜 第 ${myRow.rank} 名`,
         sub:shareSub(),
         lines:[{label:'累積省下', value:nt(myRow.saved_total)},
                {label:'成功次數', value:String(myRow.success_count)+' 次'}]
           .concat(pr!=null?[{label:`PR 值・贏過 ${pr}% 的人`, value:String(pr)}]:[]),
         footer:'一起找生日優惠，去壽星日看看吧',
         filename:`我的排名_金額_${lbPeriodSlug()}`},
        {key:'count', label:'依次數',
         emoji:myCountRank<=3?'🏆':'🎉',
         title:`${lbPeriodLabel()}使用次數排行榜 第 ${myCountRank} 名`,
         sub:shareSub(),
         lines:[{label:'成功次數', value:String(myRow.success_count)+' 次'},
                {label:'累積省下', value:nt(myRow.saved_total)}]
           .concat(prCount!=null?[{label:`PR 值・贏過 ${prCount}% 的人`, value:String(prCount)}]:[]),
         footer:'一起找生日優惠，去壽星日看看吧',
         filename:`我的排名_次數_${lbPeriodSlug()}`},
      ], sortByCount?'count':'amount');
    } else {
      shareWrap.classList.add('hidden');
    }
  }
  // 嵐：「可以分享的地方多一點」——沒上榜（或根本沒登入）也可以分享「這一期的榜單」。
  // 這張不分個人，任何人、任何區間都按得下去。
  const topBtn=$('#btnShareLbTop');
  if(topBtn){
    topBtn.classList.toggle('hidden', !allRows.length);
    const top5=allRows.slice(0,5);
    topBtn.onclick=()=>shareStatsCard([
      {key:'amount', label:'依金額',
       emoji:'🏆', title:`${lbPeriodLabel()}省錢排行榜`, sub:shareSub(),
       lines:top5.map((r,i)=>({label:`第 ${i+1} 名　${r.display_name||'壽星'}`, value:nt(r.saved_total)})),
       footer:'一起找生日優惠，去壽星日看看吧', filename:`省錢排行榜_${lbPeriodSlug()}`},
      {key:'count', label:'依次數',
       emoji:'🏆', title:`${lbPeriodLabel()}使用次數排行榜`, sub:shareSub(),
       lines:[...allRows].sort((a,b)=>(b.success_count-a.success_count)||(b.saved_total-a.saved_total))
         .slice(0,5).map((r,i)=>({label:`第 ${i+1} 名　${r.display_name||'壽星'}`, value:`${r.success_count} 次`})),
       footer:'一起找生日優惠，去壽星日看看吧', filename:`使用次數排行榜_${lbPeriodSlug()}`},
    ], sortByCount?'count':'amount');
  }
}
$('#lbHideAnon').onchange=renderLbBody;
$('#lbSortBy').onchange=renderLbBody;
$('#lbShowPr').onchange=renderLbBody;

/* ---- 貢獻度排行榜：投稿／修改建議被核可的次數，跟省錢排行榜是分開的
   兩件事——有人可能沒回報過使用心得，但一直在投稿新優惠、幫忙抓錯，
   這件事也值得被看見。全部/本月/本週三種區間跟名次升降沿用同一套邏輯，
   只是資料來源換成 contribution_leaderboard 系列 view。 ---- */
let CONTRIB_ROWS=[], CONTRIB_MONTHLY=false, CONTRIB_WEEKLY=false, CONTRIB_HAS_PREV=false, CONTRIB_YM='';
async function loadContribBoard(){
  const box=$('#contribBody');
  if(!box) return;
  if(!LIVE){ box.innerHTML='<div style="color:var(--ink-3);font-size:.86rem">貢獻度排行榜要連上資料庫之後才看得到。</div>'; return; }
  const period=$('#contribPeriod').value;
  const monthly=period==='month', weekly=period==='week';
  const ym=$('#contribMonth').value || ISO(new Date()).slice(0,7);
  const wk=isoWeekStr(new Date());
  let q, prevQ=Promise.resolve({data:null});
  if(monthly){
    q=sb.from('contribution_leaderboard_monthly').select('*').eq('ym',ym)
      .order('total_count',{ascending:false}).limit(50);
    // 跟省錢排行榜同一套修法：上一期是「選到的 ym」往前推一個月，
    // 不是永遠用系統當下的上個月，不然挑過去月份時比對會比錯期間。
    prevQ=sb.from('contribution_leaderboard_monthly').select('user_id,total_count').eq('ym',prevYmStr(ym))
      .order('total_count',{ascending:false}).limit(50);
  } else if(weekly){
    q=sb.from('contribution_leaderboard_weekly').select('*').eq('iso_week',wk)
      .order('total_count',{ascending:false}).limit(50);
    prevQ=sb.from('contribution_leaderboard_weekly').select('user_id,total_count').eq('iso_week',prevIsoWeekStr(wk))
      .order('total_count',{ascending:false}).limit(50);
  } else {
    q=sb.from('contribution_leaderboard').select('*');
    // 全部時間分頁原本沒有「上一期」可比，改跟「7 天前」比（schema_v53，
    // 跟省錢排行榜的 leaderboard_prev 同一套做法）。舊站台還沒跑過 v53
    // 這裡會 error，data 是 null，下面用 Array.isArray 判斷，拿不到就
    // 跳過箭頭，不會壞。
    prevQ=sb.from('contribution_leaderboard_prev').select('display_name,total_count').order('total_count',{ascending:false}).limit(100);
  }
  // 全部時間那兩份也在邊緣快取那一包裡（本月／本週跟著選的期間變，照樣直接查）
  const cb=(!monthly && !weekly) ? await boardBundle() : null;
  const [{data:rows,error},{data:prevRows}]=await Promise.all([
    bundled(cb,'contribAll',()=>q),
    bundled(cb,'contribAllPrev',()=>prevQ),
  ]);
  if(error){
    box.innerHTML=`<div class="note alert">${esc(pubErrText(error,'讀取貢獻度排行榜失敗：',undefined,PUB_NOT_READY))}</div>`;
    return;
  }
  if((monthly||weekly) && rows) rows.forEach((r,i)=>r.rank=i+1);
  // 本月/本週用 user_id 比對（view 本身就有回傳）；全部時間榜不回傳
  // user_id（隱私設計），改用 display_name 比對，見上面 leaderboard_prev
  // 那段一樣的邏輯。
  const hasPrev = (monthly||weekly) ? true : Array.isArray(prevRows);
  const prevRankMap=new Map();
  if(monthly||weekly){
    (prevRows||[]).forEach((r,i)=>{ if(!prevRankMap.has(r.user_id)) prevRankMap.set(r.user_id,i+1); });
    if(rows) rows.forEach(r=>{ r.prevRank=prevRankMap.has(r.user_id)?prevRankMap.get(r.user_id):null; });
  } else if(hasPrev){
    (prevRows||[]).forEach((r,i)=>{ if(!prevRankMap.has(r.display_name)) prevRankMap.set(r.display_name,i+1); });
    if(rows) rows.forEach(r=>{ r.prevRank=prevRankMap.has(r.display_name)?prevRankMap.get(r.display_name):null; });
  }
  CONTRIB_ROWS=rows||[]; CONTRIB_MONTHLY=monthly; CONTRIB_WEEKLY=weekly; CONTRIB_HAS_PREV=hasPrev; CONTRIB_YM=ym;
  await attachAdminEmails(CONTRIB_ROWS, monthly, weekly, 'admin_contrib_leaderboard_all_ids');
  renderContribBody();
}
function renderContribBody(){
  const climb=$('#contribSortBy')?.value==='climb';
  const rows=climb ? rankClimbRows(CONTRIB_ROWS) : CONTRIB_ROWS;
  const entries=rows.map(r=>`<tr><td class="rk ${r.rank<=3?'top':''}">${r.rank}${CONTRIB_HAS_PREV?`<br>${rankDeltaHtml(CONTRIB_HAS_PREV,r.prevRank,r.rank)}`:''}</td>
      <td><div class="who"><div class="who-main">${r.avatar_url?`<img class="avatar who-avatar" ${r.email?'data-email="1"':''} ${avatarImgAttrs(r.avatar_url)} alt="">`
        :`<span class="initial who-avatar" ${r.email?'data-email="1"':''}>${esc((r.display_name||'壽')[0])}</span>`}
        <span class="who-name">${esc(r.display_name||'壽星')}</span></div>${r.email?`<span class="who-email hidden">（${esc(r.email)}）</span>`:''}</div></td>
      <td class="amt">${r.submitted_count}</td>
      <td class="amt">${r.edit_count}</td>
      <td class="amt lb-primary">${r.total_count}</td></tr>`);
  renderCollapsibleTable($('#contribBody'), '<th class="rk">#</th><th>使用者</th><th>投稿</th><th>建議</th><th class="amt">總貢獻</th>',
    entries, 5, 'contrib-more-rows',
    climb ? climbEmptyMsg(CONTRIB_HAS_PREV) :
    `<div style="color:var(--ink-3);font-size:.86rem">${CONTRIB_MONTHLY?esc(CONTRIB_YM)+' 這個月':CONTRIB_WEEKLY?'這一週':''}還沒有人上榜。投稿新優惠或提出修改建議，被核可後就會出現在這裡。</div>`);
  wireShowMore($('#contribBody'));
  wireEmailPeek($('#contribBody'));
  const mine = me ? CONTRIB_ROWS.find(r=>r.user_id===me.id) : null;
  showMyBoardRank($('#contribMyRank'), 'contrib', CONTRIB_MONTHLY?'month':CONTRIB_WEEKLY?'week':'all',
    CONTRIB_MONTHLY?CONTRIB_YM:CONTRIB_WEEKLY?isoWeekStr(new Date()):null,
    mine?{rank:mine.rank, value:mine.total_count}:null, v=>`貢獻 ${v} 次`,
    // 不在畫面這份名單裡（名次比較後面）也要分享得出去
    d=>{
      if(mine || !d) return;
      const btn=$('#btnShareContrib');
      if(!btn) return;
      btn.classList.remove('hidden');
      const pr=prOf(d.rank, d.total);
      btn.onclick=()=>shareStatsCard({
        emoji:d.rank<=3?'🏅':'✨',
        title:`${contribPeriodLabel()}貢獻度排行榜 第 ${d.rank} 名`,
        sub:shareSub(contribPeriodLabel()),
        lines:[{label:'總貢獻', value:`${Number(d.value)||0} 次`}]
          .concat(d.total?[{label:'參加人數', value:`${d.total} 人`}]:[])
          .concat(pr!=null?[{label:`PR 值・贏過 ${pr}% 的人`, value:String(pr)}]:[]),
        footer:'一起把生日優惠整理得更完整，來壽星日投稿',
        filename:`我的貢獻_${contribPeriodSlug()}`});
    });

  /* 分享（嵐：「可以分享的地方多一點，貢獻度也是」）。
     兩張可切換：一張以「總貢獻」為主角，一張以「投稿數」為主角——投稿跟修改建議
     是兩件不同的事，有人幾乎只投稿、有人幾乎只在幫忙抓錯。 */
  const total=CONTRIB_ROWS.length;
  const myBtn=$('#btnShareContrib');
  if(myBtn){
    myBtn.classList.toggle('hidden', !mine);
    if(mine){
      const pr=prOf(mine.rank, total);
      const bySub=[...CONTRIB_ROWS].sort((a,b)=>(b.submitted_count-a.submitted_count)||(b.total_count-a.total_count));
      const subRank=bySub.findIndex(r=>r===mine)+1;
      myBtn.onclick=()=>shareStatsCard([
        {key:'total', label:'依總貢獻',
         emoji:mine.rank<=3?'🏅':'✨',
         title:`${contribPeriodLabel()}貢獻度排行榜 第 ${mine.rank} 名`,
         sub:shareSub(contribPeriodLabel()),
         lines:[{label:'總貢獻', value:`${mine.total_count} 次`},
                {label:'投稿／修改建議', value:`${mine.submitted_count} ／ ${mine.edit_count}`}]
           .concat(pr!=null?[{label:`PR 值・贏過 ${pr}% 的人`, value:String(pr)}]:[]),
         footer:'一起把生日優惠整理得更完整，來壽星日投稿',
         filename:`我的貢獻_總計_${contribPeriodSlug()}`},
        {key:'submitted', label:'依投稿數',
         emoji:subRank<=3?'🏅':'✨',
         title:`${contribPeriodLabel()}投稿排行榜 第 ${subRank} 名`,
         sub:shareSub(contribPeriodLabel()),
         lines:[{label:'投稿被採用', value:`${mine.submitted_count} 次`},
                {label:'修改建議被採用', value:`${mine.edit_count} 次`}],
         footer:'一起把生日優惠整理得更完整，來壽星日投稿',
         filename:`我的貢獻_投稿_${contribPeriodSlug()}`},
      ]);
    }
  }
  const topBtn=$('#btnShareContribTop');
  if(topBtn){
    topBtn.classList.toggle('hidden', !CONTRIB_ROWS.length);
    topBtn.onclick=()=>shareStatsCard({
      emoji:'🏅', title:`${contribPeriodLabel()}貢獻度排行榜`,
      sub:shareSub(contribPeriodLabel()),
      lines:CONTRIB_ROWS.slice(0,5).map((r,i)=>({label:`第 ${i+1} 名　${r.display_name||'壽星'}`, value:`${r.total_count} 次`})),
      footer:'一起把生日優惠整理得更完整，來壽星日投稿',
      filename:`貢獻度排行榜_${contribPeriodSlug()}`});
  }
}
$('#contribSortBy').onchange=renderContribBody;
// 貢獻度排行榜的月份選擇器，跟省錢排行榜的 #lbPeriod/#lbMonth 是同一套
// 寫法——選「本月」時才顯示月份輸入框，預設帶入當月，之後就可以自己
// 切換成任何一個月份，不會鎖死在系統當下的這個月。
$('#contribPeriod').onchange=()=>{
  const monthly=$('#contribPeriod').value==='month';
  $('#contribMonthWrap').classList.toggle('hidden',!monthly);
  if(monthly && !$('#contribMonth').value) $('#contribMonth').value=ISO(new Date()).slice(0,7);
  loadContribBoard();
};
$('#contribMonth').onchange=loadContribBoard;

/* ---- 排行榜上方「最近動態」：混合最近的成功回報與留言，讓排行榜不只是冷冰冰的數字 ---- */
async function loadRecentActivity(){
  const box=$('#recentActivity');
  if(!LIVE){ box.innerHTML=''; return; }
  const {data,error}=await bundled(await boardBundle(), 'recent',
    ()=>sb.from('recent_activity').select('*').limit(20));
  if(error){
    box.innerHTML=`<div class="note alert">${esc(pubErrText(error,'讀取失敗：',undefined,PUB_NOT_READY))}</div>`; return;
  }
  const list=data||[];
  if(!list.length){ box.innerHTML='<div style="color:var(--ink-3);font-size:.86rem">還沒有動態，去用一次優惠或留個言吧。</div>'; return; }
  const rowHtml=r=>`<div class="sub-item ra-row" data-oid="${esc(r.offer_id)}" style="cursor:pointer">
    <b>${esc(r.brand||'')}</b>
    <span>${esc(r.display_name||'匿名使用者')}${r.kind==='usage'?' 剛剛回報用成功了':`留言：${esc(r.body||'')}`}
      <br><span style="color:var(--ink-3);font-size:.74rem">${esc(fmtDT(r.created_at))}</span></span>
  </div>`;
  renderCollapsibleList(box, list, 5, 'raRest', rowHtml);
  wireShowMore(box);
  $$('.ra-row').forEach(row=>row.onclick=()=>{
    const id=row.dataset.oid;
    if(id) openDetail(id);
  });
}

/* 品牌明細 chip 清單也可能很長（用過很多店家的重度使用者），一樣先收起來。
   排行榜這裡拿到的只有品牌「名字」（SQL 那邊 array_agg(distinct brand) 本來
   就沒帶 offer id），要點進去看詳情得回頭用名字比對已經載入的 OFFERS 找出
   對應的那一筆——同名品牌如果有多筆（例如集團底下同名分店），就先取第一筆，
   純粹是排行榜這裡的「順手看一下」入口，不是精確導頁，找不到就退回原本
   純顯示、不能點的 chip。 ---- */
function brandChipHtml(b){
  const o=OFFERS.find(x=>x.brand===b);
  return o
    ? `<button type="button" class="chip lb-brand-chip" data-oid="${o.id}">${esc(b)}</button>`
    : `<span class="chip" style="cursor:default">${esc(b)}</span>`;
}
function brandChipsHtml(brands, idx){
  const VISIBLE=15;
  const shown=brands.slice(0,VISIBLE).map(brandChipHtml).join('');
  if(brands.length<=VISIBLE) return `<div class="regchips">${shown}</div>`;
  const rest=brands.slice(VISIBLE).map(brandChipHtml).join('');
  const moreId=`brand-more-${idx}`;
  // 展開的那一段用 display:contents（見 .regchips-more），讓它的 chip 跟前 15 個
  // 待在同一個 flex 容器裡，前後間距才會一樣（嵐：排版不統一）
  return `<div class="regchips">${shown}
    <span class="regchips-more hidden" id="${moreId}">${rest}</span>
    <button class="btn sm brand-showmore" type="button" data-target="${moreId}" aria-expanded="false">顯示全部 ${brands.length} 個</button>
  </div>`;
}

/* ---- 待審投稿公開預覽：唯讀，一般人看得到但不能審核（審核走 RPC，本來就擋非管理員） ---- */
async function loadPendingPreview(pre){
  const panel=$('#pendPreviewPanel'), box=$('#pendPreview'), cnt=$('#pendPrevCount');
  if(!LIVE||!me){ panel.classList.add('hidden'); PENDING_PREVIEW=[]; return; }
  panel.classList.remove('hidden');
  const {data,error} = pre ? {data:pre, error:null}
    : await sb.from('offers_pending_preview').select('*')
      .order('created_at',{ascending:false}).limit(30);
  if(error){
    box.innerHTML=`<div class="note alert">${esc(pubErrText(error,'讀取失敗：',undefined,PUB_NOT_READY))}</div>`;
    cnt.classList.add('hidden'); return;
  }
  const list=data||[];
  PENDING_PREVIEW=list;   // 給投稿表單的即時重複比對用
  cnt.textContent=list.length; cnt.classList.toggle('hidden',!list.length);
  const kv=(k,v)=>`<div class="sub-item"><b>${esc(k)}</b><span class="fact-v">${esc(v??'—')}</span></div>`;
  box.innerHTML = list.length ? list.map(o=>`
    <div class="rej-row" style="border-top:1px solid var(--line);padding:10px 0">
      <div class="rep" style="padding:0;align-items:flex-start">
        <div style="flex:1 1 auto;min-width:0">
          <div><b>${esc(o.brand)}</b>
            <span class="flag" style="margin-left:6px">${esc(o.timing||o.offer_window||'')}</span>
            ${o.value_twd?`<span class="lbl">　約 ${nt(o.value_twd)}</span>`:''}</div>
          <div style="font-size:.82rem;color:var(--ink-2);margin-top:2px">${esc(o.offer)}</div>
          <div class="meta" style="margin-top:2px">
            <span>投稿者 ${esc(o.submitted_by_name||'匿名')}</span>
            <span>${esc(fmtD(o.created_at))}</span>
            <span>審核中</span>
          </div>
        </div>
        <button class="btn sm pp-detail" type="button" data-id="${o.id}" aria-expanded="false">細節</button>
        <button class="btn sm pp-wish" data-id="${o.id}" aria-pressed="${WISH.has(String(o.id))}"
          type="button">${WISH.has(String(o.id))?'已收藏':'收藏'}</button>
      </div>
      <div class="sub-list hidden" id="ppd-${o.id}" style="margin-top:8px">
        ${kv('類別',o.category)}${kv('使用條件',o.conditions)}${kv('會員取得',o.membership)}
        ${kv('提前天數',o.advance_days==null?'未明訂':o.advance_days+' 天')}
        ${kv('適用地區',(o.regions||[]).join('、')||'未確認')}
        ${kv('檔期迄日',o.valid_until||'未填')}
        ${kv('資料來源',(o.sources||[]).map(s=>s.url).join('、')||'未填')}
      </div>
    </div>`).join('')
    : '<div style="color:var(--ink-3);font-size:.86rem">目前沒有待審投稿。</div>';
  $$('.pp-wish').forEach(b=>b.onclick=async()=>{
    await toggleWish(b.dataset.id,b);
    b.textContent=b.getAttribute('aria-pressed')==='true'?'已收藏':'收藏';
  });
  $$('.pp-detail').forEach(b=>b.onclick=()=>{
    const open=b.getAttribute('aria-expanded')!=='true';
    b.setAttribute('aria-expanded',String(open)); b.textContent=open?'收合':'細節';
    $('#ppd-'+b.dataset.id).classList.toggle('hidden',!open);
  });
}

/* ---- 修改建議公開預覽：唯讀，讓大家先看到已上架的優惠可能會被改成什麼樣子，
   審核跟套用一樣只有管理員能做（走 review_offer_edit RPC）。跟上面「大家最近
   投稿了什麼」是同一個精神，只是這個是「改」不是「新增」。 ---- */
async function loadPendingEditsPreview(pre){
  const panel=$('#pendEditsPreviewPanel'), box=$('#pendEditsPreview'), cnt=$('#pendEditsPrevCount');
  if(!LIVE||!me){ panel.classList.add('hidden'); return; }
  panel.classList.remove('hidden');
  const {data,error} = pre ? {data:pre, error:null}
    : await sb.from('offer_edits_pending_preview').select('*')
      .order('created_at',{ascending:false}).limit(30);
  if(error){
    box.innerHTML=`<div class="note alert">${esc(pubErrText(error,'讀取失敗：',undefined,PUB_NOT_READY))}</div>`;
    cnt.classList.add('hidden'); return;
  }
  const list=data||[];
  cnt.textContent=list.length; cnt.classList.toggle('hidden',!list.length);
  box.innerHTML = list.length ? list.map(e=>{
    const rows=editDiffRowsHtml(e);
    return `<div class="rej-row" style="border-top:1px solid var(--line);padding:10px 0">
      <div class="chead"><h3 style="font-size:.95rem">${esc(e.brand)}</h3></div>
      <div class="meta"><span>提議者：${esc(e.proposed_by_name||'匿名')}</span>
        <span>${esc(fmtD(e.created_at))}</span></div>
      ${e.reason?`<p class="offer" style="margin-top:6px;font-size:.82rem">原因：${esc(e.reason)}</p>`:''}
      ${rows||'<div class="hint" style="margin-top:6px">（沒有偵測到欄位差異）</div>'}
    </div>`;
  }).join('') : '<div style="color:var(--ink-3);font-size:.86rem">目前沒有待審的修改建議。</div>';
}

/* ---- 大家都在用什麼 ---- */
let POP_ROWS=[], POP_HAS_PREV=false;
// 「最近使用最多次」：期間由使用者選（7／30／90／180 天）。成功、部分成功、失敗
// 都算一次「有人去用」，但另外標出其中幾次是成功的，跟上面「名次」那張表一致。
/* 「最近使用最多次」：每一筆優惠在近 N 天被回報幾次。
   以前是從前端撈回來的原始回報自己分組，但那包資料被 PostgREST 的 1000 筆上限
   砍掉一半（而且砍掉的是哪一半還不固定），算出來的名次當然不對。改成切換天數時
   跟資料庫要一份算好的（v82 的 site_offer_usage），一筆優惠一列、量很小。
   同一個天數只查一次，切來切去不會一直打。 */
let POP_USAGE_CACHE=new Map();
async function ensurePopUsage(days){
  if(POP_USAGE_CACHE.has(days)) return POP_USAGE_CACHE.get(days);
  const rows=await fetchOfferUsage(days);
  POP_USAGE_CACHE.set(days, rows);
  return rows;
}
function popRecentRows(days){
  const m=new Map();
  (POP_USAGE_CACHE.get(days)||[]).forEach(r=>{
    if(!r.offer_id) return;
    m.set(String(r.offer_id), {offer_id:r.offer_id, report_count:r.report_count||0,
      success_count:r.success_count||0, saved_total:r.saved_total||0});
  });
  return [...m.values()]
    .map(e=>{
      const o=OFFERS.find(x=>String(x.id)===String(e.offer_id));
      return {...e, brand:o?.brand||'（已下架的優惠）', timing:o?.timing||''};
    })
    .sort((a,b)=>b.report_count-a.report_count || b.saved_total-a.saved_total)
    .slice(0,50)
    .map((r,i)=>({...r, rank:i+1}));
}
/* ---- 月份切換（嵐：「大家都在用什麼跟最多人收藏，可以看到每個月份的人數，
   現在都是混在一起」）----
   「全部時間」混在一起的話，去年很紅、今年沒人用的優惠會永遠卡在前面。
   另外「次數」跟「人數」是兩件事：同一個人在同一家店回報三次是 3 次、1 個人，
   嵐要的是人數，所以月份模式下多一欄「人數」。 ---- */
function monthOptionsHtml(){
  const now=new Date();
  let out='<option value="">全部時間</option>';
  for(let i=0;i<12;i++){
    const d=new Date(now.getFullYear(), now.getMonth()-i, 1);
    const ym=ISO(d).slice(0,7);
    out+=`<option value="${ym}">${ym.replace('-',' 年 ')} 月${i===0?'（本月）':''}</option>`;
  }
  return out;
}
function fillMonthSelects(){
  ['#popMonth','#wishMonth'].forEach(sel=>{
    const el=$(sel);
    if(el && !el.children.length) el.innerHTML=monthOptionsHtml();
  });
}
fillMonthSelects();
let POP_MONTH_ROWS=null, WISH_MONTH_ROWS=null;
async function loadPopMonth(){
  const ym=$('#popMonth')?.value||'';
  if(!ym || !LIVE){ POP_MONTH_ROWS=null; renderPopBody(); return; }
  const {data,error}=await sb.rpc('offer_usage_by_month',{p_ym:ym});
  POP_MONTH_ROWS = error ? {err:error.message} : (data||[]);
  renderPopBody();
}
async function loadWishMonth(){
  const ym=$('#wishMonth')?.value||'';
  if(!ym || !LIVE){ WISH_MONTH_ROWS=null; renderMostWished(); return; }
  const {data,error}=await sb.rpc('offer_wish_by_month',{p_ym:ym});
  WISH_MONTH_ROWS = error ? {err:error.message} : (data||[]);
  renderMostWished();
}
$('#popMonth').onchange=loadPopMonth;
$('#wishMonth').onchange=loadWishMonth;
// 月份模式的列：接上品牌名稱，排序照「人數」
function monthRows(rows, countKey){
  return (Array.isArray(rows)?rows:[])
    .map(r=>{
      const o=OFFERS.find(x=>String(x.id)===String(r.offer_id));
      return {...r, brand:o?.brand||'（已下架的優惠）', timing:o?.timing||'', value_twd:o?.valueTwd};
    })
    .sort((a,b)=>(b[countKey]||0)-(a[countKey]||0) || (b.report_count||0)-(a.report_count||0))
    .slice(0,50)
    .map((r,i)=>({...r, rank:i+1}));
}
function monthErrHtml(rows){
  if(!rows || !rows.err) return '';
  return `<div class="note alert">${esc(pubErrText(rows.err,'這個月份的資料讀取失敗：',/function|does not exist/i,PUB_NOT_READY))}</div>`;
}
async function refreshPopRecent(){
  const days=Number($('#popRange')?.value||30);
  if($('#popSortBy')?.value==='recent' && LIVE && !POP_USAGE_CACHE.has(days)){
    await ensurePopUsage(days);
  }
  renderPopBody();
}
function renderPopBody(){
  const mode=$('#popSortBy')?.value||'rank';
  const climb=mode==='climb', recent=mode==='recent';
  $('#popRangeWrap')?.classList.toggle('hidden', !recent);
  const ym=$('#popMonth')?.value||'';
  // 月份模式跟「最近 N 天」「進步最多」是兩套比法，同時開會互相打架，所以選了月份
  // 就把那兩個收起來（月份選回「全部時間」就恢復）
  const monthMode=!!ym && !climb && !recent;
  $('#popMonthWrap')?.classList.toggle('hidden', climb||recent);
  const days=Number($('#popRange')?.value||30);
  const err=monthErrHtml(POP_MONTH_ROWS);
  const rows=monthMode ? monthRows(POP_MONTH_ROWS,'user_count')
    : climb ? rankClimbRows(POP_ROWS) : recent ? popRecentRows(days) : POP_ROWS;
  const entries=rows.map(r=>`<tr class="lb-click" data-oid="${r.offer_id}"><td class="rk ${r.rank<=3?'top':''}">${r.rank}${(POP_HAS_PREV&&!recent&&!monthMode)?`<br>${rankDeltaHtml(true,r.prevRank,r.rank)}`:''}</td>
      <td>${esc(r.brand)}<span style="color:var(--ink-3);font-size:.78rem">　${esc(r.timing||'')}</span></td>
      ${monthMode?`<td class="lb-primary">${r.user_count} 人</td>`:''}
      <td>${r.success_count}／${r.report_count}</td>
      <td class="amt">${nt(r.saved_total)}</td></tr>`);
  renderCollapsibleTable($('#popBody'),
    `<th class="rk">#</th><th>品牌</th>${monthMode?'<th>人數</th>':''}<th>成功／回報</th><th class="amt">已省下</th>`,
    entries, 5, 'pop-more-rows',
    err || (climb ? climbEmptyMsg(POP_HAS_PREV)
      : recent ? `<div style="color:var(--ink-3);font-size:.86rem">近 ${days} 天還沒有人回報使用。</div>`
      : monthMode ? `<div style="color:var(--ink-3);font-size:.86rem">${esc(ym)} 這個月還沒有人回報使用。</div>`
      : '<div style="color:var(--ink-3);font-size:.86rem">還沒有回報資料。</div>'));
  const note=$('#popBody')?.closest('.panel')?.querySelector('.sub');
  if(note) note.textContent = recent
    ? `近 ${days} 天被回報最多次的優惠——最近大家真的在用的。`
    : monthMode
    ? `${ym} 這個月有幾個人用過——同一個人用好幾次只算一個人。`
    : '被回報最多次的優惠。';
  wireShowMore($('#popBody'));
  $$('#popBody .lb-click').forEach(row=>row.onclick=()=>openDetail(row.dataset.oid));
}
$('#popSortBy').onchange=refreshPopRecent;
$('#popRange').onchange=refreshPopRecent;

/* ---- 最多人收藏 ---- */
let WISH_ROWS=[], WISH_HAS_PREV=false;
function renderMostWished(rows, hasPrev){
  if(rows){ WISH_ROWS=rows.map((r,i)=>({...r, rank:i+1})); WISH_HAS_PREV=!!hasPrev; }
  hasPrev=WISH_HAS_PREV;
  const climb=$('#wishSortBy')?.value==='climb';
  const ym=$('#wishMonth')?.value||'';
  const monthMode=!!ym && !climb;
  $('#wishMonthWrap')?.classList.toggle('hidden', climb);
  const err=monthErrHtml(WISH_MONTH_ROWS);
  const list=monthMode ? monthRows(WISH_MONTH_ROWS,'wish_count')
    : climb ? rankClimbRows(WISH_ROWS) : WISH_ROWS;
  const entries=list.map(r=>{
    const rank=r.rank, i=rank-1;
    return `<tr class="lb-click" data-oid="${r.offer_id}"><td class="rk ${i<3?'top':''}">${rank}${(hasPrev&&!monthMode)?`<br>${rankDeltaHtml(true,r.prevRank,rank)}`:''}</td>
      <td>${esc(r.brand)}<span style="color:var(--ink-3);font-size:.78rem">　${esc(r.timing||'')}</span></td>
      <td${monthMode?' class="lb-primary"':''}>${r.wish_count}${monthMode?' 人':''}</td><td class="amt">${nt(r.value_twd)}</td></tr>`;
  });
  renderCollapsibleTable($('#wishBody'),
    `<th class="rk">#</th><th>品牌</th><th>${monthMode?'收藏人數':'收藏'}</th><th class="amt">可省</th>`,
    entries, 5, 'wish-more-rows',
    err || (climb ? climbEmptyMsg(hasPrev)
      : monthMode ? `<div style="color:var(--ink-3);font-size:.86rem">${esc(ym)} 這個月還沒有人收藏。</div>`
      : '<div style="color:var(--ink-3);font-size:.86rem">還沒有人收藏，去「優惠」分頁點卡片右上角的書籤圖示。</div>'));
  const wnote=$('#wishBody')?.closest('.panel')?.querySelector('.sub');
  if(wnote) wnote.textContent = monthMode
    ? `${ym} 這個月有幾個人把它加進待辦清單。`
    : '被加進待辦清單最多次的優惠——大家想用但還沒用的。';
  wireShowMore($('#wishBody'));
  $$('#wishBody .lb-click').forEach(row=>row.onclick=()=>openDetail(row.dataset.oid));
}
$('#wishSortBy').onchange=()=>renderMostWished();

/* ---- 鼓勵評分 ----
   celine：「用過的人最推薦，多一個鼓勵給評分的通知，然後這塊排行榜也要有」。

   為什麼需要：站上一直有評分，但只有「回報完當下」那一次會被問到。錯過那一次
   就再也沒有人提，所以整站 66 筆有評分的優惠，最多的一筆也只有 8 個人評過——
   「最推薦」這塊榜單撐不起來。兩個入口補這個缺口：
     1. 榜單自己底下一條邀請（這一塊排行榜也要有）
     2. 隔一陣子跳一次的小卡片（通知）
   只找「成功用過、而且還沒給過星等」的，不會去煩已經評過的人。 */
function unratedUsed(){
  const seen=new Set(), out=[];
  MY_REPORTS.forEach(r=>{
    const id=String(r.offer_id||'');
    if(!id || r.result!=='success') return;
    if(MY_RATED.has(id) || seen.has(id)) return;
    seen.add(id);
    out.push({id, brand:r.offers?.brand||'', used_on:r.used_on||''});
  });
  return out;
}
/* ---- 一次給星等 ----
   celine：「目前都是需要按很多按鈕才能分別評分，能一次評所有店家嗎」。

   原本給一家店星等要走五個動作：找到那筆 → 點開詳情 → 捲到評分 → 點星星 →
   關掉，再從頭找下一家。這張清單把「用過但還沒評」的全部攤開，一家一列，
   點一下就存，不用離開視窗——所有店家在同一個地方評完。

   沒有做「全部一鍵給 5 星」：這份資料就是「用過的人最推薦」那塊榜單的全部
   依據，一鍵全 5 星等於把它變成一份沒有鑑別度的名單，榜就不用看了。
   一家一下已經是「不用在頁面之間跳來跳去」了。

   存的方式跟詳情視窗那顆星星完全一樣（upsert offer_ratings），所以兩邊可以
   混著用，不會打架。 */
function rateRowHtml(o){
  return `<div class="rate-row" data-id="${esc(String(o.id))}">
    <div class="rate-row-who"><b>${esc(o.brand||'（已下架）')}</b>
      <span class="lbl">${esc(o.used_on||'')} 用過</span></div>
    <div class="stars">${[1,2,3,4,5].map(n=>`<button type="button" class="star-btn" data-s="${n}"
      aria-label="給「${esc(o.brand||'這家')}」${n} 星">★</button>`).join('')}</div>
  </div>`;
}
/* 評完的那一列就地換成「✓ 已給 N 星」，不整張重畫——重畫會讓還沒評的那幾列
   往上跳，手指剛好停在那裡就會誤點到別家。 */
function markRateRowDone(row, score){
  row.classList.add('done');
  row.querySelector('.stars')?.remove();
  row.querySelector('.rate-row-done')?.remove();
  const done=document.createElement('div');
  done.className='rate-row-done';
  done.innerHTML=`<span>✓ 已給 ${score} 星</span>
    <button type="button" class="btn sm rate-row-undo">改</button>`;
  row.appendChild(done);
  done.querySelector('.rate-row-undo').onclick=()=>{
    row.classList.remove('done');
    done.remove();
    const stars=document.createElement('div');
    stars.className='stars';
    stars.innerHTML=[1,2,3,4,5].map(n=>`<button type="button" class="star-btn${n<=score?' on':''}"
      data-s="${n}" aria-label="改成 ${n} 星">★</button>`).join('');
    row.appendChild(stars);
    wireRateRow(row);
  };
}
function wireRateRow(row){
  row.querySelectorAll('.star-btn').forEach(b=>b.onclick=async()=>{
    const id=row.dataset.id, score=Number(b.dataset.s);
    row.querySelectorAll('.star-btn').forEach(x=>{ x.disabled=true; x.classList.toggle('on', Number(x.dataset.s)<=score); });
    row.querySelector('.rate-row-err')?.remove();
    const {error}=await sb.from('offer_ratings')
      .upsert({offer_id:Number(id), user_id:me.id, score},{onConflict:'offer_id,user_id'});
    if(error){
      row.querySelectorAll('.star-btn').forEach(x=>{ x.disabled=false; x.classList.remove('on'); });
      const p=document.createElement('p');
      p.className='rate-row-err';
      p.textContent='存不起來：'+zhErr(error)+'（再點一次試試）';
      row.appendChild(p);
      return;
    }
    MY_RATED.add(String(id));
    RATE_ALL_DIRTY=true;
    markRateRowDone(row, score);
    renderRatedCta(); renderMyReports();
    updateRateAllSub();
    logEvent('rate_submit', {from:'rate_all', score});
  });
}
function updateRateAllSub(){
  const left=unratedUsed().length;
  const sub=$('#rateAllSub');
  if(!sub) return;
  sub.textContent = left
    ? `用過的店都在這裡，一家點一下星星就好。還有 ${left} 家。`
    : '都評完了，謝謝 🙌';
}
let RATE_ALL_DIRTY=false;
function renderRateAllList(){
  const box=$('#rateAllList');
  if(!box) return;
  const list=unratedUsed();
  box.innerHTML=list.length ? list.map(rateRowHtml).join('')
    : '<div class="rate-all-done">用過的店都給過星等了。</div>';
  box.querySelectorAll('.rate-row').forEach(wireRateRow);
  updateRateAllSub();
}
function openRateAll(from){
  if(!me || !LIVE) return;
  RATE_ALL_DIRTY=false;
  renderRateAllList();
  $('#dlgRateAll').showModal();
  pushDlgHistory();
  logEvent('rate_all_open', {from, pending:unratedUsed().length});
}
/* 關起來才去同步那些比較重的東西（優惠卡片上的平均分、榜單）——
   每評一家就重抓一次，評五家就是五次。 */
$('#dlgRateAll').addEventListener('close', async()=>{
  consumeDlgHistory();
  if(!RATE_ALL_DIRTY) return;
  RATE_ALL_DIRTY=false;
  await loadOffers(true);
  render(); renderTopRated(); renderRatedCta();
});

/* 「我的使用回報」每一列右邊的星等：評過的直接看得到自己給了幾顆，
   還沒評的就是一顆「給星等」的入口（celine：「多幾種好評分的方式」）。
   這一列本身是可以點的（點了開編輯回報），所以星等那一塊要攔住事件。
   只有「成功」的回報才問——沒用成的沒什麼好評。 */
let MY_REPORT_LABELS=null;
/* v165：每一家（同一筆優惠的回報加起來）——「我在這家店花了多少跟省多少」。
   花費只加有填的；有幾次沒填就寫出來，不要讓人以為那幾次是 0 元。 */
function myShopRows(){
  const m=new Map();
  MY_REPORTS.forEach(r=>{
    const k=String(r.offer_id||'');
    if(!m.has(k)) m.set(k,{offer_id:r.offer_id, brand:r.offers?.brand||'（已下架）', n:0, saved:0, spent:0, filled:0, last:''});
    const x=m.get(k);
    x.n++; x.saved+=Number(r.saved_twd||0);
    if(r.spent_twd!=null && r.spent_twd!==''){ x.spent+=Number(r.spent_twd); x.filled++; }
    if(String(r.used_on||'')>x.last) x.last=String(r.used_on||'');
  });
  return [...m.values()].sort((a,b)=>b.saved-a.saved || b.n-a.n);
}
const moneyLine=(spent, filled, n, saved)=>
  `<span class="mr-spent">花 ${filled?nt(spent):'—'}${filled&&filled<n?`<small>（${n-filled} 次沒填）</small>`:''}</span>`
  +`<span class="mr-saved">省 ${nt(saved)}</span>`;
let MY_REP_VIEW='shop';
try{ if(localStorage.getItem('sxr_my_rep_view')==='each') MY_REP_VIEW='each'; }catch{}
function renderMyShopTotals(){
  const box=$('#myShopTotals'); if(!box) return;
  $('#myRepWrap')?.classList.toggle('hidden', !MY_REPORTS.length);
  $$('#myRepWrap [data-rv]').forEach(b=>{
    const on=b.dataset.rv===MY_REP_VIEW;
    b.classList.toggle('on', on); b.setAttribute('aria-selected', on?'true':'false');
  });
  box.classList.toggle('hidden', MY_REP_VIEW!=='shop');
  $('#myReports')?.classList.toggle('hidden', MY_REP_VIEW!=='each');
  const rows=myShopRows();
  const tot=rows.reduce((a,x)=>({n:a.n+x.n, saved:a.saved+x.saved, spent:a.spent+x.spent, filled:a.filled+x.filled}),
    {n:0,saved:0,spent:0,filled:0});
  /* v197 celine：「花跟省那裡點進去應該是要直接連到使用回報，而且表格不夠對齊，表格也要看到幾顆星」。
     改成跟「每一次」同一種表：店家／次／花／省／評分，數字欄靠右對齊。
     點那一列 → 打開這家最近一次的使用回報（星等在裡面）；點店名 → 那筆優惠的詳情。
     「花」只算有填的那幾次，沒填的次數寫在表格下面，不塞進格子裡（塞進去就對不齊了）。 */
  const unfilled=tot.n-tot.filled;
  box.innerHTML = rows.length ? `<table class="rl-table rl-shop">
    <thead><tr><th scope="col">店家</th><th scope="col" class="num">次</th>
      <th scope="col" class="num">花</th><th scope="col" class="num">省</th><th scope="col" class="num">評分</th></tr></thead>
    <tbody>${rows.map(x=>`<tr class="rep-click rl-row" data-oid="${esc(String(x.offer_id||''))}" role="button" tabindex="0"
      title="點一下：打開這家最近一次的使用回報">
      <td class="rl-brand">${x.offer_id?`<button type="button" class="rl-brand-link" data-oid="${esc(String(x.offer_id))}"
        title="看這筆優惠的詳情">${esc(x.brand)}</button>`:esc(x.brand)}</td>
      <td class="num rl-n">${x.n}</td>
      <td class="num rl-spent">${x.filled?nt(x.spent):'—'}</td>
      <td class="num rl-saved">${nt(x.saved)}</td>
      <td class="num">${starCell(x.offer_id)}</td></tr>`).join('')}</tbody>
    <tfoot><tr class="rl-total"><th scope="row">合計 ${rows.length} 家</th><td class="num rl-n">${tot.n}</td>
      <td class="num rl-spent">${tot.filled?nt(tot.spent):'—'}</td><td class="num rl-saved">${nt(tot.saved)}</td><td></td></tr></tfoot>
    </table>${unfilled>0?`<p class="rl-note">「花」只算有填的那幾次，另外 ${unfilled} 次沒填。</p>`:''}` : '';
  box.querySelectorAll('tr.rep-click').forEach(row=>{
    const open=()=>{
      // MY_REPORTS 照使用日期由新到舊，第一筆就是這家最近一次
      const r=MY_REPORTS.find(x=>String(x.offer_id||'')===row.dataset.oid);
      if(r) openReport(r.offer_id, r);
    };
    row.onclick=open;
    row.onkeydown=e=>{ if(e.target===row && (e.key==='Enter'||e.key===' ')){ e.preventDefault(); open(); } };
  });
  box.querySelectorAll('.rl-brand-link').forEach(b=>b.onclick=e=>{ e.stopPropagation(); openDetail(b.dataset.oid); });
}
/* 表格裡的「評分」：自己給過幾顆星。還沒給的寫「—」，點那一列打開回報表單就能給。 */
function starCell(offerId){
  const sc=MY_SCORES.get(String(offerId||''));
  return sc ? `<span class="rl-star" title="你給了 ${sc} 顆星">★${sc}</span>` : '<span class="rl-nostar" title="還沒給星等">—</span>';
}
$$('#myRepWrap [data-rv]').forEach(b=>b.onclick=()=>{
  MY_REP_VIEW=b.dataset.rv;
  try{ localStorage.setItem('sxr_my_rep_view', MY_REP_VIEW); }catch{}
  renderMyShopTotals();
});
function renderMyReports(R){
  if(R) MY_REPORT_LABELS=R;
  const L=MY_REPORT_LABELS;
  const box=$('#myReports');
  renderMyShopTotals();
  if(!box || !L) return;
  /* v196 celine 轉來的許願：「每一次」只顯示日期、店家、花多少、省多少——點那一列就能給星等跟編輯
     （回報表單裡就有星等），所以「☆ 給星等」「★ 已評」「編輯 ›」都拿掉。
     成功不寫「成功」兩個字，直接寫花多少、省多少；失敗不會省到錢，只寫「失敗」。
     一筆一行，日期對齊、店名太長就省略，看起來是一整張整齊的表。 */
  const thisYear=String(new Date().getFullYear());
  const shortDate=d=>{ const m=String(d||'').match(/^(\d{4})-(\d{2})-(\d{2})/);
    if(!m) return String(d||'');
    return (m[1]===thisYear?'':m[1]+'/')+Number(m[2])+'/'+Number(m[3]); };
  /* v197 celine：「花 $2,443 省 $1,080 應該是個表格，格子本身不用寫到花，它是欄位標題」。
     改成真的 <table>：表頭「日期／店家／花／省」，格子裡只放數字。
     失敗的那一列「花」「省」兩格合成一格寫「失敗」；部分成功在「省」那格前面加小字「部分」。 */
  const money=v=>v==null||v===''?'—':nt(Number(v));
  box.innerHTML = MY_REPORTS.length ? `<table class="rl-table">
    <thead><tr><th scope="col">日期</th><th scope="col">店家</th>
      <th scope="col" class="num">花</th><th scope="col" class="num">省</th><th scope="col" class="num">評分</th></tr></thead>
    <tbody>${MY_REPORTS.map(r=>`<tr class="rep-click rl-row" data-id="${r.id}" role="button" tabindex="0"
      title="點一下：給星等、改這筆回報">
      <td class="rl-date">${esc(shortDate(r.used_on))}</td>
      <td class="rl-brand">${esc(r.offers?.brand||'（已下架）')}</td>
      ${r.result==='failed'
        ? `<td class="num rl-fail ${L.failed[1]}" colspan="2">${L.failed[0]}</td>`
        : `<td class="num rl-spent">${money(r.spent_twd)}</td>
           <td class="num rl-saved">${r.result==='partial'?`<small>${L.partial[0]}</small>`:''}${nt(Number(r.saved_twd||0))}</td>`}
      <td class="num">${starCell(r.offer_id)}</td>
    </tr>`).join('')}</tbody></table>`
    : '<div style="color:var(--ink-3);font-size:.86rem">還沒有回報紀錄。</div>';
  box.querySelectorAll('.rep-click').forEach(row=>{
    const open=()=>{
      const r=MY_REPORTS.find(x=>String(x.id)===row.dataset.id);
      if(r) openReport(r.offer_id, r);
    };
    row.onclick=open;
    row.onkeydown=e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); open(); } };
  });
}

/* 榜單底下那條邀請。沒登入、或已經全部評完，就不要硬放一條用不到的提示。 */
function renderRatedCta(){
  const box=$('#ratedCta');
  if(!box) return;
  const list=me ? unratedUsed() : [];
  box.classList.toggle('hidden', !list.length);
  if(!list.length) return;
  const first=list[0];
  box.innerHTML=`<span>你用過 <b>${list.length}</b> 家還沒給星等${
    list.length===1&&first.brand?`（${esc(first.brand)}）`:''}。</span>
    <button type="button" class="btn sm primary" id="btnRatedCtaGo">去評分</button>`;
  box.querySelector('#btnRatedCtaGo').onclick=()=>{
    logEvent('rate_cta', {from:'board', pending:list.length});
    // 一家的時候直接開那筆的詳情（順便看得到別人的評價跟留言）；
    // 好幾家就開那張可以一次評完的清單。
    if(list.length===1) openDetail(first.id, null, true);
    else openRateAll('board');
  };
}
/* 小卡片。規矩跟問卷那張一樣：一次只跳一張、按「之後再說」就安靜一陣子、
   同一次造訪不重複跳。 */
const RATE_SNOOZE_DAYS=14;
let RATE_NUDGE_SHOWN=false;
function rateNudgeAllowed(){
  if(!LIVE || RATE_NUDGE_SHOWN || !me) return false;
  if(maintActive()) return false;      // v168：資料庫停了，評分存不進去
  try{
    if(Number(localStorage.getItem('sxr_rate_snooze_until')||0) > Date.now()) return false;
  }catch{ return false; }
  return !!unratedUsed().length;
}
function maybeShowRateNudge(){
  if(!rateNudgeAllowed()) return false;
  // 同一個位置不疊兩張卡片，別人先跳的話這次讓位
  if(['#updatesNudge','#surveyNudge','#geoNudge'].some(k=>!$(k)?.classList.contains('hidden'))) return false;
  if(!$('#bdayCheer')?.classList.contains('hidden')) return false;
  const list=unratedUsed();
  RATE_NUDGE_SHOWN=true;
  $('#rateNudgeText').textContent = list.length>1
    ? `你用過 ${list.length} 家還沒給星等。`
    : `${list[0].brand||'你用過的那家'}好不好用？點一下星星就好。`;
  $('#rateNudge').classList.remove('hidden');
  logEvent('rate_nudge', {action:'show', pending:list.length});
  return true;
}
const ONELINE_MIN=5;
const oneLineKey=()=>'sxr_oneline_'+(me?.id||'');
function maybeShowOneLine(){
  if(!me || !LIVE) return false;
  if(maintActive()) return false;      // v168：資料庫停了，送不出去
  const n=MY_REPORTS.filter(x=>x.result!=='failed').length;
  if(n<ONELINE_MIN) return false;
  let st=null; try{ st=JSON.parse(localStorage.getItem(oneLineKey())||'null'); }catch{}
  if(st?.done || (st?.until && Date.now()<st.until)) return false;
  if(['#updatesNudge','#surveyNudge','#geoNudge','#rateNudge'].some(k=>!$(k)?.classList.contains('hidden'))) return false;
  if(!$('#bdayCheer')?.classList.contains('hidden')) return false;
  if(document.querySelector('dialog[open]')) return false;
  $('#oneLineTitle').textContent=`你已經用壽星日領了 ${n} 次優惠 🎉`;
  $('#oneLineErr').classList.add('hidden');
  $('#oneLineNudge').classList.remove('hidden');
  logEvent('oneline_nudge',{action:'show', n});
  return true;
}
function closeOneLine(action, state){
  try{ localStorage.setItem(oneLineKey(), JSON.stringify(state)); }catch{}
  $('#oneLineNudge').classList.add('hidden');
  logEvent('oneline_nudge',{action});
}
$('#btnOneLineLater').onclick=()=>closeOneLine('later',{until:Date.now()+30*864e5});
$('#btnOneLineClose').onclick=()=>closeOneLine('close',{until:Date.now()+30*864e5});
$('#btnOneLineSend').onclick=async()=>{
  const message=$('#oneLineMsg').value.trim();
  const err=$('#oneLineErr');
  if(!message){ err.textContent='寫一句就好～'; err.classList.remove('hidden'); return; }
  const btn=$('#btnOneLineSend'); btn.disabled=true;
  const row={user_id:me?.id||null, type:'praise', message, page:'oneline', ua:navigator.userAgent.slice(0,300)};
  let {error}=await sb.from('site_feedback').insert({...row, session_id:SESSION_ID});
  // 'praise' 要 v164 才認得：還沒跑就當「建議」送，前面標一下，不要讓人白寫
  if(error && /check constraint|violates|type/i.test(error.message||''))
    ({error}=await sb.from('site_feedback').insert({...row, type:'suggestion', message:'[一句回饋] '+message, session_id:SESSION_ID}));
  btn.disabled=false;
  if(error){ err.textContent=pubErrText(error,'沒送出去：'); err.classList.remove('hidden'); return; }
  closeOneLine('send',{done:true});
  showToast('收到了，謝謝你 🙏');
};
function snoozeRateNudge(action){
  try{ localStorage.setItem('sxr_rate_snooze_until', String(Date.now()+RATE_SNOOZE_DAYS*864e5)); }catch{}
  $('#rateNudge').classList.add('hidden');
  logEvent('rate_nudge', {action});
}
$('#btnRateNudgeLater').onclick=()=>snoozeRateNudge('later');
$('#btnRateNudgeClose').onclick=()=>snoozeRateNudge('close');
$('#btnRateNudgeGo').onclick=()=>{
  const list=unratedUsed();
  $('#rateNudge').classList.add('hidden');
  logEvent('rate_nudge', {action:'go', pending:list.length});
  if(list.length===1) openDetail(list[0].id, null, true);
  else if(list.length) openRateAll('nudge');
};

/* ---- 用過的人最推薦 ----
   直接比平均會讓「一個人給 5 星」跟「八個人給 5 星」並列，前者還常常排前面
   （同分時誰先被讀到誰就在上面）。所以用貝氏平均：先假設每筆優惠身上都有
   PRIOR 筆「整站平均分」的隱形評分，再把真實評分加進去平均。
     score = (PRIOR * 整站平均 + 分數總和) / (PRIOR + 評分人數)
   評的人少的時候分數會被拉回整站平均，評的人越多才越能離開它——
   畫面上仍然顯示真正的平均跟人數，排序用的分數不露出來（那是實作細節）。 */
/* RATED_MIN=2：只有一個人評過的不上榜。貝氏平均已經會把低票數往整站平均拉，
   但整站平均本身很高（4.9 上下），所以「一個人給 5 星」收斂完還是停在平均之上，
   會蓋過真的被很多人用過、分數稍低一點的店。把單票直接擋在門外最乾淨，
   也比較符合「推薦清單」該有的樣子——一個人說好不叫推薦。 */
const RATED_PRIOR=3, RATED_MIN=2;
function topRatedRows(offers){
  const rated=(offers||[]).filter(o=>o.ratingCount>=RATED_MIN && o.ratingAvg!=null);
  if(!rated.length) return [];
  const n=rated.reduce((a,o)=>a+o.ratingCount,0);
  const mean=rated.reduce((a,o)=>a+o.ratingAvg*o.ratingCount,0)/n;
  return rated.map(o=>({
      ...o,
      score:(RATED_PRIOR*mean + o.ratingAvg*o.ratingCount)/(RATED_PRIOR + o.ratingCount),
    }))
    .sort((a,b)=>b.score-a.score || b.ratingCount-a.ratingCount
      || a.brand.localeCompare(b.brand,'zh-Hant'));
}
function starBar(avg){
  const full=Math.round(avg);
  return `<span class="rate-stars" aria-hidden="true">${'★'.repeat(full)}${'☆'.repeat(5-full)}</span>`;
}
/* v206 celine：「這裡要可以直接看到是甚麼優惠」。品牌底下多一行優惠內容（換行併成一行，最多兩行顯示） */
function lbOfferLine(o){
  const t=String(o&&o.offer||'').replace(/\s*\n+\s*/g,'；').trim();
  return t?`<span class="lb-offer">${esc(t)}</span>`:'';
}
function renderTopRated(){
  const box=$('#ratedBody');
  if(!box) return;
  const rows=topRatedRows(OFFERS);
  const entries=rows.map((o,i)=>
    `<tr class="lb-click" data-oid="${esc(String(o.id))}">
      <td class="rk ${i<3?'top':''}">${i+1}</td>
      <td>${esc(o.brand)}<span style="color:var(--ink-3);font-size:.78rem">　${esc(o.timing||'')}</span>
        ${lbOfferLine(o)}</td>
      <td class="lb-primary">${starBar(o.ratingAvg)} ${o.ratingAvg}</td>
      <td class="amt">${o.ratingCount} 人<br>
        <span style="font-weight:600;color:var(--ink-3);font-size:.78rem">${o.reportCount} 次</span></td></tr>`);
  /* 兩個數字擠在同一欄，不是各佔一欄：手機上 375px 排得下五欄，但品牌那欄會被壓到
     61px，「31冰淇淋 Baskin-Robbins」就斷成三行（嵐之前抱怨過排行榜在手機上擠成
     一團）。併成兩行之後品牌欄拿回 100px 以上。 */
  renderCollapsibleTable(box,
    '<th class="rk">#</th><th>品牌</th><th>評分</th><th class="amt">評分人數<br>用過次數</th>',
    entries, 5, 'rated-more-rows',
    '<div style="color:var(--ink-3);font-size:.86rem">還沒有兩個人以上評過的優惠。用完回報之後，就可以順手給幾顆星。</div>');
  wireShowMore(box);
  $$('#ratedBody .lb-click').forEach(row=>row.onclick=()=>openDetail(row.dataset.oid));
  renderRatedCta();   // 排行榜可能比 loadMyStuff() 先畫完，兩邊都算一次才不會漏
}

/* ---- 排行榜上方的整站數據：全部從已載入的兩張表算，不用再多打 API ---- */
function renderBoardStats(lb, pop, allTimeSavedRows, usedRows, siteStatsRow, onlineNow, resultRows, wishConv){
  // 嵐：「大家累積省下」優惠頁跟站台數據兩邊數字不一樣——優惠頁用 site_stats（全部時間、所有回報），
  // 這裡原本用排行榜逐人加總（近一年、只算成功），「總回報次數」又只加了熱門前 50 家。
  // 改成兩邊都用同一份 site_stats；拿不到（舊站台）才退回原本的算法。
  const reports = siteStatsRow?.report_count!=null ? Number(siteStatsRow.report_count) : pop.reduce((a,r)=>a+(r.report_count||0),0);
  const popReports = pop.reduce((a,r)=>a+(r.report_count||0),0);
  const success = pop.reduce((a,r)=>a+(r.success_count||0),0);
  // 金額改用「排行榜（近一年、依人加總）」的總和，不要再用 popular_offers
  // 湊——那份只列了熱門前幾十家優惠，優惠一多就會低估，跟旁邊「洞察分析」
  // 算出來的金額對不起來。retro-compat：呼叫端沒傳這個參數時退回舊算法，
  // 至少不會直接壞掉。
  const saved   = siteStatsRow?.saved_total!=null ? Number(siteStatsRow.saved_total)
    : allTimeSavedRows ? allTimeSavedRows.reduce((a,r)=>a+(r.saved_total||0),0)
    : pop.reduce((a,r)=>a+(r.saved_total||0),0);
  // 用完整的 leaderboard view 算，不要用畫面上那份前 50 名（拿不到時才退回舊算法）
  const peopleRows = allTimeSavedRows || lb;
  const people  = peopleRows.length;
  // 「平均每人省下」原本是「排行榜加總 ÷ 排行榜人數」，但 leaderboard 這個 view
  // 裡面寫死了 limit 100——分子只有前 100 名、分母也永遠是 100，算出來比真實情況
  // 高好幾倍（實測：顯示約 $2,958，真正的平均是 295,837 ÷ 563 人 ＝ $525）。
  // site_stats 本來就有「全部回報的總金額」跟「回報過的人數」，直接用那兩個。
  const statPeople = Number(siteStatsRow?.user_count)||0;
  const statSaved  = Number(siteStatsRow?.saved_total)||0;
  // celine：站台數據的「上榜人數」改成「已上架店家」——網站上目前有幾個不同品牌的優惠
  const shopCount = new Set(OFFERS.map(o=>o.brand).filter(Boolean)).size;
  const avg     = (statPeople && statSaved) ? Math.round(statSaved/statPeople)
    : people?Math.round(peopleRows.reduce((a,r)=>a+(r.saved_total||0),0)/people):0;
  // 成功率：popular_offers 的回報數只算成功的，拿來除一定接近 100%。改用近半年「所有」回報
  // （成功／部分／失敗）算；沒有這份資料時才退回舊算法。
  // resultRows 現在是「每天一列」的彙總（v82）：uses 是全部回報、success_uses 是成功的
  const allUses = (resultRows||[]).reduce((a,r)=>a+(r.uses||0),0);
  const okUses  = (resultRows||[]).reduce((a,r)=>a+(r.success_uses||0),0);
  const rate    = allUses ? Math.round(100*okUses/allUses)
    : popReports?Math.round(100*success/popReports):null;
  const rateLabel = allUses ? '成功率（近半年）' : '整體成功率';
  const top     = pop.slice().sort((a,b)=>(b.report_count||0)-(a.report_count||0))[0];
  // 除了金額，也算「被用過的店家數」——跟金額比起來，這個數字比較能看出
  // 「大家實際試了多少不同的店」，不是只有少數幾家貴的優惠撐起總金額。
  // 這裡改成直接從 usage_reports 反查（近一年、成功回報），不要再用
  // popular_offers（熱門前 50 家）湊——優惠一多，實際被用過的店家數超過
  // 50 家的話，用 popular_offers 湊出來的數字就會低估、卡住不會再往上。
  // usedRows 現在是 v82 的「每筆優惠近一年的使用狀況」，一筆優惠一列
  const brandSet=new Set();
  (usedRows||pop).forEach(r=>{
    if(usedRows && !r.offer_id) return;
    if(usedRows && !(r.success_count||r.report_count)) return;
    if(!usedRows && !r.report_count) return;
    const o=OFFERS.find(x=>String(x.id)===String(r.offer_id));
    if(o?.brand) brandSet.add(o.brand);
  });
  // 即時在線人數／平台總瀏覽人次（schema_v55）：跟「有沒有回報資料」無關，
  // 站台一開始沒人回報過也看得到，所以拉到 !reports 的提早 return 之前，
  // 兩張卡片永遠都會畫出來。
  const liveStatsHtml=
    `<div><div class="v" id="boardOnlineNow">${onlineNow==null?'—':onlineNow}</div>
      <div class="k"><button type="button" class="num-refresh" id="btnBoardOnline"
        title="點一下重新算">即時在線人數 ↻</button></div></div>
    <div><div class="v">${nt2(siteStatsRow?.pageview_count)}</div><div class="k">平台總瀏覽人次</div></div>`;
  // 收藏之後真的去用的比例（v74 的 site_wish_conversion）。沒跑 v74 就整張卡不畫。
  const convRate = wishConv && wishConv.rate!=null ? Number(wishConv.rate) : null;
  const convHtml = convRate==null ? '' :
    `<div title="收藏過的『某個人＋某一筆優惠』裡，後來真的有成功回報使用的比例">
      <div class="v ${convRate>=40?'free':''}">${convRate}%</div>
      <div class="k">收藏後真的去用</div>
      <div class="k" style="color:var(--ink-3);font-size:.68rem">${nt2(wishConv.used)} / ${nt2(wishConv.wished)} 筆收藏</div>
    </div>`;
  if(!reports){
    $('#boardStats').innerHTML=liveStatsHtml
      +'<div style="color:var(--ink-3);font-size:.86rem;flex-basis:100%">還沒有任何回報資料，去「優惠」分頁按「我用過了」就會開始累積。</div>';
    return;
  }
  // 形式：一個最重要的數字（大家累積省下）放大當主角；成功率是比例 → 加一條量表；其他是數字卡
  $('#boardStats').innerHTML=`
    <div class="hero"><div class="v">${nt(saved)}</div><div class="k">大家累積省下</div></div>`+liveStatsHtml+`
    <div><div class="v">${reports}</div><div class="k">總回報次數</div></div>`+convHtml+`
    <div><div class="v ${rate>=70?'free':''}">${rate==null?'—':rate+'%'}</div><div class="k">${rateLabel}</div>
      ${rate==null?'':`<div class="vm-track"><span class="vm-fill" style="width:${rate}%"></span></div>`}</div>
    <div><div class="v">${shopCount}</div><div class="k">已上架店家</div></div>
    <div><div class="v">${brandSet.size}</div><div class="k">被使用過的店家數</div></div>
    <div><div class="v">${nt(avg)}</div><div class="k">平均每人省下</div>
      ${statPeople?`<div class="k" style="color:var(--ink-3);font-size:.68rem">${statPeople} 人回報過</div>`:''}</div>
    <div><div class="v" style="font-size:1.05rem">${esc(top?.brand||'—')}</div>
      <div class="k">最多人用（${top?.report_count||0} 次）</div></div>`;
  // 嵐：「可以分享的地方多一點」——整站的成績也能分享（推廣用，不需要登入）
  const siteBtn=$('#btnShareSiteStats');
  if(siteBtn){
    siteBtn.classList.remove('hidden');
    siteBtn.onclick=()=>shareStatsCard({
      emoji:'🎂', title:'大家在壽星日省下了',
      sub:shareSub('總累積'),
      lines:[{label:'大家累積省下', value:nt(saved)},
             {label:'已上架店家', value:`${shopCount} 家`},
             {label:'總回報次數', value:`${reports} 次`}],
      footer:'生日優惠一站查，去壽星日看看吧', filename:'壽星日站台數據'});
  }
}
// 「即時在線」不是真的 WebSocket 推播，是每隔一段時間重打一次公開版
// site_online_now() RPC。排行榜分頁不像管理員儀表板那樣有獨立生命週期
// 管理，這裡用同樣的「離開分頁/背景分頁就不打」邏輯，換一個獨立的計時器
// 跟管理員那邊的 startOnlineRefresh() 分開，兩邊互不影響。
let boardOnlineTimer=null;
/* 本來每 60 秒自動問一次（更早是 20 秒）。分頁開著沒關就一直打——掛一個下午
   就是幾百次請求，而且這個數字根本沒有人會盯著看它跳。
   改成「進來的時候算一次，想更新自己按」。Log Ingestion 是整站唯一一個
   「沒人在操作也會一直累積」的來源，拿掉它等於把那條線壓平。 */
function startBoardOnlineRefresh(){
  const b=$('#btnBoardOnline');
  if(!b || b.dataset.wired) return;
  b.dataset.wired='1';
  b.onclick=async()=>{
    if(!LIVE) return;
    b.disabled=true;
    const {data,error}=await sb.rpc('site_online_now');
    const el=$('#boardOnlineNow');
    if(!error && el) el.textContent=data??0;
    b.disabled=false;
  };
}
/* ===================== 圖表元件 =====================
   celine：「統計圖表形式都過於單一，希望每一份數據找到最適合的方式呈現」。
   原本幾乎每張圖都是同一種橫條。改成依資料要回答的問題選形式：
     大小比較 → vizBars（橫條）        時間／週期 → vizColumns（直條，照時間順序）
     佔比     → vizStack（100% 堆疊條） 有正負     → vizDiverging（分歧條）
     單一比例 → vizMeters（量表）      1–5 分平均 → vizDots（刻度上的點）
     同一批項目的兩個數字 → vizBars 的分組模式（喜歡 vs 常用）
   每張圖都有滑過看數字（data-tip），也都有「看數字」表格（vizCard 的 table）。
   類別色照固定順序給「那個項目」，不是照名次給——資料變動、排序改變時顏色不會跳。 */
const VIZ_CAT=['var(--viz-1)','var(--viz-2)','var(--viz-3)','var(--viz-4)','var(--viz-5)','var(--viz-6)'];
const VIZ_MUTED='var(--viz-muted)';
// 舊版選項專用的灰階（問卷題目改版前的答案）
const VIZ_OLD=['var(--viz-old-1)','var(--viz-old-2)','var(--viz-old-3)','var(--viz-old-4)'];
function vizPct(n,t){ return t?Math.round(n/t*100):0; }
function vizCard(title, body, opts={}){
  return `<div class="dash-chart viz"${opts.style?` style="${opts.style}"`:''}>
    ${title?`<b>${esc(title)}</b>`:''}
    ${opts.sub?`<div class="viz-sub">${esc(opts.sub)}</div>`:''}
    <div class="viz-body">${body}</div>
    ${opts.table?vizTable(opts.table.head, opts.table.rows):''}
  </div>`;
}
function vizTable(head, rows){
  return `<details class="viz-data"><summary>看數字</summary>
    <div class="viz-table-wrap"><table>
      <thead><tr>${head.map((h,i)=>`<th${i?' class="num"':''}>${esc(h)}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(r=>`<tr>${r.map((c,i)=>`<td${i?' class="num"':''}>${esc(String(c??''))}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div></details>`;
}
// 橫條：items [{label, value, text, tip, dot, color}]；groups 模式：values/texts 是陣列，series 給顏色與名稱
function vizBars(items, opts={}){
  const series=opts.series;
  const all=items.flatMap(it=>series?it.values:[it.value]);
  const max=Math.max(1,...all);
  const w=v=>v?Math.max(1.5,v/max*100):0;
  const legend=series&&series.length>1?`<div class="vleg" style="margin:0 0 10px">${series.map(s=>
    `<span><i style="background:${s.color}"></i>${esc(s.label)}</span>`).join('')}</div>`:'';
  return legend+`<div class="vbars" style="--lw:${opts.labelWidth||96}px">${items.map(it=>{
    const label=`<span class="vbar-label" title="${esc(it.label)}">${it.dot?`<i class="catdot" style="--c:${it.dot}"></i>`:''}${esc(it.label)}</span>`;
    if(series){
      return `<div class="vbar grp" data-tip="${esc(it.tip||`${it.label}｜`+series.map((s,k)=>`${s.label} ${it.texts[k]}`).join('｜'))}">
        ${label}
        <span class="vbar-track">${series.map((s,k)=>`<span class="vbar-fill" style="width:${w(it.values[k])}%;background:${s.color}"></span>`).join('')}</span>
        <span class="vbar-val">${series.map((s,k)=>`<span>${esc(it.texts[k])}</span>`).join('')}</span>
      </div>`;
    }
    return `<div class="vbar" data-tip="${esc(it.tip||`${it.label}：${it.text??it.value}`)}">
      ${label}
      <span class="vbar-track"><span class="vbar-fill" style="width:${w(it.value)}%${it.color?`;background:${it.color}`:''}"></span></span>
      <span class="vbar-val">${esc(String(it.text??it.value))}</span>
    </div>`;
  }).join('')}</div>`;
}
// 直條：items [{label, short, value, text, tip, emph, soft, showValue}]
function vizColumns(items, opts={}){
  const max=Math.max(1,...items.map(i=>i.value));
  const every=opts.labelEvery||1;
  const anyEmph=items.some(i=>i.emph);
  return `<div class="vcols" style="--h:${opts.height||100}px">
    <div class="vcols-plot">${items.map(it=>{
      const pct=it.value?Math.max(2,it.value/max*100):0;
      const cls=it.mute?' mute':it.soft?' soft':(anyEmph&&!it.emph?' mute':'');
      return `<div class="vcol" data-tip="${esc(it.tip||`${it.label}：${it.text??it.value}`)}">
        ${it.showValue?`<span class="vcol-val" style="bottom:${pct}%">${esc(String(it.text??it.value))}</span>`:''}
        <span class="vcol-fill${cls}" style="height:${pct}%"></span>
      </div>`;}).join('')}</div>
    <div class="vcols-x">${items.map((it,i)=>`<span>${(i%every===0||i===items.length-1)?esc(it.short??it.label):''}</span>`).join('')}</div>
  </div>`;
}
// 100% 堆疊條：parts [{label, value, color}]；超過 6 塊時，小的合併成「其他」
// opts.noMerge：選項是固定清單的題目（問卷）不能併——嵐：「多久來一次的『其他』是什麼？
// 問卷沒有其他的選項」。那個「其他」其實是題目改版前的舊選項被併在一起，看的人不可能猜到。
function vizStack(parts, opts={}){
  let ps=parts.filter(p=>p.value>0);
  if(!opts.keepOrder) ps=ps.slice().sort((a,b)=>b.value-a.value);
  if(ps.length>6 && !opts.noMerge){
    const keep=ps.slice(0,5), rest=ps.slice(5);
    ps=[...keep,{label:'其他',value:rest.reduce((a,p)=>a+p.value,0),color:VIZ_MUTED,
      tip:'其他：'+rest.map(p=>p.label).join('、')}];
  }
  const total=ps.reduce((a,p)=>a+p.value,0)||1;
  const unit=opts.unit||'';
  const txt=p=>`${vizPct(p.value,total)}%`;
  return `<div class="vstack">${ps.map(p=>`<span class="vstack-seg" style="flex:${p.value} 1 0;background:${p.color||VIZ_MUTED}"
      data-tip="${esc(p.tip||`${p.label}：${p.value}${unit}（${txt(p)}）`)}"></span>`).join('')}</div>
    <div class="vleg">${ps.map(p=>`<span data-tip="${esc(`${p.label}：${p.value}${unit}（${txt(p)}）`)}"><i style="background:${p.color||VIZ_MUTED}"></i>${esc(p.label)}
      <b>${txt(p)}</b>${unit?`<small>${p.value}${esc(unit)}</small>`:''}</span>`).join('')}</div>`;
}
// 分歧條：neg（左，負向）、mid（中立，跨在中線上）、pos（右，正向），都照「離中線由近到遠」的順序給
function vizDiverging(neg, mid, pos, opts={}){
  const sum=a=>a.reduce((x,p)=>x+p.value,0);
  const total=sum(neg)+(mid?mid.value:0)+sum(pos)||1;
  const half=(mid?mid.value:0)/2;
  const left=sum(neg)+half, right=sum(pos)+half;
  const span=Math.max(left,right)*2||1;
  const pctOf=v=>v/span*100;
  const unit=opts.unit||'';
  const segs=[];
  let x=50-pctOf(half);
  if(mid) segs.push({...mid, from:x, w:pctOf(mid.value)});
  let lx=50-pctOf(half);
  neg.forEach(p=>{ lx-=pctOf(p.value); segs.push({...p, from:lx, w:pctOf(p.value)}); });
  let rx=50+pctOf(half);
  pos.forEach(p=>{ segs.push({...p, from:rx, w:pctOf(p.value)}); rx+=pctOf(p.value); });
  const tip=p=>`${p.label}：${p.value}${unit}（${vizPct(p.value,total)}%）`;
  const order=[...neg.slice().reverse(), ...(mid?[mid]:[]), ...pos];
  return `<div class="vdiv">${segs.filter(p=>p.value>0).map(p=>`<span class="vdiv-seg" data-tip="${esc(tip(p))}"
      style="left:calc(${p.from}% + 1px);width:calc(${p.w}% - 2px);background:${p.color}"></span>`).join('')}
      <span class="vdiv-axis"></span></div>
    <div class="vdiv-ends"><span>← ${esc(opts.leftLabel||'')}</span><span>${esc(opts.rightLabel||'')} →</span></div>
    <div class="vleg">${order.map(p=>`<span data-tip="${esc(tip(p))}"><i style="background:${p.color}"></i>${esc(p.label)}
      <b>${vizPct(p.value,total)}%</b>${unit?`<small>${p.value}${esc(unit)}</small>`:''}</span>`).join('')}</div>`;
}
// 量表：items [{label, ratio(0–1 或 null), text}]
function vizMeters(items){
  return `<div class="vmeters">${items.map(it=>`<div class="vmeter" data-tip="${esc(`${it.label}：${it.text}`)}">
      <div class="vm-v">${esc(it.text)}</div><div class="vm-k">${esc(it.label)}</div>
      ${it.ratio==null?'':`<div class="vm-track"><span class="vm-fill" style="width:${Math.max(0,Math.min(1,it.ratio))*100}%"></span></div>`}
    </div>`).join('')}</div>`;
}
// 刻度上的點：items [{label, value}]，min–max 的平均分數
function vizDots(items, opts={}){
  const min=opts.min??1, max=opts.max??5;
  const pos=v=>(v-min)/(max-min)*100;
  const ticks=Array.from({length:max-min+1},(_,i)=>min+i);
  return `<div class="vdots" style="--lw:${opts.labelWidth||84}px">${items.map(it=>`
      <div class="vdot" data-tip="${esc(`${it.label}：平均 ${Number(it.value).toFixed(1)} / ${max}`)}">
        <span class="vdot-label">${esc(it.label)}</span>
        <span class="vdot-track">${ticks.map(t=>`<i class="vdot-tick" style="left:${pos(t)}%"></i>`).join('')}
          <i class="vdot-mark" style="left:${pos(Number(it.value))}%"></i></span>
        <span class="vdot-val">${Number(it.value).toFixed(1)} / ${max}</span>
      </div>`).join('')}
      <div class="vdot-scale"><span></span><span class="vdot-track">${ticks.map(t=>`<span class="n" style="left:${pos(t)}%">${t}</span>`).join('')}</span><span></span></div>
    </div>`;
}
// 滑過（或手指按住）任何一個標了 data-tip 的圖表元素，就在旁邊顯示數字
(()=>{
  const tip=document.createElement('div');
  tip.className='viz-tip hidden'; tip.setAttribute('role','tooltip');
  document.body.appendChild(tip);
  const hit=e=>e.target && e.target.closest ? e.target.closest('.viz [data-tip]') : null;
  const place=(el,x,y)=>{
    tip.textContent=el.dataset.tip; tip.classList.remove('hidden');
    const r=tip.getBoundingClientRect();
    let left=x+12, top=y-r.height-12;
    if(left+r.width>window.innerWidth-8) left=Math.max(8,x-r.width-12);
    if(top<8) top=y+16;
    tip.style.left=left+'px'; tip.style.top=top+'px';
  };
  document.addEventListener('pointermove',e=>{ const el=hit(e); if(el) place(el,e.clientX,e.clientY); else tip.classList.add('hidden'); },{passive:true});
  document.addEventListener('pointerdown',e=>{ const el=hit(e); if(el) place(el,e.clientX,e.clientY); else tip.classList.add('hidden'); },{passive:true});
  document.addEventListener('pointerleave',()=>tip.classList.add('hidden'));
  window.addEventListener('scroll',()=>tip.classList.add('hidden'),{passive:true});
})();

// 使用時段分布（公開版、管理員版共用同一個畫法）：24 根直條，尖峰用主色、其他灰色
function vizHours(hourRows, title){
  const byHour=new Map((hourRows||[]).map(r=>[Number(r.hour), Number(r.count)||0]));
  const items=Array.from({length:24},(_,h)=>({label:`${h}:00`, short:`${h}時`, value:byHour.get(h)||0}));
  const max=Math.max(0,...items.map(i=>i.value));
  const peak=max?items.findIndex(i=>i.value===max):-1;
  items.forEach((it,h)=>{
    it.text=`${it.value} 次`;
    it.tip=`${h}:00–${(h+1)%24}:00　${it.value} 次瀏覽`;
    if(h===peak){ it.emph=true; it.showValue=true; }
  });
  return vizCard(title, vizColumns(items,{height:110, labelEvery:6}), {
    sub: peak>=0?`尖峰時段：${peak}:00 前後，共 ${max} 次瀏覽`:'還沒有資料',
    table:{head:['時段','瀏覽次數'], rows:items.map(i=>[i.label, i.value])}
  });
}

// 小分頁：點哪一個就只顯示那一塊；記住上次看的是哪一個
function wireSubtabs(root=document){
  root.querySelectorAll('.subtabs').forEach(bar=>{
    if(bar.dataset.wired) return;
    const tabs=[...bar.querySelectorAll('.subtab')];
    // 自己管自己的那種（待辦清單的「我的／媽媽／全部」，按鈕是動態產生的）跳過
    if(!bar.dataset.group || !tabs.length) return;
    bar.dataset.wired='1';
    const key='sxr_subtab_'+bar.dataset.group;
    const show=id=>{
      tabs.forEach(t=>{
        const on=t.dataset.pane===id;
        t.setAttribute('aria-selected', String(on));
        document.getElementById(t.dataset.pane)?.classList.toggle('hidden', !on);
      });
      try{ localStorage.setItem(key,id); }catch{}
      // 「每月人數」要另外跟資料庫要（site_monthly_activity），切到才查——
      // 開排行榜就先查的話，大部分人根本不會點進來看，白白多一次查詢。
      if(id==='bsMonthly' && typeof refreshMonthlyActivity==='function') refreshMonthlyActivity();
    };
    tabs.forEach(t=>t.onclick=()=>show(t.dataset.pane));
    let saved=null; try{ saved=localStorage.getItem(key); }catch{}
    show(tabs.some(t=>t.dataset.pane===saved) ? saved : tabs[0].dataset.pane);
  });
}
wireSubtabs();

// 使用時段分布（schema_v55 公開版），跟管理員儀表板那張圖是同一個畫法，
// 獨立寫一份而不是共用函式——管理員那邊還有「近 N 天」篩選器等專屬邏輯，
// 硬共用反而要多繞一層參數，不如照抄畫法但保持兩邊各自獨立比較不會互相
// 牽連出 bug。
/* 近 30 天那一份是開排行榜時就一起拿到的（在邊緣快取那一包裡），所以預設
   不用多花任何請求；換成別的區間才去打一次 RPC，打過的記在 HOUR_CACHE 裡，
   來回切不會一直重打。 */
const HOUR_CACHE=new Map();
function hourRangeLabel(days){
  return days===365 ? '近一年' : `近 ${days} 天`;
}
function renderBoardHoursChart(hourRows){
  const box=$('#boardHoursChart');
  if(!box) return;
  if(hourRows) HOUR_CACHE.set(30, hourRows);
  const days=Number($('#hourDays')?.value||30);
  const rows=HOUR_CACHE.get(days);
  if(!rows){ box.innerHTML=''; return; }
  box.innerHTML=vizHours(rows, `${hourRangeLabel(days)}使用時段分布（台灣時間，依瀏覽次數）`);
}
async function loadBoardHours(){
  const box=$('#boardHoursChart');
  const days=Number($('#hourDays')?.value||30);
  if(HOUR_CACHE.has(days)){ renderBoardHoursChart(); return; }
  if(!LIVE||!sb){ renderBoardHoursChart(); return; }
  box.innerHTML='<div style="color:var(--ink-3);font-size:.86rem">載入中…</div>';
  const {data,error}=await sb.rpc('site_usage_hour_distribution',{p_days:days});
  if(error||!data){
    box.innerHTML=`<div class="note alert">讀取失敗：${esc((error?zhErr(error):'沒有資料'))}</div>`;
    return;
  }
  HOUR_CACHE.set(days, data);
  renderBoardHoursChart();
}
$('#hourDays').onchange=loadBoardHours;

// 各類別使用狀況：popular_offers 本身沒有 category 欄位，這裡拿已經
// 載入的 OFFERS（瀏覽分頁用的那份，本來就有 category）反查回去湊出來，
// 不用另外開一支 SQL view。找不到對應優惠（例如已下架）的就歸到「其他」。
// 長條寬度依「回報次數」排序/計算，不是金額——同一類別裡可能只是一家
// 貴的店把金額撐高，用次數比較看得出這個類別實際上被試了多少次；
// 同時額外算「不同店家數」，回答「這個類別裡有幾家店被用過」。
function renderCategoryBreakdown(pop){
  const box=$('#boardCatChart');
  if(!box) return;
  const map=new Map();
  pop.forEach(r=>{
    const o=OFFERS.find(x=>String(x.id)===String(r.offer_id));
    const cat=o?.category||'其他';
    const cur=map.get(cat)||{reports:0,saved:0,brands:new Set()};
    cur.reports += r.report_count||0;
    cur.saved += r.saved_total||0;
    if(r.report_count && o?.brand) cur.brands.add(o.brand);
    map.set(cat,cur);
  });
  const rows=[...map.entries()].map(([cat,v])=>({cat,reports:v.reports,saved:v.saved,stores:v.brands.size}))
    .filter(r=>r.reports).sort((a,b)=>b.reports-a.reports);
  if(!rows.length){ box.innerHTML=''; return; }
  // 形式：各類別之間比大小 → 橫條（單一主色），類別顏色只留在前面的小圓點當識別
  box.innerHTML=vizCard('各類別使用狀況（依回報次數）',
    vizBars(rows.map(r=>({label:r.cat, dot:CAT_COLOR[r.cat]||'var(--ink-3)', value:r.reports,
      text:`${r.reports} 次・${r.stores} 家店`, tip:`${r.cat}：${r.reports} 次回報，${r.stores} 家店，省下 ${nt(r.saved)}`})),
      {labelWidth:92}),
    {table:{head:['類別','回報次數','店家數','省下金額'], rows:rows.map(r=>[r.cat,r.reports,r.stores,nt(r.saved)])}});
}

// 近 30 天全站省錢走勢：usage_reports 的 select 政策本來就是 using(true)（誰都
// 能讀，跟 popular_offers 這些公開統計 view 依賴的是同一份開放度），所以這裡
// 直接查表聚合就好，不用另外開一個 view／RPC。只算成功的回報，失敗/部分成功
// 不代表真的省到錢。
/* 洞察分析那幾張圖吃的是「每天一列」的彙總（v82 的 site_usage_daily）：
     {used_on, uses, success_uses, saved}
   以前是把近半年的原始回報整包撈下來自己加總，但 PostgREST 有 1000 筆上限、
   又沒有 order by，等於隨機拿一半去畫——走勢圖最近幾天貼著 0 就是這樣來的。 */
function mapUsageDaily(data){
  return data.map(r=>({used_on:r.d, uses:r.uses||0, success_uses:r.success_uses||0, saved:r.saved||0}));
}
async function fetchUsageDaily(days, sinceIso, preloaded){
  // 邊緣快取那一包裡已經有了就不用再打一次（形狀跟 RPC 回來的一樣，共用同一個轉換）
  if(Array.isArray(preloaded)) return mapUsageDaily(preloaded);
  const {data,error}=await sb.rpc('site_usage_daily',{p_days:days});
  if(!error && Array.isArray(data)) return mapUsageDaily(data);
  // v82 還沒跑：退回原本的做法，但至少照日期由新到舊排，最近的才不會被 1000 筆
  // 上限切掉（這是使用者最在意的那一段）。更早的資料可能不完整。
  const {data:raw}=await sb.from('usage_reports').select('used_on,saved_twd,result')
    .gte('used_on',sinceIso).order('used_on',{ascending:false}).limit(1000);
  const m=new Map();
  (raw||[]).forEach(r=>{
    const e=m.get(r.used_on)||{used_on:r.used_on, uses:0, success_uses:0, saved:0};
    e.uses++;
    if(r.result==='success'){ e.success_uses++; e.saved+=r.saved_twd||0; }
    m.set(r.used_on,e);
  });
  return [...m.values()].sort((a,b)=>a.used_on<b.used_on?-1:1);
}
/* 每一筆優惠在近 N 天的使用狀況（v82 的 site_offer_usage）：
   「最近使用最多次」跟「被使用過的店家數」用。 */
async function fetchOfferUsage(days, preloaded){
  if(Array.isArray(preloaded)) return preloaded;
  const {data,error}=await sb.rpc('site_offer_usage',{p_days:days});
  if(!error && Array.isArray(data)) return data;
  const since=ISO(new Date(Date.now()-(days-1)*864e5));
  const {data:raw}=await sb.from('usage_reports').select('offer_id,used_on,saved_twd,result')
    .gte('used_on',since).order('used_on',{ascending:false}).limit(1000);
  const m=new Map();
  (raw||[]).forEach(r=>{
    if(!r.offer_id) return;
    const k=String(r.offer_id);
    const e=m.get(k)||{offer_id:r.offer_id, report_count:0, success_count:0, saved_total:0};
    e.report_count++;
    if(r.result==='success'){ e.success_count++; e.saved_total+=r.saved_twd||0; }
    m.set(k,e);
  });
  return [...m.values()].sort((a,b)=>b.report_count-a.report_count);
}
let TREND_ROWS=[], TREND_SINCE='';
function renderSavingsTrend(rows, sinceDate){
  TREND_ROWS=rows||[]; TREND_SINCE=sinceDate;
  renderTrendChart();
}
// 走勢圖依「金額」或「次數」切換不用重打 API，用已經抓回來的 TREND_ROWS
// 在前端重新聚合就好——跟排行榜/待辦清單那幾組「切換不重打 API」是同一套
// 設計。次數版本回答「大家多常用」，金額版本回答「省了多少」，兩者不一定
// 同步變化（例如某天很多人用了小額優惠，次數高但金額不見得高）。
function renderTrendChart(){
  const box=$('#boardTrendChart');
  if(!box) return;
  const metric=$('#trendMetric')?.value||'amount';
  // celine：「走勢圖那頁也都要可以選時間區間」。TREND_ROWS 本來就抓了半年，
  // 切區間只是改畫多少天——不用再打一次 API。日期一律從「今天往前推 N-1 天」
  // 算，不受抓取窗口長短影響。
  const N=Math.max(2, Number($('#trendDays')?.value||30));
  const days=[];
  const start=new Date(Date.now()-(N-1)*864e5);
  for(let i=0;i<N;i++){ const d=new Date(start); d.setDate(d.getDate()+i); days.push(ISO(d)); }
  const byDaySaved=new Map(), byDayCount=new Map();
  let totalUses=0;
  const cutoff=days[0]; // TREND_ROWS 涵蓋半年，累計次數只算落在這個視窗裡的
  TREND_ROWS.forEach(r=>{
    if(r.used_on<cutoff) return;
    totalUses += r.success_uses||0;
    byDaySaved.set(r.used_on, (byDaySaved.get(r.used_on)||0) + (r.saved||0));
    byDayCount.set(r.used_on, (byDayCount.get(r.used_on)||0) + (r.success_uses||0));
  });
  if(!totalUses){
    box.innerHTML=`<div style="color:var(--ink-3);font-size:.86rem">近 ${N} 天還沒有成功回報，累積之後這裡會畫出走勢圖。</div>`;
    return;
  }
  const byDay = metric==='count' ? byDayCount : byDaySaved;
  const chartRows=days.map(d=>({date:d.slice(5).replace('-','/'), v:byDay.get(d)||0}));
  const label = metric==='count' ? '當日成功使用次數' : '當日省下金額';
  const titleMetric = metric==='count' ? '使用次數' : '省錢';
  box.innerHTML = svgLineChart(chartRows,
    [{key:'v', label, color:'var(--accent)'}],
    {title:`近 ${N} 天全站${titleMetric}走勢（共 ${totalUses} 次成功使用）`}, BOARD_CHARTS);
  wireChartTooltips(box, BOARD_CHARTS);
}
// 洞察分析：依月份區分——近 6 個月每個月的省下金額／使用次數，讓月跟月
// 之間好比較，補上「近 30 天走勢圖」跟「這個月 vs 上個月」都沒給的長期
// 視角。跟走勢圖共用同一顆 #trendMetric 切換鈕，兩張圖表一起切「金額／次數」，
// 資料也是同一批 TREND_ROWS（半年份），不用再多打一次 API。
function renderMonthlyBreakdown(rows){
  const box=$('#boardMonthlyChart');
  if(!box) return;
  const metric=$('#trendMetric')?.value||'amount';
  const months=[];
  const now=new Date();
  for(let i=5;i>=0;i--){
    const d=new Date(now.getFullYear(), now.getMonth()-i, 1);
    months.push(ISO(d).slice(0,7));
  }
  const bySaved=new Map(), byCount=new Map();
  (rows||[]).forEach(r=>{
    const ym=String(r.used_on||'').slice(0,7);
    bySaved.set(ym,(bySaved.get(ym)||0)+(r.saved||0));
    byCount.set(ym,(byCount.get(ym)||0)+(r.success_uses||0));
  });
  const by = metric==='count' ? byCount : bySaved;
  const label = metric==='count' ? '使用次數' : '省下金額';
  const vals = months.map(ym=>by.get(ym)||0);
  if(!vals.some(v=>v)){ box.innerHTML=''; return; }
  const fmt=v=>metric==='count'?`${v} 次`:nt(v);
  const max=Math.max(...vals);
  // 形式：時間序列 → 直條照月份由左到右；這個月還沒結束，用淡色標「進行中」，避免看起來像「下滑」
  const items=months.map((ym,i)=>{
    const cur=i===months.length-1;
    return {label:`${Number(ym.slice(5))} 月`, short:`${Number(ym.slice(5))}月${cur?'＊':''}`, value:vals[i], text:fmt(vals[i]),
      tip:`${ym}${cur?'（進行中）':''}：${fmt(vals[i])}`, soft:cur, showValue:cur||vals[i]===max};
  });
  box.innerHTML=vizCard(`近 6 個月：每月${label}`, vizColumns(items,{height:120}),
    {sub:'＊這個月還沒結束，數字會繼續增加',
     table:{head:['月份',label], rows:months.map((ym,i)=>[ym, fmt(vals[i])])}});
}
$('#trendMetric').onchange=()=>{ renderTrendChart(); renderMonthlyBreakdown(TREND_ROWS); renderMomSelected(); };
$('#momMonth').onchange=renderMomSelected;
$('#momYear').onchange=renderMomSelected;
$('#momUnit').onchange=async()=>{
  syncMomUnit();
  if(momUnit()==='year' && !YEAR_ROWS && LIVE){
    $('#boardMoM').innerHTML='<div class="note">載入整年的資料…</div>';
    $('#boardMonthChart').innerHTML='';
    await ensureYearRows();
    syncMomUnit();              // 抓回來才知道有哪幾年可以選
  }
  renderMomSelected();
};
$('#trendDays').onchange=()=>renderTrendChart();

// 本月 vs 上月比較：兩次查 leaderboard_monthly（本來就對所有人開放），
// 加總後算成長率，比單看「本月累積」多一層「跟上個月比是變好還變差」的脈絡。
// 嵐：「本月」分頁寫的這個月省下金額，跟「走勢」分頁的近 6 個月對不起來。
// 原因是兩邊資料來源不同：本月用 leaderboard_monthly（只算會員、只算還在架上的優惠、排除停權），
// 近 6 個月直接用 usage_reports（全部）。改成兩邊都用同一份 usage_reports 算。
/* key 是 'YYYY-MM'（月）或 'YYYY'（年）——比日期字串的前幾個字就好，
   月跟年不用寫成兩套加總。 */
function periodTotals(rows, key){
  let saved=0, uses=0;
  (rows||[]).forEach(r=>{
    if(String(r.used_on||'').slice(0, key.length)!==key) return;
    saved += r.saved||0; uses += r.success_uses||0;
  });
  return {saved, uses};
}
/* 月份下拉：選項就是手上這半年資料裡真的出現過的月份（再補上當月——
   月初還沒有人回報的時候也要選得到自己）。重畫時盡量留住使用者選的那個月。 */
let MOM_ROWS=[], MOM_SINCE='';
/* 年份用的那一份：走勢圖那包只抓近 180 天，拿它加總「今年」會漏掉視窗之前的
   月份（而且使用者可以回填過去的日期，不是只有最近才有資料）。切到「年份」時
   才多抓一次 400 天（site_usage_daily 的上限），之後整個 session 都用這一份。
   刻意不放進邊緣快取那包共用——那會讓每個只是進來看排行榜的人都多扛 400 列，
   而這一頁大部分人不會點開。 */
const YEAR_DAYS=400;
let YEAR_ROWS=null, YEAR_SINCE='', YEAR_INFLIGHT=null;
function momUnit(){ return $('#momUnit')?.value==='year' ? 'year' : 'month'; }
function momRows(){ return momUnit()==='year' ? (YEAR_ROWS||MOM_ROWS) : MOM_ROWS; }
function momSince(){ return momUnit()==='year' ? (YEAR_ROWS?YEAR_SINCE:MOM_SINCE) : MOM_SINCE; }
async function ensureYearRows(){
  if(YEAR_ROWS) return YEAR_ROWS;
  if(!LIVE) return null;
  if(YEAR_INFLIGHT) return YEAR_INFLIGHT;       // 連點兩次不要打兩次
  const since=ISO(new Date(Date.now()-(YEAR_DAYS-1)*864e5));
  YEAR_INFLIGHT=fetchUsageDaily(YEAR_DAYS, since).then(rows=>{
    YEAR_ROWS=rows||[]; YEAR_SINCE=since; YEAR_INFLIGHT=null;
    return YEAR_ROWS;
  }).catch(()=>{ YEAR_INFLIGHT=null; return null; });
  return YEAR_INFLIGHT;
}
/* 年份清單跟月份同一個道理：資料視窗切一半的年份不要列出來，不然「去年」會
   只算到視窗開始那天之後，看起來像那一年突然沒人用（今年例外——它本來就
   還沒過完，大家知道）。 */
function momYears(rows, since){
  const nowY=String(new Date().getFullYear());
  const set=new Set((rows||[]).map(r=>String(r.used_on||'').slice(0,4))
    .filter(x=>/^\d{4}$/.test(x)));
  set.add(nowY);
  return [...set].filter(y => y===nowY || !since || (y+'-01-01')>=since)
    .sort().reverse();
}
function fillYearSelect(){
  const sel=$('#momYear');
  if(!sel) return;
  const years=momYears(momRows(), momSince()), keep=sel.value, nowY=String(new Date().getFullYear());
  sel.innerHTML=years.map(y=>`<option value="${y}">${y} 年${y===nowY?'（今年）':''}</option>`).join('');
  sel.value=years.includes(keep)?keep:years[0];
}
function syncMomUnit(){
  const year=momUnit()==='year';
  $('#momMonthWrap')?.classList.toggle('hidden', year);
  $('#momYearWrap')?.classList.toggle('hidden', !year);
  if(year) fillYearSelect();
}
function momMonths(rows){
  const nowYm=ISO(new Date()).slice(0,7);
  const set=new Set((rows||[]).map(r=>String(r.used_on||'').slice(0,7))
    .filter(x=>/^\d{4}-\d{2}$/.test(x)));
  set.add(nowYm);
  /* 資料視窗是「近 180 天」，所以最早那個月通常只抓到半個月。把半個月的數字
     拿去跟完整的月份比會得出一個看起來很嚴重、其實是切口造成的跌幅，所以
     只留整個月都在範圍內的月份（當月例外——它本來就還沒過完，大家知道）。 */
  return [...set].filter(ym => ym===nowYm || !MOM_SINCE || (ym+'-01')>=MOM_SINCE)
    .sort().reverse();
}
function setMomRows(rows, sinceIso){
  MOM_ROWS=rows||[];
  if(sinceIso) MOM_SINCE=sinceIso;
  const sel=$('#momMonth');
  if(sel){
    const months=momMonths(MOM_ROWS), keep=sel.value, nowYm=ISO(new Date()).slice(0,7);
    sel.innerHTML=months.map(ym=>
      `<option value="${ym}">${ym.replace('-',' 年 ')} 月${ym===nowYm?'（本月）':''}</option>`).join('');
    sel.value=months.includes(keep)?keep:months[0];
  }
  syncMomUnit();
  renderMomSelected();
}
function renderMomSelected(){
  const year=momUnit()==='year';
  const rows=momRows(), since=momSince();
  const key = year ? ($('#momYear')?.value || String(new Date().getFullYear()))
                   : ($('#momMonth')?.value || ISO(new Date()).slice(0,7));
  const prev = year ? String(Number(key)-1) : prevYmStr(key);
  // 上一期落在資料視窗外時不能假裝它是 0——那會變成一個憑空的「▲ 100%」
  const prevKnown = !since || (year ? (prev+'-01-01') : (prev+'-01')) >= since;
  renderMoMCompare(rows, key, prev, prevKnown, year);
  if(year) renderYearMonthlyChart(key, rows);
  else renderMonthDailyChart(key);
}
/* 選到的那一年，一個月一個點。跟月份那張用同一支 svgLineChart，只是視窗換成
   「那一年的 1 月到 12 月（今年就畫到這個月）」。 */
function renderYearMonthlyChart(y, rows){
  const box=$('#boardMonthChart');
  if(!box) return;
  const metric=$('#trendMetric')?.value||'amount';
  const nowYm=ISO(new Date()).slice(0,7);
  const months=[];
  for(let m=1;m<=12;m++){
    const ym=`${y}-${String(m).padStart(2,'0')}`;
    if(ym>nowYm) break;                           // 今年不要畫到還沒發生的月份
    months.push(ym);
  }
  if(!months.length){ box.innerHTML=''; return; }
  const bySaved=new Map(), byCount=new Map();
  let total=0;
  (rows||[]).forEach(r=>{
    const ym=String(r.used_on||'').slice(0,7);
    if(ym.slice(0,4)!==String(y)) return;
    total += r.success_uses||0;
    bySaved.set(ym, (bySaved.get(ym)||0) + (r.saved||0));
    byCount.set(ym, (byCount.get(ym)||0) + (r.success_uses||0));
  });
  if(!total){
    box.innerHTML=`<div style="color:var(--ink-3);font-size:.86rem">${esc(String(y))} 年還沒有成功回報。</div>`;
    return;
  }
  const by = metric==='count' ? byCount : bySaved;
  const chartRows=months.map(ym=>({date:`${Number(ym.slice(5))}月`, v:by.get(ym)||0}));
  const label = metric==='count' ? '當月成功使用次數' : '當月省下金額';
  const titleMetric = metric==='count' ? '使用次數' : '省錢';
  box.innerHTML = svgLineChart(chartRows,
    [{key:'v', label, color:'var(--accent)'}],
    {title:`${esc(String(y))} 年每個月的${titleMetric}（共 ${total} 次成功使用）`}, BOARD_CHARTS);
  wireChartTooltips(box, BOARD_CHARTS);
}
/* 選到的那個月，一天一個點。跟「走勢」那張用同一支 svgLineChart，
   只是視窗換成「那個月的 1 號到月底（當月就畫到今天）」。 */
function renderMonthDailyChart(ym){
  const box=$('#boardMonthChart');
  if(!box) return;
  const metric=$('#trendMetric')?.value||'amount';
  const [y,m]=ym.split('-').map(Number);
  if(!y||!m){ box.innerHTML=''; return; }
  const today=ISO(new Date());
  const last=new Date(y, m, 0).getDate();          // 那個月有幾天
  const days=[];
  for(let d=1; d<=last; d++){
    const iso=`${ym}-${String(d).padStart(2,'0')}`;
    if(iso>today) break;                            // 當月不要畫到未來
    days.push(iso);
  }
  if(!days.length){ box.innerHTML=''; return; }
  const bySaved=new Map(), byCount=new Map();
  let total=0;
  (MOM_ROWS||[]).forEach(r=>{
    const d=String(r.used_on||'');
    if(d.slice(0,7)!==ym) return;
    total += r.success_uses||0;
    bySaved.set(d, (bySaved.get(d)||0) + (r.saved||0));
    byCount.set(d, (byCount.get(d)||0) + (r.success_uses||0));
  });
  if(!total){
    box.innerHTML=`<div style="color:var(--ink-3);font-size:.86rem">${esc(ym)} 還沒有成功回報。</div>`;
    return;
  }
  const by = metric==='count' ? byCount : bySaved;
  const rows=days.map(d=>({date:d.slice(8), v:by.get(d)||0}));
  const label = metric==='count' ? '當日成功使用次數' : '當日省下金額';
  const titleMetric = metric==='count' ? '使用次數' : '省錢';
  box.innerHTML = svgLineChart(rows,
    [{key:'v', label, color:'var(--accent)'}],
    {title:`${esc(ym)} 每天的${titleMetric}（共 ${total} 次成功使用）`}, BOARD_CHARTS);
  wireChartTooltips(box, BOARD_CHARTS);
}
function renderMoMCompare(trendRows, curYm, prevYm, prevKnown=true, isYear=false){
  const box=$('#boardMoM');
  if(!box) return;
  // 月份跟年份是同一張卡，只有「上個月／去年」這幾個字不一樣
  const w = isYear
    ? {title:`${esc(String(curYm))} 年`, prev:'去年', both:'今年跟去年',
       same:'同一份回報資料，只是按年加總', edge:'上一年不在資料範圍內，所以沒有比較'}
    : {title:esc(curYm), prev:'上個月', both:'這個月跟上個月',
       same:'跟「走勢」分頁的每月金額是同一份資料', edge:'這是手上最早的一個月，上個月不在資料範圍內，所以沒有比較'};
  const cur=periodTotals(trendRows, curYm), prev=periodTotals(trendRows, prevYm);
  const curSaved=cur.saved, prevSaved=prev.saved;
  const curUses=cur.uses, prevUses=prev.uses;
  const head=prevKnown ? `${w.title} 跟${w.prev}比` : w.title;
  // 選到一個兩邊都沒有資料的期間時要講出來，不是把整張卡變不見
  if(!curSaved && !prevSaved && prevKnown){
    box.innerHTML=`<div class="dash-chart viz"><b>${head}</b>
      <div class="viz-sub">${w.both}都還沒有成功使用的回報。</div></div>`;
    return;
  }
  // 形式：兩個數字＋變化 → 數字卡加漲跌標籤（不畫成兩根柱子）
  const delta=(cur,prev)=>{
    const pct = prev>0 ? Math.round((cur-prev)/prev*100) : (cur>0?100:0);
    const up=pct>=0;
    return `<span style="font-size:.78rem;font-weight:700;padding:3px 9px;border-radius:99px;white-space:nowrap;
      background:${up?'var(--free-bg)':'var(--accent-soft)'};color:${up?'var(--free)':'var(--accent-dark)'}">${up?'▲':'▼'} ${Math.abs(pct)}%</span>`;
  };
  const tile=(v,k,d,prevTxt)=>`<div style="flex:1 1 180px">
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
        <span style="font-size:1.8rem;font-weight:800;letter-spacing:-.02em;line-height:1.1">${v}</span>${d}</div>
      <div style="font-size:.78rem;color:var(--ink-3);margin-top:3px">${esc(k)}${
        prevTxt==null?'':`　<span>${w.prev} ${prevTxt}</span>`}</div>
    </div>`;
  box.innerHTML=`<div class="dash-chart viz">
    <b>${head}</b>
    <div class="viz-sub">${prevKnown ? w.same : w.edge}</div>
    <div class="viz-body" style="display:flex;gap:18px 28px;flex-wrap:wrap">
      ${tile(nt(curSaved), '累積省下', prevKnown?delta(curSaved,prevSaved):'', prevKnown?nt(prevSaved):null)}
      ${tile(`${curUses} 次`, '成功使用', prevKnown?delta(curUses,prevUses):'', prevKnown?`${prevUses} 次`:null)}
    </div>
  </div>`;
}

// 大家用的優惠類型佔比（免費/需消費/折扣…），一樣拿 popular_offers 反查
// OFFERS 的 freeTier，不用新開查詢。
// 優惠類型的顏色跟著「類型」走，不跟著名次走——資料變動、順序改變時顏色不會跳
const FREE_VIZ_COLOR={free_no_min:VIZ_CAT[0],free_min:VIZ_CAT[1],discount:VIZ_CAT[2],bogo:VIZ_CAT[3],unknown:VIZ_MUTED};
function renderTypeBreakdown(pop){
  const box=$('#boardTypeChart');
  if(!box) return;
  const map=new Map();
  pop.forEach(r=>{
    const o=OFFERS.find(x=>String(x.id)===String(r.offer_id));
    const key=o?.freeTier||'unknown';
    map.set(key, (map.get(key)||0) + (r.report_count||0));
  });
  const parts=[...map.entries()].map(([k,v])=>({label:FREE_LABEL[k]||'其他／待確認', value:v, color:FREE_VIZ_COLOR[k]||VIZ_MUTED}))
    .filter(p=>p.value);
  const total=parts.reduce((a,p)=>a+p.value,0);
  if(!total){ box.innerHTML=''; return; }
  // 形式：各類型加起來是 100% → 一條 100% 堆疊條
  box.innerHTML=vizCard('大家用的優惠是什麼類型（依回報次數佔比）', vizStack(parts,{unit:' 次'}),
    {table:{head:['類型','回報次數','佔比'], rows:parts.sort((a,b)=>b.value-a.value).map(p=>[p.label,p.value,vizPct(p.value,total)+'%'])}});
}

// 大家用的優惠是哪種會員取得方式（免會員/品牌APP/LINE/Ocard…），一樣拿
// popular_offers 反查 OFFERS 的 membershipType，不用新開查詢——跟旁邊
// 「優惠類型」那組圖表是同一批資料，只是換一個維度切。
// 會員取得方式：前 6 種各有固定顏色，其餘（需達等級、其他、待確認）合併成灰色的「其他」
const MEM_VIZ_COLOR={none:VIZ_CAT[0],app:VIZ_CAT[1],line:VIZ_CAT[2],ocard:VIZ_CAT[3],card:VIZ_CAT[4],brand:VIZ_CAT[5]};
function renderMemberBreakdown(pop){
  const box=$('#boardMemberChart');
  if(!box) return;
  const map=new Map();
  pop.forEach(r=>{
    const o=OFFERS.find(x=>String(x.id)===String(r.offer_id));
    const key=MEM_VIZ_COLOR[o?.membershipType] ? o.membershipType : 'other';
    map.set(key, (map.get(key)||0) + (r.report_count||0));
  });
  const parts=[...map.entries()].map(([k,v])=>({label:k==='other'?'其他／待確認':(MEM_LABEL[k]||k), value:v, color:MEM_VIZ_COLOR[k]||VIZ_MUTED}))
    .filter(p=>p.value);
  const total=parts.reduce((a,p)=>a+p.value,0);
  if(!total){ box.innerHTML=''; return; }
  box.innerHTML=vizCard('大家用的優惠是什麼會員取得方式（依回報次數佔比）', vizStack(parts,{unit:' 次'}),
    {table:{head:['取得方式','回報次數','佔比'], rows:parts.sort((a,b)=>b.value-a.value).map(p=>[p.label,p.value,vizPct(p.value,total)+'%'])}});
}

// 星期幾最多人成功使用：拿近 30 天走勢圖同一批 usage_reports 資料
// （trendRows，已經抓過了，不用再多打一次 API），依「星期幾」分桶，
// 看得出來大家是平日還是假日比較常兌換生日優惠。
const WEEKDAY_LABEL=['日','一','二','三','四','五','六'];
function renderWeekdayBreakdown(rows){
  const box=$('#boardWeekdayChart');
  if(!box) return;
  const counts=[0,0,0,0,0,0,0];
  let total=0;
  // TREND_ROWS 現在為了月份分布圖會抓半年份，這裡標題寫「近 30 天」，
  // 聚合資料也要真的只算最近 30 天，不然會偷偷把半年的資料混進來算。
  const cutoff=ISO(new Date(Date.now()-29*864e5));
  rows.forEach(r=>{
    if(r.used_on<cutoff || !r.success_uses) return;
    const d=new Date(r.used_on+'T00:00:00');
    if(isNaN(d)) return;
    counts[d.getDay()] += r.success_uses; total += r.success_uses;
  });
  if(!total){ box.innerHTML=''; return; }
  const max=Math.max(...counts);
  const order=[1,2,3,4,5,6,0]; // 一～日，週末排最後比較好讀
  // 形式：一週是有順序的 → 直條由週一到週日；要回答「哪天最多」→ 最多的那天用主色、其他灰色
  const items=order.map(i=>({label:`週${WEEKDAY_LABEL[i]}`, short:WEEKDAY_LABEL[i], value:counts[i],
    text:`${counts[i]} 次`, tip:`週${WEEKDAY_LABEL[i]}：${counts[i]} 次（${vizPct(counts[i],total)}%）`,
    emph:counts[i]===max, showValue:true}));
  const top=order.filter(i=>counts[i]===max).map(i=>'週'+WEEKDAY_LABEL[i]).join('、');
  const weekend=counts[0]+counts[6];
  box.innerHTML=vizCard('近 30 天：星期幾最多人成功使用', vizColumns(items,{height:110}),
    {sub:`最多的是${top}；週末佔 ${vizPct(weekend,total)}%`,
     table:{head:['星期','成功使用次數','佔比'], rows:items.map(it=>[it.label,it.value,vizPct(it.value,total)+'%'])}});
}

/* ---- 星期幾最多人「上站」（celine：「星期那裡也要附上上線人數」）------
   上面那張是拿 usage_reports 算的，回答「哪一天大家真的去兌換」。
   這一張回答另一件事：「哪一天大家會來看」。兩個通常不一樣——上班日滑手機
   找優惠、週末才真的去用，兩張並排才看得出那個落差。

   資料來自 site_events 的 pageview，跟「使用時段」那張圖同一份
   （schema_v150_weekday.sql，形狀照抄 v55 的時段版）。函式還沒跑的話
   這一塊就不出現，不會把錯誤訊息丟給一般使用者看——這是錦上添花的一張圖，
   不是壞掉。v155 起管理員在這裡也看不到「要跑哪個 SQL」（celine：「其他人不該看到這個」，
   is_admin 判斷錯一次就是全站看得到）；要跑什麼看 MIGRATIONS.md。 ---- */
let WEEKDAY_VISITS=null, WEEKDAY_VISITS_ERR='';
async function loadWeekdayVisits(){
  if(!LIVE||!sb) return;
  if(WEEKDAY_VISITS||WEEKDAY_VISITS_ERR) return;   // 一次就夠，切來切去不再打
  const {data,error}=await sb.rpc('site_weekday_distribution',{p_days:30});
  if(error) WEEKDAY_VISITS_ERR=error.message;
  else WEEKDAY_VISITS=Array.isArray(data)?data:[];
  renderWeekdayVisits();
}
function renderWeekdayVisits(){
  const box=$('#boardWeekdayVisits');
  if(!box) return;
  if(WEEKDAY_VISITS_ERR){
    box.innerHTML='';
    return;
  }
  const rows=WEEKDAY_VISITS;
  if(!rows){ box.innerHTML=''; return; }
  const by=new Map(rows.map(r=>[Number(r.dow), r]));
  const order=[1,2,3,4,5,6,0];   // 一～日，跟上面那張排法一致
  const vals=order.map(i=>Number(by.get(i)?.visitors)||0);
  const total=vals.reduce((a,b)=>a+b,0);
  if(!total){ box.innerHTML=''; return; }
  const max=Math.max(...vals);
  const items=order.map((i,k)=>({
    label:`週${WEEKDAY_LABEL[i]}`, short:WEEKDAY_LABEL[i], value:vals[k],
    text:`${vals[k]} 人`,
    tip:`週${WEEKDAY_LABEL[i]}：${vals[k]} 人次上站（${vizPct(vals[k],total)}%）`,
    emph:vals[k]===max,
    /* 七根而已，每一根都把數字寫出來——這張圖的重點就是那個數字，
       只標最高的那根等於其他六天都要用猜的。 */
    showValue:true}));
  const top=order.filter((i,k)=>vals[k]===max).map(i=>'週'+WEEKDAY_LABEL[i]).join('、');
  const weekend=(Number(by.get(0)?.visitors)||0)+(Number(by.get(6)?.visitors)||0);
  box.innerHTML=vizCard('近 30 天：星期幾最多人上站', vizColumns(items,{height:110}),
    {sub:`最多的是${top}；週末佔 ${vizPct(weekend,total)}%。同一天同一個人只算一次，`
       +'跨天分開算',
     table:{head:['星期','上站人次','瀏覽次數','佔比'],
            rows:order.map((i,k)=>[`週${WEEKDAY_LABEL[i]}`, vals[k],
              Number(by.get(i)?.views)||0, vizPct(vals[k],total)+'%'])}});
}

/* ---- 每個月有多少人在收藏、多少人真的去用（嵐）----
   「收藏跟使用都可以區分成月份看，看每個月的人數」。

   收藏數要用 v81 的 site_monthly_activity()：wishlist 的 RLS 是「只看得到自己的」，
   前端只知道自己收藏了什麼，算不出全站每個月有幾個人在收藏。那支函式在資料庫
   算完，只回每個月的「幾個人、幾筆」，不吐 user_id。

   兩條並排比，才看得出「收藏了但沒去用」的落差——這跟站台數據那張
   「收藏後真的去用」的轉換率是同一件事，只是攤開到每個月。 ---- */
let MONTHLY_ROWS=null, MONTHLY_ERR='';
async function loadMonthlyActivity(force){
  if(!LIVE) return null;
  const months=Number($('#monthlyMonths')?.value||12);
  if(!force && MONTHLY_ROWS && MONTHLY_ROWS.__months===months) return MONTHLY_ROWS;
  const {data,error}=await sb.rpc('site_monthly_activity',{p_months:months});
  if(error){ MONTHLY_ERR=error.message; MONTHLY_ROWS=null; return null; }
  MONTHLY_ERR=''; MONTHLY_ROWS=(data||[]); MONTHLY_ROWS.__months=months;
  return MONTHLY_ROWS;
}
function renderMonthlyActivity(){
  const box=$('#boardMonthlyChart');
  if(!box) return;
  if(!LIVE){ box.innerHTML='<div style="color:var(--ink-3);font-size:.86rem">連上資料庫之後才看得到。</div>'; return; }
  const rows=MONTHLY_ROWS;
  if(!rows){
    box.innerHTML=`<div class="note${MONTHLY_ERR?' alert':''}">${MONTHLY_ERR
      ? esc(pubErrText(MONTHLY_ERR,'每月人數讀取失敗：',/function|does not exist/i,PUB_NOT_READY))
      : '載入中…'}</div>`;
    return;
  }
  const byUsers=$('#monthlyMetric').value==='users';
  const unit=byUsers?'人':'筆';
  /* celine：「洞察分析月份那裡也要看得到次數」。上面那個切換只換「圖畫哪一個」，
     但底下的「看數字」跟提示本來也跟著只剩一種，等於另一個數字整個消失——
     兩個數字本來就都在同一份資料裡，沒有理由要切來切去才看得到。 */
  const wishU=rows.map(r=>r.wish_users||0), wishC=rows.map(r=>r.wish_count||0);
  const useU=rows.map(r=>r.use_users||0),  useC=rows.map(r=>r.use_count||0);
  const wish=byUsers?wishU:wishC;
  const use=byUsers?useU:useC;
  if(!wish.some(v=>v) && !use.some(v=>v)){
    box.innerHTML='<div style="color:var(--ink-3);font-size:.86rem">這段期間還沒有收藏或使用紀錄。</div>';
    return;
  }
  const short=ym=>`${Number(ym.slice(5))}月`;
  const cur=rows.length?rows[rows.length-1].ym:'';
  const cols=(vals,us,cs)=>rows.map((r,i)=>({
    label:r.ym, short:short(r.ym)+(r.ym===cur?'＊':''), value:vals[i],
    text:`${vals[i]} ${unit}`,
    tip:`${r.ym}${r.ym===cur?'（進行中）':''}：${us[i]} 人・${cs[i]} 筆`,
    soft:r.ym===cur, emph:vals[i]===Math.max(...vals) && vals[i]>0,
    showValue:vals[i]===Math.max(...vals) && vals[i]>0}));
  const sum=a=>a.reduce((x,y)=>x+y,0);
  box.innerHTML=
    vizCard(`每月收藏的${byUsers?'人數':'筆數'}`, vizColumns(cols(wish,wishU,wishC),{height:110}),
      {sub:`這段期間合計 ${sum(wishU)} 人・${sum(wishC)} 筆（同一個人在不同月份各算一次）`,
       table:{head:['月份','收藏人數','收藏筆數'],
              rows:rows.map((r,i)=>[r.ym, wishU[i], wishC[i]])}})
    + vizCard(`每月真的去用的${byUsers?'人數':'筆數'}`, vizColumns(cols(use,useU,useC),{height:110}),
      {sub:`這段期間合計 ${sum(useU)} 人・${sum(useC)} 次。＊這個月還沒結束，數字會繼續增加`,
       table:{head:['月份','使用人數','使用次數','省下金額'],
              rows:rows.map((r,i)=>[r.ym, useU[i], useC[i], nt(r.saved_total)])}});
}
async function refreshMonthlyActivity(force){
  renderMonthlyActivity();          // 先把「載入中」畫出來
  await loadMonthlyActivity(force);
  renderMonthlyActivity();
}
$('#monthlyMetric').onchange=()=>renderMonthlyActivity();
$('#monthlyMonths').onchange=()=>refreshMonthlyActivity(true);

/* ---- 大頭貼：自己上傳照片（schema_v70）----
   選照片 → 在瀏覽器裁成正方形、縮成 256×256 JPEG（手機拍的照片動輒好幾 MB，縮完通常幾十 KB）→
   上傳到 avatars/<自己的 id>/ → 更新 profiles.avatar_url。檔名每次都不一樣，瀏覽器快取不會卡住舊照片；
   換新照片後把自己資料夾裡的舊檔刪掉。也可以用回 Google 帳號的頭像。 ---- */
function googleAvatarUrl(){ return me?.user_metadata?.avatar_url || me?.user_metadata?.picture || null; }
function renderAvatarEditor(){
  const img=$('#avatarPreview'), ini=$('#avatarInitial');
  if(!img) return;
  const url=myProfile?.avatar_url||'';
  img.classList.toggle('hidden', !url);
  ini.classList.toggle('hidden', !!url);
  if(url) img.src=url;
  ini.textContent=(myProfile?.display_name||'壽')[0];
  const g=googleAvatarUrl();
  $('#btnAvatarGoogle').classList.toggle('hidden', !(me && g && g!==url));
}
function squareJpeg(file, size=256){
  return new Promise((resolve,reject)=>{
    const url=URL.createObjectURL(file);
    const im=new Image();
    im.onload=()=>{
      const s=Math.min(im.naturalWidth, im.naturalHeight);
      const c=document.createElement('canvas'); c.width=size; c.height=size;
      c.getContext('2d').drawImage(im, (im.naturalWidth-s)/2, (im.naturalHeight-s)/2, s, s, 0, 0, size, size);
      URL.revokeObjectURL(url);
      c.toBlob(b=>b?resolve(b):reject(new Error('轉檔失敗')), 'image/jpeg', 0.86);
    };
    im.onerror=()=>{ URL.revokeObjectURL(url); reject(new Error('讀不到這張圖片')); };
    im.src=url;
  });
}
async function setAvatarUrl(url){
  const {error}=await sb.from('profiles').update({avatar_url:url}).eq('id',me.id);
  forgetProfile();   // 自己改過了，快取裡那一份已經過期
  if(error) throw error;
  myProfile={...(myProfile||{}), avatar_url:url};
  paintAuth();
}
async function uploadAvatar(file){
  const msg=$('#avatarMsg');
  if(!LIVE||!me){ note(msg,'alert','要登入才能換大頭貼。'); return; }
  if(!file) return;
  if(!/^image\/(jpeg|png|webp)$/.test(file.type)){ note(msg,'alert','只能用 JPG、PNG 或 WebP 圖片。'); return; }
  if(file.size>15*1024*1024){ note(msg,'alert','照片太大了（超過 15MB），換一張試試。'); return; }
  note(msg,'','上傳中…');
  try{
    const blob=await squareJpeg(file);
    const path=`${me.id}/avatar-${Date.now()}.jpg`;
    const bucket=sb.storage.from('avatars');
    const {error:upErr}=await bucket.upload(path, blob, {contentType:'image/jpeg', upsert:false});
    if(upErr) throw upErr;
    const url=bucket.getPublicUrl(path).data.publicUrl;
    const old=myProfile?.avatar_url||'';
    await setAvatarUrl(url);
    // 刪掉自己資料夾裡的舊照片（刪不掉也不影響）
    const m=old.match(/\/avatars\/(.+)$/);
    if(m && m[1].startsWith(me.id+'/')) bucket.remove([decodeURIComponent(m[1])]).catch(()=>{});
    note(msg,'good','✓ 大頭貼換好了。');
  }catch(e){
    const t=String(e?.message||e);
    note(msg,'alert', /bucket|not found|policy|row-level|avatar/i.test(t)
      ? '大頭貼上傳還沒開放，晚點再試試看。'
      : '上傳失敗：'+esc(zhErr(e)));
  }
}
$('#avatarFile').onchange=e=>{ uploadAvatar(e.target.files?.[0]); e.target.value=''; };
$('#btnAvatarGoogle').onclick=async()=>{
  const g=googleAvatarUrl(); if(!g) return;
  try{ await setAvatarUrl(g); note($('#avatarMsg'),'good','✓ 已經用回 Google 頭像。'); }
  catch(e){ note($('#avatarMsg'),'alert','更新失敗：'+esc(zhErr(e))); }
};

/* ---- 批次核可待審投稿：嵐回饋「待審核清單也要一鍵審核全選」。跟
   bulkApproveEdits 同一套精神，但這裡會把每一列自己的「已查證」勾選狀態
   跟「審核備註」一起帶進 review_offer，不是一律送未查證／空備註——管理員
   可能是先一列一列把已查證勾好、備註打好，最後才一次核可。 ---- */
/* ---- v211 自動審核 ----
   celine：「要有自動審核按鈕」。按下去一筆一筆檢查：沒疑慮的直接核可（備註寫「自動審核通過」），
   有疑慮的留下來、原因寫在那一筆上給管理員看。規則刻意保守——寧可多留幾筆給人看，
   不要讓重複、測試、亂改的東西上架。
   「老手的投稿自動通過」（auto_approve 開關）看的是人；這顆看的是內容，兩個可以一起用。 */
const AUTO_SPAM_RE=/測試|test|https?:\/\/|www\.|line\.me|加賴|私訊/i;
function autoReviewOfferWhy(o, batch){
  const why=[];
  if(String(o.brand||'').trim().length<2) why.push('店名太短');
  if(String(o.offer||'').trim().length<4) why.push('優惠內容沒寫清楚');
  if(!(o.regions||[]).length) why.push('沒填適用縣市');
  if(AUTO_SPAM_RE.test(`${o.brand} ${o.offer}`)) why.push('內容像測試或廣告');
  if(similarBrands(o.brand, OFFERS).length) why.push('站上可能已經有同一家');
  if(similarBrands(o.brand, (batch||[]).filter(x=>String(x.id)!==String(o.id))).length) why.push('這批待審裡有同一家');
  return why;
}
const AUTO_EMPTY=v=>v==null || v==='' || (Array.isArray(v)&&!v.length);
function autoReviewEditWhy(e){
  const why=[], patch=e.patch||{}, o=e.offers||{};
  const keys=Object.keys(patch);
  if(!keys.length) why.push('沒有改到任何欄位');
  if('brand' in patch && String(patch.brand||'').trim()!==String(o.brand||'').trim()) why.push('改了店名');
  keys.forEach(k=>{ if(AUTO_EMPTY(patch[k]) && !AUTO_EMPTY(o[k])) why.push(`把「${EDIT_FIELD_LABEL[k]||k}」清空`); });
  if('offer' in patch){
    const a=String(o.offer||'').length, b=String(patch.offer||'').length;
    if(a>=10 && b<a*0.5) why.push('優惠內容被砍掉一半以上');
  }
  if(AUTO_SPAM_RE.test(Object.values(patch).filter(v=>typeof v==='string').join(' '))) why.push('內容像測試或廣告');
  return why;
}
function showAutoWhy(rowSel, why){
  const row=document.querySelector(rowSel); if(!row) return;
  row.querySelector('.auto-why')?.remove();
  if(!why.length) return;
  row.insertAdjacentHTML('afterbegin', `<div class="auto-why">🤖 自動審核沒通過：${why.map(esc).join('、')}——請你看一下</div>`);
}
async function autoReviewOffers(){
  if(!LIVE||!myProfile?.is_admin) return;
  const list=PEND_LIST||[];
  if(!list.length){ note($('#pendMsg'),'good','目前沒有待審的投稿。'); return; }
  const verdict=list.map(o=>({o, why:autoReviewOfferWhy(o, list)}));
  const pass=verdict.filter(v=>!v.why.length);
  if(!confirm(`自動審核：${pass.length} 筆沒疑慮會直接核可、${list.length-pass.length} 筆留給你看。繼續？`)) return;
  const results=await Promise.all(pass.map(v=>sb.rpc('review_offer',
    {p_offer_id:Number(v.o.id), p_status:'approved', p_verified:false, p_note:'自動審核通過'})));
  const failed=results.filter(r=>r.error);
  const held=verdict.filter(v=>v.why.length);
  await withScrollRestore([
    (async()=>{ await loadOffers(true); render(); loadSiteStats(); loadReviewInsights(); })(),
    loadPending(),
  ]);
  held.forEach(v=>showAutoWhy(`.pend-row[data-row="${v.o.id}"]`, v.why));
  note($('#pendMsg'), failed.length?'alert':'good',
    `🤖 自動審核：核可 ${pass.length-failed.length} 筆`+(held.length?`，留下 ${held.length} 筆（原因寫在每一筆上面）`:'')
    +(failed.length?`；${failed.length} 筆核可失敗：${esc(zhErr(failed[0].error))}`:''));
  logEvent('auto_review',{kind:'offer', pass:pass.length, held:held.length});
}
async function autoReviewEdits(){
  if(!LIVE||!myProfile?.is_admin) return;
  const list=EDIT_LIST||[];
  if(!list.length){ note($('#editMsg'),'good','目前沒有待審的修改建議。'); return; }
  const verdict=list.map(e=>({e, why:autoReviewEditWhy(e)}));
  const pass=verdict.filter(v=>!v.why.length);
  if(!confirm(`自動審核：${pass.length} 筆修改建議會直接套用、${list.length-pass.length} 筆留給你看。繼續？`)) return;
  const results=await Promise.all(pass.map(v=>sb.rpc('review_offer_edit',
    {p_edit_id:Number(v.e.id), p_status:'approved', p_note:'自動審核通過', p_override_patch:null})));
  const failed=results.filter(r=>r.error);
  const held=verdict.filter(v=>v.why.length);
  await withScrollRestore([
    (async()=>{ await loadOffers(true); render(); })(),
    loadPendingEdits(), loadRejected(), loadPendingEditsPreview(),
  ]);
  held.forEach(v=>showAutoWhy(`.pend-row[data-edit-row="${v.e.id}"]`, v.why));
  note($('#editMsg'), failed.length?'alert':'good',
    `🤖 自動審核：套用 ${pass.length-failed.length} 筆`+(held.length?`，留下 ${held.length} 筆（原因寫在每一筆上面）`:'')
    +(failed.length?`；${failed.length} 筆失敗：${esc(zhErr(failed[0].error))}`:''));
  logEvent('auto_review',{kind:'edit', pass:pass.length, held:held.length});
}
let PEND_LIST=null, EDIT_LIST=null;
$('#pendAutoReview').onclick=autoReviewOffers;
$('#editAutoReview').onclick=autoReviewEdits;
async function bulkApproveOffers(ids){
  if(!LIVE||!myProfile?.is_admin||!ids.length) return;
  const results=await Promise.all(ids.map(id=>{
    const v=document.querySelector(`.cv[data-id="${id}"]`)?.checked||false;
    const n=document.querySelector(`.rn[data-id="${id}"]`)?.value||'';
    return sb.rpc('review_offer',{p_offer_id:Number(id),p_status:'approved',p_verified:v,p_note:n});
  }));
  const failed=results.filter(r=>r.error);
  if(failed.length){
    note($('#pendMsg'),'alert',`${ids.length-failed.length}/${ids.length} 筆核可成功，${failed.length} 筆失敗：${esc(zhErr(failed[0].error))}`);
  } else {
    note($('#pendMsg'),'good',`✓ 已核可 ${ids.length} 筆投稿`);
  }
  // 跟單筆核可一樣，捲動位置的記錄／復位要包住所有會改變畫面高度的動作。
  await withScrollRestore([
    (async()=>{ await loadOffers(true); render(); loadSiteStats(); loadReviewInsights(); })(),
    loadPending()
  ]);
}
/* ---- 重複投稿：把彼此沒填的欄位補齊（celine）----
   「我要可以看到已送上來的投稿是否跟以前的重複，如果重複就把彼此沒填的欄位補齊。」

   重複的投稿不見得是垃圾——同一家店，新投稿常常填了舊那筆沒填的東西（提前幾天、
   適用縣市、資料來源），舊那筆也可能有新投稿漏掉的。與其二選一，不如先把兩邊
   的空格互相補滿，再決定要核可還是退回。

   只補「空的」，不覆蓋任何已經填好的值——兩邊都有填但內容不一樣時，那是判斷題，
   留給人看（可以用「編輯」自己改），程式不猜。

   DB 欄位 ↔ fromRow() 之後的屬性名。brand 不在清單裡：它是必填、永遠不會空，
   而且把別家的店名寫進來只會更亂。requires_companion 也不在：它是布林值，
   false 跟「沒填」長得一樣，分不出來就不要亂補。 ---- */
const FILL_FIELDS=[
  ['offer','offer'], ['category','category'], ['timing','timing'],
  ['membership','membership'], ['membership_type','membershipType'], ['free_tier','freeTier'],
  ['advance_days','advanceDays'], ['value_twd','valueTwd'], ['min_spend','minSpend'], ['expected_spend','expectedSpend'],
  ['conditions','conditions'],
  ['valid_from','validFrom'], ['valid_until','validUntil'],
  ['transferable','transferable'], ['regions','regions'], ['sources','sources'],
];
function fillIsEmpty(v, col){
  if(v===null||v===undefined||v==='') return true;
  if(Array.isArray(v)) return v.length===0;
  // 「尚未確認」就是還沒填，對方有確認過的話就補過來
  if(col==='transferable') return v==='unknown';
  return false;
}
/* target 缺、source 有的欄位清單：[[欄位, 要補的值, 中文名], …] */
function fillPlan(target, source){
  if(!target||!source) return [];
  return FILL_FIELDS
    .filter(([col,prop])=>fillIsEmpty(target[prop],col) && !fillIsEmpty(source[prop],col))
    .map(([col,prop])=>[col, source[prop], EDIT_FIELD_LABEL[col]||col]);
}
function fillPatch(plan){
  const patch={};
  plan.forEach(([col,val])=>{
    patch[col]=val;
    // offers 同時有 timing 跟 offer_window 兩個欄位（舊名），寫入時要一起更新，
    // 不然 fromRow() 讀到的還是舊值
    if(col==='timing') patch.offer_window=val;
  });
  return patch;
}
async function fillMissingBetween(pend, live){
  if(!LIVE||!myProfile?.is_admin||!pend||!live) return false;
  const toLive=fillPlan(live,pend), toPend=fillPlan(pend,live);
  if(!toLive.length && !toPend.length){
    note($('#pendMsg'),'alert','兩邊該填的都填了，沒有可以互相補的欄位。'); return false;
  }
  // 有代碼的欄位要寫成人看得懂的字（transferable 的 'yes' 要寫「不用本人出示證件」）
  const CODE_LABEL={transferable:TRANSFER_LABEL, free_tier:FREE_LABEL, membership_type:MEM_LABEL};
  const showVal=(col,val)=>(CODE_LABEL[col]&&CODE_LABEL[col][val])||fmtEditVal(val);
  const show=p=>p.map(([col,val,label])=>`・${label}：${showVal(col,val)}`).join(String.fromCharCode(10));
  const parts=[];
  if(toLive.length) parts.push(`補到站上的「#${live.id} ${live.brand}」：${String.fromCharCode(10)}${show(toLive)}`);
  if(toPend.length) parts.push(`補到這筆待審投稿「#${pend.id} ${pend.brand}」：${String.fromCharCode(10)}${show(toPend)}`);
  if(!confirm(`只補空白的欄位，已經填好的都不會被蓋掉：${String.fromCharCode(10,10)}`
    +parts.join(String.fromCharCode(10,10))
    +`${String.fromCharCode(10,10)}要補上去嗎？`)) return false;
  if(toLive.length){
    const {error}=await sb.from('offers').update(fillPatch(toLive)).eq('id',live.id);
    if(error){ note($('#pendMsg'),'alert','補到站上那筆失敗：'+esc(zhErr(error))); return false; }
  }
  if(toPend.length){
    const {error}=await sb.from('offers').update(fillPatch(toPend)).eq('id',pend.id);
    if(error){ note($('#pendMsg'),'alert','補到這筆投稿失敗：'+esc(zhErr(error))); return false; }
  }
  note($('#pendMsg'),'good',`✓ 已補齊${toLive.length?`站上 #${live.id} 的 ${toLive.length} 個欄位`:''}`
    +`${toLive.length&&toPend.length?'、':''}${toPend.length?`這筆投稿的 ${toPend.length} 個欄位`:''}`
    +`。確定是同一家的話，這筆投稿可以退回了。`);
  return true;
}
/* ===================================================================== */
async function loadPending(){
  if(!LIVE||!myProfile?.is_admin) return;
  const {data}=await sb.from('offers').select('*').eq('status','pending')
    .order('created_at',{ascending:true});
  await mergeProfileNames(data, 'submitted_by');
  const list=(data||[]).map(fromRow), pc=$('#pendCount'), pqc=$('#pendQueueCount');
  PEND_LIST=list;   // v211 自動審核用
  pc.textContent=list.length; pc.classList.toggle('hidden',!list.length);
  // #pendCount 是底部導覽列「審核」分頁的徽章，跟這個 panel 標題旁的
  // #pendQueueCount 是兩個不同元素——嵐回饋「待審佇列旁邊要寫有幾個待審
  // 的」，之前這個 panel 標題本身沒有徽章，只有導覽列有，容易誤會沒更新。
  if(pqc){ pqc.textContent=list.length; pqc.classList.toggle('hidden',!list.length); }
  /* 核可前先幫忙比對一次「站上是不是已經有同一家」——嵐：「管理員在核可的時候
     也要可以直接看到有沒有相似的」。核可了才發現重複，就要再回去合併面板處理，
     比在這裡多看一眼貴得多。同一批待審裡自己重複（同一家被投兩次）也一起抓。 */
  const dupOf=o=>({
    live:similarBrands(o.brand, OFFERS).slice(0,3),
    pend:similarBrands(o.brand, list.filter(x=>String(x.id)!==String(o.id))).slice(0,2),
  });
  const dupHtml=o=>{
    const d=dupOf(o);
    if(!d.live.length && !d.pend.length) return '';
    const ref=d.live[0] ? `#${d.live[0].id} ${d.live[0].brand}` : '';
    return `<div class="pend-dup">
      <b>${d.live.length?'⚠ 站上已經有看起來是同一家的':'⚠ 這批待審裡還有看起來是同一家的'}</b>
      ${d.live.map(s=>{
        // 兩邊各缺什麼，直接寫在旁邊——重複不一定是壞事，新投稿常常補到了舊那筆
        // 沒填的欄位（celine：「如果重複就把彼此沒填的欄位補齊」）
        const toLive=fillPlan(s,o), toPend=fillPlan(o,s);
        const n=toLive.length+toPend.length;
        return `<div class="pend-dup-item"><b>#${esc(String(s.id))}　${esc(s.brand)}</b>
        <small>${esc(String(s.offer||'').slice(0,80))}${String(s.offer||'').length>80?'…':''}
        ・回報 ${s.reportCount||0} 次</small>
        ${n?`<button type="button" class="btn sm pend-dup-fill" data-pend="${esc(String(o.id))}"
          data-live="${esc(String(s.id))}" style="margin-top:6px">補齊彼此沒填的欄位（${
          [toLive.length?`補給 #${s.id} ${toLive.length} 項`:'', toPend.length?`補給這筆 ${toPend.length} 項`:'']
            .filter(Boolean).join('、')}）</button>`
         :'<small style="color:var(--ink-3)">兩邊該填的都填了，沒有可以互相補的欄位</small>'}
        </div>`;}).join('')}
      ${d.pend.map(s=>`<div class="pend-dup-item"><b>待審 #${esc(String(s.id))}　${esc(s.brand)}</b>
        <small>${esc(String(s.offer||'').slice(0,80))}${String(s.offer||'').length>80?'…':''}</small></div>`).join('')}
      ${ref?`<button type="button" class="btn sm pend-dup-note" data-id="${esc(String(o.id))}"
        data-ref="${esc(ref)}" style="margin-top:7px">把重複寫進審核備註</button>`:''}
    </div>`;
  };
  $('#pendingList').innerHTML=list.map(o=>`
    <div class="pend-row" data-row="${o.id}" style="border-top:1px solid var(--line);padding:14px 0">
      <div class="chead" style="align-items:center;gap:8px">
        <label class="toggle" style="flex:none" title="勾選後可用上方「核可已勾選」一次核可">
          <input type="checkbox" class="pend-check" data-id="${o.id}"></label>
        <h3 style="font-size:.95rem;flex:1;min-width:0">${esc(o.brand)}</h3>
        <span class="oid">#${esc(String(o.id))}</span>
        ${o.valueTwd?`<span class="val">約 ${nt(o.valueTwd)}</span>`:''}</div>
      <div class="meta"><span>投稿者：${esc(o.submitterName||'匿名')}</span>
        <span>${esc(fmtD(o.createdAt))}</span></div>
      <div class="row" style="gap:5px;margin:5px 0">
        <span class="flag">${esc(o.timing)}</span>
        <span class="flag">${esc(FREE_LABEL[o.freeTier])}</span>
        <span class="flag">${esc(MEM_LABEL[o.membershipType])}</span>
        <span class="flag wrap">${o.regions.length?esc(o.regions.join('、')):'未填地區'}</span>
      </div>
      <p class="offer">${esc(o.offer)}</p>
      ${dupHtml(o)}
      <dl class="kv"><dt>提前</dt><dd>${o.advanceDays??'未填'} 天</dd>
        <dt>條件</dt><dd>${esc(o.conditions||'未填')}</dd>
        <dt>來源</dt><dd>${o.bestSource?`${esc(o.bestSource.tierLabel)} <a href="${
          esc(o.bestSource.url)}" target="_blank" rel="noopener nofollow">連結↗</a>`:'未填'}</dd></dl>
      <div class="row" style="margin-top:9px">
        <label class="toggle"><input type="checkbox" class="cv" data-id="${o.id}"> 已查證</label>
        <input class="rn" data-id="${o.id}" placeholder="審核備註" style="flex:1;min-width:140px">
        <button class="btn sm pend-edit" data-id="${o.id}">編輯</button>
        <button class="btn primary sm ap" data-id="${o.id}">核可</button>
        <button class="btn sm rj" data-id="${o.id}">退回</button>
      </div></div>`).join('')
    ||'<div style="color:var(--ink-3);font-size:.86rem;padding:8px 0">目前沒有待審項目——公開投稿送出後才會出現在這裡。</div>';
  // 核可前發現內容需要修正，可以直接編輯——會切到「新增」分頁，改完存檔後
  // 這筆還是待審狀態，回到這裡再核可即可，不用先退回再叫對方重投。
  $$('.pend-edit').forEach(b=>b.onclick=()=>startEditOffer(b.dataset.id, true));
  // 把兩邊沒填的欄位互相補滿（補完這筆投稿通常就可以退回了）
  $$('.pend-dup-fill').forEach(b=>b.onclick=async()=>{
    const pend=list.find(x=>String(x.id)===b.dataset.pend);
    const live=OFFERS.find(x=>String(x.id)===b.dataset.live);
    b.disabled=true;
    const ok=await fillMissingBetween(pend, live);
    b.disabled=false;
    if(!ok) return;
    // 站上那筆改了，列表／卡片都要跟著重畫；待審清單重畫之後按鈕上的數字才會歸零
    const keep=document.querySelector(`.rn[data-id="${b.dataset.pend}"]`)?.value||'';
    await withScrollRestore([
      (async()=>{ await loadOffers(true); render(); })(),
      loadPending(),
    ]);
    // 重畫會清掉輸入框，打到一半的審核備註要留著
    const rn=document.querySelector(`.rn[data-id="${b.dataset.pend}"]`);
    if(rn && keep) rn.value=keep;
  });
  // 判斷是重複的話，退回理由通常就是那一句——直接幫忙填好，按「退回」就送出。
  $$('.pend-dup-note').forEach(b=>b.onclick=()=>{
    const input=document.querySelector(`.rn[data-id="${b.dataset.id}"]`);
    if(!input) return;
    input.value=`重複投稿：站上已經有 ${b.dataset.ref}`;
    input.focus();
  });
  // 批次核可工具列（嵐回饋：待審核清單也要一鍵審核全選）——跟「修改建議
  // 待審」的 editBulkBar 同一套，差別在投稿每一列本來就有自己的「已查證」
  // 勾選框跟「審核備註」輸入框，批次核可時照每一列當下的值送，不會一律
  // 當成未查證／空備註（不然一次核可就把每列個別填好的東西洗掉了）。
  $('#pendBulkBar').classList.toggle('hidden', list.length===0);
  const updatePendBulkBar=()=>{
    const checks=$$('.pend-check');
    const checked=checks.filter(c=>c.checked);
    $('#pendBulkApprove').textContent=`核可已勾選（已選 ${checked.length} 筆）`;
    $('#pendBulkApprove').disabled=checked.length===0;
    $('#pendSelectAll').checked = checks.length>0 && checked.length===checks.length;
  };
  $$('.pend-check').forEach(c=>c.onchange=updatePendBulkBar);
  $('#pendSelectAll').onchange=e=>{
    $$('.pend-check').forEach(c=>c.checked=e.target.checked);
    updatePendBulkBar();
  };
  $('#pendBulkApprove').onclick=async()=>{
    const ids=[...new Set($$('.pend-check').filter(c=>c.checked).map(c=>c.dataset.id))];
    if(!ids.length) return;
    if(!confirm(`一次核可這 ${ids.length} 筆投稿？核可後就會出現在公開的「優惠」分頁。`)) return;
    $('#pendBulkApprove').disabled=true;
    await bulkApproveOffers(ids);
  };
  updatePendBulkBar();
  const act=async(id,st,brand)=>{
    const v=document.querySelector(`.cv[data-id="${id}"]`)?.checked||false;
    const n=document.querySelector(`.rn[data-id="${id}"]`)?.value||'';
    const row=document.querySelector(`.pend-row[data-row="${id}"]`);
    const btns=row?.querySelectorAll('button'); btns?.forEach(b=>b.disabled=true);
    const {error}=await sb.rpc('review_offer',{p_offer_id:Number(id),p_status:st,p_verified:v,p_note:n});
    if(error){
      btns?.forEach(b=>b.disabled=false);
      const hint=/管理員|admin/i.test(error.message)
        ? '（如果你剛把自己設成管理員，要先登出再重新登入一次，網站才會讀到新權限）' : '';
      note($('#pendMsg'),'alert',`審核失敗：${esc(zhErr(error))} ${hint}`);
      return;
    }
    note($('#pendMsg'),'good',`✓ 已${st==='approved'?'核可':'退回'}「${esc(brand)}」`);
    if(row){ row.style.transition='opacity .25s var(--ease)'; row.style.opacity='0'; }
    // row 淡出後的 remove() 之前是獨立、沒被 await 的 setTimeout，跟下面
    // 重載清單／統計的動作是「並行」而不是「先後」——withScrollRestore
    // 記錄／復位捲動位置的當下，row 可能都還沒真的被移除，等它 250ms 後
    // 真的 remove() 掉，畫面高度又變一次，這次變化完全沒被保護到，變成
    // 核可完畫面「先」被復位、「之後」又自己跳一次（嵐回饋：按完核可都
    // 會跳掉）。修法：把淡出等待跟 remove() 也包進 withScrollRestore 的
    // tasks 一起 await，讓復位捲動位置在「所有」高度變化都做完之後才做。
    await withScrollRestore([
      (async()=>{ if(row){ await new Promise(r=>setTimeout(r,250)); row.remove(); } })(),
      (async()=>{
        await loadOffers(true); render(); loadSiteStats(); loadReviewInsights();
        const {data:fresh}=await sb.from('offers').select('id').eq('status','pending');
        const pc2=$('#pendCount'), pqc2=$('#pendQueueCount');
        pc2.textContent=(fresh||[]).length;
        pc2.classList.toggle('hidden',!(fresh||[]).length);
        if(pqc2){ pqc2.textContent=(fresh||[]).length; pqc2.classList.toggle('hidden',!(fresh||[]).length); }
      })()
    ]);
  };
  $$('.ap').forEach(b=>b.onclick=()=>act(b.dataset.id,'approved',
    list.find(o=>String(o.id)===String(b.dataset.id))?.brand||''));
  $$('.rj').forEach(b=>b.onclick=()=>act(b.dataset.id,'rejected',
    list.find(o=>String(o.id)===String(b.dataset.id))?.brand||''));
}

/* ---- 審核分析：核可率、平均審核耗時、待審類別分布、投稿最多的人 ----
   放在待審佇列上面，管理員一進來先看到「現在審核狀況大概怎樣」，
   再往下捲進到實際要一筆一筆核可/退回的清單。 ---- */
let INSIGHTS_STALE=false;
async function loadReviewInsights(){
  if(!LIVE||!myProfile?.is_admin) return;
  const box=$('#reviewInsights');
  // 收起來的時候不要白跑一趟 RPC——審核分析現在預設收合（要審的清單排前面），
  // 展開時才去算，之後每次核可／退回也只有在展開狀態才重算。
  const fold=$('#pendInsightsFold');
  if(fold && !fold.open){ INSIGHTS_STALE=true; return; }
  INSIGHTS_STALE=false;
  const {data,error}=await sb.rpc('admin_review_insights');
  if(error){
    const hint=/function|does not exist/i.test(error.message)?'（Supabase 可能還沒跑 schema_v37_review_insights.sql）':'';
    box.innerHTML=`<div class="note alert">審核分析讀取失敗：${esc(zhErr(error))}${hint}</div>`;
    return;
  }
  const d=data||{};
  const approved=d.approved_count||0, rejected=d.rejected_count||0;
  const reviewed=approved+rejected;
  const rate=reviewed?Math.round(approved/reviewed*100):null;
  const catRows=d.pending_by_category||[];
  const top=d.top_submitters||[];
  // 形式：核可率是「比例」→ 量表；待審類別、投稿最多的人是「比大小」→ 橫條
  box.innerHTML=`<div class="dash-chart viz">
    <div class="bigstat" style="margin-bottom:0">
      <div><div class="v ${rate!=null&&rate>=70?'free':''}" style="font-size:1.5rem">${rate==null?'—':rate+'%'}</div>
        <div class="k">核可率（累積 ${approved} 通過／${rejected} 退回）</div>
        ${rate==null?'':`<div class="vm-track"><span class="vm-fill" style="width:${rate}%"></span></div>`}</div>
      <div><div class="v" style="font-size:1.5rem">${d.avg_review_hours==null?'—':d.avg_review_hours+' 小時'}</div>
        <div class="k">平均審核耗時（投稿到核可/退回）</div></div>
      <div><div class="v" style="font-size:1.5rem">${d.pending_count??0}</div>
        <div class="k">目前待審中</div></div>
    </div>
    ${catRows.length?`<div style="margin-top:16px"><b style="font-size:.85rem">待審類別分布</b>
      <div style="margin-top:10px">${vizBars(catRows.map(r=>({label:r.category, dot:CAT_COLOR[r.category], value:r.count, text:`${r.count} 筆`})))}</div>
      ${vizTable(['類別','待審筆數'], catRows.map(r=>[r.category,r.count]))}</div>`:''}
    ${top.length?`<div style="margin-top:16px"><b style="font-size:.85rem">投稿最多的人（累積）</b>
      <div style="margin-top:10px">${vizBars(top.map((t,i)=>({label:t.name, value:t.count, text:`${t.count} 筆`,
        color:i===0?'var(--accent)':'var(--accent-line)'})))}</div></div>`:''}
  </div>`;
}
// 展開／收合狀態記在這台裝置上，習慣先看圖表的人不用每次重按。
const PEND_FOLD_KEY='sxr_admin_pend_insights';
(()=>{
  const fold=$('#pendInsightsFold');
  if(!fold) return;
  try{ if(localStorage.getItem(PEND_FOLD_KEY)==='1') fold.open=true; }catch(e){}
  fold.addEventListener('toggle',()=>{
    try{ localStorage.setItem(PEND_FOLD_KEY, fold.open?'1':'0'); }catch(e){}
    // 還沒算過（裡面是空的）或收著的時候有人核可／退回過，展開時補算一次
    if(fold.open && (INSIGHTS_STALE || !$('#reviewInsights').innerHTML)) loadReviewInsights();
  });
})();

/* ---- 修改建議待審：民眾對已上架優惠提的修改建議，新舊對照 + 可編輯 + 核可／退回 ----
   「新的內容」那一格直接是輸入框，不是純文字——管理員核可前可以先調整
   （例如民眾打錯字、日期抓錯），核可時送出的是「輸入框當下的值」，不是
   民眾原本送出的那份。offer_edits.patch 本身不會被覆蓋，民眾原始送出的
   內容還留著；只有「實際套用到 offers 的值」跟歷史紀錄的措辭會反映
   管理員是否調整過（見 schema_v42／schema_v40）。 ---- */
const EDIT_FIELD_LABEL={brand:'品牌名稱',offer:'優惠內容',conditions:'使用條件',membership:'會員取得方式',
  timing:'適用期間',advance_days:'提前天數',value_twd:'優惠價值',min_spend:'低消',expected_spend:'預計花費',valid_until:'檔期迄日',
  category:'類別',requires_companion:'需同行',regions:'適用地區',transferable:'本人出示證件',
  membership_type:'會員種類',free_tier:'免費層級',valid_from:'檔期起日',sources:'資料來源',
  hours:'營業時間',hours_note:'營業時間補充'};
// regions/sources 是陣列、requires_companion 是布林值——「新舊對照」畫面原本
// 只处理過純文字/數字欄位，這幾種類型直接 String() 會印出 "true"/"false" 或
// "[object Object]"，這裡跟 editHistoryHtml 共用同一套格式化規則。
function fmtEditVal(v){
  if(v==null||v==='') return '—';
  if(isWeekHours(v)) return hoursLines(v).join('；');     // v179 營業時間
  if(Array.isArray(v)) return v.length?v.map(x=>(x&&typeof x==='object')?(x.url||JSON.stringify(x)):String(x)).join('、'):'—';
  if(v===true) return '是'; if(v===false) return '否';
  return String(v);
}
// offer_edits_pending_preview 的 current_* 欄位對照——跟 OFFER_DIFF_FIELDS
// 保持同一份 16 欄位清單（見 schema_v56），loadPendingEditsPreview（全站
// 預覽區）跟 openDetail 裡「這筆優惠目前的待審修改建議」共用同一套。
const EDIT_CUR_KEY={brand:'brand',offer:'current_offer',conditions:'current_conditions',
  membership:'current_membership',membership_type:'current_membership_type',
  free_tier:'current_free_tier',timing:'current_timing',advance_days:'current_advance_days',
  value_twd:'current_value_twd',min_spend:'current_min_spend',expected_spend:'current_expected_spend',
  valid_from:'current_valid_from',valid_until:'current_valid_until',
  category:'current_category',requires_companion:'current_requires_companion',
  transferable:'current_transferable',regions:'current_regions',sources:'current_sources',
  hours:'current_hours',hours_note:'current_hours_note'};
function editDiffRowsHtml(e){
  return Object.entries(e.patch||{}).map(([k,v])=>`
    <div class="row" style="gap:6px;align-items:flex-start;margin-top:6px">
      <span class="filt-label" style="width:64px">${esc(EDIT_FIELD_LABEL[k]||k)}</span>
      <div style="flex:1;min-width:0;font-size:.82rem">
        <div style="color:var(--ink-3);text-decoration:line-through;overflow-wrap:anywhere;word-break:break-word">${EDIT_CUR_KEY[k]?esc(fmtEditVal(e[EDIT_CUR_KEY[k]])):'（改前內容未提供預覽）'}</div>
        <div style="color:var(--free);font-weight:700;overflow-wrap:anywhere;word-break:break-word">${esc(fmtEditVal(v))}</div>
      </div>
    </div>`).join('');
}
let EDIT_ORIG_PATCH={};   // edit id -> 民眾原始送出的 patch，核可時拿來比對輸入框有沒有被改過
// regions／sources 是陣列，不適合塞進單一文字輸入框讓管理員直接改（存回去
// 會變成逗號字串，跟資料庫的陣列/JSON 型別對不起來）——這兩個欄位核可前
// 就唯讀顯示，管理員如果真的要調整這兩項，退回請對方重新提出即可，不會
// 進到「核可時把輸入框當下的值收集起來」那段邏輯（沒有 edit-patch-field
// 這個 class，就不會被收集，也就不會誤觸發 override）。
function patchFieldInputHtml(editId, field, value){
  if(field==='regions'||field==='sources'||field==='hours')
    // sources 是網址陣列，民眾貼的來源連結常常很長又沒有空白可斷行，
    // overflow-wrap:anywhere 讓它撐滿寬度後換行，不會把整個 row 撐爆
    // 跑版（見上面 .sub-item 那段一樣的問題跟修法）。
    return `<div style="padding:6px 0;color:var(--ink-2);overflow-wrap:anywhere;word-break:break-word">${esc(fmtEditVal(value))}
      <span style="color:var(--ink-3);font-size:.76rem">（此欄位僅供預覽，如需調整請退回）</span></div>`;
  const v = value==null ? '' : String(value);
  const common = `class="edit-patch-field" data-edit="${esc(String(editId))}" data-field="${esc(field)}"`;
  if(field==='advance_days'||field==='value_twd'||field==='min_spend'||field==='expected_spend')
    return `<input type="number" ${common} value="${esc(v)}" style="width:100%;margin-top:2px">`;
  if(field==='valid_until'||field==='valid_from')
    return `<input type="date" ${common} value="${esc(v)}" style="width:100%;margin-top:2px">`;
  if(field==='offer'||field==='conditions'||field==='membership')
    return `<textarea ${common} style="width:100%;margin-top:2px;min-height:52px;overflow:hidden">${esc(v)}</textarea>`;
  return `<input type="text" ${common} value="${esc(v)}" style="width:100%;margin-top:2px">`;
}
// 修改建議的新舊對照框——原本固定 min-height:52px，內容長一點就會被卡在
// 小框框裡要自己捲動才看得完，管理員反應「看不到完整修改內容」。改成
// 依內容實際高度自動撐開（跟輸入框當下的文字內容一樣高），打開清單時
// 跑一次，管理員在框裡繼續打字調整內容時也會跟著長高，不會卡住。
function autoGrowTextareas(root){
  root.querySelectorAll('textarea.edit-patch-field').forEach(el=>{
    const grow=()=>{ el.style.height='auto'; el.style.height=(el.scrollHeight+2)+'px'; };
    grow();
    el.oninput=grow;
  });
}
/* ---- 批次核可修改建議：嵐反應過要能一次選多筆按同意，不用一筆一筆點。
   跟 bulkVerifyOffers 同一套精神，但這裡沒有「同品牌一起套用」的放大效應
   （修改建議是各改各的），直接照勾選的 id 一筆筆送 review_offer_edit，
   一次全部核可時不支援先調整內容——要調整內容還是回到單筆核可那個流程。 ---- */
async function bulkApproveEdits(ids){
  if(!LIVE||!myProfile?.is_admin||!ids.length) return;
  const results=await Promise.all(ids.map(id=>
    sb.rpc('review_offer_edit',{p_edit_id:Number(id),p_status:'approved',p_note:'',p_override_patch:null})));
  const failed=results.filter(r=>r.error);
  if(failed.length){
    note($('#editMsg'),'alert',`${ids.length-failed.length}/${ids.length} 筆核可成功，${failed.length} 筆失敗：${esc(zhErr(failed[0].error))}`);
  } else {
    note($('#editMsg'),'good',`✓ 已核可 ${ids.length} 筆修改建議`);
  }
  // 捲動位置的記錄／復位要包住「所有」會改變畫面高度的動作，loadOffers／
  // render 也算在內——不然萬一它們本身也有副作用改到目前分頁的高度，
  // 記錄 Y 值的時間點就抓早了，withScrollRestore 復位時可能已經跟畫面
  // 實際狀態對不上。
  await withScrollRestore([
    (async()=>{ await loadOffers(true); render(); })(),
    loadPendingEdits(), loadRejected(), loadPendingEditsPreview()
  ]);
}
async function loadPendingEdits(){
  if(!LIVE||!myProfile?.is_admin) return;
  // v179：改前的營業時間也要看得到；v179 還沒跑（沒有這兩欄）就退回不帶的查詢
  const qEdits=extra=>sb.from('offer_edits')
    .select('id,offer_id,proposed_by,patch,reason,source_url,source_tier,created_at,'
      +'offers(brand,offer,conditions,membership,timing,advance_days,value_twd,min_spend,expected_spend,valid_until,'
      +'category,regions,membership_type,free_tier,valid_from,requires_companion,transferable,sources'+extra+')')
    .eq('status','pending').order('created_at',{ascending:true});
  let {data,error}=await qEdits(',hours,hours_note');
  if(error && /hours|expected_spend|42703|column/i.test(error.message||'')) ({data,error}=await qEdits(''));
  if(error && /expected_spend|min_spend|42703|column/i.test(error.message||''))
    ({data,error}=await sb.from('offer_edits')
      .select('id,offer_id,proposed_by,patch,reason,source_url,source_tier,created_at,'
        +'offers(brand,offer,conditions,membership,timing,advance_days,value_twd,valid_until,'
        +'category,regions,membership_type,free_tier,valid_from,requires_companion,transferable,sources)')
      .eq('status','pending').order('created_at',{ascending:true}));
  const ec=$('#editCount');
  if(error){
    const hint=/relation|does not exist|offer_edits/i.test(error.message)?'（Supabase 可能還沒跑 schema_v11_edits.sql）':'';
    $('#editPendingList').innerHTML=`<div class="note alert">讀取失敗：${esc(zhErr(error))}${hint}</div>`;
    ec.classList.add('hidden'); return;
  }
  const list=data||[];
  EDIT_LIST=list;   // v211 自動審核用
  await mergeProfileNames(list, 'proposed_by');
  ec.textContent=list.length; ec.classList.toggle('hidden',!list.length);
  EDIT_ORIG_PATCH={};
  $('#editPendingList').innerHTML = list.length ? list.map(e=>{
    const o=e.offers||{};
    EDIT_ORIG_PATCH[e.id]=e.patch||{};
    const rows=Object.entries(e.patch||{}).map(([k,v])=>`
      <div class="row" style="gap:6px;align-items:flex-start;margin-top:6px">
        <span class="filt-label" style="width:64px;flex-shrink:0">${esc(EDIT_FIELD_LABEL[k]||k)}</span>
        <div style="flex:1;min-width:0;font-size:.82rem">
          <div style="color:var(--ink-3);text-decoration:line-through;overflow-wrap:anywhere;word-break:break-word">${esc(fmtEditVal(o[k]))}</div>
          ${patchFieldInputHtml(e.id,k,v)}
        </div>
      </div>`).join('');
    return `<div class="pend-row" data-edit-row="${e.id}" style="border-top:1px solid var(--line);padding:14px 0">
      <div class="chead"><label class="toggle" style="margin-right:2px"><input type="checkbox" class="edit-check" data-id="${e.id}"></label><h3 style="font-size:.95rem">${esc(o.brand||'（優惠已刪除）')}</h3></div>
      <div class="meta"><span>提議者：${esc(e.profiles?.display_name||'匿名')}</span>
        <span>${esc(fmtD(e.created_at))}</span></div>
      <p class="offer" style="margin-top:6px">原因：${esc(e.reason||'—')}</p>
      <!-- 這裡以前直接把整串網址當連結文字印出來——民眾貼的來源網址常常很長
           （尤其臉書分享連結、中文網址編碼後的 %E5%85%AD... 這種），又沒有可以
           斷行的空格，手機版一遇到這種網址整個版面就被撐寬跑掉，右邊留一大片
           空白。改成跟全站其他「來源」連結一樣，只顯示短字「來源↗」，網址還是
           點得進去，只是不再把整串網址印在畫面上。 -->
      ${e.source_url?`<div class="meta"><span>來源：${safeHref(e.source_url)
        ?`<a href="${esc(safeHref(e.source_url))}" target="_blank" rel="noopener nofollow">來源↗</a>`
        :`<code>${esc(e.source_url)}</code>（不是 http／https 網址，不畫成連結）`}</span></div>`:''}
      ${rows||'<div class="hint" style="margin-top:6px">（沒有偵測到欄位差異）</div>'}
      <div class="row" style="margin-top:10px">
        <input class="en" data-id="${e.id}" placeholder="審核備註" style="flex:1;min-width:140px">
        <button class="btn primary sm eap" data-id="${e.id}">核可</button>
        <button class="btn sm erj" data-id="${e.id}">退回</button>
      </div></div>`;
  }).join('') : '<div style="color:var(--ink-3);font-size:.86rem;padding:8px 0">目前沒有待審的修改建議。</div>';
  autoGrowTextareas($('#editPendingList'));
  // 批次核可工具列：有任何待審項目才顯示，勾選框變動時即時更新已選筆數。
  $('#editBulkBar').classList.toggle('hidden', list.length===0);
  const updateEditBulkBar=()=>{
    const checks=$$('.edit-check');
    const checked=checks.filter(c=>c.checked);
    $('#editBulkApprove').textContent=`核可已勾選（已選 ${checked.length} 筆）`;
    $('#editBulkApprove').disabled=checked.length===0;
    $('#editSelectAll').checked = checks.length>0 && checked.length===checks.length;
  };
  $$('.edit-check').forEach(c=>c.onchange=updateEditBulkBar);
  $('#editSelectAll').onchange=e=>{
    $$('.edit-check').forEach(c=>c.checked=e.target.checked);
    updateEditBulkBar();
  };
  $('#editBulkApprove').onclick=async()=>{
    const ids=[...new Set($$('.edit-check').filter(c=>c.checked).map(c=>c.dataset.id))];
    if(!ids.length) return;
    $('#editBulkApprove').disabled=true;
    await bulkApproveEdits(ids);
  };
  updateEditBulkBar();
  const act=async(id,st)=>{
    const n=document.querySelector(`.en[data-id="${id}"]`)?.value||'';
    const row=document.querySelector(`[data-edit-row="${id}"]`);
    const btns=row?.querySelectorAll('button'); btns?.forEach(b=>b.disabled=true);
    // 核可時把輸入框當下的值收集起來，跟民眾原始送出的 patch 比對——
    // 有被管理員改過才傳 override，沒改過就傳 null，讓 RPC 照民眾原本
    // 送出的內容套用（措辭跟歷史紀錄才會準確反映「有沒有被調整過」）。
    let overridePatch=null;
    if(st==='approved'){
      const orig=EDIT_ORIG_PATCH[id]||{};
      // regions／sources 沒有可編輯輸入框（唯讀預覽，見 patchFieldInputHtml），
      // 從 orig 完整複製一份當底，只有真的有輸入框的欄位才會被下面覆蓋——
      // 不然只要管理員調整了「別的」欄位觸發 override，regions/sources 會
      // 因為沒被收集到而整個從 override 的 patch 裡消失，套用時 RPC 判斷
      // 「patch 沒有這個 key」就會維持優惠原本的值，等於這筆建議修改裡
      // 「改適用縣市」的部分被默默丟掉、核可了卻沒真的套用。
      const finalPatch={...orig}; let changed=false;
      $$(`.edit-patch-field[data-edit="${id}"]`).forEach(inp=>{
        const field=inp.dataset.field;
        let val=inp.value;
        if(field==='advance_days'||field==='value_twd'||field==='min_spend'||field==='expected_spend') val = val===''?null:Number(val);
        else if(field==='valid_until'||field==='valid_from') val = val || null;
        finalPatch[field]=val;
        if(orig[field]!==val) changed=true;
      });
      if(changed) overridePatch=finalPatch;
    }
    const {error}=await sb.rpc('review_offer_edit',{p_edit_id:Number(id),p_status:st,p_note:n,p_override_patch:overridePatch});
    if(error){ btns?.forEach(b=>b.disabled=false); note($('#editMsg'),'alert',`審核失敗：${esc(zhErr(error))}`); return; }
    note($('#editMsg'),'good',`✓ 已${st==='approved'?(overridePatch?'調整後核可':'核可'):'退回'}這筆修改建議`);
    if(row){ row.style.transition='opacity .25s var(--ease)'; row.style.opacity='0'; }
    if(st==='approved'){ await loadOffers(true); render(); }
    // 同 loadPending() 的 act()：row 淡出後的 remove() 要跟重載清單一起
    // await，捲動位置才會在「所有」高度變化都做完之後才復位一次，不會
    // 核可完先跳回原位、250ms 後又因為 row 真的被移除再跳一次。
    await withScrollRestore([
      (async()=>{ if(row){ await new Promise(r=>setTimeout(r,250)); row.remove(); } })(),
      loadPendingEdits(), loadRejected(), loadPendingEditsPreview()
    ]);
  };
  $$('.eap').forEach(b=>b.onclick=()=>act(b.dataset.id,'approved'));
  $$('.erj').forEach(b=>b.onclick=()=>act(b.dataset.id,'rejected'));
}

/* ---- 已退回清單：被退回的投稿 + 被退回的修改建議，記錄投稿日期跟退回日期 ---- */
async function loadRejected(){
  if(!LIVE||!myProfile?.is_admin) return;
  // 跟 loadApproved() 同一個毛病：渲染用的清單各自 .limit(50)，退回總數
  // 一旦超過 100 筆，直接拿 items.length 當標題徽章會比真實總數少。這裡
  // 另外開兩個 exact count 查詢拿真正的投稿／修改建議退回總數。
  const [{data:offs,error:e1},{data:edits,error:e2},{count:offCount,error:ce1},{count:editRejCount,error:ce2}]=await Promise.all([
    sb.from('offers').select('*')
      .eq('status','rejected').order('reviewed_at',{ascending:false}).limit(50),
    sb.from('offer_edits').select('id,offer_id,proposed_by,patch,reason,source_url,created_at,reviewed_at,review_note,'
      +'offers(brand,offer,conditions,membership,timing,advance_days,value_twd,valid_until)')
      .eq('status','rejected').order('reviewed_at',{ascending:false}).limit(50),
    sb.from('offers').select('id',{count:'exact',head:true}).eq('status','rejected'),
    sb.from('offer_edits').select('id',{count:'exact',head:true}).eq('status','rejected')
  ]);
  if(e1||e2){
    const hint=/relation|does not exist|offer_edits/i.test((e2&&e2.message)||'')?'（Supabase 可能還沒跑 schema_v11_edits.sql）':'';
    $('#rejectedList').innerHTML=`<div class="note alert">讀取失敗：${esc(zhErr(e1||e2))}${hint}</div>`;
    $('#rejCount').classList.add('hidden'); $('#rejStats').textContent=''; return;
  }
  await Promise.all([mergeProfileNames(offs, 'submitted_by'), mergeProfileNames(edits, 'proposed_by')]);
  const kv=(k,v)=>`<div class="sub-item"><b>${esc(k)}</b><span class="fact-v">${esc(v??'—')}</span></div>`;
  const items=[
    ...(offs||[]).map(o=>({kind:'offer',id:o.id,oid:o.id,type:'投稿',brand:o.brand,by:o.profiles?.display_name,
      created:o.created_at,reviewed:o.reviewed_at,note:o.review_note,
      detail:kv('優惠內容',o.offer)+kv('使用條件',o.conditions)+kv('會員取得',o.membership)
        +kv('適用期間',o.timing||o.offer_window)+kv('提前天數',o.advance_days==null?'未明訂':o.advance_days+' 天')
        +kv('優惠價值',o.value_twd==null?'未填':nt(o.value_twd))+kv('類別',o.category)
        +kv('適用地區',(o.regions||[]).join('、')||'未確認')
        +kv('來源',((o.sources||[])[0]||{}).url||'未填')})),
    ...(edits||[]).map(e=>({kind:'edit',id:e.id,oid:e.offer_id,type:'修改建議',brand:e.offers?.brand||'（優惠已刪除）',
      by:e.profiles?.display_name,created:e.created_at,reviewed:e.reviewed_at,note:e.review_note,
      detail:kv('修改原因',e.reason)+kv('來源',e.source_url||'未填')
        +Object.entries(e.patch||{}).map(([k,v])=>
          `<div class="sub-item"><b>${esc(EDIT_FIELD_LABEL[k]||k)}</b><span>
             <span style="color:var(--ink-3);text-decoration:line-through">${esc(String((e.offers||{})[k]??'—'))}</span>
             　→　<span style="color:var(--free);font-weight:700">${esc(String(v??'—'))}</span></span></div>`).join('')})),
  ].sort((a,b)=>new Date(b.reviewed||b.created)-new Date(a.reviewed||a.created));

  // 數字統計：總數放在標題旁的小徽章，投稿／修改建議各幾筆放在說明文字下面，
  // 管理員一眼就能看出退回的大部分是新投稿還是修改建議。count 查詢失敗
  // 時退回用手上這批（最多各50筆）湊，好過完全不顯示。
  const rejOfferN=ce1?items.filter(x=>x.kind==='offer').length:(offCount??0);
  const rejEditN=ce2?items.filter(x=>x.kind==='edit').length:(editRejCount??0);
  const rejTotal=rejOfferN+rejEditN;
  $('#rejCount').textContent=rejTotal;
  $('#rejCount').classList.toggle('hidden',!rejTotal);
  $('#rejStats').textContent = rejTotal
    ? `共 ${rejTotal} 筆　·　投稿 ${rejOfferN} 筆　·　修改建議 ${rejEditN} 筆`
      +(items.length<rejTotal?`　·　下方清單僅顯示最新 ${items.length} 筆`:'') : '';

  $('#rejectedList').innerHTML = items.length ? items.map(x=>`
    <div class="rej-row" data-rej="${x.kind}-${x.id}" style="border-top:1px solid var(--line);padding:12px 0">
      <div class="row" style="align-items:baseline">
        <span class="flag">${esc(x.type)}</span>
        ${x.oid?`<span class="oid">#${esc(String(x.oid))}</span>`:''}
        <b style="flex:1 1 auto;min-width:0">${esc(x.brand||'—')}</b>
        <button class="btn sm rej-detail" type="button" data-k="${x.kind}-${x.id}" aria-expanded="false">細節</button>
        <button class="btn sm rej-restore" type="button" data-kind="${x.kind}" data-id="${x.id}">救回重審</button>
        <button class="btn sm rej-delete" type="button" data-kind="${x.kind}" data-id="${x.id}"
          style="border-color:var(--alert-line);color:var(--alert)">刪除</button>
      </div>
      <div class="meta" style="margin-top:4px">
        <span>提出者：${esc(x.by||'匿名')}</span>
        <span>投稿 ${esc(fmtD(x.created))}</span>
        <span>退回 ${esc(fmtD(x.reviewed)||'—')}</span>
      </div>
      <div style="font-size:.82rem;color:var(--ink-2);margin-top:3px">退回原因：${esc(x.note||'（未填備註）')}</div>
      <div class="sub-list hidden" id="rejd-${x.kind}-${x.id}" style="margin-top:8px">${x.detail}</div>
    </div>`).join('')
    : '<div style="color:var(--ink-3);font-size:.86rem">目前沒有被退回的紀錄。</div>';

  $$('.rej-detail').forEach(b=>b.onclick=()=>{
    const open=b.getAttribute('aria-expanded')!=='true';
    b.setAttribute('aria-expanded',String(open));
    b.textContent=open?'收合':'細節';
    $('#rejd-'+b.dataset.k).classList.toggle('hidden',!open);
  });
  $$('.rej-restore').forEach(b=>b.onclick=async()=>{
    if(!confirm('把這筆改回「待審」重新處理？')) return;
    b.disabled=true;
    const fn=b.dataset.kind==='offer'?'restore_offer':'restore_offer_edit';
    const arg=b.dataset.kind==='offer'?{p_offer_id:Number(b.dataset.id)}:{p_edit_id:Number(b.dataset.id)};
    const {error}=await sb.rpc(fn,arg);
    if(error){ b.disabled=false;
      const hint=/function|does not exist/i.test(error.message)?'（Supabase 可能還沒跑 schema_v12_restore.sql）':'';
      note($('#pendMsg'),'alert',`救回失敗：${esc(zhErr(error))}${hint}`); return; }
    note($('#pendMsg'),'good','✓ 已救回，這筆回到待審佇列了。');
    loadPending(); loadPendingEdits(); loadRejected();
  });
  $$('.rej-delete').forEach(b=>b.onclick=async()=>{
    if(!confirm('永久刪除這筆退回的紀錄嗎？刪掉就救不回來了。')) return;
    b.disabled=true;
    const table=b.dataset.kind==='offer'?'offers':'offer_edits';
    const {error}=await sb.from(table).delete().eq('id',b.dataset.id);
    if(error){ b.disabled=false;
      const hint=/relation|does not exist|policy/i.test(error.message)?'（Supabase 可能還沒跑 schema_v17_misc.sql）':'';
      note($('#pendMsg'),'alert',`刪除失敗：${esc(zhErr(error))}${hint}`); return; }
    note($('#pendMsg'),'good','✓ 已永久刪除。');
    loadRejected();
  });
}

/* ---- 管理員刪除優惠（嵐：「管理員要可以刪除優惠」）----
   後台本來只有「下架」（status=archived，資料都留著）。重複匯入、測試資料、
   亂投稿這種東西下架之後還是佔著後台清單，所以另外給一顆「刪除」。
   刪掉救不回來，所以先用 admin_delete_offer(p_confirm:false) 試算，把「會一起
   刪掉幾筆回報／留言／評分／收藏」寫進確認視窗；上面有別人的使用回報時再確認
   一次（那些人的累積省下跟排行榜名次會跟著變少，這種情況通常該用「下架」或「合併」）。 ---- */
async function adminDeleteOffer(id){
  if(!LIVE||!myProfile?.is_admin) return false;
  const {data:prev,error:e1}=await sb.rpc('admin_delete_offer',{p_offer_id:Number(id),p_confirm:false});
  if(e1){
    alert(/function|does not exist/i.test(e1.message||'')
      ? '刪除功能要先在 Supabase 執行 schema_v72_admin_delete_offer.sql。'
      : '刪除失敗：'+zhErr(e1));
    return false;
  }
  const n=k=>Number(prev?.[k]||0);
  const attached=[['筆使用回報','reports'],['則留言','comments'],['個評分','ratings'],
                  ['個收藏','wishlist'],['筆修改建議','edits'],['家分店','stores']]
    .filter(([,k])=>n(k)).map(([l,k])=>`${n(k)} ${l}`).join('、');
  if(!confirm(`永久刪除「${prev?.brand||('#'+id)}」？\n\n會一起刪掉：${attached||'（沒有其他附帶資料）'}\n`
    +'刪掉就救不回來了。只是不想讓它出現在「優惠」分頁的話，用「下架」就好。')) return false;
  if(n('reports') && !confirm(`這筆上面有 ${n('reports')} 筆別人的使用回報。`
    +'\n刪掉之後，那些人的「累積省下」跟排行榜名次都會跟著變少。\n\n確定還是要刪嗎？')) return false;
  const {error}=await sb.rpc('admin_delete_offer',{p_offer_id:Number(id),p_confirm:true});
  if(error){ alert('刪除失敗：'+zhErr(error)); return false; }
  showToast(`已刪除「${prev?.brand||('#'+id)}」`);
  return true;
}

/* ---- 已通過清單：核可上架的投稿，點列可看完整細節，也可以直接下架 ---- */
let APPROVED_FALLBACK={};
async function loadApproved(){
  if(!LIVE||!myProfile?.is_admin) return;
  // 標題旁徽章／統計文字要是「真正的總數」，不能拿下面這份為了畫面效能
  // 只抓最新 200 筆的清單去算——已上架優惠一旦超過 200 筆，用 list.length
  // 湊出來的總數／使用者投稿數／系統匯入數就會被悄悄砍到只剩 200 出頭，
  // 跟「站台儀表板」的「上架優惠數」、「審核分析」的「核可率」（兩者都是
  // 真正 count(*) where status='approved'，定義完全一樣）對不起來，變成
  // celine 回饋的「總核可筆數不統一」。這裡另外開兩個 exact count 查詢
  // 拿真正的總數／使用者投稿數，跟下面實際渲染用的 200 筆清單分開算。
  const [{data,error},{count:totalN,error:ce1},{count:userNExact,error:ce2}]=await Promise.all([
    sb.from('offers').select('*')
      .eq('status','approved').order('reviewed_at',{ascending:false}).limit(200),
    sb.from('offers').select('id',{count:'exact',head:true}).eq('status','approved'),
    sb.from('offers').select('id',{count:'exact',head:true})
      .eq('status','approved').not('submitted_by','is',null)
  ]);
  if(error){
    $('#approvedList').innerHTML=`<div class="note alert">讀取失敗：${esc(zhErr(error))}</div>`;
    $('#apCount').classList.add('hidden'); $('#apStats').textContent=''; return; }
  let list=data||[];
  await mergeProfileNames(list, 'submitted_by');
  APPROVED_FALLBACK={};
  list.forEach(r=>{ APPROVED_FALLBACK[r.id]=fromRow(r); });
  // count 查詢萬一失敗（例如很舊的資料庫版本），退回用手上這 200 筆湊，
  // 好過完全不顯示；正常情況下都拿得到準確的 totalN/userNExact。
  const total=ce1?list.length:(totalN??list.length);
  const userN=ce2?list.filter(o=>o.submitted_by).length:(userNExact??0);
  const sysN=total-userN;
  $('#apCount').textContent=total;
  $('#apCount').classList.toggle('hidden',!total);
  $('#apStats').textContent = total
    ? `共 ${total} 筆　·　使用者投稿 ${userN} 筆　·　系統匯入 ${sysN} 筆`
      +(list.length<total?`　·　下方清單僅顯示最新 ${list.length} 筆`:'') : '';
  // 沒有 submitted_by 的是一開始用 seed.py／爬蟲匯入的，不是真的「匿名使用者」投稿，
  // 這裡分開標示，管理員也能用上面的下拉篩選只看其中一種。
  const src=$('#apSourceFilter').value;
  if(src==='user') list=list.filter(o=>o.submitted_by);
  else if(src==='system') list=list.filter(o=>!o.submitted_by);
  $('#approvedList').innerHTML=list.length?list.map(o=>`
    <div class="rep ap-click" data-id="${o.id}" style="cursor:pointer">
      <span>${esc(fmtD(o.reviewed_at||o.created_at))}</span>
      <span class="oid">#${esc(String(o.id))}</span>
      <b style="flex:1 1 auto;min-width:0">${esc(o.brand)}</b>
      <span style="color:var(--ink-3);font-size:.78rem">${o.submitted_by?esc(o.profiles?.display_name||'匿名'):'系統匯入'}</span>
      ${o.verified?'<span class="flag ok-flag">已查證</span>':''}
      <button class="btn sm ap-archive" data-id="${o.id}">下架</button>
      <button class="btn sm ap-delete" data-id="${o.id}"
        style="border-color:var(--alert-line);color:var(--alert)">刪除</button>
    </div>`).join('') : '<div style="color:var(--ink-3);font-size:.86rem">這個篩選條件下沒有已上架的投稿。</div>';
  $$('.ap-click').forEach(row=>row.onclick=()=>openDetail(row.dataset.id, APPROVED_FALLBACK[row.dataset.id]));
  $$('.ap-archive').forEach(b=>b.onclick=async(e)=>{
    e.stopPropagation();
    if(!confirm('把這筆下架嗎？下架後就不會出現在公開的「優惠」分頁。')) return;
    b.disabled=true;
    const {error}=await sb.rpc('review_offer',{p_offer_id:Number(b.dataset.id),p_status:'archived'});
    if(error){ b.disabled=false; alert('下架失敗：'+zhErr(error)); return; }
    loadApproved(); loadOffers(true).then(render);
  });
  $$('.ap-delete').forEach(b=>b.onclick=async(e)=>{
    e.stopPropagation();
    b.disabled=true;
    const ok=await adminDeleteOffer(b.dataset.id);
    b.disabled=false;
    if(ok){ loadApproved(); loadOffers(true).then(render); }
  });
}
$('#apSourceFilter').onchange=loadApproved;

/* ---- 使用回報清單：讓管理員看到大家「我用過了」的成功/失敗回報 ---- */
async function loadUsageReportsAdmin(){
  if(!LIVE||!myProfile?.is_admin) return;
  const onlyFail=$('#urOnlyFail').checked, onlyUnverified=$('#urOnlyUnverified').checked;
  // 同樣是 v44 收緊 profiles 讀取權限後沒跟著改掉的舊寫法，直接 embed
  // profiles(display_name) 撈不到別人的暱稱——改成另外查 profiles_public 再合併。
  const {data,error}=await sb.from('usage_reports')
    .select('id,used_on,result,store,note,saved_twd,created_at,offer_id,user_id,'
      +'offers(brand,verified,status)')
    .order('created_at',{ascending:false}).limit(100);
  if(error){
    $('#usageReportList').innerHTML=`<div class="note alert">讀取失敗：${esc(zhErr(error))}</div>`;
    $('#urCount').classList.add('hidden'); return;
  }
  const R={success:['成功','ok'],partial:['部分成功','partial'],failed:['失敗','fail']};
  let list=data||[];
  await mergeProfileNames(list, 'user_id');
  const failCount=list.filter(r=>r.result!=='success').length;
  $('#urCount').textContent=failCount; $('#urCount').classList.toggle('hidden',!failCount);
  if(onlyFail) list=list.filter(r=>r.result!=='success');
  if(onlyUnverified) list=list.filter(r=>!r.offers?.verified);
  // 手機版一行塞太多東西（日期／品牌／結果／金額／備註／回報者／按鈕）會擠到互相
  // 重疊看不清楚，改成兩行式的 sub-item 排版：第一行是重點（品牌＋結果＋金額），
  // 第二行放次要資訊，文字自然換行不會疊在一起。
  const rowHtml=r=>{
    const o=r.offers;
    // 原本只有「成功」的回報才能查證，但失敗/部分成功的回報通常也代表
    // 這筆優惠是真的存在（只是條件跟寫的不太一樣），管理員照樣可能想直接
    // 標記已查證，不用限定 result==='success' 才顯示勾選框。
    const canSuggestVerify = o && o.status==='approved' && !o.verified;
    const clickable = o && o.status==='approved';
    return `<div class="sub-item${clickable?' ur-row':''}" ${clickable?`data-oid="${esc(r.offer_id)}"`:''}
      style="${clickable?'cursor:pointer':''}">
      ${canSuggestVerify?`<input type="checkbox" class="ur-check" data-id="${esc(r.offer_id)}" style="margin-right:8px;vertical-align:middle" onclick="event.stopPropagation()">`:''}
      <b>${esc(o?.brand||'（已刪除）')}</b><span class="oid">#${esc(String(r.offer_id))}</span>
      <span>
        <span class="${R[r.result][1]}">${R[r.result][0]}</span>
        ${r.saved_twd?`　省 ${nt(r.saved_twd)}`:''}
        ${r.store?`　門市：${esc(r.store)}`:''}
        <br><span style="color:var(--ink-3);font-size:.78rem">${esc(r.used_on)}　${esc(r.profiles?.display_name||'匿名')}</span>
        ${r.note?`<br><span style="color:var(--ink-3);font-size:.78rem">備註：${esc(r.note)}</span>`:''}
        ${canSuggestVerify?`<br><span style="color:var(--ink-3);font-size:.78rem">尚未查證</span>`:''}
      </span>
    </div>`;
  };
  if(!list.length){
    const why=onlyFail&&onlyUnverified?'符合「失敗／部分成功」加「未查證」':onlyFail?'失敗／部分成功':onlyUnverified?'未查證':'';
    $('#usageReportList').innerHTML=`<div style="color:var(--ink-3);font-size:.86rem">目前沒有${why?why+'的':''}使用回報。</div>`;
    $('#urBulkBar').classList.add('hidden');
    return;
  }
  const VISIBLE=15;
  const shown=list.slice(0,VISIBLE).map(rowHtml).join('');
  const rest=list.slice(VISIBLE);
  $('#usageReportList').innerHTML = shown
    + (rest.length?`<div class="hidden" id="urRest">${rest.map(rowHtml).join('')}</div>
       <button class="btn sm lb-showmore" type="button" data-target="urRest" aria-expanded="false">顯示全部 ${list.length} 筆（還有 ${rest.length} 筆）</button>`:'');
  wireShowMore($('#usageReportList'));
  $$('.ur-row').forEach(row=>row.onclick=()=>{
    const id=row.dataset.oid;
    if(id) openDetail(id);
  });
  // 批次查證工具列：有任何未查證的回報才顯示，勾選框變動時即時更新已選筆數。
  const updateBulkBar=()=>{
    const checks=$$('.ur-check');
    const checked=checks.filter(c=>c.checked);
    $('#urBulkBar').classList.toggle('hidden', checks.length===0);
    $('#urBulkVerify').textContent=`一鍵標記已查證（已選 ${checked.length} 筆）`;
    $('#urBulkVerify').disabled=checked.length===0;
    $('#urSelectAll').checked = checks.length>0 && checked.length===checks.length;
  };
  $$('.ur-check').forEach(c=>c.onchange=updateBulkBar);
  $('#urSelectAll').onchange=e=>{
    $$('.ur-check').forEach(c=>c.checked=e.target.checked);
    updateBulkBar();
  };
  $('#urBulkVerify').onclick=async()=>{
    const ids=[...new Set($$('.ur-check').filter(c=>c.checked).map(c=>c.dataset.id))];
    if(!ids.length) return;
    $('#urBulkVerify').disabled=true;
    await bulkVerifyOffers(ids);
  };
  updateBulkBar();
}
$('#urOnlyFail').onchange=loadUsageReportsAdmin;
$('#urOnlyUnverified').onchange=loadUsageReportsAdmin;

/* ---- 管理員留言通知：全站最新留言一覽，方便抓不當內容 ----
   v44 把 profiles 表收緊成「只能看自己那列，或你是管理員」之後，這裡沒有
   跟著改，一直還是舊寫法直接 embed profiles(display_name)——結果留言者
   名字全部變成撈不到、顯示成「匿名」，看起來就像這個功能壞掉了。跟
   openDetail() 那邊已經修過的做法一樣：先撈留言本身，再另外查一次
   profiles_public（不受收緊影響，本來就是設計成公開讀）把暱稱補回去。 */
async function loadAdminCommentList(){
  if(!LIVE||!myProfile?.is_admin) return;
  const {data,error}=await sb.from('comments')
    .select('id,body,created_at,is_hidden,offer_id,user_id,offers(brand)')
    .order('created_at',{ascending:false}).limit(30);
  if(error){
    $('#adminCommentList').innerHTML=`<div class="note alert">讀取失敗：${esc(zhErr(error))}</div>`;
    $('#cmCount').classList.add('hidden'); return;
  }
  const list=data||[];
  await mergeProfileNames(list, 'user_id');
  $('#cmCount').textContent=list.length; $('#cmCount').classList.toggle('hidden',!list.length);
  $('#adminCommentList').innerHTML=list.length?list.map(c=>`
    <div class="sub-item admin-cm-row" data-offer="${esc(c.offer_id)}" style="cursor:pointer">
      <b>${esc(c.offers?.brand||'（已刪除）')}${c.is_hidden?' <span class="lbl" style="color:var(--alert)">已隱藏</span>':''}</b>
      <span>${esc(c.profiles?.display_name||'匿名')}${adminEmailBtnHtml(c.user_id)}：${esc(c.body)}
        <br><span style="color:var(--ink-3);font-size:.74rem">${esc(fmtDT(c.created_at))}</span></span>
    </div>`).join('') : '<div style="color:var(--ink-3);font-size:.86rem">目前沒有留言。</div>';
  wireAdminEmailBtns($('#adminCommentList'));
  $$('.admin-cm-row').forEach(row=>row.onclick=()=>{
    const id=row.dataset.offer;
    if(id) openDetail(id);
  });
}

/* ---- 問題回報／建議清單：用 admin_list_feedback() RPC，這樣才能連 auth.users
   一起查到已登入使用者綁定的信箱，不用靠他自己填的聯絡方式那欄 ---- */
const FB_TYPE_LABEL={bug:'問題回報',suggestion:'建議',duplicate:'🔁 重複的優惠',praise:'💬 一句回饋'};
let FB_ROWS=[];

/* ---- 「重複的優惠」回報 → 一鍵合併（嵐：「有人回報重複的優惠，我要可以一鍵全部合併」）----
   回報內容長這樣：「#515 武藏野森 這筆跟別筆重複：#372 武藏野森珈琲Diner #516 武藏野森珈琲」。
   先把裡面所有 #編號 撈出來；沒附編號、只寫店名的（「這筆跟別筆重複：唐吉訶德 DON DON DONKI」）
   再拿冒號後面那段去查一次店名——只在編號不足兩筆時才查，避免自作聰明把不相干的店拖進來。

   保留哪一張：回報次數最多的那張（資料最多），一樣多就留編號小的（先投的那張）。
   跟合併面板的 mergeSuggestions() 同一套規則，兩個地方給的答案要一致。 */
function dupTargets(msg){
  const text=String(msg||'');
  const ids=[...String(text).matchAll(/#(\d+)/g)].map(m=>Number(m[1]));
  const found=[], missing=[];
  [...new Set(ids)].forEach(id=>{
    const o=OFFERS.find(x=>Number(x.id)===id);
    if(o){ if(!found.some(f=>f.id===o.id)) found.push(o); }
    else missing.push(id);          // 已經被併掉／下架／刪掉了
  });
  if(found.length<2){
    const tail=(text.split(/重複[：:]/).pop()||'').replace(/#\d+/g,' ').trim();
    if(tail.length>=2){
      const o=mergeFind(tail);
      if(o && !found.some(f=>f.id===o.id)) found.push(o);
    }
  }
  if(found.length<2) return {ok:false, found, missing};
  const sorted=found.slice().sort((a,b)=>(b.reportCount||0)-(a.reportCount||0) || Number(a.id)-Number(b.id));
  return {ok:true, keep:sorted[0], drops:sorted.slice(1), found, missing};
}
function dupPlanText(t){
  return `${mergeOfferLabel(t.keep)}　←　${t.drops.map(mergeOfferLabel).join('、')}`;
}
/* 真的去合併。回傳 {ok, moved} 或 {ok:false, error}。
   一次一筆、照順序來——admin_merge_offers 是一對一的，而且中途失敗時
   已經搬過去的那幾筆要留著（資料沒有遺失，只是還有幾筆沒併完）。 */
async function runDupMerge(t){
  const moved={reports:0, comments:0, ratings:0, wishlist:0};
  for(const d of t.drops){
    const {data,error}=await sb.rpc('admin_merge_offers',{p_keep:Number(t.keep.id), p_drop:Number(d.id)});
    if(error) return {ok:false, error, moved};
    const r=data||{};
    moved.reports+=r.reports||0; moved.comments+=r.comments||0;
    moved.ratings+=r.ratings||0; moved.wishlist+=r.wishlist||0;
  }
  return {ok:true, moved};
}
function mergeErrText(error){
  return /function|does not exist/i.test(error.message||'')
    ? '合併功能要先在 Supabase 執行 schema_v70_split_groups_merge_avatars.sql。'
    : '合併失敗：'+zhErr(error);
}
/* 合併完把那則回報標成已完成，順手寫清楚併了哪幾筆——登入的回報者會在通知裡看到。
   合併本身已經成功了，所以這一步失敗不算失敗，只是狀態沒更新。 */
async function resolveDupFeedback(f, t, moved){
  const reply=`已經把 ${t.drops.map(mergeOfferLabel).join('、')} 併進 ${mergeOfferLabel(t.keep)}，`
    +`回報、留言、評分、收藏都搬過去了。謝謝你回報！`;
  const {error}=await sb.rpc('admin_resolve_feedback',{p_id:Number(f.id), p_reply:reply});
  return !error;
}
async function loadFeedbackList(){
  if(!LIVE||!myProfile?.is_admin) return;
  const {data,error}=await sb.rpc('admin_list_feedback');
  if(error){
    const hint=/relation|does not exist|function|admin_list_feedback/i.test(error.message)
      ?'（Supabase 可能還沒跑 schema_v30_feedback_and_edit_preview.sql）':'';
    $('#fbList').innerHTML=`<div class="note alert">讀取失敗：${esc(zhErr(error))}${hint}</div>`;
    $('#fbCount').classList.add('hidden'); return;
  }
  FB_ROWS=data||[];
  renderFbList();
}
function renderPraiseList(){
  const rows=FB_ROWS.filter(f=>f.type==='praise')
    .sort((a,b)=>new Date(b.created_at)-new Date(a.created_at));
  const n=$('#praiseCount');
  if(n){ n.textContent=rows.length; n.classList.toggle('hidden', !rows.length); }
  const box=$('#praiseList'); if(!box) return;
  box.innerHTML = rows.length ? rows.map(f=>`<div class="praise-row">
      <div class="praise-msg">${esc(f.message)}</div>
      <div class="meta"><span>${esc(fmtDT(f.created_at))}</span>
        ${f.display_name?`<span>${esc(f.display_name)}</span>`:''}</div>
      ${fbReplyHtml(f)}
    </div>`).join('')
    : '<div style="color:var(--ink-3);font-size:.86rem">還沒有人寫。</div>';
  wireFbReply(box);
}
function renderFbList(){
  renderPraiseList();
  const filter=$('#fbTypeFilter').value;
  const sf=$('#fbStatusFilter')?.value||'active';
  // 一句回饋另外一塊（v175），這裡只剩要處理的：問題回報、建議、重複
  const FB_WORK=FB_ROWS.filter(f=>f.type!=='praise');
  let data=filter==='all'?FB_WORK:FB_WORK.filter(f=>(f.type||'bug')===filter);
  // 狀態：未完成＝待處理（open），修改中＝in_progress（schema_v68），已完成＝resolved
  // active＝「還要做的事」＝未完成＋修改中，是預設值（celine）
  if(sf==='active') data=data.filter(f=>f.status!=='resolved');
  else if(sf!=='all') data=data.filter(f=>f.status===sf);
  const open=FB_WORK.filter(f=>f.status!=='resolved' && (filter==='all'||(f.type||'bug')===filter));
  $('#fbCount').textContent=open.length; $('#fbCount').classList.toggle('hidden',!open.length);
  // 還沒處理完的「重複的優惠」回報，先算好各自要併哪幾筆（下面的按鈕跟上面那條都要用）
  const dupMap=new Map();
  data.forEach(f=>{ if((f.type||'bug')==='duplicate' && f.status!=='resolved') dupMap.set(f.id, dupTargets(f.message)); });
  $('#fbList').innerHTML=data.length?data.map(f=>{
    const acct=f.account_email||f.email||'';
    const dup=dupMap.get(f.id);
    return `
    <div class="rep" style="align-items:flex-start">
      <div style="flex:1 1 auto;min-width:0">
        <div>
          <span class="flag${f.type==='suggestion'?' ok-flag':' alert'}" style="margin-right:4px">${esc(FB_TYPE_LABEL[f.type||'bug'])}</span>
          <span class="flag${f.status==='resolved'?' ok-flag':''}"${f.status==='in_progress'?' style="background:var(--alert-bg);color:var(--alert);border-color:var(--alert-line)"':''}>${
            f.status==='resolved'?'✓ 已完成':f.status==='in_progress'?'🔧 修改中':'⏳ 未完成'}</span>
        </div>
        <div class="fb-msg" style="margin-top:4px;${f.status==='resolved'?'color:var(--ink-3);text-decoration:line-through':''}">${esc(f.message)}</div>
        ${dup?(dup.ok
          ? `<div class="fb-plan">合併後會變成 <b>${esc(dupPlanText(dup))}</b>${
              dup.missing.length?`　<span class="dim">（${dup.missing.map(i=>'#'+i).join('、')} 已經不在站上了）</span>`:''}</div>`
          : `<div class="fb-plan dim">認不出要併哪兩筆${dup.missing.length?`（${dup.missing.map(i=>'#'+i).join('、')} 已經不在站上了）`:''}，請用下面「合併重複的優惠」面板自己挑。</div>`)
        :''}
        ${f.status==='resolved'?fbReplyHtml(f):''}
        <div class="meta" style="margin-top:2px">
          <span>${esc(fmtDT(f.created_at))}</span>
          ${f.display_name?`<span>${esc(f.display_name)}</span>`:''}
          ${acct?`<span>${esc(acct)}${f.account_email?'（帳號信箱）':''}</span>`:'<span>未登入的訪客</span>'}
          ${f.page?`<span style="color:var(--ink-3)">${esc(f.page)}</span>`:''}
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;flex:none">
        ${dup?.ok?`<button class="btn sm primary fb-merge" data-id="${f.id}">🔁 一鍵合併這 ${dup.found.length} 筆</button>`:''}
        ${f.status==='open'?`<button class="btn sm fb-toggle" data-id="${f.id}" data-status="in_progress">🔧 修改中</button>`:''}
        ${f.status!=='resolved'?`<button class="btn sm fb-toggle" data-id="${f.id}" data-status="resolved" data-hasuser="${f.account_email?'1':'0'}">標記已完成</button>`:''}
        ${f.status!=='open'?`<button class="btn sm fb-toggle" data-id="${f.id}" data-status="open">改回未完成</button>`:''}
      </div>
    </div>`;}).join('') : '<div style="color:var(--ink-3);font-size:.86rem">目前沒有符合的內容。</div>';
  wireFbReply($('#fbList'));
  $$('.fb-toggle').forEach(b=>b.onclick=async()=>{
    if(b.dataset.status==='resolved'){
      // 標記已處理：可以順手留一句回覆，登入的送出者會在站內通知看到；
      // 沒填就用 RPC 內建的預設訊息，訪客（沒有帳號）不會插通知，純粹只更新狀態。
      const reply=prompt(b.dataset.hasuser==='1'
        ?'要順便留句回覆給對方嗎？他會在通知裡看到（可留空用預設訊息）：'
        :'這則是訪客送的，沒有帳號收不到通知，留言只是紀錄用（可留空）：','');
      if(reply===null) return;
      b.disabled=true;
      const {error}=await sb.rpc('admin_resolve_feedback',{p_id:Number(b.dataset.id),p_reply:reply});
      if(error){ b.disabled=false; alert('更新失敗：'+zhErr(error)); return; }
    }else{
      b.disabled=true;
      const {error}=await sb.from('site_feedback').update({status:b.dataset.status}).eq('id',b.dataset.id);
      if(error){
        b.disabled=false;
        alert(b.dataset.status==='in_progress' && /check|constraint|violates/i.test(error.message)
          ? '「修改中」要先在 Supabase 執行 schema_v68_feedback_in_progress.sql。'
          : '更新失敗：'+zhErr(error));
        return;
      }
    }
    loadFeedbackList();
  });

  /* ---- 一鍵合併：單則，以及整批 ---- */
  const mergeOne=async(f,t)=>{
    const r=await runDupMerge(t);
    if(!r.ok) return {ok:false, text:`${mergeOfferLabel(t.keep)}：${mergeErrText(r.error)}`};
    await resolveDupFeedback(f, t, r.moved);
    return {ok:true, moved:r.moved, n:t.drops.length};
  };
  $$('.fb-merge').forEach(b=>b.onclick=async()=>{
    const f=data.find(x=>String(x.id)===String(b.dataset.id)), t=dupMap.get(f?.id);
    if(!f||!t?.ok) return;
    if(!confirm(`確定合併嗎？\n\n保留：${mergeOfferLabel(t.keep)}\n併進去：${t.drops.map(mergeOfferLabel).join('\n　　　　')}\n\n`
      +`併掉那幾張的回報、留言、評分、收藏會搬到保留的那張，然後下架。這則回報也會標成已完成。`)) return;
    b.disabled=true; b.textContent='合併中…';
    const r=await mergeOne(f,t);
    if(!r.ok){ b.disabled=false; b.textContent='🔁 再試一次'; note($('#fbMsg2'),'alert',esc(r.text)); return; }
    note($('#fbMsg2'),'good',`✓ 已合併 ${r.n} 筆到 ${esc(mergeOfferLabel(t.keep))}：搬了 ${r.moved.reports} 筆回報、${r.moved.comments} 則留言、${r.moved.ratings} 個評分、${r.moved.wishlist} 個收藏。`);
    await loadOffers(true); render();
    loadFeedbackList();
  });

  // 整批：兩則以上才出現，不然跟上面那顆按鈕重複
  const bulk=[...dupMap.entries()].map(([id,t])=>({f:data.find(x=>x.id===id), t})).filter(x=>x.f&&x.t.ok);
  const bar=$('#fbBulkBar');
  bar.classList.toggle('hidden', bulk.length<2);
  if(bulk.length>=2){
    bar.innerHTML=`<button type="button" class="btn primary" id="btnFbMergeAll">🔁 一鍵合併全部（${bulk.length} 則）</button>
      <div class="hint" style="margin-top:6px">${bulk.map(x=>esc(dupPlanText(x.t))).join('<br>')}</div>`;
    $('#btnFbMergeAll').onclick=async()=>{
      if(!confirm(`確定一次合併這 ${bulk.length} 則回報指到的優惠嗎？\n\n`
        +bulk.map(x=>`保留 ${mergeOfferLabel(x.t.keep)}　←　${x.t.drops.map(mergeOfferLabel).join('、')}`).join('\n')
        +`\n\n併掉的那幾張的回報、留言、評分、收藏都會搬到保留的那張，然後下架。這幾則回報也會標成已完成。`)) return;
      const btn=$('#btnFbMergeAll'); btn.disabled=true;
      let done=0; const fails=[];
      for(const x of bulk){
        btn.textContent=`合併中…（${done+1}/${bulk.length}）`;
        const r=await mergeOne(x.f, x.t);
        if(r.ok) done++; else fails.push(r.text);
      }
      note($('#fbMsg2'), fails.length?'alert':'good',
        `${done?`✓ 合併了 ${done} 則。`:''}${fails.length?`有 ${fails.length} 則沒成功：<br>${fails.map(esc).join('<br>')}`:''}`);
      await loadOffers(true); render();
      loadFeedbackList();
    };
  }
}
/* 兩個篩選條件都記在這台裝置上（celine：「保留前一次關閉網頁的狀態」）。
   每次處理完一則就重畫清單，如果不記住，每次回來都要重選一次。 */
const FB_FILTER_KEY='sxr_fb_filters';
function saveFbFilters(){
  try{ localStorage.setItem(FB_FILTER_KEY, JSON.stringify(
    {type:$('#fbTypeFilter').value, status:$('#fbStatusFilter').value})); }catch{}
}
function restoreFbFilters(){
  let v={};
  try{ v=JSON.parse(localStorage.getItem(FB_FILTER_KEY)||'{}')||{}; }catch{}
  const set=(sel,val)=>{
    const el=$(sel);
    // 存下來的值如果已經不存在（選項改過），就維持 HTML 裡的預設值
    if(el && val && [...el.options].some(o=>o.value===val)) el.value=val;
  };
  set('#fbTypeFilter', v.type);
  set('#fbStatusFilter', v.status);
}
restoreFbFilters();
$('#fbTypeFilter').onchange=()=>{ saveFbFilters(); renderFbList(); };
$('#fbStatusFilter').onchange=()=>{ saveFbFilters(); renderFbList(); };

/* ---- 站台儀表板 ---- */
/* ===================================================================== */
/* ---- 回饋問卷（v62）----
   celine：想要一個跳出來讓使用者填的回饋問卷，固定在「我的」分頁，新使用者也會被引導
   去填，未來當作品集用的回饋。要求逐條對應：
   - 填法越簡單越好 → 全部是點選按鈕，只有最後一格「還想說的話」是選填文字
   - 問喜歡哪些功能、最常用哪些功能 → 兩題分開，都是複選
   - 可以重複填（不同時間有不同感受）→ 每次都是新的一份；資料庫限制同一台裝置／會員
     24 小時一份，避免被灌票
   - 訪客也能填
   - 引導小卡片：第 2 次來、第一次收藏／回報成功、這次停留滿 5 分鐘，任一個條件就出現，
     每次打開網站最多一次；「之後再說」7 天內不再出現；填完 30 天內不主動跳
   題目改版時把 SURVEY_VERSION 往上加，後台統計跟 CSV 就分得出新舊版本的答案。 ---- */
const SURVEY_VERSION='v3';
const SURVEY_FACES=[['1','😣','很差'],['2','🙁','不太好'],['3','😐','普通'],['4','🙂','不錯'],['5','😍','超喜歡']];
const SURVEY_ASPECTS=[['score_find','找優惠方便'],['score_accuracy','資訊正確'],['score_mobile','手機好用'],['score_look','畫面好看']];
const SURVEY_FEATURES=[['browse','瀏覽／篩選優惠'],['wishlist','待辦清單'],['report','回報使用狀況'],
  ['comment','留言／評分'],['leaderboard','排行榜'],['submit','投稿新優惠'],['map','Google 地圖找分店'],
  ['deadline','生日提醒／入會死線']];
const SURVEY_SOURCES=[['threads','Threads'],['instagram','Instagram'],['facebook','Facebook'],
  ['friend','朋友推薦'],['search','Google 搜尋'],['other','其他']];
// v2（v63）：celine 想多問一些問題、一樣用點的。新題目統一存進 extra（jsonb），
// 單選存字串、複選存陣列；以後加題目只要改這裡，不用再跑 SQL。
// exclusive：像「都沒有」這種選項，點了會清掉同一題其他選項（反過來也是）。
const SURVEY_EXTRA=[
  // 嵐：「多久來一次」大家都會是生日月才來，要分成生日月／非生日月才看得出差別；
  // 「用過好幾個」也要分出 3 個以上
  {key:'visit_freq', title:'你多久會來一次壽星日？', opts:[['first','第一次來'],
    ['bday_daily','生日月幾乎每天'],['bday_weekly','生日月每週幾次'],['bday_once','生日月來個一兩次'],
    ['off_often','不是生日月也常來'],['off_sometimes','不是生日月偶爾來']], chart:'ordered'},
  {key:'used_offer', title:'你有真的去用過在這裡找到的優惠嗎？', opts:[['many','用過 3 個以上'],
    ['few','用過 1–2 個'],['planning','還沒，但打算去'],['not_yet','還沒有']], chart:'ordered'},
  {key:'vs_self', title:'跟自己上網查比起來，找優惠有變快嗎？', opts:[['much','快很多'],['bit','快一點'],
    ['same','差不多'],['slower','比較慢']], chart:'diverging', neg:['slower'], mid:'same', pos:['bit','much'],
    leftLabel:'比較慢', rightLabel:'變快'},
  {key:'want_types', title:'你最想看到哪類優惠？（可複選）', multi:true, opts:[['food','餐廳／吃到飽'],['drink','飲料甜點'],
    ['beauty','美妝保養'],['fun','娛樂休閒'],['stay','住宿旅遊'],['shopping','購物商場'],['free','免消費就能拿']]},
  {key:'decide', title:'決定要不要去用一個優惠，你最看重什麼？（可複選）', multi:true, opts:[['no_spend','不用消費'],
    ['value','省下的金額'],['near','離家近'],['easy','兌換簡單'],['reviews','別人的回報／留言'],['long_period','期限夠長']]},
  {key:'problems', title:'你遇過哪些問題？（可複選）', multi:true, opts:[['outdated','資訊過期或不對'],
    ['cant_find','找不到想要的店'],['too_many','優惠太多看不完'],['confusing','不太會用'],['slow','載入很慢'],
    ['login','登入麻煩'],['none','都沒有 👍',true]]},
  {key:'wish_next', title:'最希望壽星日接下來加什麼？（可複選）', multi:true, opts:[['nearby','找離我最近的分店'],
    ['remind','生日前通知提醒'],['more_shops','更多店家'],['expire','優惠快到期提醒'],['plan','幫我排生日當天行程'],
    ['friends','跟朋友一起揪']]},
  {key:'age', title:'你的年紀？', opts:[['u18','18 歲以下'],['18_24','18–24'],['25_34','25–34'],['35_44','35–44'],
    ['45p','45 歲以上'],['secret','不想說']], chart:'columns'}
];
// 嵐：「多久來一次」表單跟結果顯示的選項不一樣——結果裡混著題目改版前的舊答案（英文代號）。
// 舊答案沒辦法準確換算成新選項，所以照原本的意思翻成中文、標「舊版選項」另外列出來。
const SURVEY_LEGACY_LABELS={birthday_month:'生日月才來', monthly:'每個月', weekly:'每週', daily:'幾乎每天', one:'用過 1 個'};
const SURVEY_SNOOZE_DAYS=7, SURVEY_AFTER_SUBMIT_DAYS=30, SURVEY_STAY_MS=5*60*1000, SURVEY_VISIT_GAP_MS=30*60*1000;
let SURVEY_NUDGE_SHOWN=false;

function renderSurveyForm(){
  const opt=(v,html,excl)=>`<button type="button" class="sv-opt" data-v="${esc(v)}"${excl?' data-excl="1"':''} aria-pressed="false">${html}</button>`;
  const group=(q,cls,multi,inner)=>`<div class="sv-group ${cls}" data-q="${q}" data-multi="${multi?'1':''}">${inner}</div>`;
  $('#svQuestions').innerHTML=`
    <div class="sv-q"><b>整體來說，你喜歡壽星日嗎？ *</b>
      ${group('overall','sv-faces',false,SURVEY_FACES.map(([v,e,l])=>opt(v,`${e}<small>${esc(l)}</small>`)).join(''))}</div>
    <div class="sv-q"><b>你會推薦壽星日給朋友嗎？ *</b>
      ${group('nps','sv-nps',false,Array.from({length:11},(_,i)=>opt(String(i),String(i))).join(''))}
      <div class="sv-scale"><span>完全不會</span><span>一定會</span></div></div>
    <div class="sv-q"><b>用起來感覺如何？（1 很差 → 5 很好）</b>
      ${SURVEY_ASPECTS.map(([k,l])=>`<div class="sv-aspect"><span>${esc(l)}</span>
        ${group(k,'',false,['1','2','3','4','5'].map(v=>opt(v,v)).join(''))}</div>`).join('')}</div>
    <div class="sv-q"><b>你喜歡哪些功能？（可複選）</b>
      ${group('liked','',true,SURVEY_FEATURES.map(([k,l])=>opt(k,esc(l))).join(''))}</div>
    <div class="sv-q"><b>你最常用哪些功能？（可複選）</b>
      ${group('used','',true,SURVEY_FEATURES.map(([k,l])=>opt(k,esc(l))).join(''))}</div>
    ${SURVEY_EXTRA.map(x=>`<div class="sv-q"><b>${esc(x.title)}</b>
      ${group(x.key,'',!!x.multi,x.opts.map(([k,l,excl])=>opt(k,esc(l),excl)).join(''))}</div>`).join('')}
    <div class="sv-q"><b>你怎麼知道壽星日的？</b>
      ${group('source','',false,SURVEY_SOURCES.map(([k,l])=>opt(k,esc(l))).join(''))}</div>
    <div class="sv-q"><b>還想說的話（選填）</b>
      <textarea id="svComment" maxlength="500" rows="3" style="width:100%"
        placeholder="最喜歡的地方、希望改進的地方，想到什麼都可以"></textarea></div>`;
  $('#svMsg').innerHTML='';
}
function surveyPick(q){
  const b=document.querySelector(`#dlgSurvey .sv-group[data-q="${q}"] .sv-opt[aria-pressed="true"]`);
  return b ? b.dataset.v : null;
}
function surveyPicks(q){
  return [...document.querySelectorAll(`#dlgSurvey .sv-group[data-q="${q}"] .sv-opt[aria-pressed="true"]`)].map(b=>b.dataset.v);
}
// 新題目的答案：沒點的題目不放進去
function surveyExtraAnswers(){
  const o={};
  SURVEY_EXTRA.forEach(x=>{
    if(x.multi){ const v=surveyPicks(x.key); if(v.length) o[x.key]=v; }
    else { const v=surveyPick(x.key); if(v!=null) o[x.key]=v; }
  });
  return o;
}
// 每打開一次問卷就換一個編號：送出後「1.2 秒自動關視窗」只關當次那一份，
// 不會把 1.2 秒內重新打開的新問卷也一起關掉
let SV_OPEN_SEQ=0;
function openSurvey(from){
  SV_OPEN_SEQ++;
  hideSurveyNudge();
  renderSurveyForm();
  $('#dlgSurvey').showModal(); pushDlgHistory();
  logEvent('survey_open', {from:from||'mine'});
}
$('#dlgSurvey').addEventListener('click', e=>{
  const b=e.target.closest('.sv-opt'); if(!b) return;
  const g=b.closest('.sv-group'); if(!g) return;
  if(g.dataset.multi==='1'){
    const on=b.getAttribute('aria-pressed')!=='true';
    b.setAttribute('aria-pressed', String(on));
    // 「都沒有」跟其他選項不能同時選
    if(on) g.querySelectorAll('.sv-opt').forEach(x=>{
      if(x!==b && (b.dataset.excl==='1' || x.dataset.excl==='1')) x.setAttribute('aria-pressed','false');
    });
  }
  else g.querySelectorAll('.sv-opt').forEach(x=>x.setAttribute('aria-pressed', String(x===b)));
});
$('#btnSvCancel').onclick=()=>$('#dlgSurvey').close();
$('#btnSvSubmit').onclick=async()=>{
  if(!LIVE){ note($('#svMsg'),'alert','離線示範模式無法送出問卷。'); return; }
  const overall=surveyPick('overall'), nps=surveyPick('nps');
  if(!overall || nps==null){ note($('#svMsg'),'alert','請至少點選前兩題（喜不喜歡、會不會推薦）。'); return; }
  const num=v=>v==null?null:Number(v);
  const row={
    user_id: me?.id||null, session_id: SESSION_ID, version: SURVEY_VERSION,
    overall:Number(overall), nps:Number(nps),
    score_find:num(surveyPick('score_find')), score_accuracy:num(surveyPick('score_accuracy')),
    score_mobile:num(surveyPick('score_mobile')), score_look:num(surveyPick('score_look')),
    liked_features:surveyPicks('liked'), used_features:surveyPicks('used'),
    source:surveyPick('source'), comment:($('#svComment')?.value||'').trim().slice(0,500),
    device: (window.matchMedia && window.matchMedia('(max-width: 767px)').matches) ? 'mobile' : 'desktop',
    page: String(location.hash||'').slice(0,100),
    extra: surveyExtraAnswers()
  };
  const btn=$('#btnSvSubmit'); btn.disabled=true;
  let {error}=await sb.from('survey_responses').insert(row);
  // v63 還沒跑（沒有 extra 欄位）：拿掉新題目再送一次，至少舊題目收得到
  if(error && /extra/i.test(error.message||'') && /column|schema cache/i.test(error.message||'')){
    const {extra, ...old}=row;
    ({error}=await sb.from('survey_responses').insert(old));
  }
  btn.disabled=false;
  if(error){
    const msg = /row-level security|violates row-level|42501/i.test(error.message+(error.code||''))
      ? '你 24 小時內已經填過一份了，謝謝！明天再來分享新的感受吧。'
      : /relation|does not exist/i.test(error.message)
        ? '問卷還沒開放，晚點再試試看。'
        : '送出失敗：'+esc(zhErr(error));
    note($('#svMsg'),'alert',msg);
    return;
  }
  try{ localStorage.setItem('sxr_survey_last_submit', String(Date.now())); }catch{}
  logEvent('survey_submit', {overall:row.overall, nps:row.nps});
  renderSurveyLastHint();
  note($('#svMsg'),'good','✓ 收到了，謝謝你的回饋！');
  const seq=SV_OPEN_SEQ;
  setTimeout(()=>{ if(seq===SV_OPEN_SEQ && $('#dlgSurvey').open) $('#dlgSurvey').close(); }, 1200);
};
$('#btnOpenSurvey').onclick=()=>openSurvey('mine');

function renderSurveyLastHint(){
  const el=$('#surveyLastHint'); if(!el) return;
  let last=0; try{ last=Number(localStorage.getItem('sxr_survey_last_submit')||0); }catch{}
  if(!last){ el.textContent=''; return; }
  const days=Math.floor((Date.now()-last)/864e5);
  el.textContent = days<1 ? '你今天填過了，謝謝！' : `你上次填是 ${days} 天前`;
}
// 問卷入口要訪客、會員都看得到。celine：回饋區域要放在「推薦給朋友」附近——兩個都是
// 「幫壽星日變更好」的入口，放一起比較好找；「推薦給朋友」本身在會員專屬區塊外面，
// 放它正下方訪客一樣看得到。找不到「推薦給朋友」時退回放到分頁最底下。
(()=>{
  const p=$('#surveyPanel'), share=$('#shareSitePanel'), m=$('#tab-mine main');
  if(p && share) share.after(p);
  else if(p && m) m.appendChild(p);
  renderSurveyLastHint();
})();

/* ---- 引導填問卷的小卡片 ---- */
function surveyNudgeAllowed(){
  if(!LIVE || SURVEY_NUDGE_SHOWN) return false;
  if(maintActive()) return false;      // v168 系統更新那幾天資料庫停了，填了也送不出去
  try{
    const now=Date.now();
    if(Number(localStorage.getItem('sxr_survey_snooze_until')||0) > now) return false;
    const last=Number(localStorage.getItem('sxr_survey_last_submit')||0);
    if(last && now-last < SURVEY_AFTER_SUBMIT_DAYS*864e5) return false;
  }catch{ return false; }
  return true;
}
function maybeShowSurveyNudge(reason){
  if(!surveyNudgeAllowed()) return false;
  // 更新通知還在畫面上：同一個位置不疊兩張卡片，這次先不跳
  if(!$('#updatesNudge').classList.contains('hidden')) return false;
  if(!$('#rateNudge').classList.contains('hidden')) return false;
  if(!$('#oneLineNudge').classList.contains('hidden')) return false;
  SURVEY_NUDGE_SHOWN=true;
  $('#surveyNudge').classList.remove('hidden');
  logEvent('survey_nudge', {reason});
  return true;
}
function hideSurveyNudge(){ $('#surveyNudge').classList.add('hidden'); }
function snoozeSurveyNudge(){
  try{ localStorage.setItem('sxr_survey_snooze_until', String(Date.now()+SURVEY_SNOOZE_DAYS*864e5)); }catch{}
  hideSurveyNudge();
}
$('#btnSvNudgeGo').onclick=()=>openSurvey('nudge');
$('#btnSvNudgeLater').onclick=snoozeSurveyNudge;
$('#btnSvNudgeClose').onclick=snoozeSurveyNudge;

// 造訪次數用跟管理員統計同一個規則：跟上一次打開網站間隔超過 30 分鐘才算新的一次
function trackSurveyVisit(){
  try{
    const now=Date.now(), last=Number(localStorage.getItem('sxr_visit_last')||0);
    let n=Number(localStorage.getItem('sxr_visit_count')||0);
    if(!last || now-last > SURVEY_VISIT_GAP_MS){ n+=1; localStorage.setItem('sxr_visit_count', String(n)); }
    localStorage.setItem('sxr_visit_last', String(now));
    return n;
  }catch{ return 0; }
}
// 第一次收藏／第一次回報成功（只算第一次，之後收藏不會再觸發）
function surveyAfterFirst(kind){
  try{
    const k='sxr_survey_first_'+kind;
    if(localStorage.getItem(k)) return false;
    localStorage.setItem(k,'1');
  }catch{ return false; }
  setTimeout(()=>maybeShowSurveyNudge('first_'+kind), 1500);
  return true;
}
function startSurveyNudges(){
  if(!LIVE) return;
  if(trackSurveyVisit()>=2) setTimeout(()=>maybeShowSurveyNudge('second_visit'), 4000);
  // 停留滿 5 分鐘：只算畫面真的在前景的時間，切到別的 App 不算
  let stayed=0, lastTick=Date.now();
  const iv=setInterval(()=>{
    const now=Date.now();
    if(document.visibilityState!=='hidden') stayed += now-lastTick;
    lastTick=now;
    if(stayed>=SURVEY_STAY_MS || SURVEY_NUDGE_SHOWN){
      clearInterval(iv);
      if(stayed>=SURVEY_STAY_MS) maybeShowSurveyNudge('stay_5min');
    }
  }, 15000);
}

/* ---- 管理員：問卷統計 ---- */
let SV_ADMIN_SEQ=0;
// 哪幾份回覆被點開了（存 survey_responses.id）＋整塊逐筆回覆是不是展開的
let SV_OPEN=new Set(), SV_LIST_OPEN=true;
try{ SV_LIST_OPEN=localStorage.getItem('sxr_sv_list_open')!=='0'; }catch{}
/* ---- 管理員：問卷篩選＋逐筆回覆（嵐：要看得到填表人的名字跟信箱、可以篩選問題看結果）----
   逐筆資料直接讀 survey_responses（只有管理員讀得到），順便帶會員暱稱；信箱用 admin_user_emails()
   一次查一批。選了篩選條件時，圖表改成用篩選後的逐筆資料在前端重算（跟 admin_survey_summary 同一套算法），
   沒篩選時照舊用 RPC。 */
let SV_RAW=[], SV_LABEL='', SV_SHOW=30;
// 每一份回覆是誰填的：會員看 user_id，訪客看 session_id（同一台裝置），
// 兩個都沒有的（很舊的資料）歸成一組。
function surveyPersonKey(r){ return r.user_id ? 'u:'+r.user_id : 's:'+(r.session_id||''); }
// 「填表人」這一題的選項：會員排前面、填得多的排前面；訪客沒有名字，照順序編號。
function surveyPersonOpts(){
  const m=new Map();
  SV_RAW.forEach(r=>{
    const k=surveyPersonKey(r);
    if(!m.has(k)) m.set(k,{key:k, member:!!r.user_id, name:r.profiles?.display_name||'', n:0});
    m.get(k).n++;
  });
  let guestN=0;
  return [...m.values()]
    .sort((a,b)=>(Number(b.member)-Number(a.member))||(b.n-a.n))
    .map(p=>[p.key, p.member?(p.name||'會員（沒設暱稱）'):`訪客 ${++guestN}`]);
}
function surveyFilterQuestions(){
  return [
    // 嵐：「要有每一筆回饋分別篩選的結果，不然我都不知道什麼是誰填的、跟這個人分別填了什麼」
    {key:'person', label:'填表人', opts:surveyPersonOpts(), get:r=>surveyPersonKey(r)},
    {key:'who', label:'會員／訪客', opts:[['member','會員'],['guest','訪客']], get:r=>r.user_id?'member':'guest'},
    {key:'overall', label:'整體滿意度', opts:SURVEY_FACES.map(([v,e,l])=>[v,`${v} 分・${l}`]), get:r=>String(r.overall)},
    {key:'nps', label:'會不會推薦', opts:[['pro','推薦者（9–10 分）'],['pas','中立（7–8 分）'],['det','批評者（0–6 分）']],
      get:r=>r.nps>=9?'pro':r.nps>=7?'pas':'det'},
    {key:'liked', label:'喜歡的功能', opts:SURVEY_FEATURES, multi:true, get:r=>r.liked_features||[]},
    {key:'used', label:'最常用的功能', opts:SURVEY_FEATURES, multi:true, get:r=>r.used_features||[]},
    {key:'source', label:'怎麼知道壽星日', opts:SURVEY_SOURCES, get:r=>r.source},
    ...SURVEY_EXTRA.map(x=>({key:'x_'+x.key, label:x.title.replace(/（可複選）$/,''), opts:x.opts, multi:!!x.multi,
      get:r=>r.extra?.[x.key]}))
  ];
}
function surveyRowMatches(r, q, a){
  const v=q.get(r);
  if(v==null) return false;
  return Array.isArray(v) ? v.includes(a) : String(v)===a;
}
function surveyFiltered(){
  const qk=$('#svFilterQ')?.value, a=$('#svFilterA')?.value;
  if(!qk || !a) return null;
  const q=surveyFilterQuestions().find(x=>x.key===qk);
  if(!q) return null;
  return {q, a, label:`${q.label}：${(q.opts.find(o=>o[0]===a)||[a,a])[1]}`, rows:SV_RAW.filter(r=>surveyRowMatches(r,q,a))};
}
// 逐筆資料 → 跟 admin_survey_summary() 一樣的彙總格式
function surveyAggregate(rows){
  const avg=k=>{ const v=rows.map(r=>r[k]).filter(x=>x!=null); return v.length?Math.round(v.reduce((a,b)=>a+Number(b),0)/v.length*100)/100:null; };
  const count=(get)=>{ const o={}; rows.forEach(r=>{ const v=get(r); (Array.isArray(v)?v:[v]).forEach(x=>{ const k=x==null?'unknown':x; o[k]=(o[k]||0)+1; }); }); return o; };
  const extra={};
  rows.forEach(r=>Object.entries(r.extra||{}).forEach(([k,v])=>{
    extra[k]=extra[k]||{};
    (Array.isArray(v)?v:[v]).forEach(x=>{ extra[k][x]=(extra[k][x]||0)+1; });
  }));
  return {
    total:rows.length, members:rows.filter(r=>r.user_id).length, guests:rows.filter(r=>!r.user_id).length,
    overall_avg:avg('overall'), promoters:rows.filter(r=>r.nps>=9).length,
    passives:rows.filter(r=>r.nps>=7&&r.nps<=8).length, detractors:rows.filter(r=>r.nps<=6).length,
    find_avg:avg('score_find'), accuracy_avg:avg('score_accuracy'), mobile_avg:avg('score_mobile'), look_avg:avg('score_look'),
    liked:count(r=>r.liked_features||[]), used:count(r=>r.used_features||[]),
    source:count(r=>r.source??null), extra,
    recent_comments:rows.filter(r=>r.comment).slice(0,50).map(r=>({created_at:r.created_at, overall:r.overall, nps:r.nps,
      comment:r.comment, is_member:!!r.user_id, device:r.device, display_name:r.profiles?.display_name||null}))
  };
}
function fillSurveyFilter(){
  const qs=$('#svFilterQ'); if(!qs || qs.options.length>1) return;
  surveyFilterQuestions().forEach(q=>qs.add(new Option(q.label,q.key)));
}
function renderSurveyFilterAnswers(){
  const qk=$('#svFilterQ').value, as=$('#svFilterA');
  $('#svFilterAWrap').classList.toggle('hidden', !qk);
  as.innerHTML='';
  const q=surveyFilterQuestions().find(x=>x.key===qk);
  if(!q) return;
  const count=a=>SV_RAW.filter(r=>surveyRowMatches(r,q,a)).length;
  q.opts.forEach(([k,l])=>as.add(new Option(`${l}（${count(k)}）`, k)));
}
async function loadSurveyAdmin(){
  if(!LIVE||!myProfile?.is_admin) return;
  const seq=++SV_ADMIN_SEQ;
  const days=Number($('#svRange').value);
  const label=days ? `近 ${days} 天` : '全部時間';
  fillSurveyFilter();
  let rawQ=sb.from('survey_responses').select('*, profiles(display_name)').order('created_at',{ascending:false}).limit(2000);
  if(days) rawQ=rawQ.gte('created_at', new Date(Date.now()-days*864e5).toISOString());
  const [{data:d,error},{data:raw}]=await Promise.all([sb.rpc('admin_survey_summary',{p_days: days||null}), rawQ]);
  if(seq!==SV_ADMIN_SEQ) return;
  if(error){
    $('#svBody').innerHTML = /function|does not exist/i.test(error.message)
      ? '<div class="note">問卷功能要先在 Supabase 執行 <code>schema_v62_survey_and_visits.sql</code>。</div>'
      : `<div class="note alert">讀取失敗：${esc(zhErr(error))}</div>`;
    return;
  }
  SV_RAW=raw||[]; SV_LABEL=label; SV_SHOW=30;
  if($('#svFilterQ').value) renderSurveyFilterAnswers();
  const f=surveyFiltered();
  if(f) renderSurveySummary(surveyAggregate(f.rows), `${label}・${f.label}・`);
  else renderSurveySummary(d||{}, label);
  SV_SAY_SHOW=30;
  fillSurveyQPick();
  renderSurveyComments();
  renderSurveyByQuestion();
  await renderSurveyResponses();
}
/* 現在這一刻要看的是哪幾份（有設篩選就是篩過的，沒設就是全部）。
   三個分頁共用同一份，才不會「圖表算 30 份、留言列 50 則」這種對不起來的事。 */
function surveyRowsNow(){ const f=surveyFiltered(); return f?f.rows:(SV_RAW||[]); }
function surveyWho(r){
  return r.user_id ? (r.profiles?.display_name || '會員（沒設暱稱）') : '訪客';
}

/* 「大家說了什麼」：所有人的文字回饋，照時間由新到舊，直接攤平。
   celine：「我想直接看所有人的回饋意見」——原本這些字散在每一份回覆裡面，
   要一份一份點開才看得到，而且還在所有圖表的下面。 */
let SV_SAY_SHOW=30;
function renderSurveyComments(){
  const el=$('#svComments');
  if(!el) return;
  const f=surveyFiltered();
  const rows=surveyRowsNow().filter(r=>String(r.comment||'').trim());
  if(!SV_RAW.length){ el.innerHTML=''; return; }
  if(!rows.length){
    el.innerHTML=`<div class="hint">${esc(SV_LABEL||'')}${f?'・'+esc(f.label):''}沒有人留下文字。
      （有填問卷但沒寫字的不算——那一份還是在「逐筆回覆」裡。）</div>`;
    return;
  }
  const shown=rows.slice(0,SV_SAY_SHOW);
  el.innerHTML=`<div class="sv-toolbar"><b>大家說了什麼（${rows.length} 則）</b></div>
    ${f?`<div class="sv-filter-note">篩選：${esc(f.label)}</div>`:''}
    <div style="margin-top:8px">${shown.map(r=>`<div class="say">
      <div class="say-text">${esc(r.comment)}</div>
      <div class="say-meta">${esc(fmtDT(r.created_at))}・<b>${esc(surveyWho(r))}</b>
        ・滿意度 ${esc(String(r.overall))}・推薦 ${esc(String(r.nps))}</div>
      ${surveyReplyHtml(r)}
    </div>`).join('')}</div>
    ${rows.length>SV_SAY_SHOW
      ? `<button type="button" class="btn sm" id="btnSayMore" style="margin-top:10px">再看 30 則（還有 ${rows.length-SV_SAY_SHOW} 則）</button>`
      : ''}`;
  const more=$('#btnSayMore');
  if(more) more.onclick=()=>{ SV_SAY_SHOW+=30; renderSurveyComments(); };
  wireSurveyReply(el);
}

/* v217：問卷留言可以回覆（celine：提的功能其實已經有了，想跟他說在哪裡、謝謝他）。
   會員會收到站內通知（鈴鐺），訪客沒有帳號收不到，按鈕旁邊直接講清楚。 */
const SV_REPLY_DEFAULT='謝謝你的回饋！';
/* 共用的「回覆並通知」小框（v217 問卷、v218 問題回報／一句回饋都用這個）。
   member：對方有沒有帳號（訪客收不到通知，按鈕上直接講）；done／doneAt：之前回過的內容。 */
function replyBoxHtml(key, {member, done='', doneAt=null, quoteHint='他會在鈴鐺看到這則回覆和他當時說的話。'}){
  done=String(done||'').trim();
  return `<div class="sv-reply" data-id="${esc(String(key))}">
    ${done?`<div class="sv-reply-done">↩️ 已回覆${doneAt?`（${esc(fmtDT(doneAt))}）`:''}：${esc(done)}</div>`:''}
    <button type="button" class="btn sm sv-reply-open">${done?'再回覆一次':(member?'回覆並通知他':'回覆（訪客收不到通知）')}</button>
    <div class="sv-reply-form" hidden>
      <textarea class="sv-reply-text" rows="3" maxlength="500"></textarea>
      <div class="sv-reply-actions">
        <button type="button" class="btn sm primary sv-reply-send">送出${member?'並通知':''}</button>
        <button type="button" class="btn sm sv-reply-cancel">取消</button>
        <span class="hint">${member?quoteHint:'訪客沒有帳號，回覆只會留在後台。'}</span>
      </div>
    </div>
  </div>`;
}
// find(key) 找回那一筆；send(row, text) 回傳 {data, error}；sent(row, text, data) 送成功後更新畫面
function wireReplyBoxes(root, {find, current, send, sent}){
  root.querySelectorAll('.sv-reply').forEach(box=>{
    const r=find(box.dataset.id);
    if(!r) return;
    const form=box.querySelector('.sv-reply-form'), ta=box.querySelector('.sv-reply-text'),
          open=box.querySelector('.sv-reply-open'), btn=box.querySelector('.sv-reply-send');
    open.onclick=()=>{ form.hidden=false; open.hidden=true; ta.value=String(current(r)||'').trim()||SV_REPLY_DEFAULT; ta.focus(); };
    box.querySelector('.sv-reply-cancel').onclick=()=>{ form.hidden=true; open.hidden=false; };
    btn.onclick=async()=>{
      const text=ta.value.trim();
      if(!text){ ta.focus(); return; }
      btn.disabled=true;
      const {data,error}=await send(r, text);
      btn.disabled=false;
      if(error){
        showToast('回覆失敗：'+zhErr(error), 4000);
        return;
      }
      sent(r, text, data);
    };
  });
}
function surveyReplyHtml(r){
  if(r.id==null) return '';
  return replyBoxHtml(r.id, {member:!!r.user_id, done:r.reply, doneAt:r.replied_at});
}
function wireSurveyReply(root){
  wireReplyBoxes(root, {
    find:id=>SV_RAW.find(x=>String(x.id)===id),
    current:r=>r.reply,
    send:(r,text)=>sb.rpc('admin_reply_survey',{p_id:Number(r.id), p_reply:text}),
    sent:(r,text,data)=>{
      r.reply=text; r.replied_at=new Date().toISOString();
      showToast(data ? '已回覆，他會收到通知' : '已回覆（訪客收不到通知）');
      renderSurveyComments();
    }
  });
}
/* v218 celine：「依據回饋也要可以通知」。問題回報／建議／一句回饋也用同一個框：
   走既有的 admin_resolve_feedback（會標成已完成，有帳號的會插一則站內通知），不用新 SQL。
   已完成的也能再回一次（例如當初用預設訊息結案，之後想補說改了什麼）。 */
function fbReplyHtml(f){
  return replyBoxHtml('fb'+f.id, {member:!!f.account_email, done:f.status==='resolved'?f.admin_reply:'',
    quoteHint:'他會在鈴鐺看到這則回覆，這則也會標成已完成。'});
}
function wireFbReply(root){
  if(!root) return;
  wireReplyBoxes(root, {
    find:key=>FB_ROWS.find(f=>'fb'+f.id===key),
    current:f=>f.status==='resolved'?f.admin_reply:'',
    send:(f,text)=>sb.rpc('admin_resolve_feedback',{p_id:Number(f.id), p_reply:text}),
    sent:(f,text)=>{
      f.status='resolved'; f.admin_reply=text;
      showToast(f.account_email ? '已回覆，他會收到通知' : '已回覆（訪客收不到通知）');
      renderFbList();
    }
  });
}

/* 「逐題看」：選一題，一次看完所有人在那一題答了什麼。
   celine：「除了回饋，其他欄位也都要能這樣篩選，不然每次都要滑到底才能看到」。
   上面是每個選項幾個人（照人數排），下面是每一份各自答了什麼。 */
function fillSurveyQPick(){
  const sel=$('#svQPick');
  if(!sel) return;
  const qs=surveyFilterQuestions().filter(q=>q.key!=='person');   // 「填表人」在這裡沒意義
  const keep=sel.value;
  sel.innerHTML=qs.map(q=>`<option value="${esc(q.key)}">${esc(q.label)}</option>`).join('');
  sel.value=qs.some(q=>q.key===keep) ? keep : (qs.find(q=>q.key==='liked')?.key || qs[0].key);
}
function renderSurveyByQuestion(){
  const el=$('#svByQ');
  if(!el) return;
  const q=surveyFilterQuestions().find(x=>x.key===$('#svQPick')?.value);
  if(!q || !SV_RAW.length){ el.innerHTML=''; return; }
  const rows=surveyRowsNow();
  const label=k=>(q.opts.find(o=>o[0]===String(k))
    || [k, SURVEY_LEGACY_LABELS[k] ? SURVEY_LEGACY_LABELS[k]+'（舊版）' : k])[1];
  const answersOf=r=>{ const v=q.get(r); return v==null ? [] : (Array.isArray(v)?v:[v]).filter(x=>x!=null&&x!==''); };
  const count=new Map();
  let blank=0;
  rows.forEach(r=>{
    const list=answersOf(r);
    if(!list.length){ blank++; return; }
    list.forEach(k=>count.set(String(k), (count.get(String(k))||0)+1));
  });
  const sorted=[...count.entries()].sort((a,b)=>b[1]-a[1]);
  const max=sorted.length?sorted[0][1]:0;
  const answered=rows.length-blank;
  el.innerHTML=`<div class="sv-toolbar"><b>${esc(q.label)}</b>
      <span class="hint">${answered} 份有答${blank?`・${blank} 份沒答`:''}${q.multi?'・可複選':''}</span></div>
    ${sorted.length?`<div class="sub-list" style="margin:8px 0 14px">${sorted.map(([k,n])=>`
      <div class="linkrow">
        <span class="lr-name">${esc(label(k))}</span>
        <span class="lr-n"><b>${n}</b> 人${answered?`・${Math.round(100*n/answered)}%`:''}</span>
        <span class="lr-when" style="width:60px"><span class="vm-track" style="display:block"><span class="vm-fill"
          style="width:${max?Math.round(100*n/max):0}%"></span></span></span>
      </div>`).join('')}</div>`
    : '<div class="hint" style="margin:8px 0 14px">這段期間沒有人答這一題。</div>'}
    <div class="sv-toolbar"><b>每一份各自答了什麼</b></div>
    <div class="sub-list" style="margin-top:8px">${rows.slice(0,100).map(r=>{
      const list=answersOf(r);
      return `<div class="linkrow">
        <span class="lr-name">${esc(list.length?list.map(label).join('、'):'—')}</span>
        <span class="lr-n">${esc(surveyWho(r))}</span>
        <span class="lr-when">${esc(String(r.created_at||'').slice(5,10))}</span>
      </div>`;}).join('')}</div>
    ${rows.length>100?`<div class="hint" style="margin-top:6px">只列出最近 100 份（這段期間共 ${rows.length} 份）。</div>`:''}`;
}

// 逐筆回覆：時間、名字（訪客標訪客）、信箱、分數、每一題的答案、還想說的話
async function renderSurveyResponses(){
  const el=$('#svResponses'); if(!el) return;
  const f=surveyFiltered();
  const rows=f?f.rows:SV_RAW;
  if(!SV_RAW.length){ el.innerHTML=''; return; }
  const shown=rows.slice(0,SV_SHOW);
  // 會員的信箱一次查一批（只有管理員能查）
  const ids=[...new Set(shown.map(r=>r.user_id).filter(uid=>uid && !ADMIN_EMAIL_CACHE.has(uid)))];
  if(ids.length){
    try{
      const {data}=await sb.rpc('admin_user_emails',{p_ids:ids});
      (data||[]).forEach(x=>ADMIN_EMAIL_CACHE.set(x.id||x.user_id, x.email||null));
    }catch{}
  }
  const qs=surveyFilterQuestions().filter(q=>!['person','who','overall','nps'].includes(q.key));
  const ans=r=>qs.map(q=>{
    const v=q.get(r); if(v==null || (Array.isArray(v)&&!v.length)) return '';
    const name=k=>(q.opts.find(o=>o[0]===k)||[k, SURVEY_LEGACY_LABELS[k]?SURVEY_LEGACY_LABELS[k]+'（舊版）':k])[1];
    return `<span class="sv-ans"><i>${esc(q.label)}</i>${esc((Array.isArray(v)?v:[v]).map(name).join('、'))}</span>`;
  }).join('');
  // 33 份回覆一次全部攤開，滑到天荒地老（嵐：「回饋問卷也要可以收合」）：
  // 整塊可以收起來，每一份預設也只顯示一行（時間・誰・信箱・分數），點開才看答案。
  el.innerHTML=`<div class="dash-chart">
    <div class="sv-toolbar">
      <b>逐筆回覆（${rows.length} 份）</b>
      ${rows.length?`<span class="sv-toolbar-btns">
        <button type="button" class="btn sm" id="btnSvExpandAll">${SV_OPEN.size?'全部收合':'全部展開'}</button>
        <button type="button" class="btn sm" id="btnSvFold" aria-expanded="${SV_LIST_OPEN}">${SV_LIST_OPEN?'收合':'展開'}</button>
      </span>`:''}
    </div>
    ${f?`<div class="sv-filter-note">篩選：${esc(f.label)}</div>`:''}
    <div id="svRespWrap" class="${SV_LIST_OPEN?'':'hidden'}">
      <div class="sub-list" style="margin-top:8px">${shown.map(r=>{
        const email=r.user_id?ADMIN_EMAIL_CACHE.get(r.user_id):null;
        const key=String(r.id ?? r.created_at);
        const open=SV_OPEN.has(key);
        return `<div class="sub-item sv-item">
          <button type="button" class="sv-head" data-key="${esc(key)}" aria-expanded="${open}">
            <span class="sv-when">${esc(fmtDT(r.created_at))}</span>
            <span class="sv-name">${r.user_id?esc(r.profiles?.display_name||'會員（沒設暱稱）'):'訪客'}</span>
            ${email?`<span class="sv-email">${esc(email)}</span>`:''}
            <span class="sv-score">滿意度 ${esc(String(r.overall))}・推薦 ${esc(String(r.nps))}</span>
            <span class="sv-chev" aria-hidden="true">▾</span>
          </button>
          <div class="sv-detail${open?'':' hidden'}">
            <div class="sv-ans-list">${ans(r)}</div>
            ${r.comment?`<span class="sv-comment">💬 ${esc(r.comment)}</span>`:''}
            <button type="button" class="btn sm sv-only" data-person="${esc(surveyPersonKey(r))}">只看這個人的回覆</button>
          </div>
        </div>`;}).join('')||'<div class="hint">沒有符合的回覆。</div>'}</div>
      ${rows.length>SV_SHOW?`<button type="button" class="btn sm" id="btnSvMore" style="margin-top:10px">再看 30 份（還有 ${rows.length-SV_SHOW} 份）</button>`:''}
    </div>
  </div>`;
  const more=$('#btnSvMore');
  if(more) more.onclick=()=>{ SV_SHOW+=30; renderSurveyResponses(); };
  $$('#svResponses .sv-head').forEach(b=>b.onclick=()=>{
    const k=b.dataset.key, open=b.getAttribute('aria-expanded')!=='true';
    if(open) SV_OPEN.add(k); else SV_OPEN.delete(k);
    b.setAttribute('aria-expanded', String(open));
    b.parentElement.querySelector('.sv-detail').classList.toggle('hidden', !open);
  });
  const foldBtn=$('#btnSvFold');
  if(foldBtn) foldBtn.onclick=()=>{
    SV_LIST_OPEN=!SV_LIST_OPEN;
    try{ localStorage.setItem('sxr_sv_list_open', SV_LIST_OPEN?'1':'0'); }catch{}
    renderSurveyResponses();
  };
  const allBtn=$('#btnSvExpandAll');
  if(allBtn) allBtn.onclick=()=>{
    if(SV_OPEN.size) SV_OPEN.clear();
    else shown.forEach(r=>SV_OPEN.add(String(r.id ?? r.created_at)));
    renderSurveyResponses();
  };
  // 「只看這個人的回覆」＝把上面的篩選設成「填表人：這個人」，圖表也跟著只算他
  $$('#svResponses .sv-only').forEach(b=>b.onclick=()=>{
    $('#svFilterQ').value='person';
    renderSurveyFilterAnswers();
    $('#svFilterA').value=b.dataset.person;
    applySurveyFilter();
  });
}
$('#svFilterQ').onchange=()=>{ renderSurveyFilterAnswers(); applySurveyFilter(); };
$('#svFilterA').onchange=()=>applySurveyFilter();
function applySurveyFilter(){
  SV_SHOW=30; SV_SAY_SHOW=30;
  const f=surveyFiltered();
  if(f) renderSurveySummary(surveyAggregate(f.rows), `${SV_LABEL}・${f.label}・`);
  else loadSurveyAdmin();
  renderSurveyComments();
  renderSurveyByQuestion();
  renderSurveyResponses();
}
$('#svQPick').onchange=renderSurveyByQuestion;
$('#btnWlNear').onclick=wishlistToMap;
function renderSurveySummary(d, label){
  const total=Number(d.total||0);
  $('#svCount').textContent=total; $('#svCount').classList.toggle('hidden',!total);
  if(!total){ $('#svBody').innerHTML=`<div class="hint">${esc(label)}還沒有人填問卷。</div>`; return; }
  const promoters=Number(d.promoters||0), passives=Number(d.passives||0), detractors=Number(d.detractors||0);
  const nps=Math.round((promoters-detractors)/total*100);
  const avg=x=>x==null?'—':Number(x).toFixed(1);
  const cell=(v,k)=>`<div><div class="v">${esc(String(v))}</div><div class="k">${esc(k)}</div></div>`;
  const pctTxt=n=>`${n} 人・${vizPct(n,total)}%`;
  // 題目選項 → 每個選項的人數（沒在選項裡的，例如 unknown，照樣列出來）
  const entries=(obj, list)=>{
    const known=list.map(([k,l],i)=>({key:k, label:l, value:Number(obj?.[k]||0), idx:i}));
    // 題目改版前的舊答案（例如「生日月才來」「每週」）：翻成中文、標「舊版」，畫成灰色
    const extra=Object.entries(obj||{}).filter(([k])=>!list.some(([x])=>x===k))
      .map(([k,n])=>({key:k, label:k==='unknown'?'沒填':(SURVEY_LEGACY_LABELS[k]?SURVEY_LEGACY_LABELS[k]+'（舊版選項）':k), value:Number(n), idx:-1}));
    return [...known,...extra];
  };
  const card=(title, body, table, sub)=>vizCard(title, body, {style:'margin-top:12px', sub, table});
  // 橫條（複選題：每個選項各自有多少人勾）
  const bars=(title, obj, list)=>{
    const rows=entries(obj,list).filter(r=>r.value).sort((a,b)=>b.value-a.value);
    if(!rows.length) return '';
    // 「都沒有 👍」這種互斥選項不是一種問題／需求，用灰色跟其他選項分開
    const excl=new Set(list.filter(o=>o[2]).map(o=>o[0]));
    return card(title, vizBars(rows.map(r=>({label:r.label, value:r.value, text:pctTxt(r.value),
        color:excl.has(r.key)?VIZ_MUTED:undefined})),{labelWidth:128}),
      {head:['選項','人數','佔填答'], rows:rows.map(r=>[r.label,r.value,vizPct(r.value,total)+'%'])}, '複選題，百分比是「勾選人數 ÷ 填答人數」');
  };
  // 100% 堆疊條（單選題：加起來是全部）；ordered=有順序的選項維持原本順序
  const stack=(title, obj, list, ordered)=>{
    const rows=entries(obj,list).filter(r=>r.value);
    if(!rows.length) return '';
    const sum=rows.reduce((a,r)=>a+r.value,0);
    // noMerge：問卷的選項是固定清單，選項多過 6 個也要一個一個列出來，
    // 不能併成「其他」——問卷裡根本沒有「其他」這個選項（嵐）。
    // 舊版選項各給一個不同深淺的灰，四個連在一起也分得出來。
    let oldN=0;
    return card(title, vizStack(rows.map(r=>({label:r.label, value:r.value,
        color:r.idx<0?VIZ_OLD[oldN++%VIZ_OLD.length]:VIZ_CAT[r.idx%VIZ_CAT.length]})),
        {unit:' 人', keepOrder:!!ordered, noMerge:true}),
      {head:['選項','人數','佔比'], rows:rows.map(r=>[r.label,r.value,vizPct(r.value,sum)+'%'])});
  };
  // 直條（有順序的分組，例如年紀）
  const cols=(title, obj, list)=>{
    const rows=entries(obj,list).filter(r=>r.idx>=0);
    if(!rows.some(r=>r.value)) return '';
    const max=Math.max(...rows.map(r=>r.value));
    // 軸標籤縮寫：手機上六根直條各只有 50 幾 px，「18 歲以下」「45 歲以上」放不下
    const short=l=>String(l).replace(/(\d+)\s*歲以下/,'$1↓').replace(/(\d+)\s*歲以上/,'$1+');
    // 「不想說」不在年紀的順序裡 → 灰色
    return card(title, vizColumns(rows.map(r=>({label:r.label, short:short(r.label), value:r.value, text:`${r.value} 人`,
        tip:`${r.label}：${pctTxt(r.value)}`, showValue:r.value===max, mute:r.key==='secret'})),{height:100}),
      {head:['選項','人數'], rows:rows.map(r=>[r.label,r.value])});
  };
  // 分歧條（有正負的單選題）
  const diverging=(title, obj, x)=>{
    const rows=entries(obj,x.opts);
    const get=k=>rows.find(r=>r.key===k)?.value||0;
    if(!rows.some(r=>r.value)) return '';
    const neg=x.neg.map((k,i)=>({label:x.opts.find(o=>o[0]===k)[1], value:get(k), color:i?'var(--accent-line)':'var(--viz-neg)'}));
    const pos=x.pos.map((k,i)=>({label:x.opts.find(o=>o[0]===k)[1], value:get(k), color:i?'var(--viz-pos)':'#8fb6ea'}));
    const mid=x.mid?{label:x.opts.find(o=>o[0]===x.mid)[1], value:get(x.mid), color:'var(--viz-mid)'}:null;
    return card(title, vizDiverging(neg, mid, pos, {unit:' 人', leftLabel:x.leftLabel, rightLabel:x.rightLabel}),
      {head:['選項','人數'], rows:rows.map(r=>[r.label,r.value])});
  };
  const aspects=SURVEY_ASPECTS.map(([k,l])=>({label:l, value:d[k.replace('score_','')+'_avg']})).filter(r=>r.value!=null);
  // 喜歡 vs 最常用：同一批功能的兩個數字 → 放在同一張分組橫條圖裡比，一眼看出「喜歡但不常用」的功能
  const likedRows=SURVEY_FEATURES.map(([k,l])=>({label:l, liked:Number(d.liked?.[k]||0), used:Number(d.used?.[k]||0)}))
    .filter(r=>r.liked||r.used).sort((a,b)=>(b.liked+b.used)-(a.liked+a.used));
  const featureChart = likedRows.length ? card('喜歡的功能 vs 最常用的功能',
      vizBars(likedRows.map(r=>({label:r.label, values:[r.liked,r.used], texts:[pctTxt(r.liked),pctTxt(r.used)]})),
        {labelWidth:128, series:[{label:'喜歡的功能',color:VIZ_CAT[0]},{label:'最常用的功能',color:VIZ_CAT[1]}]}),
      {head:['功能','喜歡','最常用'], rows:likedRows.map(r=>[r.label,r.liked,r.used])}, '複選題，百分比是「勾選人數 ÷ 填答人數」') : '';
  const extraCharts=SURVEY_EXTRA.map(x=>{
    const t=x.title.replace(/（可複選）$/,'');
    const obj=d.extra?.[x.key];
    if(x.chart==='diverging') return diverging(t, obj, x);
    if(x.chart==='columns') return cols(t, obj, x.opts);
    if(x.multi) return bars(t, obj, x.opts);
    return stack(t, obj, x.opts, x.chart==='ordered');
  }).join('');
  $('#svBody').innerHTML=`
    <div class="bigstat">
      ${cell(total, label+'回覆數')}
      ${cell(avg(d.overall_avg)+' / 5', '平均滿意度')}
      ${cell(nps, 'NPS 分數')}
      ${cell(`${d.members||0} / ${d.guests||0}`, '會員 / 訪客')}
    </div>
    ${card('會不會推薦給朋友（NPS）', vizDiverging(
        [{label:'批評者（0–6 分）', value:detractors, color:'var(--viz-neg)'}],
        {label:'中立（7–8 分）', value:passives, color:'var(--viz-mid)'},
        [{label:'推薦者（9–10 分）', value:promoters, color:'var(--viz-pos)'}],
        {unit:' 人', leftLabel:'不會推薦', rightLabel:'會推薦'}),
      {head:['分組','人數'], rows:[['批評者（0–6 分）',detractors],['中立（7–8 分）',passives],['推薦者（9–10 分）',promoters]]},
      `推薦者 ${promoters}　·　中立 ${passives}　·　批評者 ${detractors}；NPS = 推薦者% − 批評者% = ${nps}`)}
    ${aspects.length?card('各面向平均（滿分 5）', vizDots(aspects),
      {head:['面向','平均分數'], rows:aspects.map(r=>[r.label, avg(r.value)])}, '1 很差 → 5 很好；點越靠右越好'):''}
    ${featureChart}
    ${stack('怎麼知道壽星日', d.source, SURVEY_SOURCES)}
    ${extraCharts}
    ${(d.recent_comments||[]).length?`<div class="dash-chart" style="margin-top:12px"><b>還想說的話（最新 50 則）</b>
      <div class="sub-list" style="margin-top:8px">${d.recent_comments.map(c=>`<div class="sub-item sv-cmt">
        <b class="sv-cmt-who">${esc(fmtDT(c.created_at))}・${c.is_member?esc(c.display_name||'會員（沒設暱稱）'):'訪客'}・滿意度 ${esc(String(c.overall))}・推薦 ${esc(String(c.nps))}</b>
        <span style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(c.comment)}</span></div>`).join('')}</div></div>`:''}`;
}

$('#svRange').onchange=loadSurveyAdmin;

// CSV 給作品集整理用：不含 user_id／裝置代號這些可以追到個人的欄位；
// 開頭加 BOM，Excel 打開中文才不會變亂碼
function buildSurveyCsv(rows){
  const cols=[['created_at','填寫時間'],['member','會員'],['device','裝置'],['version','問卷版本'],
    ['overall','整體滿意度(1-5)'],['nps','推薦分數(0-10)'],['score_find','找優惠方便'],['score_accuracy','資訊正確'],
    ['score_mobile','手機好用'],['score_look','畫面好看'],['liked_features','喜歡的功能'],['used_features','最常用的功能'],
    ['source','怎麼知道壽星日'],
    ...SURVEY_EXTRA.map(x=>['extra:'+x.key, x.title.replace(/[？?]?（可複選）$|[？?]$/,'')]),
    ['comment','還想說的話']];
  const q=v=>{ const t=v==null?'':String(v); return /[",\r\n]/.test(t)?'"'+t.replace(/"/g,'""')+'"':t; };
  const names=(list,arr)=>(arr||[]).map(x=>(list.find(([k])=>k===x)||[x,x])[1]).join('、');
  const lines=[cols.map(c=>c[1]).join(',')];
  (rows||[]).forEach(r=>lines.push(cols.map(([k])=>{
    if(k==='member') return q(r.user_id?'是':'否');
    if(k.startsWith('extra:')){
      const x=SURVEY_EXTRA.find(e=>'extra:'+e.key===k), v=r.extra?.[x.key];
      return q(v==null?'':names([...x.opts, ...Object.entries(SURVEY_LEGACY_LABELS).map(([k,l])=>[k,l+'（舊版選項）'])], Array.isArray(v)?v:[v]));
    }
    if(k==='liked_features'||k==='used_features') return q(names(SURVEY_FEATURES,r[k]));
    if(k==='source') return q(r.source?(SURVEY_SOURCES.find(([x])=>x===r.source)||[null,r.source])[1]:'');
    return q(r[k]);
  }).join(',')));
  return '﻿'+lines.join('\r\n');
}
$('#btnSvExport').onclick=async()=>{
  if(!LIVE||!myProfile?.is_admin) return;
  const days=Number($('#svRange').value);
  let query=sb.from('survey_responses').select('*').order('created_at',{ascending:false}).limit(5000);
  if(days) query=query.gte('created_at', new Date(Date.now()-days*864e5).toISOString());
  const {data,error}=await query;
  if(error){ note($('#svAdminMsg'),'alert','匯出失敗：'+esc(zhErr(error))); return; }
  if(!(data||[]).length){ note($('#svAdminMsg'),'alert','這個區間沒有問卷可以匯出。'); return; }
  const blob=new Blob([buildSurveyCsv(data)],{type:'text/csv;charset=utf-8'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);
  a.download=`壽星日問卷_${new Date().toISOString().slice(0,10)}.csv`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href), 2000);
  $('#svAdminMsg').innerHTML='';
};

/* ---- 管理員儀表板：平均每位會員造訪幾次（v62）----
   celine：想看平均每個會員點進來看幾次。「一次造訪」＝兩次打開網站間隔超過 30 分鐘才算
   新的一次（連續重新整理不重複算）；分母是這段期間的活躍會員，跟上面「活躍會員」同一個數。 */
let VISIT_STATS_SEQ=0;
async function loadVisitStats(statsDays, rangeLabel){
  const seq=++VISIT_STATS_SEQ;
  const {data:v,error}=await sb.rpc('admin_visit_stats',{p_days:statsDays});
  const el=$('#dashVisits');
  if(!el || seq!==VISIT_STATS_SEQ) return;
  if(error){
    el.innerHTML = /function|does not exist/i.test(error.message)
      ? '<div class="note">「平均每位會員造訪幾次」要先在 Supabase 執行 <code>schema_v62_survey_and_visits.sql</code>。</div>'
      : `<div class="note alert">造訪統計讀取失敗：${esc(zhErr(error))}${dbErrHint(error,'schema_v62_survey_and_visits.sql')}</div>`;
    return;
  }
  const d=v||{};
  const one=x=>x==null?'—':String(Math.round(Number(x)*10)/10);
  const cell=(val,k)=>`<div><div class="v">${esc(val)}</div><div class="k">${esc(k)}</div></div>`;
  const rr=d.returning_rate==null?null:Number(d.returning_rate);
  // 形式：平均次數是「數字」→ 數字卡；回訪率是「比例」→ 量表
  el.innerHTML=`<div class="dash-chart viz"><b style="font-size:.85rem">${esc(rangeLabel)}會員造訪</b>
    <div class="bigstat" style="margin-top:8px">
      ${cell(one(d.avg_visits_per_member),'平均每位會員造訪次數')}
      ${cell(one(d.avg_pageviews_per_member),'平均每位會員瀏覽次數')}
      ${cell(one(d.avg_visits_per_guest_device),'訪客：平均每台裝置造訪次數')}
    </div>
    ${vizMeters([{label:'回訪率（造訪 2 次以上的會員）', ratio:rr, text:rr==null?'—':(Math.round(rr*1000)/10)+'%'}])}
    <p class="sub" style="margin-top:10px">「造訪」＝同一個人兩次打開網站間隔超過 30 分鐘才算新的一次，連續重新整理
      不會重複算；「瀏覽」是每次打開／重新整理都算。分母是這段期間的活躍會員
      （${esc(String(d.active_members??0))} 人，跟上面「活躍會員」同一個數字）。</p></div>`;
}

async function loadAdminDashboard(days){
  if(!LIVE||!myProfile?.is_admin) return;
  // dashRange 選單傳「0」代表「全部時間」——注意不能用 `Number(days)||...`
  // 判斷有沒有傳值，0 在 JS 是 falsy，會被誤判成「沒傳，用預設值」，
  // 選了「全部時間」反而變成套用預設的 14 天，剛好選錯成看起來像沒選一樣。
  const raw = days!==undefined ? Number(days) : Number($('#dashRange')?.value);
  const rangeDays = Number.isFinite(raw) ? raw : 14;
  const isAllTime = rangeDays === 0;
  const statsDays = isAllTime ? null : rangeDays;       // 給大數字／時段分布：null = 不設下限
  const seriesDays = isAllTime ? 90 : Math.min(rangeDays, 90); // 給走勢圖：逐日畫點，上限 90 天
  const rangeLabel = isAllTime ? '全部時間' : `近 ${rangeDays} 天`;
  const box=$('#dashBody');
  DASH_CHARTS=[];
  const [{data,error},{data:series,error:e2},{data:bmonth,error:e3},{data:hours,error:e4},{data:online,error:e5}]=await Promise.all([
    sb.rpc('admin_dashboard_stats',{p_days:statsDays}),
    sb.rpc('admin_dashboard_series',{p_days:seriesDays}),
    sb.rpc('admin_birthday_distribution'),
    sb.rpc('admin_usage_hour_distribution',{p_days:statsDays}),
    sb.rpc('admin_online_now')
  ]);
  if(error){
    const hint=dbErrHint(error,'schema_v41_dashboard_range.sql');
    box.innerHTML=`<div class="note alert">讀取失敗：${esc(zhErr(error))}${hint}</div>`; return;
  }
  const d=data||{};
  const cell=(v,k)=>`<div><div class="v">${v}</div><div class="k">${k}</div></div>`;
  let chartsHtml='';
  if(e2){
    const hint=dbErrHint(e2,'schema_v15_dashboard.sql');
    chartsHtml=`<div class="note alert" style="margin-top:10px">走勢圖讀取失敗：${esc(zhErr(e2))}${hint}</div>`;
  } else {
    const rows=series||[];
    chartsHtml=`<div class="dash-charts">`
      + svgLineChart(rows,[{key:'pageviews',label:'瀏覽數',color:VIZ_CAT[0]},
                            {key:'visitors',label:'不重複訪客',color:VIZ_CAT[1]}],
                     {title:`近 ${seriesDays} 天瀏覽數／訪客走勢`})
      + svgLineChart(rows,[{key:'new_users',label:'新會員',color:VIZ_CAT[0]}],
                     {title:`近 ${seriesDays} 天每日新會員`})
      + svgLineChart(rows,[{key:'use_reports',label:'使用回報',color:VIZ_CAT[0]}],
                     {title:`近 ${seriesDays} 天每日使用回報數`})
      + svgLineChart(rows,[{key:'submitted',label:'投稿',color:VIZ_CAT[0]},
                            {key:'reviewed',label:'審核（核可＋退回）',color:VIZ_CAT[1]}],
                     {title:`近 ${seriesDays} 天投稿／審核量`})
      + `</div>`;
  }
  let bmonthHtml='';
  if(e3){
    const hint=/function|does not exist/i.test(e3.message)?'（Supabase 可能還沒跑 schema_v18_misc.sql）':'';
    bmonthHtml=`<div class="note alert" style="margin-top:10px">生日分布讀取失敗：${esc(zhErr(e3))}${hint}</div>`;
  } else {
    const rows=bmonth||[];
    const byM=new Map(rows.map(r=>[Number(r.month), Number(r.count)||0]));
    const cm=new Date().getMonth()+1;
    const items=Array.from({length:12},(_,i)=>({label:`${i+1} 月`, short:`${i+1}`, value:byM.get(i+1)||0}));
    const max=Math.max(0,...items.map(i=>i.value));
    items.forEach((it,i)=>{ it.text=`${it.value} 人`; it.tip=`${i+1} 月生日：${it.value} 人${i+1===cm?'（這個月）':''}`;
      it.showValue=(it.value===max&&max>0)||i+1===cm; it.soft=i+1!==cm; });
    // 形式：一年 12 個月是週期 → 直條照月份排；這個月用主色（這個月的壽星最需要優惠）
    bmonthHtml=`<div style="margin-top:16px">${vizCard('會員生日月份分布', vizColumns(items,{height:110}),
      {sub:`深色是這個月（${cm} 月）的壽星`, table:{head:['月份','會員數'], rows:items.map(i=>[i.label,i.value])}})}</div>`;
  }
  let hoursHtml='';
  if(e4){
    const hint=/function|does not exist/i.test(e4.message)?'（Supabase 可能還沒跑 schema_v36_dashboard_online_hours.sql）':'';
    hoursHtml=`<div class="note alert" style="margin-top:10px">使用時段分布讀取失敗：${esc(zhErr(e4))}${hint}</div>`;
  } else {
    hoursHtml=`<div style="margin-top:16px">${vizHours(hours, `${rangeLabel}使用時段分布（台灣時間，依瀏覽次數）`)}</div>`;
  }
  // 轉化率：用已經抓回來的 admin_dashboard_stats 這幾個原始數字互相除，
  // 不用另外多開 RPC。除以 0（例如這段期間剛好沒訪客）時顯示「—」，不要
  // 噴 Infinity/NaN 出來。
  const pct=(a,b)=>(b?Math.round((a||0)/b*1000)/10:null);
  const rate=(a,b)=>{ const p=pct(a,b); return p==null?'—':p+'%'; };
  const visitorToSignup=rate(d.new_users_range, d.visitors_range);
  const visitorToReport=rate(d.use_reports_range, d.visitors_range);
  const memberActiveRate=rate(d.active_users_range, d.total_users);
  const pageviewsPerVisitor=d.visitors_range?Math.round((d.pageviews_range||0)/d.visitors_range*10)/10:null;
  box.innerHTML=`<div class="bigstat">
    ${cell(d.pageviews_range??0,rangeLabel+'瀏覽數')}
    ${cell(d.visitors_range??0,rangeLabel+'不重複訪客')}
    ${cell(d.new_users_range??0,rangeLabel+'新會員')}
    ${cell(d.active_users_range??0,rangeLabel+'活躍會員')}
    ${cell(d.use_reports_range??0,rangeLabel+'使用回報')}
    ${cell(d.total_users??0,'累積會員數')}
    ${cell(d.total_offers??0,'上架優惠數')}
    ${cell(d.pending_offers??0,'待審投稿')}
    <div><div class="v" id="dashOnlineNow">${e5?'—':(online??0)}</div>
      <div class="k"><button type="button" class="num-refresh" id="btnDashOnline"
        title="點一下重新算">即時在線（5 分鐘內）↻</button></div></div>
  </div>
  <p class="statline" style="margin-top:8px">累積瀏覽 ${nt2(d.pageviews_total)}　·　累積使用回報 ${nt2(d.total_use_reports)}
    　·　待處理問題回報 ${nt2(d.open_feedback)}</p>
  <div class="dash-chart viz" style="margin-top:16px">
    <b style="font-size:.85rem">${rangeLabel}轉化率</b>
    <div class="viz-body">${vizMeters([
      {label:'訪客→新會員', ratio:pct(d.new_users_range, d.visitors_range)==null?null:pct(d.new_users_range, d.visitors_range)/100, text:visitorToSignup},
      {label:'訪客→使用回報', ratio:pct(d.use_reports_range, d.visitors_range)==null?null:pct(d.use_reports_range, d.visitors_range)/100, text:visitorToReport},
      {label:'會員活躍率（活躍／累積會員）', ratio:pct(d.active_users_range, d.total_users)==null?null:pct(d.active_users_range, d.total_users)/100, text:memberActiveRate},
      {label:'平均每位訪客瀏覽頁數', ratio:null, text:pageviewsPerVisitor==null?'—':String(pageviewsPerVisitor)}
    ])}</div>
    <p class="sub" style="margin-top:10px">「訪客→新會員」「訪客→使用回報」是這段期間的不重複訪客中，
      有多少比例當場註冊／回報使用心得；「會員活躍率」是全部累積會員裡，
      這段期間還有回來的比例。</p>
  </div>
  <div id="dashVisits" style="margin-top:16px"></div>
  ${chartsHtml}
  ${hoursHtml}
  ${bmonthHtml}`;
  wireChartTooltips(box);
  loadVisitStats(statsDays, rangeLabel);
  startOnlineRefresh();
}
// 「即時在線」不是真的 WebSocket 推播，是每隔一段時間重打一次
// admin_online_now() 這支輕量 RPC（只回一個數字，不像整份儀表板要撈
// 一堆統計）。離開管理員分頁、切到背景分頁、或不是管理員時就不打，
// 省幾次不必要的請求。
/* 跟排行榜那顆同一個理由：不再自動輪詢，想更新自己按。 */
function startOnlineRefresh(){
  const b=$('#btnDashOnline');
  if(!b || b.dataset.wired) return;
  b.dataset.wired='1';
  b.onclick=async()=>{
    if(!LIVE || !myProfile?.is_admin) return;
    b.disabled=true;
    const {data,error}=await sb.rpc('admin_online_now');
    const el=$('#dashOnlineNow');
    if(!error && el) el.textContent=data??0;
    b.disabled=false;
  };
}
function nt2(v){ return v==null?'0':Number(v).toLocaleString('zh-Hant'); }
$('#dashRange')?.addEventListener('change', ()=>loadAdminDashboard($('#dashRange').value));

/* ---- 極簡折線圖：純 SVG，不依賴外部圖表庫（避免又扯出 CDN 阻塞的問題） ---- */
let DASH_CHARTS=[];
// 排行榜頁（公開，非管理員）也想放走勢圖，但它跟管理員儀表板不是同一個
// 生命週期——如果共用 DASH_CHARTS，使用者逛完排行榜、又剛好是管理員再點進
// 「管理」分頁，loadAdminDashboard() 會把 DASH_CHARTS 清空重建，排行榜那邊
// 圖表的 data-chart-idx 就會指到錯的/不存在的資料，滑動提示會整個壞掉。
// 用獨立的 registry 存排行榜自己的圖表，两邊互不影響。
let BOARD_CHARTS=[];
function svgLineChart(rows, series, opts={}, registry=DASH_CHARTS){
  // 形式：隨時間變化 → 折線。只有一條線時底下加一層淡色面積，看得出總量感；
  // 標出最高點；格線、座標軸都是實線髮絲；滑過看當天數字（wireChartTooltips）。
  const w=560, h=150, padL=36, padR=10, padT=16, padB=22;
  const innerW=w-padL-padR, innerH=h-padT-padB;
  const n=rows.length||1;
  const allVals=series.flatMap(s=>rows.map(r=>Number(r[s.key])||0));
  const rawMax=Math.max(1, ...allVals, 0);
  // 刻度取整數好讀（例如 37 → 40、1,234 → 1,500）
  const niceMax=(()=>{ const p=Math.pow(10,Math.floor(Math.log10(rawMax))); const f=rawMax/p;
    return (f<=1?1:f<=1.5?1.5:f<=2?2:f<=3?3:f<=4?4:f<=5?5:f<=8?8:10)*p; })();
  // 次數這種整數資料，中間刻度不要出現 7.5 這種小數
  const max=(niceMax/2)%1 ? niceMax+1 : niceMax;
  const x=i=> padL + (n<=1?innerW/2:innerW*i/(n-1));
  const y=v=> padT + innerH - (v/max)*innerH;
  const step=Math.max(1,Math.ceil(n/6));
  const tick=v=>Number(v).toLocaleString('zh-Hant');
  const single=series.length===1;
  const paths=series.map(s=>{
    const pts=rows.map((r,i)=>`${x(i)},${y(Number(r[s.key])||0)}`);
    const area=single&&rows.length>1
      ? `<path d="M${x(0)},${padT+innerH} L${pts.join(' L')} L${x(n-1)},${padT+innerH} Z" style="fill:${s.color};fill-opacity:.1;stroke:none"/>` : '';
    const last=rows.length?rows[rows.length-1]:null;
    const endDot=last?`<circle cx="${x(n-1)}" cy="${y(Number(last[s.key])||0)}" r="4" style="fill:${s.color};stroke:var(--surface);stroke-width:2"/>`:'';
    return `${area}<polyline points="${pts.join(' ')}" style="fill:none;stroke:${s.color}" stroke-width="2"
      stroke-linejoin="round" stroke-linecap="round"/>${endDot}`;
  }).join('');
  // 只有一條線時標出最高點（不要每個點都標數字）
  let peakLabel='';
  if(single && rows.length){
    const k=series[0].key;
    let pi=0; rows.forEach((r,i)=>{ if((Number(r[k])||0)>(Number(rows[pi][k])||0)) pi=i; });
    const pv=Number(rows[pi][k])||0;
    if(pv>0){
      const px=x(pi), anchor=px>w-60?'end':px<padL+30?'start':'middle';
      peakLabel=`<text x="${px}" y="${y(pv)-6}" font-size="10" font-weight="700" style="fill:var(--ink)" text-anchor="${anchor}">最高 ${tick(pv)}</text>`;
    }
  }
  // 固定間隔標日期＋最後一天；跟最後一天太近的那個就不標，免得兩個日期疊在一起
  const xLabels=rows.map((r,i)=>((i%step===0&&(n-1-i)>=step*0.6)||i===n-1)
    ?`<text x="${x(i)}" y="${h-6}" font-size="9" style="fill:var(--ink-3)" text-anchor="${i===n-1&&n>1?'end':i===0?'start':'middle'}">${esc(r.date)}</text>`:'').join('');
  const grid=[0,.5,1].map(f=>`<line x1="${padL}" y1="${y(max*f)}" x2="${w-padR}" y2="${y(max*f)}" style="stroke:${f?'var(--line-soft)':'var(--line)'}"/>
    <text x="${padL-5}" y="${y(max*f)+3}" font-size="9" style="fill:var(--ink-3)" text-anchor="end">${tick(max*f)}</text>`).join('');
  const legend=series.length>1?series.map(s=>`<span style="display:inline-flex;align-items:center;gap:5px;margin-right:14px">
    <span style="width:14px;height:2px;border-radius:2px;background:${s.color};display:inline-block"></span>${esc(s.label)}</span>`).join(''):'';
  const chartIdx=registry.length;
  registry.push({rows,series,w,h,padL,padR,padT,padB,innerW,innerH,max});
  const table=vizTable(['日期',...series.map(s=>s.label)], rows.map(r=>[r.date,...series.map(s=>Number(r[s.key])||0)]));
  return `<div class="dash-chart">
    ${opts.title?`<div style="font-size:.82rem;font-weight:700;margin-bottom:2px">${esc(opts.title)}</div>`:''}
    ${legend?`<div style="font-size:.74rem;color:var(--ink-2);margin:4px 0 2px">${legend}</div>`:''}
    <div class="chart-wrap" style="position:relative">
      <svg data-chart-idx="${chartIdx}" viewBox="0 0 ${w} ${h}"
        style="width:100%;height:auto;display:block;touch-action:pan-y;cursor:crosshair">
        ${grid}${paths}${peakLabel}${xLabels}
        <line class="tip-line" x1="0" y1="${padT}" x2="0" y2="${padT+innerH}"
          style="stroke:var(--ink-3);display:none"/>
      </svg>
      <div class="chart-tip" style="display:none;position:absolute;top:4px;background:var(--ink);color:#fff;
        border-radius:6px;padding:5px 9px;font-size:.72rem;line-height:1.5;
        pointer-events:none;box-shadow:var(--shadow-md);white-space:nowrap;z-index:5"></div>
    </div>
    ${table}
  </div>`;
}

/* 長按／滑過走勢圖可以看到當天的實際數字（滑鼠 hover 或觸控按住拖曳都吃得到） */
function wireChartTooltips(root, registry=DASH_CHARTS){
  root.querySelectorAll('svg[data-chart-idx]').forEach(svg=>{
    const info=registry[Number(svg.dataset.chartIdx)];
    if(!info) return;
    const wrap=svg.closest('.chart-wrap');
    const tip=wrap.querySelector('.chart-tip');
    const tipLine=svg.querySelector('.tip-line');
    const {rows,series,padL,innerW,w:chartW,padT,innerH}=info;
    const n=rows.length||1;
    const idxAt=clientX=>{
      const rect=svg.getBoundingClientRect();
      if(!rect.width) return 0;
      const scale=chartW/rect.width;
      const svgX=(clientX-rect.left)*scale;
      const rel=(svgX-padL)/(innerW||1);
      return Math.max(0,Math.min(n-1,Math.round(rel*(n-1))));
    };
    const show=clientX=>{
      if(!n||!rows[0]) return;
      const i=idxAt(clientX);
      const r=rows[i]; if(!r) return;
      const px=padL+(n<=1?innerW/2:innerW*i/(n-1));
      tipLine.setAttribute('x1',px); tipLine.setAttribute('x2',px); tipLine.style.display='';
      tip.innerHTML=`<b>${esc(r.date||'')}</b><br>`
        +series.map(s=>`${esc(s.label)}：${esc(String(r[s.key]??0))}`).join('<br>');
      tip.style.display='block';
      const leftPct=px/chartW*100;
      if(leftPct>55){ tip.style.right=`${100-leftPct+2}%`; tip.style.left='auto'; }
      else{ tip.style.left=`${leftPct+2}%`; tip.style.right='auto'; }
    };
    const hide=()=>{ tip.style.display='none'; tipLine.style.display='none'; };
    let touching=false;
    svg.addEventListener('pointerdown', e=>{ touching=true; show(e.clientX); });
    svg.addEventListener('pointermove', e=>{ if(touching||e.pointerType==='mouse') show(e.clientX); });
    svg.addEventListener('pointerup', ()=>{ touching=false; setTimeout(hide,1200); });
    svg.addEventListener('pointerleave', ()=>{ if(!touching) hide(); });
    svg.addEventListener('pointercancel', ()=>{ touching=false; hide(); });
  });
}

/* ---- 管理員設定：用 email 直接在網站上新增／移除管理員，不用回去跑 SQL ---- */
/* 資料庫錯誤的補充說明。
   「canceling statement due to statement timeout」是 celine 跟嵐都看過的那一行——
   原文完全看不出該做什麼。站台儀表板那幾支查詢沒有把日期範圍推進子查詢裡，
   會把整張 site_events（十幾萬筆）掃好幾遍，v92 修好了，提示直接寫出要跑哪一支。 */
function dbErrHint(error, missingFile){
  const m=String(error&&error.message||'');
  if(/statement timeout|57014/i.test(m))
    return '（查詢跑太久被資料庫中止。站台儀表板這幾支已經在 schema_v92_site_events_io.sql 修好，貼進 Supabase SQL Editor 執行一次就會正常。）';
  if(/function|does not exist/i.test(m) && missingFile) return `（Supabase 可能還沒跑 ${missingFile}）`;
  return '';
}

/* ---- 管理員：合併重複優惠（schema_v70 的 admin_merge_offers）---- */
function mergeOfferLabel(o){ return `#${o.id} ${o.brand}`; }
// 「再睡5分鐘」跟「再睡五分鐘」是同一家（真的兩張都在站上），中文數字換成阿拉伯數字
// 才比得出來；只在比對時換，顯示出來的還是原本的店名。
// 規則跟投稿表單的查重共用同一支 normBrand()——兩邊各寫一套的話，會變成
// 「投稿時說沒重複，合併面板卻說這兩張重複」，管理員跟投稿者看到的結論不一樣。
const mergeNorm = normBrand;
/* 找出輸入的是哪一張優惠。
   celine：「我查不到我很確定有的店家」——舊版是 `/#?(\d+)/`，在字串裡抓到第一串數字就
   當成編號，所以打「再睡5」會跳出「#5 德克士」，而且完全沒有用名字找的路。品牌名字裡
   有數字的不少（再睡5分鐘、定食8、31冰淇淋、22:02、8% ice），只有「#數字」或整串都是
   數字才當編號，其餘一律當名字搜尋。 */
function mergeFind(v){
  const s=String(v||'').trim();
  if(!s) return null;
  const m=s.match(/^#(\d+)\b/) || s.match(/^(\d+)$/);
  if(m){ const hit=OFFERS.find(o=>String(o.id)===m[1]); if(hit) return hit; }
  const exact=OFFERS.filter(o=>mergeNorm(o.brand)===mergeNorm(s));
  if(exact.length===1) return exact[0];
  const hits=mergeSearch(s, 2);
  return hits.length===1 ? hits[0] : null;
}
// 搜尋：編號、品牌、優惠內容都比對得到；完全一樣 → 開頭一樣 → 包含 → 內容有提到
function mergeSearch(v, limit=8){
  const s=String(v||'').trim(); if(!s) return [];
  const n=mergeNorm(s), byId=s.match(/^#?(\d+)$/);
  const score=o=>{
    const b=mergeNorm(o.brand);
    if(byId && String(o.id)===byId[1]) return 0;
    if(b===n) return 1;
    if(b.startsWith(n)) return 2;
    if(b.includes(n)) return 3;
    if(mergeNorm(o.offer).includes(n)) return 4;
    return 9;
  };
  return OFFERS.map(o=>({o, s:score(o)})).filter(x=>x.s<9)
    .sort((a,b)=>a.s-b.s || String(a.o.brand).localeCompare(String(b.o.brand),'zh-Hant'))
    .slice(0, limit).map(x=>x.o);
}
// 可能重複：品牌名稱正規化後一樣，或其中一個包含另一個（至少 2 個字）
function mergeSuggestions(){
  const list=OFFERS.map(o=>({o, n:mergeNorm(o.brand)}));
  const pairs=[];
  for(let i=0;i<list.length;i++) for(let j=i+1;j<list.length;j++){
    const a=list[i], b=list[j];
    if(!a.n || !b.n) continue;
    const same = a.n===b.n;
    // 「包含」要夠長才算：有中文的至少 2 個字；純英文至少 3 個字母（不然「GU」會比到「Guiji」「Yang Guo」）
    const longEnough=x=>/[一-鿿]/.test(x) ? x.length>=2 : x.length>=3;
    const contain = (longEnough(a.n) && b.n.includes(a.n)) || (longEnough(b.n) && a.n.includes(b.n));
    if(same || contain){
      // 同一個集團拆出來的（group_name 一樣）不算重複
      if(a.o.groupName && a.o.groupName===b.o.groupName) continue;
      const [keep, drop] = (b.o.reportCount||0)>(a.o.reportCount||0) ? [b.o,a.o] : [a.o,b.o];
      pairs.push({keep, drop, same});
    }
  }
  return pairs.sort((x,y)=>(y.same-x.same)||String(x.keep.brand).localeCompare(String(y.keep.brand),'zh-Hant'));
}
function mergeCardHtml(o, v){
  // 有好幾張符合時，上面的清單已經列出來了——這裡不能寫「找不到這張優惠」，
  // celine 打「再睡」剛好命中兩張（#41 再睡5分鐘、#391 再睡五分鐘），就被這句話誤導成查不到。
  if(!o){
    const n=mergeSearch(v, 9).length;
    return n>1 ? `<span class="hint">有 ${n} 張符合「${esc(String(v||'').trim())}」，從上面挑一張。</span>`
               : '<span class="hint">找不到這張優惠，輸入品牌或 #編號</span>';
  }
  return `<b>${esc(mergeOfferLabel(o))}</b>
    <div class="offer">${esc(o.offer||'')}</div>
    <div class="hint" style="margin-top:4px">回報 ${o.reportCount||0} 次・留言 ${o.commentCount||0}・收藏 ${o.wishCount||0}・${esc((o.regions||[]).join('、')||'地區未確認')}</div>
    ${myProfile?.is_admin?`<button type="button" class="btn sm merge-del" data-id="${esc(String(o.id))}"
      style="margin-top:8px;border-color:var(--alert-line);color:var(--alert)">🗑 刪除這張</button>`:''}`;
}
function renderMergePanel(){
  if(!$('#mergeKeep')) return;
  const keep=mergeFind($('#mergeKeep').value), drop=mergeFind($('#mergeDrop').value);
  // 打字時列出符合的優惠讓人點（原本只靠 <input list=…> 的自動完成，手機上常常不跳出來）
  [['#mergeKeep','#mergeKeepHits',keep],['#mergeDrop','#mergeDropHits',drop]].forEach(([inp,box,picked])=>{
    const el=$(box), v=String($(inp).value||'').trim();
    if(!el) return;
    if(!v || picked){ el.innerHTML=''; return; }   // 已經指到某一張就不用再列
    const hits=mergeSearch(v);
    el.innerHTML=hits.length
      ? hits.map(o=>`<button type="button" class="merge-hit" data-for="${esc(inp)}" data-id="${esc(String(o.id))}">
          ${esc(mergeOfferLabel(o))}<small>${esc(o.offer||'')}</small></button>`).join('')
      : '<span class="hint">找不到符合的優惠。試試店名的一部分，或直接輸入 #編號。</span>';
  });
  $$('.merge-hit').forEach(b=>b.onclick=()=>{
    const o=OFFERS.find(x=>String(x.id)===b.dataset.id);
    if(!o) return;
    $(b.dataset.for).value=mergeOfferLabel(o);
    renderMergePanel();
  });
  $('#mergeKeepCard').innerHTML=$('#mergeKeep').value?mergeCardHtml(keep,$('#mergeKeep').value):'<span class="hint">還沒選</span>';
  $('#mergeDropCard').innerHTML=$('#mergeDrop').value?mergeCardHtml(drop,$('#mergeDrop').value):'<span class="hint">還沒選</span>';
  // 選到哪一張就能直接刪掉那一張——celine：「找不到直接刪除的按鈕」。
  // 「已通過清單」裡本來就有一顆，但那個 panel 預設收合、又只列最新 200 筆，
  // 用店名找特定一張優惠的人其實都是在這個面板上找。
  $$('.merge-del').forEach(b=>b.onclick=async()=>{
    b.disabled=true;
    const ok=await adminDeleteOffer(b.dataset.id);
    b.disabled=false;
    if(!ok) return;
    ['#mergeKeep','#mergeDrop'].forEach(sel=>{
      const o=mergeFind($(sel).value);
      if(!o || String(o.id)===String(b.dataset.id)) $(sel).value='';
    });
    await loadOffers(true);
    render();
    renderMergePanel();
  });
  $('#btnMerge').disabled=!(keep&&drop&&keep.id!==drop.id);
  const sug=mergeSuggestions();
  $('#mergeSugg').innerHTML=sug.length?sug.slice(0,30).map((p,i)=>`<button type="button" class="btn sm merge-sugg-btn" data-i="${i}">
      ${esc(mergeOfferLabel(p.keep))}（${p.keep.reportCount||0} 次回報）　⇄　${esc(mergeOfferLabel(p.drop))}（${p.drop.reportCount||0} 次）</button>`).join('')
    :'<span class="hint">目前沒有看起來重複的優惠。</span>';
  $$('#mergeSugg .merge-sugg-btn').forEach(b=>b.onclick=()=>{
    const p=sug[Number(b.dataset.i)];
    $('#mergeKeep').value=mergeOfferLabel(p.keep); $('#mergeDrop').value=mergeOfferLabel(p.drop);
    renderMergePanel();
    $('#pnlMerge').scrollIntoView({behavior:'smooth',block:'start'});
  });
}
$('#mergeKeep').oninput=renderMergePanel;
$('#mergeDrop').oninput=renderMergePanel;
$('#btnMergeSwap').onclick=()=>{ const a=$('#mergeKeep').value; $('#mergeKeep').value=$('#mergeDrop').value; $('#mergeDrop').value=a; renderMergePanel(); };
$('#btnMerge').onclick=async()=>{
  const keep=mergeFind($('#mergeKeep').value), drop=mergeFind($('#mergeDrop').value);
  if(!keep||!drop||keep.id===drop.id) return;
  if(!confirm(`確定把「${mergeOfferLabel(drop)}」併進「${mergeOfferLabel(keep)}」？\n\n併掉那張的回報、留言、評分、收藏會搬過去，然後下架。`)) return;
  const btn=$('#btnMerge'); btn.disabled=true;
  const {data,error}=await sb.rpc('admin_merge_offers',{p_keep:Number(keep.id), p_drop:Number(drop.id)});
  if(error){
    btn.disabled=false;
    note($('#mergeMsg'),'alert', /function|does not exist/i.test(error.message)
      ? '合併功能要先在 Supabase 執行 schema_v70_split_groups_merge_avatars.sql。'
      : '合併失敗：'+esc(zhErr(error)));
    return;
  }
  const d=data||{};
  note($('#mergeMsg'),'good',`✓ 已合併：搬了 ${d.reports||0} 筆回報、${d.comments||0} 則留言、${d.ratings||0} 個評分、${d.wishlist||0} 個收藏，「${esc(drop.brand)}」已下架。`);
  $('#mergeKeep').value=''; $('#mergeDrop').value='';
  await loadOffers(true); render(); renderMergePanel();
};

async function loadAdminSettings(){
  if(!LIVE||!myProfile?.is_admin) return;
  const {data,error}=await sb.from('profiles').select('id,display_name,is_admin')
    .eq('is_admin',true).order('display_name');
  if(error){ $('#adminList').innerHTML=`<div class="note alert">讀取管理員清單失敗：${esc(zhErr(error))}</div>`; return; }
  const list=data||[];
  $('#adminList').innerHTML = list.length
    ? list.map(p=>`
      <div class="row" data-admin-row="${esc(p.id)}" style="justify-content:space-between;padding:8px 0;border-top:1px solid var(--line)">
        <span>${esc(p.display_name||'（未命名）')}${p.id===me?.id?'　<span class="lbl">（你自己）</span>':''}</span>
        ${p.id===me?.id?'':`<button class="btn sm rm-admin" type="button" data-id="${esc(p.id)}">移除</button>`}
      </div>`).join('')
    : '<div style="color:var(--ink-3);font-size:.86rem">目前沒有管理員資料。</div>';
  $$('.rm-admin').forEach(b=>b.onclick=async()=>{
    if(!confirm('確定要移除這位的管理員權限？')) return;
    b.disabled=true;
    const {error}=await sb.rpc('admin_set_admin',{p_target_id:b.dataset.id,p_make_admin:false});
    if(error){ note($('#adminMsg'),'alert',`移除失敗：${esc(zhErr(error))}`); b.disabled=false; return; }
    note($('#adminMsg'),'good','✓ 已移除管理員權限。');
    loadAdminSettings();
  });
}
$('#btnAddAdmin').onclick=async()=>{
  const email=$('#adminEmail').value.trim();
  if(!email){ note($('#adminMsg'),'alert','請先填 email。'); return; }
  // 授予管理員權限的風險其實比移除還高——email 打錯字就會把不相干的帳號
  // 變成管理員，移除那邊已經有 confirm() 了，這裡原本沒有，補上讓兩邊
  // 對稱，也給打錯字一個反悔的機會。
  if(!confirm(`確定要把 ${email} 設為管理員嗎？請再檢查一次信箱有沒有打對。`)) return;
  const btn=$('#btnAddAdmin'); btn.disabled=true;
  const {error}=await sb.rpc('admin_set_admin',{p_email:email,p_make_admin:true});
  btn.disabled=false;
  if(error){ note($('#adminMsg'),'alert',`設定失敗：${esc(zhErr(error))}`); return; }
  note($('#adminMsg'),'good',`✓ 已把 ${esc(email)} 設為管理員。`);
  $('#adminEmail').value='';
  loadAdminSettings();
};

/* ---- 發公告：v46 改成有歷史紀錄的 announcements 表，不是單純廣播就忘了。
   admin_create_announcement() 會同時：1) 寫進 announcements（給首頁橫幅／
   管理員歷史列表用）2) 廣播到 notifications（給已登入過的人通知鈴鐺用）。
   編輯/刪除只動 announcements 本身，不會回頭改動已經發送出去的通知紀錄
   ——那些是每個人自己通知列表裡的東西，不該被管理員事後偷改或清掉。 ---- */
let EDITING_ANN_ID=null;
$('#btnSendAnnounce').onclick=async()=>{
  const title=$('#annTitle').value.trim();
  const body=$('#annBody').value.trim();
  const duration=Math.max(1,Math.min(365,Number($('#annDuration').value)||14));
  if(!title){ note($('#annMsg'),'alert','請先填標題。'); return; }
  const btn=$('#btnSendAnnounce');
  if(EDITING_ANN_ID){
    btn.disabled=true;
    const {error}=await sb.rpc('admin_update_announcement',
      {p_id:EDITING_ANN_ID,p_title:title,p_body:body,p_duration_days:duration});
    btn.disabled=false;
    if(error){ note($('#annMsg'),'alert',`更新失敗：${esc(zhErr(error))}`); return; }
    note($('#annMsg'),'good','✓ 已更新這則公告（不會重新推播通知）。');
    cancelAnnEdit();
    loadAnnouncementHistory();
    return;
  }
  if(!confirm(`確定要發送這則公告給全站所有帳號嗎？\n\n標題：${title}${body?'\n內容：'+body:''}`)) return;
  btn.disabled=true;
  const {error}=await sb.rpc('admin_create_announcement',
    {p_title:title,p_body:body,p_duration_days:duration});
  btn.disabled=false;
  if(error){
    const hint=/function|does not exist/i.test(error.message)?'（Supabase 可能還沒跑 schema_v46_announcements_v2.sql）':'';
    note($('#annMsg'),'alert',`發送失敗：${esc(zhErr(error))}${hint}`); return;
  }
  note($('#annMsg'),'good','✓ 已發布，首頁橫幅跟大家的通知鈴鐺都會看到。');
  $('#annTitle').value=''; $('#annBody').value=''; $('#annDuration').value='14';
  loadAnnouncementHistory();
};
function cancelAnnEdit(){
  EDITING_ANN_ID=null;
  $('#annTitle').value=''; $('#annBody').value=''; $('#annDuration').value='14';
  $('#btnSendAnnounce').textContent='發送公告';
  $$('.ann-edit-cancel').forEach(b=>b.remove());
}
async function loadAnnouncementHistory(){
  if(!LIVE||!myProfile?.is_admin) return;
  const {data,error}=await sb.from('announcements').select('*').order('created_at',{ascending:false}).limit(50);
  const box=$('#annHistory');
  if(error){
    const hint=/relation|does not exist/i.test(error.message)?'（Supabase 可能還沒跑 schema_v46_announcements_v2.sql）':'';
    box.innerHTML=`<div class="note alert">讀取失敗：${esc(zhErr(error))}${hint}</div>`; return;
  }
  const rows=data||[];
  if(!rows.length){ box.innerHTML='<div style="color:var(--ink-3);font-size:.86rem">還沒有發過公告。</div>'; return; }
  box.innerHTML=rows.map(a=>{
    const until=new Date(new Date(a.created_at).getTime()+a.duration_days*864e5);
    const active=until>new Date();
    return `<div class="rej-row" style="border-top:1px solid var(--line);padding:10px 0">
      <div class="rep" style="padding:0;align-items:flex-start">
        <span>${esc(fmtD(a.created_at))}</span>
        <b style="flex:1">${esc(a.title)}</b>
        <span class="${active?'ok':''}">${active?'展示中':'已過期'}</span>
      </div>
      ${a.body?`<div style="font-size:.82rem;color:var(--ink-2);margin-top:4px">${esc(a.body)}</div>`:''}
      <div style="font-size:.76rem;color:var(--ink-3);margin-top:4px">顯示 ${a.duration_days} 天　到 ${esc(fmtD(until.toISOString()))} 止</div>
      <div class="row" style="margin-top:6px;gap:6px">
        <button class="btn sm ann-edit" data-id="${a.id}">編輯</button>
        <button class="btn sm ann-del" data-id="${a.id}" style="border-color:var(--alert-line);color:var(--alert)">刪除</button>
      </div>
    </div>`;
  }).join('');
  $$('.ann-edit').forEach(b=>b.onclick=()=>{
    const a=rows.find(x=>String(x.id)===b.dataset.id);
    if(!a) return;
    EDITING_ANN_ID=a.id;
    $('#annTitle').value=a.title; $('#annBody').value=a.body||''; $('#annDuration').value=a.duration_days;
    $('#btnSendAnnounce').textContent='更新公告';
    if(!$('.ann-edit-cancel')){
      const c=document.createElement('button');
      c.type='button'; c.className='btn sm ann-edit-cancel'; c.textContent='取消編輯';
      c.onclick=cancelAnnEdit;
      $('#btnSendAnnounce').after(c);
    }
    window.scrollTo({top:$('#annTitle').getBoundingClientRect().top+window.scrollY-80,behavior:'smooth'});
  });
  $$('.ann-del').forEach(b=>b.onclick=async()=>{
    const a=rows.find(x=>String(x.id)===b.dataset.id);
    if(!a || !confirm(`確定要刪除公告「${a.title}」嗎？已經發到大家通知鈴鐺裡的紀錄不會被收回。`)) return;
    b.disabled=true;
    const {error}=await sb.rpc('admin_delete_announcement',{p_id:a.id});
    if(error){ alert('刪除失敗：'+zhErr(error)); b.disabled=false; return; }
    if(EDITING_ANN_ID===a.id) cancelAnnEdit();
    loadAnnouncementHistory();
  });
}
$('#btnAnnHistoryToggle').onclick=()=>{
  const open=$('#annHistoryWrap').classList.contains('hidden');
  $('#annHistoryWrap').classList.toggle('hidden',!open);
  $('#btnAnnHistoryToggle').setAttribute('aria-expanded',String(open));
  if(open) loadAnnouncementHistory();
};

/* ---- 管理員分頁 panel 全部可收合：把 h2 之後的所有內容包進一個
   .panel-cbody，點 h2（或右邊的小箭頭）就收合／展開，狀態記在
   localStorage。待審佇列／修改建議／最近留言／問題回報／儀表板這幾個
   「需要馬上處理」的預設展開；已退回／已通過／使用回報／公告／管理員
   設定這幾個歷史/次要的預設收合，避免一進管理員分頁就要滑過幾百筆資料
   才找得到真正待辦的東西。 ---- */
function makeCollapsiblePanel(id, defaultOpen){
  const panel=document.getElementById(id);
  if(!panel) return;
  const h2=panel.querySelector('h2');
  if(!h2 || panel.querySelector('.panel-cbody')) return;
  const body=document.createElement('div');
  body.className='panel-cbody';
  while(h2.nextSibling) body.appendChild(h2.nextSibling);
  panel.appendChild(body);
  const chev=document.createElement('span');
  chev.className='pctoggle'; chev.setAttribute('aria-hidden','true'); chev.textContent='▾';
  h2.appendChild(chev);
  const skey=`sxr_admin_panel_${id}`;
  let open; try{ const v=localStorage.getItem(skey); open = v===null?defaultOpen:v==='1'; }catch{ open=defaultOpen; }
  /* 收著的那幾塊，資料等到它真的被打開才去要。

     審核分頁一進去本來要打十幾支查詢，其中六支是「預設收起來」的那幾塊
     （已核可、已退回、使用回報、設定、顯示開關、合併重複）——收著的時候
     查回來也沒人看得到。Log Ingestion 是按請求數算的（見 SUPABASE-流量.md）。

     只載一次：打開→收起→再打開不會重查。那幾塊各自的操作（核可完、改完設定…）
     本來就會自己重新整理自己。 */
  const apply=o=>{
    panel.classList.toggle('collapsed',!o); body.classList.toggle('hidden',!o);
    if(o) fillPanel(id);
  };
  apply(open);
  h2.addEventListener('click',()=>{
    const now=panel.classList.contains('collapsed');
    apply(now);
    try{ localStorage.setItem(skey, now?'1':'0'); }catch{}
    /* celine：「要看到每個 block 被點擊的次數」。只記「展開」，而且**每次
       開站每一塊只記一次**：site_events 已經十六萬筆，而 Supabase 的 Log
       計費是按請求數算的（見 SUPABASE-流量.md）。沒有節流的話，一個把某塊
       開開關關的人就能自己灌出幾十筆。
       收起來不記：那不是「用了這個功能」，是「看完了」。
       預設就開著的區塊也不會有數字——沒有人點它。這件事在那張表上有寫。 */
    if(now && !PANEL_LOGGED.has(id)){ PANEL_LOGGED.add(id); logEvent('panel_open',{id}); }
  });
}
/* 嵐：「你的網站顯示設定也不能收闔，我要所有審核、我的跟排行榜頁的東西都能收闔」。

   原本是三份手寫的清單，每加一塊新的區塊就要記得回來登記一次——「用過的人
   最推薦」跟「網站顯示設定」就是這樣漏掉的。改成自動掃：那三頁裡每一個有
   自己 h2 的 .panel 都套上，只有「預設要收著」的才需要列在下面。
   以後新增區塊什麼都不用做。 */
const PANEL_LOGGED=new Set();   // 這次開站已經記過的區塊，見上面的節流
const PANEL_DEFAULT_CLOSED=new Set([
  // 審核：歷史性／次要的，不要一進來就滑過幾百筆才找到待辦
  /* 進審核是為了「處理東西」（待審、修改建議、問題回報、留言），這幾塊是
     「看數據」——預設收起來，要看再點開。差別很大：儀表板一塊就五支 RPC，
     加上咖啡／站外連結兩支、問卷兩支，光是這三塊就佔了進審核一半以上的請求。
     打開過一次之後狀態記在這台裝置上，下次進來還是開著的。 */
  /* pnlVenuesAdmin 要跑 admin_venue_candidates()——把 11,473 家分店切成格子
     分群，是整個審核分頁最貴的一支查詢。待審幾個另外用一支便宜的 count
     拿（見 loadPendingBadge），所以收著也看得到紅字。 */
  'pnlDash','pnlCoffeeStats','pnlEventStats','pnlSurvey','pnlVenuesAdmin',
  'pnlRejected','pnlApproved','pnlUsageReports','pnlAnnounce','pnlMerge',
  'pnlAdminSettings','pnlSiteFlags',
  // 我的：比較像歷史紀錄、不用每次都看到的
  'altBdayPanel','badgesPanel','myRecordsPanel','myDebug',
  // 排行榜：圖表最多、內容最長的那一塊
  'pnlBoardInsights',
]);
['#tab-admin','#tab-mine','#tab-board'].forEach(sel=>{
  $$(`${sel} .panel`).forEach(p=>{
    if(!p.id || !p.querySelector(':scope > h2')) return;
    makeCollapsiblePanel(p.id, !PANEL_DEFAULT_CLOSED.has(p.id));
  });
});

/* 版面設定的清單要等整頁排完才畫：「給壽星日一點回饋」那塊是載入後才被 JS
   搬到「推薦給朋友」底下的，畫太早會記到一個已經不存在的順序，按上下箭頭
   就對不上。切回「我的」時也重畫一次（期間可能有別的東西動過）。 */
renderLayoutSettings();
$$('.tab[data-tab="mine"]').forEach(t=>t.addEventListener('click',()=>setTimeout(renderLayoutSettings,0)));

// 顯示開關：先用這台裝置上次存的那份套用（同步、不閃），連上線之後 loadSiteFlags() 再校正
readFlagCache();
applySiteFlags();

paintSeedNow();   // 先畫（零延遲，不等網路）
connectLive();    // 再背景接上 Supabase（有逾時保護）
