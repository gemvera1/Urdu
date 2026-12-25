// Picture aids: shown only when a word's meaning matches exactly
(function () {
const MAP = {"mountain": "79", "snow": "79", "mountains": "79", "water": "57", "waterfall": "57", "tree": "75", "book": "49", "books": "49", "mother": "91", "mom": "91", "ammi": "91", "father": "52", "dad": "52", "abbu": "52", "grandfather": "98", "old man": "98", "girl": "95", "daughter": "95", "boy": "305", "son": "59", "family": "53", "food": "117", "meal": "117", "cat": "107", "animal": "35", "rain": "66", "flower": "73", "flowers": "73", "night": "61", "door": "9", "basket": "19", "mosque": "40", "prayer": "62", "to pray": "62", "pray": "62", "to wash": "7", "wash": "7", "cleanliness": "7", "sleep": "77", "to sleep": "77", "river": "58", "date palm": "58", "bridge": "68", "garden": "229", "park": "68", "fire": "71", "campfire": "71", "gem": "34", "jewel": "34", "map": "38", "lamp": "105", "light": "105", "compass": "11", "library": "96", "crowd": "44", "people": "44", "cave": "94", "room": "84", "home": "84", "house": "84", "school": "101", "class": "101", "classroom": "101", "dua": "5", "supplication": "5", "hands": "216", "moon": "200", "stars": "201", "sun": "202", "sunshine": "202", "children": "203", "balloons": "203", "child": "203", "love": "204", "affection": "204", "lion": "205", "zoo": "206", "forest": "206", "ants": "207", "ant": "207", "talk": "208", "to talk": "319", "play": "209", "to play": "209", "vegetable": "210", "vegetables": "210", "mobile": "212", "mobile phone": "212", "crow": "213", "sparrow": "214", "bird": "214", "truth": "215", "hand": "216", "to drink": "217", "milk": "217", "doctor": "218", "officer": "219", "brigade": "219", "fire brigade": "219", "ablution": "220", "education": "221", "pakistan": "222", "country": "222", "car": "223", "market": "224", "broom": "225", "cleaning": "225", "to clean": "225", "bed": "226", "cow": "227", "calf": "227", "soil": "228", "greenery": "229", "train": "230", "journey": "230", "window": "231", "gift": "232", "city": "233", "early": "234", "morning": "234", "goat": "235", "guest": "236", "land": "237", "trees": "238", "me": "300", "my": "300", "own": "300", "i": "300", "we": "301", "our": "301", "us": "301", "to us": "301", "all": "301", "everyone": "301", "you": "302", "grandsons": "303", "smile": "304", "to smile": "304", "to laugh": "304", "brother": "305", "ahmad": "305", "danish": "305", "fahim": "305", "mohsin": "305", "raza": "305", "faraz": "305", "nida": "306", "aunt": "307", "sir": "308", "to think": "309", "worried": "309", "idea": "309", "philosophy": "309", "what": "310", "why": "310", "which": "310", "who": "310", "reason": "310", "question": "310", "well done": "311", "complete": "311", "passion": "311", "wonderful": "312", "to get flustered": "312", "to give": "313", "gave": "313", "care": "314", "precious": "315", "faith": "316", "reward": "317", "belongings": "317", "lesson": "318", "training": "318", "advice": "319", "said": "319", "say": "319", "in the name of allah": "320", "thank you": "321", "praise": "321", "hard work": "322", "work": "322", "seed": "323", "rainy season": "324", "there": "325", "to sit": "325", "to raise": "326", "banana": "327", "orange": "328", "cloud": "329", "boat": "330", "fish": "331", "wheel": "332", "bell": "333", "table": "334", "swings": "335", "right": "336", "left": "337", "one": "338", "all three": "339", "elephant": "340", "candies": "341", "inside": "342", "in": "342", "first": "400", "see": "402", "to see": "402", "look": "402", "sight": "402", "trip": "403", "ride": "e:🎠", "buy": "404", "to take": "405", "go": "406", "going": "406", "went": "406", "coming": "407", "came": "407", "to arrive": "407", "near": "408", "here": "e:📍", "this": "e:👇", "these": "e:👇👇", "that one": "e:👉", "to me": "e:👈🙋", "to them": "e:👉👥", "from": "e:📤", "with": "409", "and": "e:➕", "also": "e:➕", "alone": "411", "both": "412", "few": "e:🤏", "much": "e:📚📚", "very": "e:⭐⭐", "some": "e:🫘", "every": "e:🔁", "again": "e:🔁", "after": "e:⏭️", "then": "e:⏭️", "when": "e:⏰", "time": "e:⏰", "times": "e:🔢", "yesterday": "e:📅⬅️", "new": "e:✨", "number": "e:🔢", "immediately": "e:⚡", "busy": "413", "attentive": "413", "answer": "414", "news": "e:📰", "test": "415", "exam": "415", "result": "e:📊", "benefit": "e:👍", "wasted": "e:🗑️", "loss": "e:📉", "bad": "e:👎", "yes": "e:✅", "no": "e:❌", "forbid": "e:✋", "safe": "431", "self-protection": "431", "necessary": "e:❗", "must": "e:❗", "should": "e:👉✅", "use": "e:🛠️", "made": "416", "to make": "416", "do": "e:💪", "action": "400", "progress": "417", "success": "418", "will": "418", "achieved": "418", "created": "e:🌱✨", "life": "e:💓", "human": "e:🧑", "person": "e:🧑", "stranger": "436", "neighbourhood": "419", "place": "419", "world": "420", "staff": "e:👷👷", "responsibility": "421", "duty": "421", "principle": "e:⚖️", "regularity": "e:📅✅", "habit": "e:🔁🪥", "memory": "e:🧠", "roar": "e:🦁📣", "sound": "422", "speed": "400", "delay": "e:⌛", "anger": "e:😠", "to sulk": "423", "cruelty": "e:😿", "difficult": "424", "unusual": "e:🤪", "clever": "e:🦊", "sweet": "e:🍭", "white": "e:⚪", "small": "e:🐜", "freshness": "e:🌿💧", "flourishing": "e:🌳🌸", "greatness": "e:👑", "glory": "e:🌟", "remaining": "e:⏳", "step": "e:👣", "particle": "e:✨", "generations": "e:👴👨👦", "respected title": "e:🎖️", "passing away": "e:🕊️", "free": "e:🕊️", "separate": "e:↔️", "law practice": "e:⚖️", "province": "e:🗺️", "capital": "e:🏛️", "language": "e:🗣️", "poet": "e:✍️", "poem": "e:📜", "east": "e:🌅", "floor": "e:🟫", "back": "e:🔙", "clothes": "425", "cupboard": "e:🗄️", "doll": "e:🪆", "porter": "e:🧳🧍", "peel": "e:🍌", "pimple": "e:🔴", "itching": "e:🫳", "body": "e:🧍", "to bathe": "e:🛁", "to flow": "e:🌊", "salt": "e:🧂", "wax": "e:🕯️", "rope": "e:🪢", "fodder": "e:🌾", "to throw": "e:🤾", "to extinguish": "e:🧯", "to save": "e:💾🛡️", "excessively": "e:🔝", "other": "e:↪️", "lunchbox": "e:🍱", "cages": "e:🪤", "ticket": "e:🎫", "for": "e:🎯", "by": "e:✍️", "of": "e:🔗", "on": "e:🔛", "is": "e:✔️", "were": "e:⏪", "thing": "e:📦", "new vocabulary words": "e:🆕📖", "messenger": "e:📜", "populated": "419", "to": "e:➡️", "met": "429", "chocolate": "e:🍫", "to appear": "e:👁️✨", "help": "427", "nest": "e:🪺", "season": "e:🌦️", "manners": "430", "mouth": "e:👄", "muslim": "435", "tomb": "e:🕌", "farming": "416", "friend": "428", "to run": "400", "run": "400", "to open": "401", "outing": "403", "to buy": "404", "shop": "404", "to walk": "406", "walk": "406", "together": "409", "meal time": "410", "to write": "413", "write": "413", "fruit": "417", "to take care": "421", "call to prayer": "422", "sad": "423", "unhappy": "423", "tired": "424", "to help": "427", "friends": "428", "to meet": "429", "greeting": "430", "to pick up": "432", "to find": "432", "found": "432", "to read": "433", "read": "433", "to study": "433", "story": "434", "grandmother": "434", "tale": "434", "evening": "437", "at night": "437", "kitchen": "438", "tea": "438"};
const STEMS = [['مسکر', 'e:😊'], ['اٹھا', '432'], ['چل', '406'], ['خرید', '404'], ['دیکھ', '402']];
// Extra story pictures for words that had none, matched to the exact Urdu word
const PHOTOS = {};
Object.entries({"زندگی": "p-extra-60", "بنائی": "p-extra-64", "آباد": "p-extra-65", "تازگی": "p-extra-109", "وقت": "p-traits-patience", "دیر": "p-traits-patience", "رسول": "p-story2-risalah-5", "غصے": "p-story2-hilm-2", "بُرا": "p-story2-shukr-0", "نئے الفاظ": "p-extra-18", "عادت": "p-story2-tawakkul-3", "رزلٹ": "p-story2-success-5", "گھونسلا": "p-extra-102", "پھینکنا": "p-story2-sidq-0", "چھوٹا": "p-extra-61", "یاد": "p-story2-tawakkul-1", "دانہ": "p-story2-sabr-1", "نہانا": "p-story2-taharah-5", "نُقْصان": "p-story2-sidq-2", "خبر": "p-extra-25", "بچانا": "p-extra-107", "اِستعمال": "p-story2-qiblah-1", "ہُشیار": "p-traits-ingenuity", "فرش": "p-extra-6", "دارالحکومت": "p-extra-111", "شاعر": "p-menu-heroes", "نَظْم": "p-extra-33", "چارا": "p-story2-qurbani-0", "نسلیں": "p-extra-97", "میٹھا": "p-extra-117", "بہنا": "p-extra-57", "مَوسِم": "p-extra-66", "شخص": "p-extra-85"}).forEach(([t, n]) => { PHOTOS[WG.normalizeTargetKey(t)] = n; });
// Pictures supplied for particular words
PHOTOS[WG.normalizeTargetKey('نمک')] = 'p-salt';
PHOTOS[WG.normalizeTargetKey('موم')] = 'p-wax';
PHOTOS[WG.normalizeTargetKey('رسی')] = 'p-rope';
PHOTOS[WG.normalizeTargetKey('چھلکا')] = 'p-peel';
PHOTOS[WG.normalizeTargetKey('چارا')] = 'p-fodder';
PHOTOS[WG.normalizeTargetKey('ٹکٹ')] = 'p-ticket';
PHOTOS[WG.normalizeTargetKey('پنجرے')] = 'p-cage';
PHOTOS[WG.normalizeTargetKey('گھونسلا')] = 'p-nest';
PHOTOS[WG.normalizeTargetKey('ڈبا')] = 'p-lunchbox';
PHOTOS[WG.normalizeTargetKey('الماری')] = 'p-cupboard';
PHOTOS[WG.normalizeTargetKey('گڑیا')] = 'p-doll';
PHOTOS[WG.normalizeTargetKey('چاکلیٹ')] = 'p-chocolate';
PHOTOS[WG.normalizeTargetKey('شاعر')] = 'p-poet';
PHOTOS[WG.normalizeTargetKey('نظم')] = 'p-poet';
PHOTOS[WG.normalizeTargetKey('منہ')] = 'p-mouth';
PHOTOS[WG.normalizeTargetKey('نہانا')] = 'p-bath';
PHOTOS[WG.normalizeTargetKey('خارش')] = 'p-itch';
PHOTOS[WG.normalizeTargetKey('دانہ')] = 'p-pimple';
PHOTOS[WG.normalizeTargetKey('پھینکنا')] = 'p-throw';
PHOTOS[WG.normalizeTargetKey('بہنا')] = 'p-flow';
// Pictures supplied for particular words
PHOTOS[WG.normalizeTargetKey('بجھانا')] = 'p-extinguish';
PHOTOS[WG.normalizeTargetKey('بچانا')] = 'p-savewater';
PHOTOS[WG.normalizeTargetKey('ضائع')] = 'p-tap';
PHOTOS[WG.normalizeTargetKey('منع')] = 'p-stop';
PHOTOS[WG.normalizeTargetKey('غصے')] = 'p-angry';
PHOTOS[WG.normalizeTargetKey('ہشیار')] = 'p-clever';
PHOTOS[WG.normalizeTargetKey('میٹھا')] = 'p-sweets';
PHOTOS[WG.normalizeTargetKey('سفید')] = 'p-white';
PHOTOS[WG.normalizeTargetKey('برا')] = 'p-thumbdown';
PHOTOS[WG.normalizeTargetKey('نہیں')] = 'p-thumbdown';
PHOTOS[WG.normalizeTargetKey('ہاں')] = 'p-thumbup';
WG.picHTML = function (w, cls) {
  // a parent's own photo comes first
  const mine = (WG.appState.profiles.son.pics || {})[WG.normalizeTargetKey(w.target || '')];
  if (mine) return `<img class="vpic ${cls}" src="${mine}" alt="">`;
  const photo = PHOTOS[WG.normalizeTargetKey(w.target || '')];
  if (photo) return `<img class="vpic ${cls}" src="img/${photo}.webp" alt="">`;
  const key = String(w.meaning || '').toLowerCase().split(/[\/,;(]/)[0].replace(/^(a|an|the) /, '').trim();
  const stem = WG.normalizeTargetKey(w.target || '');
  const n = MAP[key] || (STEMS.find(x => stem.startsWith(WG.normalizeTargetKey(x[0]))) || [])[1];
  if (n && n.startsWith('e:')) return `<div class="vemoji ${cls}">${n.slice(2)}</div>`;
  if (!n && WG.LESSONS.some(l => l.icon === w.pic)) return '';
  if (!n) return `<div class="${cls === 'big' ? 'text-6xl' : 'text-4xl leading-none'}">${w.pic || '📖'}</div>`;
  const name = 'v' + n, src = (typeof IMG !== 'undefined' && IMG[name]) || 'img/' + name + '.webp';
  return `<img class="vpic ${cls}" src="${src}" alt="">`;
};
})();