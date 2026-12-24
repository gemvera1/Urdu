// Words from the parent's chapter list. Repeats of words already in the app are skipped.
(function () {
const C = WG.INITIAL_URDU_CURRICULUM;
const seen = new Set(C.map(w => WG.normalizeTargetKey(w.target)));
[
['3',`رہنا|rehna|to stay;بھی|bhi|also;تھا|tha|was;خُوش|khush|happy;تیّاری|tayyari|preparation;دِن|din|day;مختلف|mukhtalif|different;قسم|qisam|kind / type;بندر|bandar|monkey;آگے|aagay|ahead;دُور|door|far;ہرا|hara|green;بڑا|bara|big;بس|bas|bus;فرمائش|farmaish|request;داخلہ|dakhla|entry;بندریا|bandarya|female monkey;شُترمرغ|shutarmurgh|ostrich;مَصروف|masroof|busy;جھیل|jheel|lake;اِنتظام|intezaam|arrangement;قطار|qataar|queue;بگلا|bagla|heron;بطخ|batakh|duck;شرارت|shararat|mischief;تفصیل|tafseel|detail;چھاؤں|chhaaon|shade;منڈلانا|mandlana|to circle overhead;کینٹین|canteen|canteen`],
['4',`ضِد|zid|stubbornness;تَوَجّہ|tawajjuh|attention;مُونچھیں|moonchhain|moustache;ہِمّت|himmat|courage;غیر ذِمّہ داری|ghair zimmedari|carelessness;ثُبُوت|suboot|proof`],
['5',`ہمارا|hamara|our;کرنا|karna|to do;ہونا|hona|to be;کا|ka|of;نِعمت|naimat|blessing;طُلُوع|tuloo|sunrise;غُروب|ghuroob|sunset;فصل|fasal|crop;دِینِ اِسلام|deen e islam|religion of Islam;قَدْر|qadar|value;اَنجام|anjaam|outcome`],
['6',`لو|lo|take it;رہا|raha|staying;میرے|meray|my own;کُچھ|kuchh|some;ترکاری|tarkari|vegetables;تَول|tol|weighing;گوبھی|gobhi|cauliflower;خالو|khalu|uncle;شَلْجَم|shaljam|turnip;اَرْوِی|arvi|taro root;ٹِنڈا|tinda|round gourd;میتھی|methi|fenugreek;پالک|paalak|spinach;مَٹَر|matar|peas;پھلی|phali|bean pod;بھنڈی|bhindi|okra;مَن بھاتی|man bhaati|favourite;بیماری|bemari|illness`],
['7',`آنا|aana|to come;ہو گیا|ho gaya|it happened;آہٹ|aahat|soft sound;سَنْسَناہٹ|sansanahat|rustling;مِینہ|meenh|rain shower;بے جان|be jaan|lifeless;لَہْلَہانا|lehlahana|to sway;ٹھکانہ|thikana|shelter;جڑی بُوٹیاں|jari bootiyan|herbs;ماجرا|majra|strange event`],
['8',`اُن|un|those people;وہ|woh|that;تھی|thi|was (female);پریشانی|pareshani|worry;بچّہ|bachcha|child;بُخار|bukhaar|fever;طَبِیعَت|tabiyat|health;بستہ|basta|school bag;ڈائری|diary|diary;ریاضی|riyazi|mathematics;اجازت|ijazat|permission`],
['9',`اپنا|apna|one's own;دَرَخت|darakht|tree;سوچا|socha|thought;مَعْصُوم|masoom|innocent;چالاک|chalak|cunning;آمنے سامنے|aamne saamne|face to face;بے وقوف|bewaqoof|foolish;تکلیف|takleef|trouble;کِھچڑی|khichri|rice and lentil dish;مذاق|mazaq|joke;پِگھلنا|pighalna|to melt`],
['10',`کہو|kaho|speak;بھلے مانُس|bhalay maanus|good people;پیشہ|pesha|profession;عزیز|aziz|dear one;راحت|raahat|comfort;پشیمانی|pashemani|regret;قُصُور|qusoor|fault;مُعاف|muaaf|forgiven;باسعادت|basaadat|fortunate`],
['11',`نوالہ|niwala|morsel;پُھانک|phaank|fruit slice;ٹپکنا|tapakna|to drip;ہڈّی|haddi|bone;شُکْر|shukar|gratitude;اَدا کرنا|ada karna|to offer;شرمندہ|sharminda|ashamed`],
['12',`ڈاکٹر صاحب|doctor sahib|respected doctor;شدید|shadeed|severe;مُعائنہ|muaaina|check-up;جراثیم|jaraseem|germs;نرس|nurse|nurse;ناخن|nakhun|fingernail;محسوس|mehsoos|to feel`],
['13',`لیے|liye|for;کِسی|kisi|someone;نُقْصان دہ|nuqsaan deh|harmful;حرارت|hararat|heat;ادارہ|idara|organisation;روانہ|rawana|set off;مَشْق|mashq|practice drill;بُلَند|buland|tall;عمارت|imarat|building;سَمُندَری|samundari|of the sea;ماہر|maahir|expert;تَربِیَت یافتہ|tarbiyat yafta|trained;ایمان داری|imaandari|honesty`],
['14',`ضَرُورت|zaroorat|need;دوسروں|doosron|others;قُدْرَت|qudrat|nature's power;ذَائقہ|zaiqa|taste;نامُمکِن|namumkin|impossible;آبشار|aabshar|waterfall;جان دار|jaandaar|living thing;سَمُنْدَر|samundar|sea;مُناسِب|munasib|suitable;ناکا|naka|wasteful one`],
['16',`قائدِ اعظم|quaid e azam|the Great Leader;آپ|aap|you;رحمۃ اللہ علیہ|rahmatullah alaih|may Allah have mercy on him;کراچی|karachi|Karachi;وفات|wafaat|death;بِلاضَرورت|bila zaroorat|without need;بِلاوجہ|bila wajah|without reason;بانی|baani|founder;تجارت|tijarat|trade;اِبتدائی|ibtedai|early;اِنگلستان|inglistan|England;حُکُومت|hukoomat|government;عقیدہ|aqeeda|belief;تہوار|tehwar|festival;اُصول پسند|usool pasand|principled;گورنر جنرل|governor general|Governor General;پلنگ|palang|cot;تیمارداری|teemardari|caring for the sick;زیارت|ziyarat|Ziarat town;دفن|dafan|buried`],
['17',`موٹر کار|motor car|motor car;دو|do|two;وہی|wahi|the same one;سیٹ|seat|seat;اِنجَن|engine|engine;ہارن|horn|horn;مُڑنا|murna|to turn;سیانی|siyani|wise;بیلی|beli|companion;کلینر|cleaner|driver's helper;ڈرائیور|driver|driver;سوار|sawaar|rider`],
['18',`صاف|saaf|clean;کتاب|kitaab|book;جُوتا|joota|shoe;کُرسی|kursi|chair;جوڑی|jori|pair;جمی|jami|stuck on;گندگی|gandagi|dirt;بے کار|bekaar|useless;ناراض|naraaz|displeased;چُھٹّی|chhutti|holiday;حالت|haalat|condition;بکھرا|bikhra|scattered;کچرے دان|kachray daan|dustbin;نصف|nisf|half`],
['19',`کیا|kiya|did;رب|rab|Lord;سُبْحَانَ اللہ|subhanallah|glory be to Allah;صُورت|soorat|form;خُوبی|khoobi|quality;گویا|goya|as if;مُورت|moorat|statue;بیل|bail|ox`],
['20',`ڈبّہ|dabba|train carriage;اسٹیشن|station|station;پہنچ جانا|pahunch jana|to arrive;کہانی|kahani|story;چُوڑیاں|choorian|bangles;بے چینی|bechaini|restlessness;منظر|manzar|view;خریداری|khareedari|shopping;کھیت|khet|field;بھیڑ|bheer|crowd;اِظہار|izhaar|expression;شوق|shauq|eagerness;دعوت|dawat|invitation;مسافر|musafir|traveller;تالی|taali|clap;اِنتظار|intezaar|waiting`],
['21',`قَومِی|qaumi|national;لاہور|lahore|Lahore;پاک|paak|pure;صُبح|subah|morning;تہذیب|tehzeeb|culture;قوّت|quwwat|strength;قَومِیّت|qaumiyat|nationhood;قربانی|qurbani|sacrifice;حقیقی|haqeeqi|real;کوہسار|kohsar|mountain range;بُہتات|buhtaat|abundance;رقبہ|raqba|area;آبادی|aabadi|population;گلگت بلتستان|gilgit baltistan|Gilgit-Baltistan;حصّہ|hissa|part`],
['22',`اُڑنا|urna|to fly;مَخْمَل|makhmal|velvet;تان|taan|tune;دَم|dam|breath;کَرَم|karam|kindness`],
['23',`علّامہ اقبال|allama iqbal|Allama Iqbal;آزادی|azadi|freedom;سیالکوٹ|sialkot|Sialkot;شاعرِ مشرق|shair e mashriq|Poet of the East;کالج|college|college;قبضہ|qabza|occupation;غُلامی|ghulami|slavery;سَبَق آموز|sabaq amoz|with a lesson;ہمدردی|hamdardi|sympathy`],
['24',`خیال رکھنا|khayal rakhna|to look after;غَلَطی|ghalati|mistake;منڈی|mandi|cattle market;مُسَلسَل|musalsal|nonstop;قُربان|qurban|to sacrifice;اِحساس|ehsaas|feeling;ٹھنڈا|thanda|cold;اُداس|udaas|sad;بقرعید|baqra eid|Eid al-Adha;صِحّت مند|sehat mand|healthy;سیڑھی|seerhi|stairs;زبردستی|zabardasti|by force`],
['25',`سوہنی|sohni|beautiful;رکھے|rakhay|may he keep;تیرا|tera|yours;تجھے|tujhay|to you;سدا|sada|always;وطن|watan|homeland;عُروج|urooj|rise;دم|dum|life breath;سج دھج|saj dhaj|splendour;گُن|gun|virtues`]
].forEach(([id, list]) => list.split(';').forEach((row, n) => {
  const [t, tr, m] = row.split('|'), key = WG.normalizeTargetKey(t);
  if (seen.has(key)) return;
  seen.add(key);
  const lesson = WG.LESSONS.find(l => l.id === id);
  C.push(makeSeed(id, 200 + n, t, tr, m, 2, (lesson && lesson.icon) || '📖', m));
}));
// keep each new word with its chapter, so lessons stay in order
const order = WG.LESSONS.map(l => l.id);
C.sort((a, b) => order.indexOf(a.lessonId) - order.indexOf(b.lessonId));
})();
