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

export const VOCAB_QUESTIONS = [
  { level: "詞彙特訓", kanji: "生麦", kana: "なまむぎ", meaning: { zh: "[名詞] 未經加工的生麥子", en: "[Noun] Raw, unprocessed wheat", ja: "[名詞] 精白していない生の麦" }, source: { zh: "出自：生麦生米生卵", en: "From: 生麦生米生卵", ja: "出典：生麦生米生卵" } },
  { level: "詞彙特訓", kanji: "生卵", kana: "なまたまご", meaning: { zh: "[名詞] 生雞蛋", en: "[Noun] Raw egg", ja: "[名詞] 加熱していない生の卵" }, source: { zh: "出自：生麦生米生卵", en: "From: 生麦生米生卵", ja: "出典：生麦生米生卵" } },
  { level: "詞彙特訓", kanji: "巻紙", kana: "まきがみ", meaning: { zh: "[名詞] 捲筒狀長條和紙", en: "[Noun] Rolled letter paper", ja: "[名詞] 巻いてある長い和紙" }, source: { zh: "出自：赤巻紙青巻紙黄巻紙", en: "From: 赤巻紙青巻紙黄巻紙", ja: "出典：赤巻紙青巻紙黄巻紙" } },
  { level: "詞彙特訓", kanji: "裏庭", kana: "うらにわ", meaning: { zh: "[名詞] 後院", en: "[Noun] Backyard", ja: "[名詞] 家の裏側にある庭" }, source: { zh: "出自：庭には二羽鶏...", en: "From: 庭には二羽鶏...", ja: "出典：庭には二羽鶏..." } },
  { level: "詞彙特訓", kanji: "鶏", kana: "にわとり", meaning: { zh: "[名詞] 雞", en: "[Noun] Chicken", ja: "[名詞] 家禽としてのトリ" }, source: { zh: "出自：庭には二羽鶏...", en: "From: 庭には二羽鶏...", ja: "出典：庭には二羽鶏..." } },
  { level: "詞彙特訓", kanji: "柿食う", kana: "かきくう", meaning: { zh: "[慣用語] 吃柿子（「食う」為口語）", en: "[Phrase] Eating persimmons (casual verb)", ja: "[慣用] 柿を食べる（「食う」は口語表現）" }, source: { zh: "出自：隣の客はよく柿食う客だ", en: "From: 隣の客はよく柿食う客だ", ja: "出典：隣の客はよく柿食う客だ" } },
  { level: "詞彙特訓", kanji: "特許", kana: "とっきょ", meaning: { zh: "[名詞] 專利權、特許", en: "[Noun] Patent / special permission", ja: "[名詞] 発明に対する独占権" }, source: { zh: "出自：東京特許許可局", en: "From: 東京特許許可局", ja: "出典：東京特許許可局" } },
  { level: "詞彙特訓", kanji: "急遽", kana: "きゅうきょ", meaning: { zh: "[副詞] 緊急地、火速地", en: "[Adverb] Urgently / hurriedly", ja: "[副詞] 急いで・にわかに" }, source: { zh: "出自：...急遽許可却下", en: "From: ...急遽許可却下", ja: "出典：...急遽許可却下" } },
  { level: "詞彙特訓", kanji: "却下", kana: "きゃっか", meaning: { zh: "[名詞] 駁回、退回申請", en: "[Noun] Rejection / dismissal", ja: "[名詞] 願い出を退けること" }, source: { zh: "出自：...急遽許可却下", en: "From: ...急遽許可却下", ja: "出典：...急遽許可却下" } },
  { level: "詞彙特訓", kanji: "酢が効く", kana: "すがきく", meaning: { zh: "[慣用語] 醋味十足", en: "[Phrase] Strong vinegar flavor", ja: "[慣用] お酢の味がよく出ている" }, source: { zh: "出自：この寿司は少し酢が効きすぎた", en: "From: この寿司は少し酢が効きすぎた", ja: "出典：この寿司は少し酢が効きすぎた" } },
  { level: "詞彙特訓", kanji: "除雪車", kana: "じょせつしゃ", meaning: { zh: "[名詞] 剷雪車、除雪車", en: "[Noun] Snowplow vehicle", ja: "[名詞] 道路の雪を取り除く車" }, source: { zh: "出自：除雪車除雪作業中", en: "From: 除雪車除雪作業中", ja: "出典：除雪車除雪作業中" } },
  { level: "詞彙特訓", kanji: "作業中", kana: "さぎょうちゅう", meaning: { zh: "[名詞] 施工中、作業中", en: "[Noun] Work in progress", ja: "[名詞] 仕事や作業をしている最中" }, source: { zh: "出自：除雪車除雪作業中", en: "From: 除雪車除雪作業中", ja: "出典：除雪車除雪作業中" } },
  { level: "詞彙特訓", kanji: "四角い", kana: "しかくい", meaning: { zh: "[い形容詞] 四方形的", en: "[i-Adj] Square-shaped", ja: "[イ形容詞] 四角の形をしている" }, source: { zh: "出自：四角い新感覚新幹線", en: "From: 四角い新感覚新幹線", ja: "出典：四角い新感覚新幹線" } },
  { level: "詞彙特訓", kanji: "新感覚", kana: "しんかんかく", meaning: { zh: "[名詞] 新感覺", en: "[Noun] New sensation / fresh feel", ja: "[名詞] これまでにない新しい感覚" }, source: { zh: "出自：四角い新感覚新幹線", en: "From: 四角い新感覚新幹線", ja: "出典：四角い新感覚新幹線" } },
  { level: "詞彙特訓", kanji: "カモシカ", kana: "かもしか", meaning: { zh: "[名詞] 日本鬣羚（屬牛科）", en: "[Noun] Japanese serow (bovid family)", ja: "[名詞] ウシ科の哺乳類（特別天然記念物）" }, source: { zh: "出自：鹿もカモシカも...", en: "From: 鹿もカモシカも...", ja: "出典：鹿もカモシカも..." } },
  { level: "詞彙特訓", kanji: "アシカ", kana: "あしか", meaning: { zh: "[名詞] 海獅", en: "[Noun] Sea lion", ja: "[名詞] アシカ科の海獣（漢字：海驢）" }, source: { zh: "出自：...しかしアシカは鹿の仲間ではない", en: "From: ...しかしアシカは鹿の仲間ではない", ja: "出典：...しかしアシカは鹿の仲間ではない" } }
];
