// Full Roman Urdu for built-in reading lines that previously used summaries.
WG.romanReadingRevisions = new Map();
const romanRevisions = [
    ["2",6,"Hazrat Hasan (RA) aur Hazrat Hussain (RA) Aap (SAW) kay nawase thay.","Hazrat Hasan razi Allah Taala anhu aur Hazrat Hussain razi Allah Taala anhu aap ke nawasay thay."],
    ["3",3,"Doosre din ammi ne sab ko subah jaldi utha diya.","Doosray din ammi ne hum sab ko subah jaldi utha diya taake hum sab chiriya ghar jaanay ki tayyari kar sakein."],
    ["3",6,"Ticket dikha kar andar gaye. Garmi thi magar baadal thay.","Ticket dikha kar hamein chiriya ghar ke andar jaanay ki ijazat mili. Garmi bohat thi magar baadal chhaye huay thay, is liye hamein zyada pareshani nahin hui."],
    ["3",9,"Baad mein pata chala ke us ka khana late tha.","Baad mein pata chala ke aaj usay khana milnay mein dair ho gayi thi, isi liye woh dhaar raha tha."],
    ["3",10,"Thora aagay bandaron ke pinjray thay.","Thora aagay chalay to mukhtalif qisam ke bandaron ke pinjray thay."],
    ["3",13,"Aagay har qisam ke ghoray nazar aaye.","Aagay chal kar hamein chhotay baray har qisam ke ghoray dikhai diye."],
    ["3",15,"Kuch door aik jheel thi jis mein kashti ki sawari thi.","Kuch door ja kar aik chhoti si jheel nazar aayi jis mein kashti ki sawari ka bhi intizam tha."],
    ["3",17,"Baglay aur batkhein achhay lag rahe thay. Main ne popcorn phenkay.","Is paani mein baglay aur batkhein shararatein kartay bohat achhay lag rahay thay. Main ne popcorn ke chand daanay un ki janib phenkay."],
    ["3",21,"Bahar har machhli ka naam aur tafseel likhi thi.","Machhli ghar ke bahar har machhli ka naam aur us ke baray mein tafseelat likhi hui theen."],
    ["3",23,"Aas paas rang birange phool aur titliyan theen.","Hamaray aas paas tarah tarah ke rang birangay haseen phool thay, jin ke gird titliyan mandla rahi theen."],
    ["3",24,"Tasweerein banwayin aur juice aur chips kharidey.","Hum ne wahan apnay camera se tasveerein banwayeen aur chiriya ghar ki canteen se apni pasand ke juice aur chips khareeday."],
    ["3",25,"Ammi abbu ne chaye ke saath samosay khaye.","Ammi aur abbu ne garam garam chai ke saath aaloo ke samosay kha kar apni halki halki bhook ko mitaya."],
    ["3",27,"Mujhe bhi haathi par bitha diya gaya.","Main bhi haathi ki sawari karna chahta tha, is liye mujhay haathi par bitha diya gaya."],
    ["3",28,"Aakhir mein bus se chakkar lagaya aur bahar aa gaye.","Aakhir mein sab ghar walon ne chiriya ghar ki bus mein pooray chiriya ghar ka chakkar lagaya. Bus ne hamein darwazay par utaar diya aur hum darwazay se bahar aa gaye."],
    ["5",3,"Zara sochiye! Kya dopahar pehle aur subah baad mein ho sakti hai? Bilkul nahin!","Zara sochiye! Kya kisi din dopahar pehlay aur subah is ke baad ho sakti hai? Bilkul nahin! Aisa nahin ho sakta."],
    ["13",6,"Aaiye! Jaantay hain ke fire officer kahan kaam karte hain.","Aaiye! Jaantay hain ke woh kaun kaun si jaghein hain jahan fire officer kaam kartay hain."],
    ["16",0,"Bani-e-Pakistan Quaid-e-Azam Muhammad Ali Jinnah 25 December 1876 ko Karachi ke ilaqe Kharadar mein paida hue.","Bani-e-Pakistan Quaid-e-Azam Muhammad Ali Jinnah rahmatullah alaih pachchees December atharah sau chhihattar ko Karachi ke ilaqay Kharadar mein paida huay."],
    ["16",6,"Quaid-e-Azam ke walid ka naam Jinnah Poonja tha.","Quaid-e-Azam rahmatullah alaih ke walid ka naam Jinnah Poonja tha."],
    ["16",13,"Quaid-e-Azam achhi tarah jaante thay ke musalman aik alag qaum hain.","Quaid-e-Azam rahmatullah alaih achhi tarah jaantay thay ke Musalman aik alag qaum hain."],
    ["16",16,"Is maqsad ke liye Quaid-e-Azam ne din raat aik kar diye aur Pakistan haasil kar liya.","Is maqsad ko haasil karnay ke liye Quaid-e-Azam rahmatullah alaih ne din raat aik kar diye aur Musalmanon ke liye aik alag mulk Pakistan haasil kar liya."],
    ["16",20,"Pehle Governor General hone ke bawajood aap aaram deh palang istemal nahin karte thay.","Aap Pakistan ke pehlay Governor General honay ke bawajood apnay sonay ke liye kisi aaram deh palang ka istemal nahin kartay thay."],
    ["16",24,"Aap ki behan Fatima Jinnah ne bohat timardari ki lekin sehat behtar na ho saki.","Aap ki behan mohtarma Fatima Jinnah rahmatullah alaih ne aap ki bohat timardari ki lekin aap ki sehat behtar na ho saki."],
    ["20",0,"Hamari bari khala Lahore mein rehti hain.","Hamari sab se bari khala Lahore mein rehti hain."],
    ["20",1,"Woh har saal garmiyon mein Karachi aati hain.","Woh har saal apnay bachon ke saath garmiyon ki chhuttiyan guzarnay Karachi aati hain."],
    ["20",2,"Hum un ke saath khoob ghoomte hain.","Hum un ke saath khoob ghoomtay phirtay aur mazay kartay hain."],
    ["20",3,"Khala ne hamein sardiyon mein Lahore aane ki dawat di.","Is baar jab khalu, khala aur un ke bachay Karachi aaye to jatay waqt khala ne hamein sardiyon ki chhuttiyon mein Lahore aanay ki dawat di."],
    ["20",4,"Main aur Raniya bohat khush hue.","Yeh sun kar main aur meri chhoti behan Raniya behad khush huay."],
    ["20",5,"Hum December ka intezar karne lagay.","Hum donon bechaini se December ka intezar karnay lagay taake hum rail ki sair kar sakein."],
    ["20",6,"Yakum December ko tayyari shuru ki.","Jaisay hi yakum December aayi hum ne ammi ke saath Lahore jaanay ki tayyariyan shuru kar deen."],
    ["20",7,"Hum ne bohat khareedari ki.","Hum sab ne mil kar bohat sari khareedari ki taake hamari koi cheez reh na jaye."],
    ["20",8,"Ammi ne garm kapray, mozay, jootay aur tauliye rakhay.","Ammi ne hamaray garam kapray, mozay, jootay, tauliye aur zaroorat ki tamaam cheezein saath rakh leen."],
    ["20",9,"Ammi ne tohfay bhi rakh liye.","Ammi ne khala aur un ke bachon ke liye khareeday gaye tohfay bhi rakh liye."],
    ["20",10,"Abbu ne do chhote bastay diye.","Abbu ne mujhay aur Raniya ko do chhotay chhotay bastay diye taake hum us mein apni kahani ki kitabein, biscuit, chips ke packet aur paani ki bottlein rakh lein."],
    ["20",11,"Hum chaar bajay station pohanch gaye.","Hum chaar bajay station pohanch gaye taake saarhay chaar bajay rail mein sawar ho jayein."],
    ["20",12,"Station par bohat bheer thi.","Station par logon ki itni bheer thi ke main to ghabra gaya."],
    ["20",13,"Abbu ne quli se saman rakhwaya.","Abbu ne quli ki madad se hamara samaan rail ke dabbay mein rakhwaya aur hamein hamari seat tak pohanchaya."],
    ["20",14,"Seeti baji, rail chali aur tez ho gayi.","Kuch dair baad seeti baji aur rail gaari halkay halkay chalnay lagi. Kuch hi dair baad rail ki raftaar tez ho gayi."],
    ["20",15,"Raniya kahani ki kitab parhne lagi.","Raniya ne bastay mein se aik kahani ki kitab nikali aur parhna shuru kar di."],
    ["20",16,"Main ne bahar dekhte dekhte biscuit khatam kar liye.","Main ne khirki se bahar dekhtay dekhtay biscuit ka packet khatam kar liya."],
    ["20",17,"Shaam ka manzar pyara tha.","Shaam ka manzar bara pyara tha. Rail aik hi raftaar se chali ja rahi thi."],
    ["20",19,"Khilone wala aaya. Mujhe gari aur Raniya ko gurya mili.","Itnay mein rail ke dabbay mein khilonay wala aaya. Ammi ne mujhay gaari dilwai aur Raniya ko guriya le kar di."],
    ["20",20,"Phir toffee aur juice wala aaya.","Is ke baad toffiyan aur juice bechnay wala aaya."],
    ["20",21,"Aik station par soup ki aawazein aayin. Bhook lagne lagi.","Aik station par rail gaari ruki to “garam soup pi lo” ki awazein aanay lageen. Ab hamein bhook lagni shuru ho gayi thi."],
    ["20",22,"Hum ne pulao aur kabab khaye.","Hum ghar walon ne mil kar pulao ke saath kabab khaye jo ammi ghar se bana kar saath layi theen."],
    ["20",23,"Main nazmein dohra raha tha. Ammi abbu ne shabash di.","Main rail mein baithay baithay nazmein dohra raha tha. Meri nazmein sun kar ammi aur abbu ne mujhay shabash di."],
    ["20",24,"Musafiron ne taaliyan bajayin.","Saath baithay musafiron ne bhi meray liye taaliyan baja kar khushi ka izhar kiya."],
    ["20",25,"Main ammi ki god mein so gaya.","Main khushi khushi ammi ki god mein sar rakh kar lait gaya. Thori hi dair baad mujhay neend aa gayi."],
    ["20",26,"Subah haray bharay khet nazar aaye.","Subah aankh khuli to rail ki khirki se bahar haray bharay khet nazar aa rahay thay."],
    ["20",27,"Dil chaha utar jaoon magar na utar saka.","Dil chah raha tha ke utar jaoon magar aisa nahin kar sakta tha."],
    ["20",28,"Ammi ne choorian kharidin.","Chooriyan bechnay wala hamaray dabbay mein aaya to ammi ne apnay aur khala ke liye khoobsurat chooriyan khareedeen."],
    ["20",29,"Sardi thi magar maza aa raha tha.","Sardi bohat thi magar maza bhi aa raha tha."],
    ["20",30,"Das bajay Lahore pohanche. Khala aur khalu muntazir thay.","Hum ne nashta kiya aur taqreeban das bajay hum Lahore pohanch gaye. Station par khala aur khalu hamaray intezar mein kharay thay."],
    ["23",0,"Allama Iqbal hamare qaumi shair hain.","Allama Iqbal rahmatullah alaih hamaray qaumi shair hain."],
    ["23",1,"Unhein Shair-e-Mashriq bhi kaha jata hai.","Unhein shair-e-mashriq bhi kaha jata hai."],
    ["23",2,"Un ka poora naam Sheikh Muhammad Iqbal tha.","Un ka poora naam Sheikh Muhammad Iqbal rahmatullah alaih tha."],
    ["23",3,"Woh 9 November 1877 ko Sialkot mein paida hue.","Woh nau November atharah sau satahattar ko Sialkot mein paida huay."],
    ["23",4,"Unhon ne ibtidai taleem Sialkot mein haasil ki.","Unhon ne ibtidai taleem Sialkot hi mein haasil ki."],
    ["23",5,"Scotch Mission High School se matric aur Murray College se FA kiya.","Scotch Mission High School Sialkot se matric aur Murray College Sialkot se F.A. kiya."],
    ["23",6,"Mazeed taleem ke liye Lahore aa gaye aur Government College se BA aur MA falsafa kiya.","Mazeed taleem haasil karnay ke liye Lahore aa gaye aur Government College Lahore se B.A. aur phir M.A. falsafa kiya."],
    ["23",7,"Is ke baad Inglistan ja kar BA aur wakalat ki degree haasil ki.","Is ke baad Inglistan ja kar B.A. aur wakalat ki degree haasil ki."],
    ["23",8,"Unhon ne Germany se PhD ki degree bhi haasil ki.","Unhon ne Germany se Ph.D. ki degree bhi haasil ki."],
    ["23",9,"Un dinon Hindustan par angrezon ka qabza tha aur log ghulami ki zindagi guzaar rahe thay.","Un dinon Hindustan par Angrezon ka qabza tha aur yahan ke log ghulami ki zindagi guzaar rahay thay."],
    ["23",10,"Iqbal chahte thay ke musalman aik alag azaad mulk haasil karein jahan deen ke mutabiq zindagi guzaar sakein.","Allama Iqbal rahmatullah alaih chahtay thay ke Hindustan ke Musalman apnay liye aik alag azaad mulk haasil karein jahan woh azaadi se apnay deen ke mutabiq zindagi guzaar sakein."],
    ["23",11,"Alag azaad mulk ka khayal sab se pehle Allama Iqbal ne zahir kiya.","Musalmanon ke liye alag azaad mulk bananay ka khayal sab se pehlay Allama Iqbal rahmatullah alaih hi ne zahir kiya."],
    ["23",12,"Unhon ne apni shairi se musalmanon mein azaadi ka jazba paida kiya.","Unhon ne apni shairi se Musalmanon mein azaadi haasil karnay aur apnay liye aik alag azaad mulk haasil karnay ka jazba paida kiya."],
    ["23",13,"Isi liye unhein Shair-e-Mashriq kaha jata hai.","Isi liye unhein shair-e-mashriq kaha jata hai."],
    ["23",14,"Unhon ne Urdu aur Farsi zubanon mein shairi ki.","Unhon ne Urdu aur Farsi zubanon mein shairi ki."],
    ["23",15,"Unhon ne bachon ke liye sabaq amoz aur dilchasp nazmein likhein.","Unhon ne bachon ke liye bhi bohat sabaq aamoz aur dilchasp nazmein likheen."],
    ["23",16,"Un mein Aik Makra aur Makkhi, Hamdardi, Aik Gaye aur Bakri bohat mashhoor hain.","Un mein “aik makra aur makkhi, Hamdardi, aik gaye aur bakri” waghaira bohat mashhoor hain."],
    ["23",17,"Bachon ke liye un ki har nazm mein aik sabaq aur paigham hai.","Bachon ke liye un ki har nazm mein aik sabaq aur paigham maujood hai."],
    ["23",18,"Allama Iqbal ka inteqal 21 April 1938 ko hua.","Allama Iqbal rahmatullah alaih ka inteqal ikkees April unees sau artees ko hua."],
    ["23",19,"Un ka mazaar Lahore mein hai.","Un ka mazaar Lahore mein hai."],
    ["24",0,"Hamid ke abbu ko sehatmand bakray ki talash thi.","Hamid ke abbu ko Bakra Eid ke liye aik safed rang ke khoobsurat aur sehat mand bakray ki talash thi."],
    ["24",1,"Do ghantay baad pasand ka bakra mila.","Do ghantay bakra mandi mein ghoomnay ke baad aakhir kar unhein apni pasand ka bakra mil hi gaya, jisay khareed kar woh ghar le aaye."],
    ["24",2,"Yeh lo tumhara bakra. Eid tak is ka khayal rakho.","Unhon ne bakray ki rassi Hamid ko pakratay huay kaha: “Yeh lo Hamid tumhara bakra aa gaya hai. Ab tum is ka Bakra Eid tak khayal rakho.”"],
    ["24",3,"Hamid ne use dorana shuru kar diya.","Bakray ki rassi pakartay hi Hamid ne usay daurana shuru kar diya."],
    ["24",4,"Bakra thak gaya tha magar Hamid dorata raha.","Bakra garmi mein daur daur kar thak gaya tha aur aisa lagta tha ke woh aaram karna chahta tha lekin Hamid is ko musalsal dauraye ja raha tha."],
    ["24",5,"Shaam ko dost bakra dekhne aaye.","Shaam ke waqt Hamid ke sab dost us ka bakra dekhnay aaye."],
    ["24",6,"Bakra seerhiyan nahin charhna chahta tha, baith gaya.","Hamid bakray ko seerhiyan charha kar oopar le ja raha tha. Bakra seerhiyan charhna nahin chahta tha is liye rastay mein baith gaya."],
    ["24",7,"Aamir ne poocha: isay kuch khilaya hai?","Hamid ke dost Aamir ne poochha: “Hamid tum ne isay kuch khilaya pilaya bhi hai ya nahin?”"],
    ["24",8,"Hamid bola: kuch nahin, yeh khel raha hai.","Hamid foran bola: “Kuch bhi nahin khilaya, yeh to dopahar se meray saath khel raha hai.”"],
    ["24",9,"Zain ne kaha: tum zabardasti kar rahe ho.","Zain ne kaha: “Tum is ke saath zabardasti khel rahay ho. Isay bhagaye ja rahay ho.”"],
    ["24",10,"Asad bola: jaanwar ko tang karna ghalat hai.","Asad bola: “Hamid jis tarah se tum qurbani ke jaanwar ko tang kar rahay ho. Yeh bilkul ghalat hai. Be-zuban jaanwar ka khayal rakhna hum sab ka farz hai.”"],
    ["24",11,"Yeh hamare mehman hain, khayal na rakha to sawab nahin milega.","“Yeh jaanwar to hamaray mehman hain, Eid ke din hum unhein qurbaan karein ge. Agar hum ne un ka khayal nahin rakha to Allah Taala hum se naraz hon ge. Yaad rakhna phir hamein koi sawaab nahin milay ga.” Aamir ne bataya."],
    ["24",12,"Mujh se ghalati hui, ab khayal rakhoon ga.","Hamid sharminda ho kar bola: “Mujh se bohat bari ghalati ho gayi hai. Mujhay is ke charay ka bhi khayal rakhna chahiye tha. Main jaldi se is ke khanay ke liye kuch le kar aata hoon. Ab main is ka bohat khayal rakhoon ga.”"],
    ["24",13,"Har jaanwar ka khayal rakhna farz hai.","Asad ne kaha: “Sirf is ka hi nahin, balkay har be-zuban jaanwar ka khayal rakhna hamara farz hai. Allah Taala ko zulm bilkul pasand nahin hai.”"],
    ["24",14,"Dosto shukriya, ab khayal rakhoon ga.","“Aap doston ka bohat shukriya. Aap ne mujhay meri ghalati ka ehsas dilaya. Ab main apnay bakray ka bohat khayal rakhoon ga.”"],
    ["24",15,"Hamid pyaar se chara khilane laga.","Yeh keh kar Hamid ne bakray ko pyaar se chara khilana shuru kar diya."],
    ["16",21,"Jab aap se kaha gaya ke aap itna chhota palang kyun istemal karte hain?","Jab aap se kaha gaya ke aap apnay liye itnay chhotay palang ka istemal kyun kartay hain?"],
    ["16",22,"To Quaid ne jawab diya: agar main aaram deh bistar par sota raha to mulk ke liye kaam kaise karoon ga.","To hamaray Quaid ne jawab diya: “Agar main aaram deh bistar par sota raha to mulk ki behtari ke liye kaam kaisay karoon ga?”"],
    ["16",25,"Unhein ilaaj ke liye Ziarat se Karachi laya gaya.","Unhein ilaaj ki gharz se Ziarat se Karachi laya gaya."],
    ["16",26,"Un ki wafat 11 September 1948 ko hui aur Karachi mein dafan kiya gaya.","Un ki wafat gyarah September unees sau artalees ko hui aur unhein Karachi mein dafan kiya gaya."],
    ["20",18,"Kuch log baatein kar rahe thay, kuch so rahe thay.","Bohat se log baatein kar rahay thay. Kuch log so rahay thay."],
    ["21",6,"Raqbay ke lihaaz se sab se bara sooba Balochistan aur aabadi ke lihaaz se Punjab hai.","Raqbay ke lihaz se sab se bara sooba Balochistan aur aabadi ke lihaz se sab se bara sooba Punjab hai."],
    ["21",8,"Pakistan ka darul-hukoomat Islamabad hai.","Pakistan ka dar-ul-hukumat Islamabad hai."],
    ["21",12,"Pakistan ka sab se bara shehar Karachi hai jo Sindh ka darul-hukoomat hai aur roshniyon ka shehar kehlata hai.","Pakistan ka sab se bara shehar Karachi hai jo sooba Sindh ka dar-ul-hukumat hai aur roshniyon ke shehar ke naam se bhi mashhoor hai."],
    ["2",0,"Hazrat Muhammad Rasoolullah bohot narm mizaaj thay.","Hazrat Muhammad Rasool Allah bohat narm mizaj thay."]
];

for (const [id, index, previous, translit] of romanRevisions) {
    const line = WG.DEFAULT_CHAPTER_READINGS[id][index];
    line.translit = translit;
    WG.romanReadingRevisions.set(line.urdu.normalize('NFC'), { previous, translit });
}

// Use the current chapter editions in the reading editor.
const currentLines = Object.values(WG.DEFAULT_CHAPTER_READINGS).flat().map(line => ({
    ...line, norm: WG.normalizeUrduForMatch(line.urdu)
}));
const suppliedPoemLines = [
    ['بستی بستی تیرا چرچا نگر نگر ہے میت رے', 'Basti basti tera charcha, nagar nagar hai meet re.'],
    ['بستی بستی تیرا چرچا', 'Basti basti tera charcha.'],
    ['نگر نگر ہے میت رے', 'Nagar nagar hai meet re.']
];
for (const [urdu, translit] of suppliedPoemLines) {
    for (const [source, replacement] of [['میّت','میت'], ['مِیت','میت']]) {
        if (!urdu.includes(replacement)) continue;
        WG.romanReadingRevisions.set(urdu.replace(replacement, source).normalize('NFC'), { translit });
    }
    WG.romanReadingRevisions.set(urdu.normalize('NFC'), { translit });
    currentLines.push({ urdu, translit, meaning: '', norm: WG.normalizeUrduForMatch(urdu) });
}
WG.VERSE_BANK.unshift(...currentLines);

WG.refreshSavedRomanReadings = function (chapterReadings) {
    for (const lines of Object.values(chapterReadings)) {
        if (!Array.isArray(lines)) continue;
        for (const line of lines) {
            const revision = WG.romanReadingRevisions.get(line?.urdu?.normalize('NFC'));
            if (revision && (!line.translit?.trim() || line.translit === revision.previous
                || (suppliedPoemLines.some(([, roman]) => roman === revision.translit) && /\b(?:mayat|mayyat|maiyat|maiyyat)\b/i.test(line.translit)))) {
                line.translit = revision.translit;
            }
        }
    }
};
