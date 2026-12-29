export const KANA_MAP = {
  // 基本五十音
  "あ":["a"],"い":["i"],"う":["u"],"え":["e"],"お":["o"],
  "か":["ka"],"き":["ki"],"く":["ku"],"け":["ke"],"こ":["ko"],
  "さ":["sa"],"し":["shi","si"],"す":["su"],"せ":["se"],"そ":["so"],
  "た":["ta"],"ち":["chi","ti"],"つ":["tsu","tu"],"て":["te"],"と":["to"],
  "な":["na"],"に":["ni"],"ぬ":["nu"],"ね":["ne"],"の":["no"],
  "は":["ha"],"ひ":["hi"],"ふ":["fu","hu"],"へ":["he"],"ほ":["ho"],
  "ま":["ma"],"み":["mi"],"む":["mu"],"め":["me"],"も":["mo"],
  "や":["ya"],"ゆ":["yu"],"よ":["yo"],
  "ら":["ra"],"り":["ri"],"る":["ru"],"れ":["re"],"ろ":["ro"],
  "わ":["wa"],"を":["wo"],"ん":["nn","n"],

  // 濁音・半濁音
  "が":["ga"],"ぎ":["gi"],"ぐ":["gu"],"げ":["ge"],"ご":["go"],
  "ざ":["za"],"じ":["ji","zi"],"ず":["zu"],"ぜ":["ze"],"ぞ":["zo"],
  "だ":["da"],"ぢ":["di"],"づ":["du"],"で":["de"],"ど":["do"],
  "ば":["ba"],"び":["bi"],"ぶ":["bu"],"べ":["be"],"ぼ":["bo"],
  "ぱ":["pa"],"ぴ":["pi"],"ぷ":["pu"],"ぺ":["pe"],"ぽ":["po"],

  // 拗音
  "きゃ":["kya"],"きゅ":["kyu"],"きょ":["kyo"],
  "しゃ":["sha","sya"],"しゅ":["shu","syu"],"しょ":["sho","syo"],
  "ちゃ":["cha","tya"],"ちゅ":["chu","tyu"],"ちょ":["cho","tyo"],
  "にゃ":["nya"],"にゅ":["nyu"],"にょ":["nyo"],
  "ひゃ":["hya"],"ひゅ":["hyu"],"ひょ":["hyo"],
  "みゃ":["mya"],"みゅ":["myu"],"みょ":["myo"],
  "りゃ":["rya"],"りゅ":["ryu"],"りょ":["ryo"],
  "ぎゃ":["gya"],"ぎゅ":["gyu"],"ぎょ":["gyo"],
  "じゃ":["ja","zya","jya"],"じゅ":["ju","zyu","jyu"],"じょ":["jo","zyo","jyo"],
  "びゃ":["bya"],"びゅ":["byu"],"びょ":["byo"],
  "ぴゃ":["pya"],"ぴゅ":["pyu"],"ぴょ":["pyo"],

  // 外來語擴充組合
  "ふぁ":["fa","fuxa","huxa"],"ふぃ":["fi","fuxi","huxi"],"ふぇ":["fe","fuxe","huxe"],"ふぉ":["fo","fuxo","huxo"],
  "てぃ":["thi","texi","teli"],"でぃ":["dhi","dexi","deli"],
  "とぅ":["twu","toxu","tolu"],"どぅ":["dwu","doxu","dolu"],
  "うぃ":["wi","uxi","uli"],"うぇ":["we","uxe","ule"],"うぉ":["wo","uxo","ulo"],
  "ゔぁ":["va","vuxa"],"ゔぃ":["vi","vuxi"],"ゔ":["vu"],"ゔぇ":["ve","vuxe"],"ゔぉ":["vo","vuxo"],
  "しぇ":["she","sye","sixe"],"じぇ":["je","zye","jixe"],"ちぇ":["che","tye","tixe"],

  // 單獨小寫假名（x 或 l 開頭）
  "ぁ":["xa","la"],"ぃ":["xi","li"],"ぅ":["xu","lu"],"ぇ":["xe","le"],"ぉ":["xo","lo"],
  "ゃ":["xya","lya"],"ゅ":["xyu","lyu"],"ょ":["xyo","lyo"],
  "ゎ":["xwa","lwa"],"ヵ":["xka","lka"],"ヶ":["xke","lke"],
  "っ":["xtu","ltu","xtsu","ltsu"],

  // 長音與常用標點
  "ー":["-"],"、":[","],"。":["."],"・":["/"],"「":["["],"」":["]"]
};

// 平假名 -> 片假名
export function toKatakana(hira) {
  return hira.replace(/[\u3041-\u3096]/g, ch => String.fromCharCode(ch.charCodeAt(0) + 0x60));
}

// 片假名 -> 平假名
export function toHiragana(str) {
  return str.replace(/[\u30a1-\u30f6]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60));
}

// 將假名字串拆解為可進行多重羅馬拼音比對的 Token 陣列
export function tokenizeKana(kanaStr) {
  const tokens = [];
  let i = 0;

  while (i < kanaStr.length) {
    // 1. 促音「っ」+ 下一個假名（支援雙寫子音或單獨輸入 xtu/ltu）
    if (kanaStr[i] === "っ" && i + 1 < kanaStr.length) {
      const nextTwo = kanaStr.slice(i + 1, i + 3);
      const nextOne = kanaStr[i + 1];
      const target = KANA_MAP[nextTwo] ? nextTwo : nextOne;
      const targetRomajis = KANA_MAP[target] || [target];
      const combinedOptions = [];

      targetRomajis.forEach(r => {
        if (/^[a-z]/.test(r) && !/^[aiueon]/.test(r)) {
          combinedOptions.push(r[0] + r);
        }
        combinedOptions.push("xtu" + r, "ltu" + r, "xtsu" + r, "ltsu" + r);
      });

      tokens.push({ kana: "っ" + target, options: combinedOptions, typed: "" });
      i += 1 + target.length;
      continue;
    }

    // 2. 撥音「ん」：母音/y/n 前必須打 nn；子音前或句尾接受 n 與 nn
    if (kanaStr[i] === "ん") {
      const nextChar = kanaStr[i + 1] || "";
      const nextRomaji = (KANA_MAP[nextChar] || [""])[0];
      const needDoubleN = nextChar !== "" && /^[aiueoyn]/.test(nextRomaji);

      tokens.push({
        kana: "ん",
        options: needDoubleN ? ["nn"] : ["n", "nn"],
        typed: ""
      });
      i += 1;
      continue;
    }

    // 3. 雙字組合（拗音、外來語）與單字假名
    const twoChar = kanaStr.slice(i, i + 2);
    if (KANA_MAP[twoChar]) {
      tokens.push({ kana: twoChar, options: [...KANA_MAP[twoChar]], typed: "" });
      i += 2;
    } else {
      const oneChar = kanaStr[i];
      tokens.push({ kana: oneChar, options: [...(KANA_MAP[oneChar] || [oneChar])], typed: "" });
      i += 1;
    }
  }

  return tokens;
}
