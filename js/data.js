export const GOJUON_DATA = {
  seion: {
    cols: ["あ", "い", "う", "え", "お"],
    rows: [
      { key: "あ", items: ["あ", "い", "う", "え", "お"] },
      { key: "か", items: ["か", "き", "く", "け", "こ"] },
      { key: "さ", items: ["さ", "し", "す", "せ", "そ"] },
      { key: "た", items: ["た", "ち", "つ", "て", "と"] },
      { key: "な", items: ["な", "に", "ぬ", "ね", "の"] },
      { key: "は", items: ["は", "ひ", "ふ", "へ", "ほ"] },
      { key: "ま", items: ["ま", "み", "む", "め", "も"] },
      { key: "や", items: ["や", "",   "ゆ", "",   "よ"] },
      { key: "ら", items: ["ら", "り", "る", "れ", "ろ"] },
      { key: "わ", items: ["わ", "",   "ん", "",   "を"] }
    ]
  },
  dakuon: {
    cols: ["あ", "い", "う", "え", "お"],
    rows: [
      { key: "が", items: ["が", "ぎ", "ぐ", "げ", "ご"] },
      { key: "ざ", items: ["ざ", "じ", "ず", "ぜ", "ぞ"] },
      { key: "だ", items: ["だ", "ぢ", "づ", "で", "ど"] },
      { key: "ば", items: ["ば", "び", "ぶ", "べ", "ぼ"] },
      { key: "ぱ", items: ["ぱ", "ぴ", "ぷ", "ぺ", "ぽ"] }
    ]
  },
  yoon: {
    cols: ["や", "ゆ", "よ"],
    rows: [
      { key: "きゃ", items: ["きゃ", "きゅ", "きょ"] },
      { key: "しゃ", items: ["しゃ", "しゅ", "しょ"] },
      { key: "ちゃ", items: ["ちゃ", "ちゅ", "ちょ"] },
      { key: "にゃ", items: ["にゃ", "にゅ", "にょ"] },
      { key: "ひゃ", items: ["ひゃ", "ひゅ", "ひょ"] },
      { key: "みゃ", items: ["みゃ", "みゅ", "みょ"] },
      { key: "りゃ", items: ["りゃ", "りゅ", "りょ"] },
      { key: "ぎゃ", items: ["ぎゃ", "ぎゅ", "ぎょ"] },
      { key: "じゃ", items: ["じゃ", "じゅ", "じょ"] },
      { key: "びゃ", items: ["びゃ", "びゅ", "びょ"] },
      { key: "ぴゃ", items: ["ぴゃ", "ぴゅ", "ぴょ"] }
    ]
  }
};

export const SENTENCE_QUESTIONS = [
  { level: "經典入門", kanji: "生麦生米生卵", kana: "なまむぎなまごめなまたまご", meaning: { zh: "生麥、生米、生雞蛋", en: "Raw wheat, raw rice, raw egg", ja: "精白していない麦・米と生の卵" } },
  { level: "經典入門", kanji: "赤巻紙青巻紙黄巻紙", kana: "あかまきがみあおまきがみきまきがみ", meaning: { zh: "紅捲紙、藍捲紙、黃捲紙", en: "Red scroll paper, blue scroll paper, yellow scroll paper", ja: "赤・青・黄色の巻紙" } },
  { level: "經典入門", kanji: "庭には二羽鶏、裏庭にも二羽鶏", kana: "にわにはにわにわとりうらにわにもにわにわとり", meaning: { zh: "前院有兩隻雞、後院也有兩隻雞", en: "Two chickens in the front yard, two in the backyard", ja: "表の庭にも裏の庭にも二羽ずつ鶏がいる" } },
  { level: "經典入門", kanji: "隣の客はよく柿食う客だ", kana: "となりのきゃくはよくかきくうきゃくだ", meaning: { zh: "隔壁客人是很會吃柿子的客人", en: "The guest next door eats a lot of persimmons", ja: "隣の席の客はよく柿を食べる客だ" } },
  { level: "進階節奏", kanji: "東京特許許可局", kana: "とうきょうとっきょきょかきょく", meaning: { zh: "東京特許許可局", en: "Tokyo Patent Permission Bureau", ja: "早口言葉でおなじみの架空の役所" } },
  { level: "進階節奏", kanji: "この寿司は少し酢が効きすぎた", kana: "このすしはすこしすがききすぎた", meaning: { zh: "這份壽司醋放得有點太重了", en: "This sushi has a bit too much vinegar", ja: "この寿司は少しお酢が強すぎた" } },
  { level: "進階節奏", kanji: "除雪車除雪作業中", kana: "じょせつしゃじょせつさぎょうちゅう", meaning: { zh: "除雪車除雪作業中", en: "Snowplow snow-clearing in progress", ja: "除雪車が雪かき作業を行っている最中" } },
  { level: "進階節奏", kanji: "四角い新感覚新幹線", kana: "しかくいしんかんかくしんかんせん", meaning: { zh: "方形的新感覺新幹線", en: "Square new-sensation Shinkansen", ja: "四角い形の新しい感覚の新幹線" } },
  { level: "魔王挑戰", kanji: "東京特許許可局局長、急遽許可却下", kana: "とうきょうとっきょきょかきょくきょくちょうきゅうきょきょかきゃっか", meaning: { zh: "東京特許許可局局長，緊急駁回許可", en: "Director of Tokyo Patent Bureau urgently rejects permit", ja: "局長が急いで許可申請を却下した" } },
  { level: "魔王挑戰", kanji: "鹿もカモシカも鹿の仲間だけれどしかしアシカは鹿の仲間ではない", kana: "しかもかもしかもしかのなかまだけれどしかしあしかはしかのなかまではない", meaning: { zh: "鹿和羚羊都算鹿類，但海獅不是", en: "Deer and serows are related, yet sea lions are not", ja: "カモシカはウシ科、アシカはアシカ科の動物" } }
];

// 詞彙特訓混合題庫：精選通用基礎日語單字 + 常見片假名飲料與食物
export const VOCAB_QUESTIONS = [
  // --- 通用基礎人物與職業 ---
  { level: "詞彙特訓", kanji: "わたし", kana: "わたし", meaning: { zh: "[代名詞] 我", en: "[Pronoun] I, me", ja: "[代名詞] 一人称" }, source: { zh: "基礎核心詞彙", en: "Basic Core Vocab", ja: "基礎語彙" } },
  { level: "詞彙特訓", kanji: "先生", kana: "せんせい", meaning: { zh: "[名詞] 老師、醫師", en: "[Noun] Teacher, doctor", ja: "[名詞] 教師・医師の敬称" }, source: { zh: "基礎核心詞彙", en: "Basic Core Vocab", ja: "基礎語彙" } },
  { level: "詞彙特訓", kanji: "学生", kana: "がくせい", meaning: { zh: "[名詞] 學生", en: "[Noun] Student", ja: "[名詞] 学校で学ぶ人" }, source: { zh: "基礎核心詞彙", en: "Basic Core Vocab", ja: "基礎語彙" } },
  { level: "詞彙特訓", kanji: "会社員", kana: "かいしゃいん", meaning: { zh: "[名詞] 公司職員", en: "[Noun] Company employee", ja: "[名詞] 会社に勤める人" }, source: { zh: "基礎核心詞彙", en: "Basic Core Vocab", ja: "基礎語彙" } },
  { level: "詞彙特訓", kanji: "銀行員", kana: "ぎんこういん", meaning: { zh: "[名詞] 銀行行員", en: "[Noun] Bank employee", ja: "[名詞] 銀行に勤める人" }, source: { zh: "基礎核心詞彙", en: "Basic Core Vocab", ja: "基礎語彙" } },
  { level: "詞彙特訓", kanji: "医者", kana: "いしゃ", meaning: { zh: "[名詞] 醫生", en: "[Noun] Doctor", ja: "[名詞] 診察・治療をする人" }, source: { zh: "基礎核心詞彙", en: "Basic Core Vocab", ja: "基礎語彙" } },
  { level: "詞彙特訓", kanji: "大学", kana: "だいがく", meaning: { zh: "[名詞] 大學", en: "[Noun] University", ja: "[名詞] 高等教育機関" }, source: { zh: "基礎核心詞彙", en: "Basic Core Vocab", ja: "基礎語彙" } },
  { level: "詞彙特訓", kanji: "病院", kana: "びょういん", meaning: { zh: "[名詞] 醫院", en: "[Noun] Hospital", ja: "[名詞] 医療機関" }, source: { zh: "基礎核心詞彙", en: "Basic Core Vocab", ja: "基礎語彙" } },

  // --- 日常物品與場所 ---
  { level: "詞彙特訓", kanji: "辞書", kana: "じしょ", meaning: { zh: "[名詞] 字典、辭典", en: "[Noun] Dictionary", ja: "[名詞] 言葉を調べる本" }, source: { zh: "日常物品", en: "Daily Objects", ja: "日常の物" } },
  { level: "詞彙特訓", kanji: "雑誌", kana: "ざっし", meaning: { zh: "[名詞] 雜誌", en: "[Noun] Magazine", ja: "[名詞] 定期刊行物" }, source: { zh: "日常物品", en: "Daily Objects", ja: "日常の物" } },
  { level: "詞彙特訓", kanji: "新聞", kana: "しんぶん", meaning: { zh: "[名詞] 報紙", en: "[Noun] Newspaper", ja: "[名詞] 日刊の報道紙" }, source: { zh: "日常物品", en: "Daily Objects", ja: "日常の物" } },
  { level: "詞彙特訓", kanji: "手帳", kana: "てちょう", meaning: { zh: "[名詞] 記事本、行事曆", en: "[Noun] Pocket planner", ja: "[名詞] 予定を書く帳面" }, source: { zh: "日常物品", en: "Daily Objects", ja: "日常の物" } },
  { level: "詞彙特訓", kanji: "名刺", kana: "めいし", meaning: { zh: "[名詞] 名片", en: "[Noun] Business card", ja: "[名詞] 氏名・所属のカード" }, source: { zh: "日常物品", en: "Daily Objects", ja: "日常の物" } },
  { level: "詞彙特訓", kanji: "鉛筆", kana: "えんぴつ", meaning: { zh: "[名詞] 鉛筆", en: "[Noun] Pencil", ja: "[名詞] 筆記用具" }, source: { zh: "日常物品", en: "Daily Objects", ja: "日常の物" } },
  { level: "詞彙特訓", kanji: "時計", kana: "とけい", meaning: { zh: "[名詞] 時鐘、手錶", en: "[Noun] Clock, watch", ja: "[名詞] 時刻を示す道具" }, source: { zh: "日常物品", en: "Daily Objects", ja: "日常の物" } },
  { level: "詞彙特訓", kanji: "傘", kana: "かさ", meaning: { zh: "[名詞] 雨傘", en: "[Noun] Umbrella", ja: "[名詞] 雨を防ぐ道具" }, source: { zh: "日常物品", en: "Daily Objects", ja: "日常の物" } },
  { level: "詞彙特訓", kanji: "鞄", kana: "かばん", meaning: { zh: "[名詞] 包包、公事包", en: "[Noun] Bag, briefcase", ja: "[名詞] 荷物を入れる袋" }, source: { zh: "日常物品", en: "Daily Objects", ja: "日常の物" } },
  { level: "詞彙特訓", kanji: "教室", kana: "きょうしつ", meaning: { zh: "[名詞] 教室", en: "[Noun] Classroom", ja: "[名詞] 授業をする部屋" }, source: { zh: "場所建築", en: "Places", ja: "場所・建物" } },
  { level: "詞彙特訓", kanji: "食堂", kana: "しょくどう", meaning: { zh: "[名詞] 餐廳、食堂", en: "[Noun] Cafeteria, dining hall", ja: "[名詞] 食事をする場所" }, source: { zh: "場所建築", en: "Places", ja: "場所・建物" } },
  { level: "詞彙特訓", kanji: "事務所", kana: "じむしょ", meaning: { zh: "[名詞] 辦公室", en: "[Noun] Office", ja: "[名詞] 事務を行う場所" }, source: { zh: "場所建築", en: "Places", ja: "場所・建物" } },
  { level: "詞彙特訓", kanji: "会議室", kana: "かいぎしつ", meaning: { zh: "[名詞] 會議室", en: "[Noun] Conference room", ja: "[名詞] 会議を行う部屋" }, source: { zh: "場所建築", en: "Places", ja: "場所・建物" } },
  { level: "詞彙特訓", kanji: "お手洗い", kana: "おてあらい", meaning: { zh: "[名詞] 洗手間、廁所", en: "[Noun] Restroom", ja: "[名詞] トイレの丁寧語" }, source: { zh: "場所建築", en: "Places", ja: "場所・建物" } },
  { level: "詞彙特訓", kanji: "郵便局", kana: "ゆうびんきょく", meaning: { zh: "[名詞] 郵局", en: "[Noun] Post office", ja: "[名詞] 郵便を扱う施設" }, source: { zh: "場所建築", en: "Places", ja: "場所・建物" } },
  { level: "詞彙特訓", kanji: "図書館", kana: "としょかん", meaning: { zh: "[名詞] 圖書館", en: "[Noun] Library", ja: "[名詞] 本を閲覧・貸出する施設" }, source: { zh: "場所建築", en: "Places", ja: "場所・建物" } },
  { level: "詞彙特訓", kanji: "美術館", kana: "びじゅつかん", meaning: { zh: "[名詞] 美術館", en: "[Noun] Art museum", ja: "[名詞] 美術品を展示する施設" }, source: { zh: "場所建築", en: "Places", ja: "場所・建物" } },

  // --- 基礎動作、時間與交通 ---
  { level: "詞彙特訓", kanji: "起きます", kana: "おきます", meaning: { zh: "[動詞] 起床", en: "[Verb] Wake up, get up", ja: "[動詞] 目を覚ます" }, source: { zh: "基礎動詞", en: "Basic Verbs", ja: "基本動詞" } },
  { level: "詞彙特訓", kanji: "寝ます", kana: "ねます", meaning: { zh: "[動詞] 睡覺", en: "[Verb] Sleep, go to bed", ja: "[動詞] 眠りにつく" }, source: { zh: "基礎動詞", en: "Basic Verbs", ja: "基本動詞" } },
  { level: "詞彙特訓", kanji: "働きます", kana: "はたらきます", meaning: { zh: "[動詞] 工作", en: "[Verb] Work", ja: "[動詞] 仕事をする" }, source: { zh: "基礎動詞", en: "Basic Verbs", ja: "基本動詞" } },
  { level: "詞彙特訓", kanji: "休みます", kana: "やすみます", meaning: { zh: "[動詞] 休息、請假", en: "[Verb] Rest, take a break", ja: "[動詞] 体を休める" }, source: { zh: "基礎動詞", en: "Basic Verbs", ja: "基本動詞" } },
  { level: "詞彙特訓", kanji: "勉強します", kana: "べんきょうします", meaning: { zh: "[動詞] 讀書、學習", en: "[Verb] Study", ja: "[動詞] 学問を学ぶ" }, source: { zh: "基礎動詞", en: "Basic Verbs", ja: "基本動詞" } },
  { level: "詞彙特訓", kanji: "終わります", kana: "おわります", meaning: { zh: "[動詞] 結束", en: "[Verb] Finish, end", ja: "[動詞] 完了する" }, source: { zh: "基礎動詞", en: "Basic Verbs", ja: "基本動詞" } },
  { level: "詞彙特訓", kanji: "行きます", kana: "いきます", meaning: { zh: "[動詞] 去", en: "[Verb] Go", ja: "[動詞] 目的地へ向かう" }, source: { zh: "基礎動詞", en: "Basic Verbs", ja: "基本動詞" } },
  { level: "詞彙特訓", kanji: "来ます", kana: "きます", meaning: { zh: "[動詞] 來", en: "[Verb] Come", ja: "[動詞] こちらへ移動する" }, source: { zh: "基礎動詞", en: "Basic Verbs", ja: "基本動詞" } },
  { level: "詞彙特訓", kanji: "帰ります", kana: "かえります", meaning: { zh: "[動詞] 回家、回去", en: "[Verb] Return, go home", ja: "[動詞] 自宅や元の場所へ戻る" }, source: { zh: "基礎動詞", en: "Basic Verbs", ja: "基本動詞" } },
  { level: "詞彙特訓", kanji: "今朝", kana: "けさ", meaning: { zh: "[名詞] 今天早上", en: "[Noun] This morning", ja: "[名詞] 今日の朝" }, source: { zh: "時間詞彙", en: "Time", ja: "時間表現" } },
  { level: "詞彙特訓", kanji: "今晩", kana: "こんばん", meaning: { zh: "[名詞] 今天晚上", en: "[Noun] Tonight", ja: "[名詞] 今日の夜" }, source: { zh: "時間詞彙", en: "Time", ja: "時間表現" } },
  { level: "詞彙特訓", kanji: "誕生日", kana: "たんじょうび", meaning: { zh: "[名詞] 生日", en: "[Noun] Birthday", ja: "[名詞] 生まれた日" }, source: { zh: "時間詞彙", en: "Time", ja: "時間表現" } },
  { level: "詞彙特訓", kanji: "学校", kana: "がっこう", meaning: { zh: "[名詞] 學校", en: "[Noun] School", ja: "[名詞] 教育機関" }, source: { zh: "場所與交通", en: "Places & Transit", ja: "場所・交通" } },
  { level: "詞彙特訓", kanji: "駅", kana: "えき", meaning: { zh: "[名詞] 車站", en: "[Noun] Train station", ja: "[名詞] 鉄道の停留所" }, source: { zh: "場所與交通", en: "Places & Transit", ja: "場所・交通" } },
  { level: "詞彙特訓", kanji: "飛行機", kana: "ひこうき", meaning: { zh: "[名詞] 飛機", en: "[Noun] Airplane", ja: "[名詞] 空を飛ぶ乗り物" }, source: { zh: "場所與交通", en: "Places & Transit", ja: "場所・交通" } },
  { level: "詞彙特訓", kanji: "電車", kana: "でんしゃ", meaning: { zh: "[名詞] 電車、火車", en: "[Noun] Train", ja: "[名詞] 電気で走る鉄道" }, source: { zh: "場所與交通", en: "Places & Transit", ja: "場所・交通" } },
  { level: "詞彙特訓", kanji: "地下鉄", kana: "ちかてつ", meaning: { zh: "[名詞] 地下鐵、捷運", en: "[Noun] Subway, metro", ja: "[名詞] 地下を走る鉄道" }, source: { zh: "場所與交通", en: "Places & Transit", ja: "場所・交通" } },
  { level: "詞彙特訓", kanji: "自転車", kana: "じてんしゃ", meaning: { zh: "[名詞] 腳踏車", en: "[Noun] Bicycle", ja: "[名詞] 二輪の乗り物" }, source: { zh: "場所與交通", en: "Places & Transit", ja: "場所・交通" } },

  // --- 片假名練習：常見飲料 ---
  { level: "詞彙特訓", kanji: "コーヒー", kana: "こーひー", meaning: { zh: "[片假名・飲料] 咖啡", en: "[Katakana・Drink] Coffee", ja: "[カタカナ・飲料] コーヒー" }, source: { zh: "練習重點：長音「ー」", en: "Focus: Long vowel ー", ja: "練習：長音「ー」" } },
  { level: "詞彙特訓", kanji: "アイスティー", kana: "あいすてぃー", meaning: { zh: "[片假名・飲料] 冰紅茶", en: "[Katakana・Drink] Iced tea", ja: "[カタカナ・飲料] 冷やした紅茶" }, source: { zh: "練習重點：外來語「ティ」(thi/texi)", en: "Focus: ティ (thi/texi)", ja: "練習：外来語「ティ」" } },
  { level: "詞彙特訓", kanji: "ミルクティー", kana: "みるくてぃー", meaning: { zh: "[片假名・飲料] 奶茶", en: "[Katakana・Drink] Milk tea", ja: "[カタカナ・飲料] ミルク入り紅茶" }, source: { zh: "練習重點：「ティ」＋長音", en: "Focus: ティ + Long vowel", ja: "練習：「ティ」と長音" } },
  { level: "詞彙特訓", kanji: "ジュース", kana: "じゅーす", meaning: { zh: "[片假名・飲料] 果汁", en: "[Katakana・Drink] Juice", ja: "[カタカナ・飲料] 果物の絞り汁" }, source: { zh: "練習重點：拗音「ジュ」＋長音", en: "Focus: ジュ (ju) + ー", ja: "練習：拗音「ジュ」" } },
  { level: "詞彙特訓", kanji: "オレンジジュース", kana: "おれんじじゅーす", meaning: { zh: "[片假名・飲料] 柳橙汁", en: "[Katakana・Drink] Orange juice", ja: "[カタカナ・飲料] オレンジ果汁" }, source: { zh: "練習重點：撥音「ン」＋濁音「ジ」", en: "Focus: ン + ジ", ja: "練習：撥音「ン」の連打" } },
  { level: "詞彙特訓", kanji: "コーラ", kana: "こーら", meaning: { zh: "[片假名・飲料] 可樂", en: "[Katakana・Drink] Cola", ja: "[カタカナ・飲料] 炭酸飲料" }, source: { zh: "練習重點：長音「ー」", en: "Focus: Long vowel ー", ja: "練習：長音「ー」" } },
  { level: "詞彙特訓", kanji: "ビール", kana: "びーる", meaning: { zh: "[片假名・飲料] 啤酒", en: "[Katakana・Drink] Beer", ja: "[カタカナ・飲料] 麦芽の発酵酒" }, source: { zh: "練習重點：濁音「ビ」＋長音", en: "Focus: ビ + Long vowel", ja: "練習：濁音と長音" } },
  { level: "詞彙特訓", kanji: "ワイン", kana: "わいん", meaning: { zh: "[片假名・飲料] 葡萄酒、紅酒", en: "[Katakana・Drink] Wine", ja: "[カタカナ・飲料] ブドウ酒" }, source: { zh: "練習重點：句尾撥音「ン」", en: "Focus: Ending ン", ja: "練習：語尾の「ン」" } },
  { level: "詞彙特訓", kanji: "カフェラテ", kana: "かふぇらて", meaning: { zh: "[片假名・飲料] 拿鐵咖啡", en: "[Katakana・Drink] Caffè latte", ja: "[カタカナ・飲料] ミルク入りエスプレッソ" }, source: { zh: "練習重點：外來語「フェ」(fe/fuxe)", en: "Focus: フェ (fe/fuxe)", ja: "練習：外来語「フェ」" } },
  { level: "詞彙特訓", kanji: "ミルクシェイク", kana: "みるくしぇいく", meaning: { zh: "[片假名・飲料] 奶昔", en: "[Katakana・Drink] Milkshake", ja: "[カタカナ・飲料] アイスと牛乳の飲料" }, source: { zh: "練習重點：外來語「シェ」(she/sye)", en: "Focus: シェ (she/sye)", ja: "練習：外来語「シェ」" } },

  // --- 片假名練習：常見食物與甜點 ---
  { level: "詞彙特訓", kanji: "パン", kana: "ぱん", meaning: { zh: "[片假名・食物] 麵包", en: "[Katakana・Food] Bread", ja: "[カタカナ・食品] 小麦粉の主食" }, source: { zh: "練習重點：半濁音「パ」＋「ン」", en: "Focus: パ + Ending ン", ja: "練習：半濁音と撥音" } },
  { level: "詞彙特訓", kanji: "サンドイッチ", kana: "さんどいっち", meaning: { zh: "[片假名・食物] 三明治", en: "[Katakana・Food] Sandwich", ja: "[カタカナ・食品] パンに具を挟んだ軽食" }, source: { zh: "練習重點：促音「ッチ」(cchi/tti)", en: "Focus: Double consonant ッチ", ja: "練習：促音「ッチ」" } },
  { level: "詞彙特訓", kanji: "ハンバーガー", kana: "はんばーがー", meaning: { zh: "[片假名・食物] 漢堡", en: "[Katakana・Food] Hamburger", ja: "[カタカナ・食品] パティを挟んだ料理" }, source: { zh: "練習重點：雙長音「ー」與濁音", en: "Focus: Double ー + Voiced", ja: "練習：長音2回のリズム" } },
  { level: "詞彙特訓", kanji: "フライドポテト", kana: "ふらいどぽてと", meaning: { zh: "[片假名・食物] 炸薯條", en: "[Katakana・Food] French fries", ja: "[カタカナ・食品] 揚げジャガイモ" }, source: { zh: "練習重點：濁音「ド」＋半濁音「ポ」", en: "Focus: ド + ポ", ja: "練習：濁音・半濁音" } },
  { level: "詞彙特訓", kanji: "ラーメン", kana: "らーめん", meaning: { zh: "[片假名・食物] 拉麵", en: "[Katakana・Food] Ramen", ja: "[カタカナ・食品] 中華麺の料理" }, source: { zh: "練習重點：長音「ー」＋「ン」", en: "Focus: ー + Ending ン", ja: "練習：長音と語尾の「ン」" } },
  { level: "詞彙特訓", kanji: "カレーライス", kana: "かれーらいす", meaning: { zh: "[片假名・食物] 咖哩飯", en: "[Katakana・Food] Curry and rice", ja: "[カタカナ・食品] カレーをかけたご飯" }, source: { zh: "練習重點：長音「ー」", en: "Focus: Long vowel ー", ja: "練習：長音「ー」" } },
  { level: "詞彙特訓", kanji: "オムライス", kana: "おむらいす", meaning: { zh: "[片假名・食物] 蛋包飯", en: "[Katakana・Food] Omelette rice", ja: "[カタカナ・食品] 卵で包んだご飯" }, source: { zh: "練習重點：清音流暢連打", en: "Focus: Smooth kana flow", ja: "練習：基本清音の連打" } },
  { level: "詞彙特訓", kanji: "スパゲッティ", kana: "すぱげってぃ", meaning: { zh: "[片假名・食物] 義大利麵", en: "[Katakana・Food] Spaghetti", ja: "[カタカナ・食品] パスタ料理" }, source: { zh: "練習重點：促音＋「ッティ」(tthi/ttexi)", en: "Focus: ッティ combination", ja: "練習：促音＋「ティ」" } },
  { level: "詞彙特訓", kanji: "ピザ", kana: "ぴざ", meaning: { zh: "[片假名・食物] 披薩", en: "[Katakana・Food] Pizza", ja: "[カタカナ・食品] チーズを乗せて焼いた料理" }, source: { zh: "練習重點：半濁音「ピ」＋濁音「ザ」", en: "Focus: ピ + ザ", ja: "練習：半濁音と濁音" } },
  { level: "詞彙特訓", kanji: "ステーキ", kana: "すてーき", meaning: { zh: "[片假名・食物] 牛排", en: "[Katakana・Food] Steak", ja: "[カタカナ・食品] 厚切り肉の焼き料理" }, source: { zh: "練習重點：長音「ー」", en: "Focus: Long vowel ー", ja: "練習：長音「ー」" } },
  { level: "詞彙特訓", kanji: "サラダ", kana: "さらだ", meaning: { zh: "[片假名・食物] 沙拉", en: "[Katakana・Food] Salad", ja: "[カタカナ・食品] 生野菜の料理" }, source: { zh: "練習重點：濁音「ダ」", en: "Focus: Voiced ダ", ja: "練習：濁音「ダ」" } },
  { level: "詞彙特訓", kanji: "チーズ", kana: "ちーず", meaning: { zh: "[片假名・食物] 起司、乳酪", en: "[Katakana・Food] Cheese", ja: "[カタカナ・食品] 乳製品" }, source: { zh: "練習重點：長音「ー」＋濁音「ズ」", en: "Focus: ー + ズ", ja: "練習：長音と濁音" } },
  { level: "詞彙特訓", kanji: "ケーキ", kana: "けーき", meaning: { zh: "[片假名・甜點] 蛋糕", en: "[Katakana・Dessert] Cake", ja: "[カタカナ・菓子] 洋菓子" }, source: { zh: "練習重點：長音「ー」", en: "Focus: Long vowel ー", ja: "練習：長音「ー」" } },
  { level: "詞彙特訓", kanji: "アイスクリーム", kana: "あいすくりーむ", meaning: { zh: "[片假名・甜點] 冰淇淋", en: "[Katakana・Dessert] Ice cream", ja: "[カタカナ・菓子] 冷菓" }, source: { zh: "練習重點：長音「ー」", en: "Focus: Long vowel ー", ja: "練習：長音「ー」" } },
  { level: "詞彙特訓", kanji: "チョコレート", kana: "ちょこれーと", meaning: { zh: "[片假名・甜點] 巧克力", en: "[Katakana・Dessert] Chocolate", ja: "[カタカナ・菓子] カカオの菓子" }, source: { zh: "練習重點：拗音「チョ」＋長音", en: "Focus: チョ + Long vowel", ja: "練習：拗音と長音" } },
  { level: "詞彙特訓", kanji: "クッキー", kana: "くっきー", meaning: { zh: "[片假名・甜點] 餅乾", en: "[Katakana・Dessert] Cookie", ja: "[カタカナ・菓子] 焼き菓子" }, source: { zh: "練習重點：促音「ッキ」(kki)＋長音", en: "Focus: ッキ + ー", ja: "練習：促音と長音" } },
  { level: "詞彙特訓", kanji: "ドーナツ", kana: "どーなつ", meaning: { zh: "[片假名・甜點] 甜甜圈", en: "[Katakana・Dessert] Donut", ja: "[カタカナ・菓子] 揚げ菓子" }, source: { zh: "練習重點：濁音「ド」＋長音＋「ツ」", en: "Focus: ド + ー + ツ", ja: "練習：濁音・長音・ツ" } }
];
