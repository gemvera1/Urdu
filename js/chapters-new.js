// New chapters. Words: word|translit|meaning ; lines: urdu|translit|meaning
(function () {
const C = [
['16','قائدِ اعظم','Quaid-e-Azam','🇵🇰','پاکستان|Pakistan|Pakistan;تعلیم|taleem|education;حاصل|haasil|achieved;آزاد|azaad|free;مُلک|mulk|country;الگ|alag|separate;مسلمان|musalman|Muslim;وکالت|wakalat|law practice;اُصول|usool|principle;مزار|mazaar|tomb',
'آپ کی آنکھوں کا رَنگ ہلکا بھورا اور بال کالے تھے۔|Aap ki aankhon ka rang halka bhoora aur baal kaalay thay.|His eyes were light brown and his hair black.;ہمارے قائد ایک سچّے اور اُصول پسند انسان تھے۔|Hamaray Quaid aik sachay aur usool pasand insaan thay.|Our Quaid was a truthful and principled person.'],
['17','ٹُوٹ بَٹُوٹ کی موٹر کار','Toot Batoot’s Car','🚗','موٹر|motor|car;پہیہ|pahiya|wheel;نرالی|niraali|unusual;دائیں|daayen|right;بائیں|baayen|left;ہُشیار|hushiyar|clever;اکیلی|akeli|alone;بازار|bazaar|market',
'یہ موٹر دائیں بائیں مُڑتی ہے۔|Yeh motor daayen baayen murti hai.|This car turns right and left.'],
['18','تارا نے صفائی کی','Tara Cleans Up','🧹','صفائی|safai|cleaning;کمرہ|kamra|room;کپڑے|kapray|clothes;بستر|bistar|bed;میز|mez|table;الماری|almari|cupboard;جھاڑو|jharoo|broom;شاباش|shabash|well done;ایمان|imaan|faith',
'تارا نے کپڑے نکال کر تَہ کیے اور دوبارہ الماری میں رکھ دیے۔|Tara nay kapray nikaal kar teh kiye aur dobara almari mein rakh diye.|Tara took out the clothes, folded them and put them back.;صفائی نصف ایمان ہے۔|Safai nisf imaan hai.|Cleanliness is half of faith.'],
['19','ہماری گائے','Our Cow','🐄','گائے|gaaye|cow;دُودھ|doodh|milk;سَبْزہ|sabza|greenery;سفید|safed|white;میٹھا|meetha|sweet;بچھڑا|bachhra|calf;کھیتی|kheti|farming;خاک|khaak|soil',
'رب کا شُکر اَدا کر بھائی|Rab ka shukar ada kar bhai|Thank your Lord, brother;جِس نے ہماری گائے بنائی|Jis nay hamari gaaye banai|Who made our cow'],
['20','ریل کا سفر','A Train Journey','🚂','ریل|rail|train;سفر|safar|journey;خالہ|khala|aunt;قُلی|quli|porter;کھڑکی|khirki|window;رفتار|raftaar|speed;گڑیا|gurya|doll;تحفہ|tohfa|gift;نیند|neend|sleep',
'کچھ دیر بعد سیٹی بجی اور ریل گاڑی ہلکے ہلکے چلنے لگی۔|Kuch der baad seeti baji aur rail gaari halkay halkay chalnay lagi.|Soon the whistle blew and the train began to move slowly.;صُبح آنکھ کھلی تو ریل کی کھڑکی سے باہر ہرے بھرے کھیت نظر آ رہے تھے۔|Subah aankh khuli to khirki se bahar haray bharay khet nazar aa rahay thay.|In the morning, green fields showed outside the window.'],
['21','ہمارا پاکستان','Our Pakistan','🏔️','سرزمین|sarzameen|land;پہاڑ|pahaar|mountain;برف|barf|snow;صُوبہ|sooba|province;دریا|darya|river;زبان|zabaan|language;شہر|shehar|city;دارالحکومت|darul-hukoomat|capital',
'ہمارے ملک کا نام پاکستان ہے۔|Hamaray mulk ka naam Pakistan hai.|Our country is called Pakistan.;پاکستان کے چار صُوبے ہیں۔|Pakistan kay chaar soobay hain.|Pakistan has four provinces.'],
['22','سویرے اُٹھنا','Rising Early','🌅','سویرے|saveray|early;لڑکا|larka|boy;باغ|baagh|garden;فرش|farsh|floor / carpet;پرندہ|parinda|bird;تعریف|tareef|praise;واپس|wapas|back',
'اُٹھتا ہے سویرے جو لڑکا|Uthta hai saveray jo larka|The boy who rises early;ہے سارا دِن وہ خُوش رہتا|Hai saara din woh khush rehta|Stays happy all day'],
['23','علّامہ اقبال','Allama Iqbal','✒️','شاعر|shair|poet;مشرق|mashriq|east;فلسفہ|falsafa|philosophy;خیال|khayal|idea;جذبہ|jazba|passion;نَظْم|nazm|poem;سَبَق|sabaq|lesson;انتقال|inteqal|passing away',
'علّامہ اقبال ہمارے قَومِی شاعر ہیں۔|Allama Iqbal hamaray qaumi shair hain.|Allama Iqbal is our national poet.;اُنھوں نے اُردو اور فارسی زُبانوں میں شاعری کی۔|Unhon nay Urdu aur Farsi zubanon mein shairi ki.|He wrote poetry in Urdu and Persian.'],
['24','جانوروں کا خیال','Caring for Animals','🐐','جانور|janwar|animal;بکرا|bakra|goat;رسّی|rassi|rope;چارا|chara|fodder;فرض|farz|duty;ثواب|sawab|reward;ظُلم|zulm|cruelty;مہمان|mehman|guest;دوست|dost|friend',
'بے زبان جانور کا خیال رکھنا ہم سب کا فرض ہے۔|Be zabaan janwar ka khayal rakhna hum sab ka farz hai.|Caring for voiceless animals is our duty.;اللہ تعالیٰ کو ظُلم بالکل پسند نہیں ہے۔|Allah Taala ko zulm bilkul pasand nahin hai.|Allah does not like cruelty at all.'],
['25','سوہنی دھرتی','Beautiful Land','🌄','دھرتی|dharti|land;قدم|qadam|step;آباد|abaad|flourishing;ذرّہ|zarra|particle;شان|shaan|glory;باقی|baaqi|remaining;عظمت|azmat|greatness;نسلیں|naslain|generations',
'ہم اپنی دھرتی سے پیار کرتے ہیں۔|Hum apni dharti se pyaar kartay hain.|We love our land.']
];
const extra = C.map(([id, ur, en, icon, words, lines], i) => {
  words.split(';').forEach((w, n) => { const [t, tr, m] = w.split('|'); WG.INITIAL_URDU_CURRICULUM.push(makeSeed(id, n + 1, t, tr, m, 2, icon, m)); });
  WG.DEFAULT_CHAPTER_READINGS[id] = lines.split(';').map(l => { const [urdu, translit, meaning] = l.split('|'); return { urdu, translit, meaning }; });
  return { id, shortTitle: (15 + i) + '. ' + ur, urduTitle: ur, englishTitle: en, icon };
});
WG.LESSONS.splice(WG.LESSONS.length - 1, 0, ...extra);
WG.LESSONS[WG.LESSONS.length - 1].shortTitle = 'نئے الفاظ';
})();

// Full public-domain poems (Ismail Merathi)
(function () {
const P = {
'19': `رب کا شُکر اَدا کر بھائی|Rab ka shukar ada kar bhai|Thank your Lord, brother
جِس نے ہماری گائے بنائی|Jis nay hamari gaaye banai|Who made our cow
خاک کو اُس نے سَبْزہ بنایا|Khaak ko us nay sabza banaya|He turned soil into greenery
سَبْزے کو پھر گائے نے کھایا|Sabzay ko phir gaaye nay khaya|Then the cow ate the greenery
سُبْحَانَ اللہ دُودھ ہے کیسا|Subhan Allah doodh hai kaisa|Glory to God, what milk this is
تازہ، گرم، سفید اور میٹھا|Taaza, garam, safed aur meetha|Fresh, warm, white and sweet
گائے کو دی کیا اَچّھی صُورت|Gaaye ko di kya achhi soorat|What a fine form He gave the cow
خُوبی کی ہے گویا مُورت|Khoobi ki hai goya moorat|A picture of goodness
بچھڑے اُس کے بیل بنائے|Bachhray us kay bail banaye|Her calves He made into oxen
جو کھیتی کے کام میں آئے|Jo kheti kay kaam mein aaye|Which help with farming`,
'22': `اُٹھتا ہے سویرے جو لڑکا|Uthta hai saveray jo larka|The boy who rises early
ہے سارا دِن وہ خُوش رہتا|Hai saara din woh khush rehta|Stays happy all day
جب باغ میں سیر کو جاتا ہے|Jab baagh mein sair ko jata hai|When he goes walking in the garden
خُوش ہو کر واپس آتا ہے|Khush ho kar wapas aata hai|He comes back happy
کیا نَرم ہے پاؤں تلے سَبْزہ|Kya narm hai paon talay sabza|How soft the grass is underfoot
اِک فرش بچھا ہے مَخْمَل کا|Ik farsh bichha hai makhmal ka|Like a velvet carpet
اُڑ اُڑ کے پرِندے گاتے ہیں|Ur ur kay parinday gaatay hain|Birds sing as they fly
یہ تانیں خُوب اُڑاتے ہیں|Yeh taanain khoob uraatay hain|Sending out lovely tunes
تعریف خُدا کی کرتے ہیں|Tareef Khuda ki kartay hain|They praise God
دَم اُس کے کَرَم کا بھرتے ہیں|Dam us kay karam ka bhartay hain|And give thanks for His kindness`
};
for (const id in P) WG.DEFAULT_CHAPTER_READINGS[id] = P[id].split('\n').map(l => { const [urdu, translit, meaning] = l.split('|'); return { urdu, translit, meaning }; });
})();

// Full chapter text from the book
(function () {
const P = {
'18': `تارا کی امّی ہمیشہ اُس سے اِس بات پر ناراض رہتی تھیں کہ وہ اپنا کمرہ صاف نہیں رکھتی۔|Tara ki ammi hamesha us se is baat par naraaz rehti thein ke woh apna kamra saaf nahin rakhti.|Tara's mother was always upset that she did not keep her room clean.
ایک دِن تارا نے سوچا کہ کل چُھٹّی کا دِن ہے، اپنے کمرے کی صفائی کر کے امّی کو خوش کر دیا جائے۔|Aik din Tara ne socha ke kal chhutti ka din hai, apne kamre ki safai kar ke ammi ko khush kar diya jaye.|One day Tara thought: tomorrow is a holiday, I will clean my room and make Ammi happy.
اُس نے امّی سے کہا: ”امّی! کل میں ضرور اپنا کمرہ صاف کروں گی۔“|Us ne ammi se kaha: Ammi! kal main zaroor apna kamra saaf karoon gi.|She said, "Ammi! Tomorrow I will surely clean my room."
امّی ہنس کر بولیں: ”دیکھیں گے۔“|Ammi hans kar bolein: dekhein ge.|Ammi laughed and said, "We will see."
دوسرے دِن تارا صُبح سویرے اُٹھ گئی اور ناشتہ کر کے اپنے کمرے میں آ گئی۔|Doosre din Tara subah saveray uth gayi aur nashta kar ke apne kamre mein aa gayi.|Next day Tara got up early, had breakfast and came to her room.
اپنے کمرے کی حالت دیکھ کر تارا پریشان ہو گئی۔|Apne kamre ki halat dekh kar Tara pareshan ho gayi.|Seeing the state of her room, Tara got worried.
ہر چیز گندی ہو رہی تھی۔|Har cheez gandi ho rahi thi.|Everything was dirty.
کتابیں بستر پر پڑی تھیں۔|Kitabein bistar par pari thein.|Books were lying on the bed.
کپڑے الماری سے باہر آ رہے تھے۔|Kapray almari se bahar aa rahe thay.|Clothes were falling out of the cupboard.
جُوتوں کی جوڑیاں بھی بکھری تھیں۔|Jooton ki joriyan bhi bikhri thein.|The pairs of shoes were scattered too.
ہر چیز پر مٹّی جمی تھی۔|Har cheez par mitti jami thi.|Everything was covered in dust.
کُرسی پر میلے کپڑے بھی پڑے ہوئے تھے۔|Kursi par maile kapray bhi paray hue thay.|Dirty clothes were lying on the chair.
بستر کی چادر بھی گندی تھی۔|Bistar ki chadar bhi gandi thi.|The bedsheet was dirty too.
کمرے کی یہ حالت دیکھ کر وہ امّی کو اپنے کمرے میں لائی اور کہا: ”اب آپ مُجھے بتائیے صفائی کہاں سے شُروع کروں؟“|Kamre ki yeh halat dekh kar woh ammi ko apne kamre mein layi aur kaha: ab aap mujhe bataiye safai kahan se shuru karoon?|She brought Ammi to the room and asked, "Tell me, where should I start cleaning?"
امّی نے کمرے کو دیکھتے ہوئے کہا: ”سب سے پہلے میلے کپڑے اُن کی جگہ پر رکھ کر آؤ پھر بستر سے کتابیں ہٹا کر کپڑے سے صاف کرو اور میز پر رکھو۔“|Ammi ne kamre ko dekhte hue kaha: sab se pehle maile kapray un ki jagah par rakh kar aao phir bistar se kitabein hata kar kapray se saaf karo aur mez par rakho.|Ammi said, "First put the dirty clothes in their place, then wipe the books from the bed and put them on the table."
تارا نے ایسا ہی کیا۔|Tara ne aisa hi kiya.|Tara did just that.
کتابیں صاف ہو گئیں تو میز پر سے بے کار چیزیں ہٹا دیں اور کتابیں رکھ دیں۔|Kitabein saaf ho gayin to mez par se be-kaar cheezein hata dein aur kitabein rakh dein.|Once the books were clean, she cleared useless things off the table and put the books there.
اب کپڑوں کی الماری کی باری تھی۔|Ab kapron ki almari ki baari thi.|Now it was the clothes cupboard's turn.
تارا نے کپڑے نکال کر تَہ کیے اور دوبارہ الماری میں رکھ دیے۔|Tara ne kapray nikaal kar teh kiye aur dobara almari mein rakh diye.|Tara took out the clothes, folded them and put them back.
بستر پر صاف چادر بچھا دی۔|Bistar par saaf chadar bichha di.|She spread a clean sheet on the bed.
جُوتوں کی جوڑیاں بنا کر جُوتوں کے خانے میں رکھ دیں۔|Jooton ki joriyan bana kar jooton ke khane mein rakh dein.|She paired the shoes and put them on the shoe shelf.
امّی بولیں: ”اب جھاڑو لگا کر سارا کچرا کچرے دان میں ڈال دو۔ آخر میں اپنی میز، کُرسی اور تمام چیزوں کو کپڑے سے صاف کرنا۔“|Ammi bolein: ab jharoo laga kar sara kachra kachre daan mein daal do. Aakhir mein apni mez, kursi aur tamam cheezon ko kapray se saaf karna.|Ammi said, "Now sweep and put the rubbish in the bin. Lastly, wipe your table, chair and everything."
تارا نے ایسا ہی کیا۔ اب کمرہ صاف ہو چکا تھا۔|Tara ne aisa hi kiya. Ab kamra saaf ho chuka tha.|Tara did so. Now the room was clean.
تارا بولی: ”دیکھا امّی! میں نے کمرہ کتنا اَچّھا کر دیا۔“|Tara boli: dekha ammi! main ne kamra kitna achha kar diya.|Tara said, "See, Ammi! How nice I have made the room."
امّی نے تارا کو پیار سے گلے لگایا اور بولیں: ”شاباش تارا! اِسی لیے کہتی ہوں روز کمرہ صاف کیا کرو۔ صفائی نصف ایمان ہے۔“|Ammi ne Tara ko pyaar se galay lagaya aur bolein: shabash Tara! isi liye kehti hoon roz kamra saaf kiya karo. Safai nisf imaan hai.|Ammi hugged her: "Well done! Clean your room every day. Cleanliness is half of faith."`,
'21': `ہمارے ملک کا نام پاکستان ہے۔|Hamare mulk ka naam Pakistan hai.|Our country is called Pakistan.
پاکستان کے معنی ”پاک سرزمین“ کے ہیں۔|Pakistan ke maani paak sarzameen ke hain.|Pakistan means "pure land".
یہ ۱۴ اگست ۱۹۴۷ء کو آزاد ہوا۔|Yeh 14 August 1947 ko azaad hua.|It became free on 14 August 1947.
یہاں اونچے اونچے پہاڑ، خوب صُورت شہر اور کوہسار ہیں۔|Yahan oonche oonche pahaar, khoobsurat shehar aur kohsaar hain.|It has tall mountains, beautiful cities and hill country.
پہاڑوں کے برف سے ڈھکے چوٹیوں کی بُہتات اور خوب صُورت وادیاں ہیں۔|Pahaaron ke barf se dhake chotiyon ki bohtaat aur khoobsurat waadiyan hain.|There are many snow-covered peaks and beautiful valleys.
پاکستان کے چار صُوبے ہیں: سندھ، پنجاب، خیبر پختونخوا اور بلوچستان۔|Pakistan ke chaar soobay hain: Sindh, Punjab, Khyber Pakhtunkhwa aur Balochistan.|Pakistan has four provinces: Sindh, Punjab, Khyber Pakhtunkhwa and Balochistan.
رقبے کے لحاظ سے سب سے بڑا صُوبہ بلوچستان اور آبادی کے لحاظ سے سب سے بڑا صُوبہ پنجاب ہے۔|Raqbay ke lihaaz se sab se bara sooba Balochistan aur aabadi ke lihaaz se Punjab hai.|Balochistan is the largest province by area and Punjab by population.
پاکستان کی قَومِی زبان اُردو، قَومِی لباس شلوار قمیض اور قَومِی کھیل ہاکی ہے۔|Pakistan ki qaumi zabaan Urdu, qaumi libaas shalwar qameez aur qaumi khel hockey hai.|The national language is Urdu, dress is shalwar kameez and game is hockey.
پاکستان کا دارالحکومت اسلام آباد ہے۔|Pakistan ka darul-hukoomat Islamabad hai.|The capital of Pakistan is Islamabad.
صُوبہ پنجاب میں پانچ دریا بہتے ہیں۔|Sooba Punjab mein paanch darya behte hain.|Five rivers flow through Punjab.
پنجاب کا دارالحکومت لاہور ہے۔|Punjab ka darul-hukoomat Lahore hai.|Lahore is the capital of Punjab.
دریا کے پاس رہنے والے زیادہ تر لوگوں کا پیشہ کھیتی باڑی ہے۔|Darya ke paas rehne wale zyada tar logon ka pesha kheti baari hai.|Most people living near the rivers are farmers.
پاکستان کا سب سے بڑا شہر کراچی ہے جو صُوبہ سندھ کا دارالحکومت ہے اور روشنیوں کے شہر کے نام سے بھی مشہور ہے۔|Pakistan ka sab se bara shehar Karachi hai jo Sindh ka darul-hukoomat hai aur roshniyon ka shehar kehlata hai.|Karachi, the largest city and capital of Sindh, is known as the city of lights.
گلگت بلتستان پاکستان کا شمالی علاقہ ہے۔|Gilgit Baltistan Pakistan ka shumali ilaqa hai.|Gilgit-Baltistan is Pakistan's northern region.
آزاد کشمیر، گلگت اور بلتستان پاکستان کے حصّے ہیں۔|Azad Kashmir, Gilgit aur Baltistan Pakistan ke hissay hain.|Azad Kashmir, Gilgit and Baltistan are parts of Pakistan.
اپنے ملک کی ترقّی کے لیے ہمیں مِل جُل کر محنت کرنی چاہیے۔|Apne mulk ki taraqqi ke liye hamein mil jul kar mehnat karni chahiye.|We should work hard together for our country's progress.`
};
for (const id in P) WG.DEFAULT_CHAPTER_READINGS[id] = P[id].split('\n').map(l => { const [urdu, translit, meaning] = l.split('|'); return { urdu, translit, meaning }; });
})();

(function () {
const P = {
'16': `بانیِ پاکستان قائدِ اعظم محمّد علی جناح رحمۃ اللہ علیہ ۲۵ دسمبر ۱۸۷۶ء کو کراچی کے علاقے کھارادر میں پیدا ہوئے۔|Bani-e-Pakistan Quaid-e-Azam Muhammad Ali Jinnah 25 December 1876 ko Karachi ke ilaqe Kharadar mein paida hue.|The founder of Pakistan was born on 25 December 1876 in Kharadar, Karachi.
جس گھر میں آپ پیدا ہوئے اُس کا نام وزیر مینشن ہے۔|Jis ghar mein aap paida hue us ka naam Wazir Mansion hai.|The house of his birth is called Wazir Mansion.
آپ اپنے بہن بھائیوں میں سب سے بڑے تھے۔|Aap apne behan bhaiyon mein sab se baray thay.|He was the eldest of his brothers and sisters.
والدین نے آپ کا نام محمّد علی رکھا۔|Walidain ne aap ka naam Muhammad Ali rakha.|His parents named him Muhammad Ali.
آپ کی آنکھوں کا رَنگ ہلکا بھورا اور بال کالے تھے۔|Aap ki aankhon ka rang halka bhoora aur baal kaalay thay.|His eyes were light brown and his hair black.
آپ بچپن ہی سے دُبلے پتلے اور لمبے قد کے تھے۔|Aap bachpan hi se duble patle aur lambay qad ke thay.|He was slim and tall from childhood.
قائدِ اعظم رحمۃ اللہ علیہ کے والد کا نام جناح پونجا تھا۔|Quaid-e-Azam ke walid ka naam Jinnah Poonja tha.|His father was Jinnah Poonja.
جناح پونجا رُوئی اور اَناج کی تجارت کی وجہ سے کافی مشہور تھے۔|Jinnah Poonja rui aur anaaj ki tijarat ki wajah se kaafi mashhoor thay.|Jinnah Poonja was well known for trading cotton and grain.
آپ کے والد نے چھ سال کی عمر میں آپ کو سِنْدھ مَدْرَسَۃُ الْاِسْلام میں داخل کروایا۔|Aap ke walid ne chhe saal ki umar mein aap ko Sindh Madrasatul Islam mein dakhil karwaya.|At six, his father enrolled him in Sindh Madrasatul Islam.
جہاں سے آپ نے اِبتدائی تعلیم حاصل کی۔|Jahan se aap ne ibtidai taleem haasil ki.|There he received his early education.
اعلیٰ تعلیم حاصل کرنے کے لیے آپ اِنگلستان چلے گئے۔|Aala taleem haasil karne ke liye aap Inglistan chale gaye.|He went to England for higher education.
وہاں لِنکَنز اِن سے آپ نے وکالت کی تعلیم حاصل کی۔|Wahan Lincoln's Inn se aap ne wakalat ki taleem haasil ki.|There he studied law at Lincoln's Inn.
اُس وَقْت ہندوستان پر انگریزوں کی حُکُومت تھی۔|Us waqt Hindustan par angrezon ki hukoomat thi.|At that time the British ruled India.
قائدِ اعظم رحمۃ اللہ علیہ اچّھی طرح جانتے تھے کہ مسلمان ایک الگ قوم ہیں۔|Quaid-e-Azam achhi tarah jaante thay ke musalman aik alag qaum hain.|He knew well that Muslims are a separate nation.
اُن کے عقائد اور تہوار بھی بالکل الگ ہیں۔|Un ke aqaid aur tehwar bhi bilkul alag hain.|Their beliefs and festivals are different too.
اِس لیے اُنھیں ایک آزاد مُلک کی ضَرورت ہے۔|Is liye unhein aik azaad mulk ki zaroorat hai.|So they need a free country.
اِس مقصد کو حاصل کرنے کے لیے قائدِ اعظم رحمۃ اللہ علیہ نے دِن رات ایک کر دیے اور مسلمانوں کے لیے ایک الگ مُلک پاکستان حاصل کر لیا۔|Is maqsad ke liye Quaid-e-Azam ne din raat aik kar diye aur Pakistan haasil kar liya.|He worked day and night and won Pakistan for the Muslims.
ہمارے قائد ایک سچّے اور اُصول پسند انسان تھے۔|Hamare Quaid aik sachay aur usool pasand insaan thay.|Our Quaid was truthful and principled.
سرکاری کاموں میں آپ بِلاضَرورت پیسہ خرچ نہ کرتے۔|Sarkari kaamon mein aap bila zaroorat paisa kharch na karte.|He never wasted public money.
بجلی بھی بِلاوجہ اِستعمال نہیں کرتے تھے۔|Bijli bhi bila wajah istemal nahin karte thay.|He did not use electricity needlessly.
آپ پاکستان کے پہلے گورنر جنرل ہونے کے باوجود اپنے سونے کے لیے کِسی آرام دہ پلنگ کا اِستعمال نہیں کرتے تھے۔|Pehle Governor General hone ke bawajood aap aaram deh palang istemal nahin karte thay.|Though the first Governor General, he did not sleep on a comfortable bed.
جب آپ سے کہا گیا کہ آپ اپنے لیے اتنے چھوٹے پلنگ کا اِستعمال کیوں کرتے ہیں؟|Jab aap se kaha gaya ke aap itna chhota palang kyun istemal karte hain?|He was asked why he used such a small bed.
تو ہمارے قائد نے جواب دیا: ”اگر میں آرام دہ بستر پر سوتا رہا تو مُلک کی بہتری کے لیے کام کیسے کروں گا۔“|To Quaid ne jawab diya: agar main aaram deh bistar par sota raha to mulk ke liye kaam kaise karoon ga.|He replied, "If I sleep in comfort, how will I work for the country?"
اتنی مِحْنَت کی وجہ سے آپ بیمار ہو گئے۔|Itni mehnat ki wajah se aap beemar ho gaye.|He fell ill from so much hard work.
آپ کی بہن محترمہ فاطمہ جناح رحمۃ اللہ علیہ نے آپ کی بہت تیمارداری کی لیکن آپ کی صِحّت بہتر نہ ہو سکی۔|Aap ki behan Fatima Jinnah ne bohat timardari ki lekin sehat behtar na ho saki.|His sister Fatima Jinnah nursed him, but he did not recover.
اُنھیں علاج کی غرض سے زیارت سے کراچی لایا گیا۔|Unhein ilaaj ke liye Ziarat se Karachi laya gaya.|He was brought from Ziarat to Karachi for treatment.
اُن کی وفات ۱۱ ستمبر ۱۹۴۸ء کو ہوئی اور اُنھیں کراچی میں دفن کیا گیا۔|Un ki wafat 11 September 1948 ko hui aur Karachi mein dafan kiya gaya.|He died on 11 September 1948 and was buried in Karachi.
یہیں اُن کا مزار بھی واقع ہے۔|Yahin un ka mazaar bhi waqe hai.|His tomb is there too.`,
'23': `علّامہ اقبال رحمۃ اللہ علیہ ہمارے قَومِی شاعر ہیں۔|Allama Iqbal hamare qaumi shair hain.|Allama Iqbal is our national poet.
اُنھیں شاعرِ مشرق بھی کہا جاتا ہے۔|Unhein Shair-e-Mashriq bhi kaha jata hai.|He is also called the Poet of the East.
اُن کا پورا نام شیخ محمّد اقبال رحمۃ اللہ علیہ تھا۔|Un ka poora naam Sheikh Muhammad Iqbal tha.|His full name was Sheikh Muhammad Iqbal.
وہ ۹ نومبر ۱۸۷۷ء کو سیالکوٹ میں پیدا ہوئے۔|Woh 9 November 1877 ko Sialkot mein paida hue.|He was born in Sialkot on 9 November 1877.
اُنھوں نے اِبتدائی تعلیم سیالکوٹ ہی میں حاصل کی۔|Unhon ne ibtidai taleem Sialkot mein haasil ki.|He got his early education in Sialkot.
اسکاچ مشن ہائی اسکول سیالکوٹ سے میٹرک اور مُرّے کالج سیالکوٹ سے ایف اے کیا۔|Scotch Mission High School se matric aur Murray College se FA kiya.|He did matric at Scotch Mission School and FA at Murray College.
مزید تعلیم حاصل کرنے کے لیے لاہور آ گئے اور گورنمنٹ کالج لاہور سے بی اے اور پھر ایم اے فلسفہ کیا۔|Mazeed taleem ke liye Lahore aa gaye aur Government College se BA aur MA falsafa kiya.|In Lahore he did a BA and an MA in philosophy at Government College.
اِس کے بعد اِنگلستان جا کر بی اے اور وکالت کی ڈگری حاصل کی۔|Is ke baad Inglistan ja kar BA aur wakalat ki degree haasil ki.|Then in England he earned a BA and a law degree.
اُنھوں نے جرمنی سے پی ایچ ڈی کی ڈگری بھی حاصل کی۔|Unhon ne Germany se PhD ki degree bhi haasil ki.|He also earned a PhD from Germany.
اُن دِنوں ہندوستان پر انگریزوں کا قبضہ تھا اور یہاں کے لوگ غُلامی کی زندگی گزار رہے تھے۔|Un dinon Hindustan par angrezon ka qabza tha aur log ghulami ki zindagi guzaar rahe thay.|The British held India and people lived without freedom.
علّامہ اقبال رحمۃ اللہ علیہ چاہتے تھے کہ ہندوستان کے مسلمان اپنے لیے ایک الگ آزاد مُلک حاصل کریں جہاں وہ آزادی سے اپنے دِین کے مطابق زندگی گزار سکیں۔|Iqbal chahte thay ke musalman aik alag azaad mulk haasil karein jahan deen ke mutabiq zindagi guzaar sakein.|He wanted Muslims to have a free country to live by their faith.
مسلمانوں کے لیے الگ آزاد مُلک بنانے کا خیال سب سے پہلے علّامہ اقبال رحمۃ اللہ علیہ ہی نے ظاہر کیا۔|Alag azaad mulk ka khayal sab se pehle Allama Iqbal ne zahir kiya.|He was the first to put forward the idea of a separate country.
اُنھوں نے اپنی شاعری سے مسلمانوں میں آزادی حاصل کرنے اور اپنے لیے ایک الگ آزاد مُلک حاصل کرنے کا جذبہ پیدا کیا۔|Unhon ne apni shairi se musalmanon mein azaadi ka jazba paida kiya.|His poetry stirred in Muslims a passion for freedom.
اِسی لیے اُنھیں شاعرِ مشرق کہا جاتا ہے۔|Isi liye unhein Shair-e-Mashriq kaha jata hai.|That is why he is called the Poet of the East.
اُنھوں نے اُردو اور فارسی زُبانوں میں شاعری کی۔|Unhon ne Urdu aur Farsi zubanon mein shairi ki.|He wrote poetry in Urdu and Persian.
اُنھوں نے بچّوں کے لیے بھی بہت سَبَق آموز اور دل چسپ نَظْمیں لکھیں۔|Unhon ne bachon ke liye sabaq amoz aur dilchasp nazmein likhein.|He wrote instructive, enjoyable poems for children too.
اُن میں ”ایک مکڑا اور مکھی، ہمدردی، ایک گائے اور بکری“ وغیرہ بہت مشہور ہیں۔|Un mein Aik Makra aur Makkhi, Hamdardi, Aik Gaye aur Bakri bohat mashhoor hain.|The Spider and the Fly, Sympathy, and The Cow and the Goat are famous.
بچّوں کے لیے اُن کی ہر نَظْم میں ایک سَبَق اور پیغام موجود ہے۔|Bachon ke liye un ki har nazm mein aik sabaq aur paigham hai.|Each children's poem has a lesson and a message.
علّامہ اقبال رحمۃ اللہ علیہ کا انتقال ۲۱ اپریل ۱۹۳۸ء کو ہوا۔|Allama Iqbal ka inteqal 21 April 1938 ko hua.|He died on 21 April 1938.
اُن کا مزار لاہور میں ہے۔|Un ka mazaar Lahore mein hai.|His tomb is in Lahore.`
};
for (const id in P) WG.DEFAULT_CHAPTER_READINGS[id] = P[id].split('\n').map(l => { const [urdu, translit, meaning] = l.split('|'); return { urdu, translit, meaning }; });
})();

// Audit: missing sentences and chapters
(function () {
const rows = t => t.split('\n').map(l => { const [urdu, translit, meaning] = l.split('|'); return { urdu, translit, meaning }; });
const R = WG.DEFAULT_CHAPTER_READINGS;
// insert after the line that starts with the given words
const add = (id, after, t) => { const i = R[id].findIndex(l => l.urdu.startsWith(after)); if (i >= 0) R[id].splice(i + 1, 0, ...rows(t)); };
add('3', 'یہ سُن', `دوسرے دِن امّی نے ہم سب کو صُبح جلدی اُٹھا دیا تاکہ ہم سب چڑیا گھر جانے کی تیّاری کر سکیں۔|Doosre din ammi ne sab ko subah jaldi utha diya.|Next morning Ammi woke us early to get ready.`);
add('3', 'ابّو نے', `ٹکٹ دکھا کر ہمیں چڑیا گھر کے اندر جانے کی اجازت ملی۔ گرمی بہت تھی مگر بادل چھائے ہوئے تھے اِس لیے ہمیں زیادہ پریشانی نہیں ہوئی۔|Ticket dikha kar andar gaye. Garmi thi magar baadal thay.|We showed tickets and went in. It was hot but cloudy.`);
add('3', 'آج تو', `بعد میں پتہ چلا کہ آج اُسے کھانا ملنے میں دیر ہو گئی تھی، اسی لیے وہ دھاڑ رہا تھا۔|Baad mein pata chala ke us ka khana late tha.|His food was late, so he was roaring.
تھوڑا آگے چلے تو مختلف قسم کے بندروں کے پنجرے تھے۔|Thora aagay bandaron ke pinjray thay.|Further on were monkey cages.`);
add('3', 'دوسرے پنجرے', `آگے چل کر ہمیں چھوٹے بڑے ہر قسم کے گھوڑے دکھائی دیے۔|Aagay har qisam ke ghoray nazar aaye.|Then we saw horses of every size.`);
add('3', 'تھوڑی دُور آگے', `کچھ دُور جا کر ایک چھوٹی سی جھیل نظر آئی جس میں کشتی کی سواری کا بھی اِنتظام تھا۔|Kuch door aik jheel thi jis mein kashti ki sawari thi.|We reached a small lake with boat rides.`);
add('3', 'کشتی کی سواری کے', `اِس پانی میں بگلے اور بطخیں شرارتیں کرتے بہت اچھے لگ رہے تھے۔ میں نے پاپ کارن کے چند دانے اُن کی جانب پھینکے۔|Baglay aur batkhein achhay lag rahe thay. Main ne popcorn phenkay.|Herons and ducks played; I threw them popcorn.`);
add('3', 'شیشے', `مچھلی گھر کے باہر ہر مچھلی کا نام اور اُس کے بارے میں تفصیلات لکھی ہوئی تھیں۔|Bahar har machhli ka naam aur tafseel likhi thi.|Each fish's name and details were written outside.`);
add('3', 'اب ہم', `ہمارے آس پاس طرح طرح کے رنگ برنگے حسین پُھول تھے، جن کے گرد تتلیاں منڈلا رہی تھیں۔|Aas paas rang birange phool aur titliyan theen.|Colourful flowers and butterflies were all around.
ہم نے وہاں اپنے کیمرے سے تصویریں بنوائیں اور چڑیا گھر کی کینٹین سے اپنی پسند کے جُوس اور چپس خریدے۔|Tasweerein banwayin aur juice aur chips kharidey.|We took photos and bought juice and chips.
امّی اور ابّو نے گرم گرم چائے کے ساتھ آلو کے سموسے کھا کر اپنی ہلکی ہلکی بھوک کو مٹایا۔|Ammi abbu ne chaye ke saath samosay khaye.|Ammi and Abbu had tea and samosas.`);
add('3', 'ہمیں واپسی', `میں بھی ہاتھی کی سواری کرنا چاہتا تھا اِس لیے مجھے ہاتھی پر بٹھا دیا گیا۔|Mujhe bhi haathi par bitha diya gaya.|I wanted a ride, so I was seated on an elephant.
آخر میں سب گھر والوں نے چڑیا گھر کی بس میں پورے چڑیا گھر کا چّکر لگایا۔ بس نے ہمیں دروازے پر اُتار دیا اور ہم دروازے سے باہر آ گئے۔|Aakhir mein bus se chakkar lagaya aur bahar aa gaye.|Finally we toured by bus and went out the gate.`);
add('5', 'جیسے', `ذرا سوچیے! کیا کسی دِن دوپہر پہلے اور صُبح اِس کے بعد ہو سکتی ہے؟ بالکل نہیں! ایسا نہیں ہو سکتا۔|Zara sochiye! Kya dopahar pehle aur subah baad mein ho sakti hai? Bilkul nahin!|Could noon ever come before morning? Never!`);
add('13', 'فائر افسر کا', `آئیے! جانتے ہیں کہ وہ کون کون سی جگہیں ہیں جہاں فائر افسر کام کرتے ہیں۔|Aaiye! Jaantay hain ke fire officer kahan kaam karte hain.|Let's find out where fire officers work.`);
R['20'] = rows(`ہماری سب سے بڑی خالہ لاہور میں رہتی ہیں۔|Hamari bari khala Lahore mein rehti hain.|Our eldest aunt lives in Lahore.
وہ ہر سال اپنے بچّوں کے ساتھ گرمیوں کی چُھٹّیاں گزارنے کراچی آتی ہیں۔|Woh har saal garmiyon mein Karachi aati hain.|She visits Karachi every summer with her children.
ہم اُن کے ساتھ خُوب گھومتے پھرتے اور مزے کرتے ہیں۔|Hum un ke saath khoob ghoomte hain.|We have great fun with them.
اِس بار جب خالو، خالہ اور اُن کے بچّے کراچی آئے تو جاتے وَقْت خالہ نے ہمیں سردیوں کی چُھٹّیوں میں لاہور آنے کی دعوت دی۔|Khala ne hamein sardiyon mein Lahore aane ki dawat di.|This time Khala invited us to Lahore for winter.
یہ سُن کر میں اور میری چھوٹی بہن رانیہ بے حد خُوش ہوئے۔|Main aur Raniya bohat khush hue.|Raniya and I were delighted.
ہم دونوں بے چینی سے دسمبر کا اِنتظار کرنے لگے تاکہ ہم ریل کی سیر کر سکیں۔|Hum December ka intezar karne lagay.|We waited eagerly for December and the train.
جیسے ہی یکم دسمبر آئی ہم نے امّی کے ساتھ لاہور جانے کی تیّاریاں شُروع کر دیں۔|Yakum December ko tayyari shuru ki.|On 1 December we began getting ready.
ہم سب نے مِل کر بہت ساری خریداری کی تاکہ ہماری کوئی چیز رہ نہ جائے۔|Hum ne bohat khareedari ki.|We shopped so nothing would be left out.
امّی نے ہمارے گرم کپڑے، موزے، جُوتے، تولیے اور ضَرورت کی تمام چیزیں ساتھ رکھ لیں۔|Ammi ne garm kapray, mozay, jootay aur tauliye rakhay.|Ammi packed warm clothes, socks, shoes and towels.
امّی نے خالہ اور اُن کے بچّوں کے لیے خریدے گئے تحفے بھی رکھ لیے۔|Ammi ne tohfay bhi rakh liye.|She packed the gifts too.
ابّو نے مُجھے اور رانیہ کو دو چھوٹے چھوٹے بستے دیے تاکہ ہم اُس میں اپنی کہانی کی کتابیں، بسکٹ، چپس کے پیکٹ اور پانی کی بوتلیں رکھ لیں۔|Abbu ne do chhote bastay diye.|Abbu gave us small bags for books, snacks and water.
ہم چار بجے اسٹیشن پہنچ گئے تاکہ ساڑھے چار بجے ریل میں سُوار ہو جائیں۔|Hum chaar bajay station pohanch gaye.|We reached the station at four for the 4:30 train.
اسٹیشن پر لوگوں کی اتنی بھیڑ تھی کہ میں تو گھبرا گیا۔|Station par bohat bheer thi.|The crowd made me nervous.
ابّو نے قُلی کی مدد سے ہمارا سامان ریل کے ڈبّے میں رکھوایا اور ہمیں ہماری سیٹ تک پہنچایا۔|Abbu ne quli se saman rakhwaya.|A porter helped load our bags and we found our seats.
کچھ دیر بعد سیٹی بجی اور ریل گاڑی ہلکے ہلکے چلنے لگی۔ کچھ ہی دیر بعد ریل کی رفتار تیز ہو گئی۔|Seeti baji, rail chali aur tez ho gayi.|The whistle blew; the train started and sped up.
رانیہ نے بستے میں سے ایک کہانی کی کتاب نکالی اور پڑھنا شُروع کر دی۔|Raniya kahani ki kitab parhne lagi.|Raniya began reading a storybook.
میں نے کھڑکی سے باہر دیکھتے دیکھتے بسکٹ کا پیکٹ ختم کر لیا۔|Main ne bahar dekhte dekhte biscuit khatam kar liye.|I finished my biscuits looking out the window.
شام کا منظر بڑا پیارا تھا۔ ریل ایک ہی رفتار سے چلی جا رہی تھی۔|Shaam ka manzar pyara tha.|The evening view was lovely as the train rolled on.
بہت سے لوگ باتیں کر رہے تھے۔ کچھ لوگ سو رہے تھے۔|Kuch log baatein kar rahe thay, kuch so rahe thay.|Some people chatted; some slept.
اتنے میں ریل کے ڈبّے میں کھلونے والا آیا۔ امّی نے مُجھے گاڑی دلوائی اور رانیہ کو گڑیا لے کر دی۔|Khilone wala aaya. Mujhe gari aur Raniya ko gurya mili.|A toy seller came: a car for me, a doll for Raniya.
اِس کے بعد ٹافیاں اور جُوس بیچنے والا آیا۔|Phir toffee aur juice wala aaya.|Then came a toffee and juice seller.
ایک اسٹیشن پر ریل گاڑی رُکی تو ”گرم سُوپ پی لو“ کی آوازیں آنے لگیں۔ اب ہمیں بھوک لگنی شُروع ہو گئی تھی۔|Aik station par soup ki aawazein aayin. Bhook lagne lagi.|At a station sellers called "hot soup", and we got hungry.
ہم گھر والوں نے مِل کر پلاؤ کے ساتھ کباب کھائے جو امّی گھر سے بنا کر ساتھ لائی تھیں۔|Hum ne pulao aur kabab khaye.|We ate Ammi's homemade pulao and kebabs.
میں ریل میں بیٹھے بیٹھے نظمیں دُہرا رہا تھا۔ میری نظمیں سُن کر امّی اور ابّو نے مُجھے شاباش دی۔|Main nazmein dohra raha tha. Ammi abbu ne shabash di.|I recited poems and my parents praised me.
ساتھ بیٹھے مسافروں نے بھی میرے لیے تالیاں بجا کر خُوشی کا اِظہار کیا۔|Musafiron ne taaliyan bajayin.|Other passengers clapped for me.
میں خُوشی خُوشی امّی کی گود میں سر رکھ کر لیٹ گیا۔ تھوڑی ہی دیر بعد مُجھے نیند آ گئی۔|Main ammi ki god mein so gaya.|I happily fell asleep in Ammi's lap.
صُبح آنکھ کھلی تو ریل کی کھڑکی سے باہر ہرے بھرے کھیت نظر آ رہے تھے۔|Subah haray bharay khet nazar aaye.|In the morning I saw green fields.
دل چاہ رہا تھا کہ اُتر جاؤں مگر ایسا نہیں کر سکتا تھا۔|Dil chaha utar jaoon magar na utar saka.|I wished to get off but could not.
چُوڑیاں بیچنے والا ہمارے ڈبّے میں آیا تو امّی نے اپنے اور خالہ کے لیے خُوب صُورت چُوڑیاں خریدیں۔|Ammi ne choorian kharidin.|Ammi bought pretty bangles for herself and Khala.
سردی بہت تھی مگر مزہ بھی آ رہا تھا۔|Sardi thi magar maza aa raha tha.|It was cold but fun.
ہم نے ناشتہ کیا اور تقریباً دس بجے ہم لاہور پہنچ گئے۔ اسٹیشن پر خالہ اور خالو ہمارے اِنتظار میں کھڑے تھے۔|Das bajay Lahore pohanche. Khala aur khalu muntazir thay.|We reached Lahore about ten; they were waiting for us.`);
R['24'] = rows(`حامد کے ابّو کو بقرعید کے لیے ایک سفید رنگ کے خُوب صُورت اور صِحّت مند بکرے کی تلاش تھی۔|Hamid ke abbu ko sehatmand bakray ki talash thi.|Hamid's father wanted a healthy white goat for Eid.
دو گھنٹے بکرا منڈی میں گھومنے کے بعد آخر کار اُنھیں اپنی پسند کا بکرا مِل ہی گیا، جِسے خرید کر وہ گھر لے آئے۔|Do ghantay baad pasand ka bakra mila.|After two hours at the market he found one.
اُنھوں نے بکرے کی رسّی حامد کو پکڑاتے ہوئے کہا: ”یہ لو حامد تمھارا بکرا آ گیا ہے۔ اب تم اِس کا بقرعید تک خیال رکھو۔“|Yeh lo tumhara bakra. Eid tak is ka khayal rakho.|"Here is your goat. Look after it until Eid."
بکرے کی رسّی پکڑتے ہی حامد نے اُسے دوڑانا شُروع کر دیا۔|Hamid ne use dorana shuru kar diya.|Hamid at once began making it run.
بکرا گرمی میں دوڑ دوڑ کر تھک گیا تھا اور ایسا لگتا تھا کہ وہ آرام کرنا چاہتا تھا لیکن حامد اِس کو مُسَلسَل دوڑائے جا رہا تھا۔|Bakra thak gaya tha magar Hamid dorata raha.|The tired goat wanted rest, but he kept on.
شام کے وَقْت حامد کے سب دوست اُس کا بکرا دیکھنے آئے۔|Shaam ko dost bakra dekhne aaye.|His friends came to see the goat.
حامد بکرے کو سیڑھیاں چڑھا کر اُوپر لے جا رہا تھا۔ بکرا سیڑھیاں نہیں چڑھنا چاہتا تھا اِس لیے راستے میں بیٹھ گیا۔|Bakra seerhiyan nahin charhna chahta tha, baith gaya.|The goat would not climb the stairs and sat down.
حامد کے دوست عامر نے پوچھا: ”حامد تم نے اِسے کچھ کھلایا پلایا بھی ہے یا نہیں؟“|Aamir ne poocha: isay kuch khilaya hai?|Aamir asked, "Have you fed it?"
حامد فوراً بولا: ”کچھ بھی نہیں کھلایا یہ تو دوپہر سے میرے ساتھ کھیل رہا ہے۔“|Hamid bola: kuch nahin, yeh khel raha hai.|"No, it has been playing with me since noon."
زین نے کہا: ”تم اِس کے ساتھ زبردستی کھیل رہے ہو۔ اِسے بھگائے جا رہے ہو۔“|Zain ne kaha: tum zabardasti kar rahe ho.|Zain said, "You are forcing it to run."
اسد بولا: ”حامد جِس طرح سے تم قُربانی کے جانور کو تنگ کر رہے ہو۔ یہ بالکل غَلَط ہے۔ بے زبان جانور کا خیال رکھنا ہم سب کا فرض ہے۔“|Asad bola: jaanwar ko tang karna ghalat hai.|Asad said it was wrong to trouble the animal.
”یہ جانور تو ہمارے مہمان ہیں عید کے دِن ہم اُنھیں قُربان کریں گے۔ اگر ہم نے اُن کا خیال نہیں رکھا تو اللہ تعالیٰ ہم سے ناراض ہوں گے۔ یاد رکھنا پھر ہمیں کوئی ثواب نہیں مِلے گا۔“ عامر نے بتایا۔|Yeh hamare mehman hain, khayal na rakha to sawab nahin milega.|Aamir said they are our guests; neglect earns no reward.
حامد شرمندہ ہو کر بولا: ”مُجھ سے بہت بڑی غَلَطی ہو گئی ہے۔ مُجھے اِس کے چارے کا بھی خیال رکھنا چاہیے تھا۔ میں جلدی سے اِس کے کھانے کے لیے کچھ لے کر آتا ہوں۔ اب میں اِس کا بہت خیال رکھوں گا۔“|Mujh se ghalati hui, ab khayal rakhoon ga.|Ashamed, Hamid promised to feed and care for it.
اسد نے کہا: ”صرف اِس کا ہی نہیں، بلکہ ہر بے زبان جانور کا خیال رکھنا ہمارا فرض ہے۔ اللہ تعالیٰ کو ظُلم بالکل پسند نہیں ہے۔“|Har jaanwar ka khayal rakhna farz hai.|"We must care for every animal. God dislikes cruelty."
”آپ دوستوں کا بہت شُکریّہ۔ آپ نے مُجھے میری غَلَطی کا اِحساس دلایا۔ اب میں اپنے بکرے کا بہت خیال رکھوں گا۔“|Dosto shukriya, ab khayal rakhoon ga.|"Thank you, friends. I will take good care of it."
یہ کہہ کر حامد نے بکرے کو پیار سے چارا کھلانا شُروع کر دیا۔|Hamid pyaar se chara khilane laga.|Then Hamid lovingly fed the goat.`);
})();

// Action words asked for by the parent
[['4', 'مُسکُرانا', 'muskurana', 'to smile'], ['18', 'اُٹھانا', 'uthana', 'to pick up'], ['3', 'چلنا', 'chalna', 'to walk'], ['4', 'خریدنا', 'khareedna', 'to buy'], ['3', 'دیکھنا', 'dekhna', 'to see']]
  .forEach(([id, t, tr, m], i) => WG.INITIAL_URDU_CURRICULUM.push(makeSeed(id, 90 + i, t, tr, m, 3, '🏃', m)));
