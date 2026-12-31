// Další otázky sady Svět kolem nás. Každá šestice řádků jde po hodnotách 500, 1000, 2000, 3000, 4000, 5000.
// Čím víc šestic, tím méně se otázky opakují. Číslo je pořadí tématu v otazky-svet.js, 'f' je finále.
const PRIDEJ=(tema,a,k)=>{const o=tema=='f'?FINALE_SVET:SVET[tema],r=s=>R(s.replace(/\n\s*\n/g,'\n'));o.a.push(...r(a));o.k.push(...r(k))};

PRIDEJ(0,`
Které město je hlavním městem Kanady?|Ottawa|Toronto|Vancouver|Leží na hranici anglicky a francouzsky mluvící části země.
Která země má nejvíc obyvatel na světě?|Indie|Spojené státy|Indonésie|V roce 2023 předstihla Čínu.
Které město je hlavním městem Brazílie?|Brasília|Rio de Janeiro|São Paulo|Postavili ji na zelené louce a hlavním městem je od roku 1960.
Které město je hlavním městem Turecka?|Ankara|Istanbul|Izmir|Hlavním městem se stala v roce 1923.
Které město je hlavním městem Maroka?|Rabat|Casablanca|Marrákeš|Casablanca je největší, ale král a vláda sídlí v Rabatu.
Které město je hlavním městem Bhútánu?|Thimbú|Káthmándú|Dháka|Dopravu tam místo semaforů řídí policisté.

Které město je hlavním městem Portugalska?|Lisabon|Porto|Madrid|Leží při ústí řeky Tejo do Atlantiku.
Ve kterém státě leží Dubaj?|Ve Spojených arabských emirátech|V Kataru|V Saúdské Arábii|Stojí tam Burdž Chalífa, vysoká 828 metrů.
S kolika státy sousedí Česko?|Se čtyřmi|Se třemi|S pěti|S Německem, Polskem, Slovenskem a Rakouskem.
Které město je hlavním městem Nového Zélandu?|Wellington|Auckland|Christchurch|Auckland je největší, ale vláda sídlí ve Wellingtonu.
Který stát se dříve jmenoval Cejlon?|Srí Lanka|Myanmar|Bangladéš|Přejmenoval se v roce 1972. Cejlonskému čaji název zůstal.
Které město je hlavním městem Burkiny Faso?|Ouagadougou|Bamako|Niamey|Bamako patří Mali a Niamey Nigeru.

Ve kterém státě leží město Krakov?|V Polsku|Na Slovensku|Na Ukrajině|Do konce 16. století tam sídlili polští králové.
Kterému městu se přezdívá Velké jablko?|New Yorku|Chicagu|Los Angeles|Název zpopularizovali novináři už ve 20. letech 20. století.
Které město je hlavním městem Švýcarska?|Bern|Curych|Ženeva|Oficiálně se mu říká spolkové město.
Který stát leží celý uvnitř Jihoafrické republiky?|Lesotho|Botswana|Namibie|Je to hornatá země, celá leží výš než 1 000 metrů nad mořem.
Které město je hlavním městem Mongolska?|Ulánbátar|Biškek|Dušanbe|Patří k nejchladnějším hlavním městům světa.
Který ostrovní stát má hlavní město Port Louis?|Mauricius|Seychely|Maledivy|Leží v Indickém oceánu a kdysi tam žil pták dodo.
`,`
Jak se jmenuje hlavní město Česka?|Praha|Brno|Ostrava|Protéká jím Vltava a stojí tam Karlův most.
Ve které zemi stojí hodinová věž Big Ben?|V Anglii|Ve Španělsku|V Norsku|Stojí v Londýně. Big Ben je vlastně jméno zvonu uvnitř.
Jaký tvar má Itálie na mapě?|Boty|Hrušky|Hvězdy|Vypadá, jako by kopala do ostrova Sicílie.
Jak se jmenuje hlavní město Německa?|Berlín|Mnichov|Hamburk|Žije tam přes tři a půl milionu lidí.
Ve které zemi leží město Tokio?|V Japonsku|V Číně|V Koreji|V Tokiu a okolí žije víc lidí než v celém Česku třikrát dohromady.
Který stát se rozkládá na celém jednom světadílu?|Austrálie|Egypt|Kanada|Patří k ní i velký ostrov Tasmánie.

Jak se jmenuje hlavní město Slovenska?|Bratislava|Košice|Žilina|Z hradu tam uvidíš až do Rakouska.
Jaké barvy má česká vlajka?|Bílou, červenou a modrou|Zelenou a žlutou|Černou a bílou|Modrý klín je na vlajce vlevo.
Které město je hlavním městem Francie?|Paříž|Nice|Lyon|Teče tudy řeka Seina.
Ve které zemi najdeš Čínskou zeď?|V Číně|V Japonsku|V Indii|Všechny její úseky dohromady měří přes 20 tisíc kilometrů.
Které město je hlavním městem Španělska?|Madrid|Barcelona|Sevilla|Leží skoro přesně uprostřed země.
Které město má místo ulic hodně kanálů a jezdí se v něm na gondolách?|Benátky|Řím|Vídeň|Stojí na více než stovce malých ostrovů.

Na kterém světadílu leží Česko?|V Evropě|V Africe|V Asii|Leží skoro uprostřed Evropy.
Jak se jmenuje hlavní město Rakouska?|Vídeň|Salcburk|Graz|Je tam nejstarší zoo na světě, v Schönbrunnu.
Která země má na vlajce velký červený kruh na bílém poli?|Japonsko|Dánsko|Turecko|Znamená vycházející slunce.
Ve které zemi leží město Atény?|V Řecku|V Itálii|V Chorvatsku|Nad městem stojí starověký chrám Parthenon.
Ve které zemi žije nejvíc klokanů?|V Austrálii|V Jižní Africe|V Mexiku|Klokanů je tam víc než lidí.
Které město je hlavním městem Polska?|Varšava|Krakov|Gdaňsk|Leží na řece Visle.
`);

PRIDEJ(1,`
Která řeka protéká Paříží?|Seina|Loira|Rýn|Vlévá se do průlivu La Manche.
Které pohoří odděluje Francii od Španělska?|Pyreneje|Alpy|Apeniny|Uprostřed hor leží malá Andorra.
Která hora je nejvyšší v Alpách?|Mont Blanc|Matterhorn|Grossglockner|Měří asi 4 806 metrů. Jméno znamená Bílá hora.
Který průliv odděluje Evropu od Afriky?|Gibraltarský|Beringův|Bospor|V nejužším místě měří jen 14 kilometrů.
Která poušť v Chile patří k nejsušším místům světa?|Atacama|Gobi|Kalahari|Na některých místech tam skoro nikdy neprší.
Do kterého moře se vlévá Volha?|Do Kaspického|Do Černého|Do Azovského|Je to nejdelší řeka Evropy.

Které moře leží mezi Itálií a Chorvatskem?|Jaderské|Egejské|Černé|Češi tam často jezdí na dovolenou.
Které pohoří je nejvyšší na světě?|Himálaj|Andy|Skalnaté hory|Leží v něm většina hor vyšších než 8 000 metrů.
Která řeka protéká Grand Canyonem?|Colorado|Mississippi|Rio Grande|Kaňon je místy hluboký přes 1 800 metrů.
Jak se jmenuje nejdelší pevninské pohoří světa?|Andy|Ural|Himálaj|Táhnou se asi 7 000 kilometrů podél západu Jižní Ameriky.
Která hora je druhá nejvyšší na světě?|K2|Lhoce|Makalu|Měří 8 611 metrů a leze se na ni mnohem hůř než na Everest.
Které jezero leží na hranici Peru a Bolívie?|Titicaca|Viktoriino|Maracaibo|Leží 3 800 metrů nad mořem a plují po něm rákosové čluny.

Do kterého moře se vlévá Labe?|Do Severního|Do Baltského|Do Černého|Teče přes Drážďany a Hamburk.
Které moře je tak slané, že se v něm člověk nepotopí?|Mrtvé|Rudé|Bílé|Je to vlastně jezero mezi Izraelem a Jordánskem.
Na kterém ostrově je sopka Etna?|Na Sicílii|Na Krétě|Na Sardinii|Patří k nejčinnějším sopkám světa.
Které jezero je největší v Africe?|Viktoriino|Tanganika|Malawi|Leží mezi Ugandou, Keňou a Tanzanií.
Který průliv dělí Rusko a Aljašku?|Beringův|Magalhãesův|Hudsonův|V nejužším místě měří asi 85 kilometrů.
Jak se jmenuje nejvyšší hora Antarktidy?|Mount Vinson|Mount Erebus|Mount Cook|Měří 4 892 metrů. Erebus je tamní činná sopka.
`,`
Jak se jmenuje nejvyšší hora Česka?|Sněžka|Říp|Praděd|Na vrcholu stojí pošta a kaple.
Co teče v řece?|Voda|Písek|Olej|Řeka teče vždycky z kopce dolů, až do moře nebo do jezera.
Jak se jmenuje řeka, která teče Prahou?|Vltava|Morava|Odra|Je to nejdelší česká řeka.
Kde začíná řeka?|U pramene|U mostu|U moře|Místu, kde řeka končí, se říká ústí.
Co je oáza?|Místo s vodou v poušti|Loď v moři|Hora ze sněhu|Rostou tam palmy a zastavují se tam karavany.
Který oceán leží mezi Evropou a Amerikou?|Atlantský|Tichý|Indický|Letadlo ho přeletí asi za osm hodin.

Kde najdeš nejvíc písku?|Na poušti|Na louce|Na ledovci|Kopcům z písku se říká duny.
Co je v zimě na vrcholcích vysokých hor?|Sníh|Banány|Mořské vlny|Na nejvyšších horách leží sníh i v létě.
Jak se říká hoře, která chrlí lávu?|Sopka|Kaňon|Jeskyně|Na světě je jich činných víc než tisíc.
Co je to jezero?|Voda obklopená pevninou|Moře plné ryb|Díra v ledu|Největší české ledovcové jezero je Černé jezero na Šumavě.
Co visí ze stropu v krápníkové jeskyni?|Stalaktity|Stalagmity|Rampouchy z ledu|Stalagmity rostou naopak ze země nahoru.
Která řeka teče Egyptem?|Nil|Amazonka|Volha|Bez ní by byl skoro celý Egypt poušť.

Čím se dá přejít řeka suchou nohou?|Po mostě|Po duze|Po mraku|Nejdelší mosty na světě měří přes sto kilometrů.
Jak se říká velkému kusu ledu, který plave v moři?|Ledová kra|Sněhová vločka|Koral|Velké ledové hory schovávají většinu ledu pod vodou.
Co je pláž?|Písek nebo kamínky u vody|Vrchol hory|Hustý les|Mořský písek vzniká hlavně z rozdrcených skal a mušlí.
Co dělá voda ve vodopádu?|Padá dolů ze skály|Teče do kopce|Stojí na místě|Známé jsou Niagarské vodopády mezi Kanadou a USA.
Jak se jmenuje velké pohoří, kde se lyžuje v Rakousku a Švýcarsku?|Alpy|Himálaj|Andy|Leží v osmi zemích Evropy.
Jak se jmenuje největší korálový útes na světě?|Velký bariérový útes|Karibský útes|Rudý útes|Leží u Austrálie a měří přes 2 000 kilometrů.
`);

PRIDEJ(2,`
Který pták je největší na světě?|Pštros|Emu|Kondor|Nelétá, ale běhá rychlostí až 70 kilometrů za hodinu.
Jak se jmenuje samice koně?|Klisna|Kráva|Koza|Samec je hřebec a mládě hříbě.
Čím se živí koala?|Listím blahovičníku|Bambusem|Hmyzem|Listí má málo živin, a proto koala prospí až dvacet hodin denně.
Které zvíře má otisky prstů skoro k nerozeznání od lidských?|Koala|Mýval|Vydra|Pod mikroskopem by se spletl i odborník.
Kterému hmyzu slouží k dorozumívání takzvaný tanec?|Včelám|Mravencům|Vážkám|Tancem ukazují ostatním, kde jsou květy.
Který savec má nejdelší dobu březosti, asi 22 měsíců?|Slon|Velryba|Nosorožec|Novorozené slůně váží asi sto kilogramů.

Které zvíře má na hřbetě jeden nebo dva hrby?|Velbloud|Lama|Zebra|V hrbech není voda, ale tuk.
Do které skupiny živočichů patří delfín?|Mezi savce|Mezi ryby|Mezi obojživelníky|Dýchá plícemi a mláďata krmí mlékem.
Který strom má na podzim žaludy?|Dub|Buk|Javor|Buk má bukvice a javor vrtulky.
Jaké barvy je kůže ledního medvěda pod srstí?|Černá|Bílá|Růžová|Chlupy jsou ve skutečnosti průhledné a duté.
Který had je považovaný za nejtěžšího na světě?|Anakonda velká|Kobra královská|Chřestýš|Nejdelší bývá krajta mřížkovaná.
Jak se odborně jmenuje strach z pavouků?|Arachnofobie|Klaustrofobie|Akrofobie|Klaustrofobie je strach z uzavřených prostor, akrofobie z výšek.

Které zvíře je největší šelmou na souši?|Lední medvěd|Lev|Vlk|Samec může vážit přes půl tuny.
Co nejvíc dráždí býka při koridě?|Pohyb pláště|Červená barva|Zvuk trubky|Červenou barvu býk vůbec nerozlišuje.
Co vyrábějí rostliny při fotosyntéze a my to dýcháme?|Kyslík|Dusík|Oxid uhličitý|Potřebují k tomu světlo, vodu a oxid uhličitý.
Který pták umí jako jediný létat i pozpátku?|Kolibřík|Vlaštovka|Papoušek|Mávne křídly i osmdesátkrát za sekundu.
Který živočich dokáže zregenerovat ztracené končetiny a zůstává celý život larvou?|Axolotl|Chameleon|Želva|Pochází z jezer u hlavního města Mexika.
Jak se jmenuje rostlina s obrovským květem, který páchne po shnilém mase?|Raflézie|Orchidej|Lotos|Květ může měřit skoro metr a láká mouchy.
`,`
Jaký zvuk dělá kráva?|Bú|Haf|Kvák|Jedna kráva dá denně i přes dvacet litrů mléka.
Které zvíře má chobot?|Slon|Hroch|Lev|V chobotu je asi 40 tisíc svalových snopců.
Jaké zvíře má černé a bílé pruhy?|Zebra|Kůň|Tygr|Každá zebra má pruhy jiné, jako my otisky prstů.
Co vyroste z housenky?|Motýl|Ptáček|Žába|Nejdřív se zakuklí a v kukle se promění.
Jak se jmenuje mládě psa?|Štěně|Kotě|Hříbě|Štěňata se rodí slepá a oči otevřou asi za dva týdny.
Který pták umí otočit hlavu skoro celou dozadu?|Sova|Kachna|Vrabec|Nemůže totiž hýbat očima.

Co má na zádech šnek?|Ulitu|Batoh|Křídla|Ulita roste celý život spolu se šnekem.
Které zvíře skáče a má dlouhé uši?|Zajíc|Krtek|Ježek|Slyší jimi i velmi tiché zvuky.
Kde bydlí včely?|V úlu|V noře|V hnízdě z větví|V jednom úlu jich může být i padesát tisíc.
Co dělá ježek v zimě?|Spí|Staví sněhuláka|Odletí na jih|Zimnímu spánku se říká hibernace.
Co vyroste ze žaludu?|Dub|Smrk|Růže|Dub může růst i několik set let.
Které zvíře staví na řece hráze?|Bobr|Vydra|Kachna|Kácí stromy vlastními zuby.

Které zvíře říká mňau?|Kočka|Prase|Ovce|Kočka prospí většinu dne.
Jakou barvu má tráva?|Zelenou|Modrou|Fialovou|Dělá to barvivo, kterému se říká chlorofyl.
Které zvíře si nosí domeček a je velmi pomalé, ale není to šnek?|Želva|Myš|Žába|Některé želvy se dožijí i více než sta let.
Co se vylíhne z vajíčka žáby?|Pulec|Kuře|Malá žába s nohama|Nohy mu narostou až později a ocásek zmizí.
Který jehličnatý strom u nás na zimu opadá?|Modřín|Smrk|Borovice|Jehličí mu na podzim krásně zežloutne.
Který živočich mění barvu kůže?|Chameleon|Krokodýl|Hroch|Barvou ukazuje hlavně svou náladu.
`);

PRIDEJ(3,`
Ve kterém roce začala první světová válka?|1914|1905|1939|Spustil ji atentát na následníka trůnu Františka Ferdinanda.
Kdo byl prvním prezidentem Spojených států?|George Washington|Abraham Lincoln|Thomas Jefferson|Úřadu se ujal v roce 1789.
Jak se jmenovala loď, která se v roce 1912 potopila po srážce s ledovcem?|Titanic|Lusitania|Bismarck|Zahynulo přes 1 500 lidí. Lusitanii potopila ponorka.
Který císař prohrál v roce 1815 bitvu u Waterloo?|Napoleon Bonaparte|František Josef I.|Vilém II.|Poté ho poslali na ostrov Svatá Helena.
Která válka skončila v roce 1648 vestfálským mírem?|Třicetiletá|Stoletá|Sedmiletá|Začala pražskou defenestrací v roce 1618.
Jak se jmenovalo hlavní město říše Aztéků?|Tenochtitlán|Cuzco|Tikal|Na jeho místě dnes leží Mexiko, hlavní město stejnojmenné země.

Kdo byl vůdcem nacistického Německa?|Adolf Hitler|Benito Mussolini|Otto von Bismarck|K moci se dostal v roce 1933.
Který vůdce indického hnutí za nezávislost prosazoval nenásilí?|Mahátma Gándhí|Džaváharlál Néhrú|Dalajlama|Indie získala nezávislost v roce 1947.
Na které japonské město dopadla první atomová bomba použitá ve válce?|Na Hirošimu|Na Nagasaki|Na Kjóto|Stalo se to 6. srpna 1945, o tři dny později následovalo Nagasaki.
Která událost začala 14. července 1789 útokem na Bastilu?|Velká francouzská revoluce|Napoleonské války|Pařížská komuna|Francie ten den dodnes slaví jako státní svátek.
Která nemoc zabila ve 14. století asi třetinu Evropanů?|Mor|Cholera|Spalničky|Říkalo se jí černá smrt.
Kdo velel kartaginskému vojsku, které přešlo Alpy se slony?|Hannibal|Spartakus|Alexandr Veliký|Bylo to v roce 218 před naším letopočtem.

Mezi kterými dvěma velmocemi probíhala studená válka?|Mezi USA a Sovětským svazem|Mezi Čínou a Japonskem|Mezi Británií a Francií|Přímo mezi sebou nikdy nebojovaly.
Který král měl šest manželek?|Jindřich VIII.|Ludvík XIV.|Karel IV.|Kvůli rozvodu se rozešel s papežem. Dvě manželky nechal popravit.
Kdo v roce 1963 pronesl slavný projev Mám sen?|Martin Luther King|Malcolm X|John F. Kennedy|Ve Washingtonu ho poslouchalo asi čtvrt milionu lidí.
Která ruská panovnice vládla v letech 1762 až 1796?|Kateřina Veliká|Alžběta I.|Marie Terezie|Narodila se jako německá princezna.
Který mořeplavec zahájil první plavbu kolem světa?|Fernão de Magalhães|Vasco da Gama|James Cook|Sám ji nedokončil, zahynul na Filipínách.
Ve kterém roce zanikla Západořímská říše?|476|1066|800|Východní část, Byzanc, vydržela až do roku 1453.
`,`
Čím psali lidé, než měli počítače a propisky?|Husím brkem|Mobilem|Myší|Brk se namáčel do inkoustu.
Kde bydlel král?|Na hradě|V paneláku|Ve stanu|Hrady mívaly silné zdi a padací most.
Čím jezdili lidé, než byla auta?|Kočárem s koňmi|Metrem|Tramvají na baterky|Cesta z Prahy do Vídně tak trvala několik dní.
Kdo hledal poklady a plavil se pod černou vlajkou?|Piráti|Rytíři|Faraoni|Vlajce s lebkou se říká Jolly Roger.
Jak se jmenuje slavný panovník, po kterém je pojmenovaný pražský kamenný most?|Karel IV.|Václav Havel|Jan Žižka|Byl českým králem i římským císařem.
Jak se jmenuje socha s lidskou hlavou a lvím tělem u egyptských pyramid?|Sfinga|Kentaur|Jednorožec|Chybí jí nos.

V čem bydleli někteří pravěcí lidé?|V jeskyni|V hotelu|Ve věžáku|Na stěny jeskyní malovali zvířata.
Které zvíře lovili lovci v pravěku a dnes už nežije?|Mamut|Žirafa|Kráva|Byl to huňatý příbuzný slona.
Co chránilo hrad, když bylo kolem něj vykopáno a napuštěno?|Vodní příkop|Bazén|Kašna|Přes příkop vedl padací most.
Kdo žil v Americe dávno před Kolumbem?|Indiáni|Vikingové|Římané|Některé kmeny bydlely v týpí, jiné stavěly velká města.
Jak se jmenoval japonský válečník s mečem?|Samuraj|Gladiátor|Kovboj|Jeho meči se říká katana.
Kdo sedí na koni na slavné soše v Praze a je patronem Čech?|Svatý Václav|Karel IV.|Rudolf II.|Byl to kníže a slavíme ho 28. září.

Který obrovský plaz žil na Zemi před miliony let?|Dinosaurus|Slon|Medvěd|Dnešní ptáci jsou jejich potomci.
Co nosil na hlavě král?|Korunu|Kšiltovku|Přilbu na kolo|České korunovační klenoty hlídá sedm zámků.
Z čeho si lidé v pravěku dělali nástroje?|Z kamene|Z plastu|Ze skla|Proto se té době říká doba kamenná.
Jak se jmenuje dopravní prostředek, který dřív poháněla pára a jezdí po kolejích?|Vlak|Autobus|Letadlo|Parní lokomotivu bylo potřeba krmit uhlím.
Čím se ve starém Egyptě stal mrtvý faraon, když ho zabalili do plátna?|Mumií|Sochou|Duchem|Tak tělo vydrželo tisíce let.
Které město podle pověsti založili bratři Romulus a Remus?|Řím|Paříž|Prahu|Podle pověsti je jako malé krmila vlčice.
`);

PRIDEJ(4,`
Kdo je autorem teorie relativity?|Albert Einstein|Isaac Newton|Niels Bohr|Nobelovu cenu ale dostal za vysvětlení fotoelektrického jevu.
Ze které suroviny se vyrábí benzin?|Z ropy|Z uhlí|Z dehtu|Ropa vznikla z pravěkých mořských organismů.
Kdo nechal v roce 1876 patentovat telefon?|Alexander Graham Bell|Samuel Morse|Guglielmo Marconi|Morse proslul telegrafem a Marconi rádiem.
Který vědec popsal vývoj druhů přírodním výběrem?|Charles Darwin|Gregor Mendel|Louis Pasteur|Kniha O původu druhů vyšla v roce 1859.
Který brněnský mnich objevil zákony dědičnosti díky hrachu?|Gregor Mendel|Jan Evangelista Purkyně|Prokop Diviš|Jeho práci vědci docenili až po jeho smrti.
Který prvek má chemickou značku W?|Wolfram|Vodík|Vanad|Taví se až při 3 422 °C, nejvíc ze všech kovů.

Jakou chemickou značku má voda?|H2O|CO2|O2|Dva atomy vodíku a jeden kyslíku.
Kolik stupňů Celsia má vařící voda u moře?|100|90|120|Vysoko v horách se vaří už při nižší teplotě.
Který Čech vymyslel slovo robot?|Josef Čapek|Karel Poláček|Jaroslav Hašek|Poradil ho bratru Karlovi pro hru R.U.R. z roku 1920.
Co měří seismograf?|Zemětřesení|Tlak vzduchu|Rychlost větru|Tlak vzduchu měří barometr a rychlost větru anemometr.
Kdo vynalezl měkké kontaktní čočky?|Otto Wichterle|Jaroslav Heyrovský|František Křižík|První vyrobil na stroji ze stavebnice Merkur.
Která jednotka měří elektrický odpor?|Ohm|Volt|Watt|Volt měří napětí a watt výkon.

Který stroj vylepšil James Watt tak, že poháněl celé továrny?|Parní stroj|Tiskařský lis|Dynamo|Po Wattovi se jmenuje jednotka výkonu.
Který plyn tvoří většinu vzduchu?|Dusík|Kyslík|Oxid uhličitý|Dusíku je 78 procent, kyslíku 21 procent.
Který kov je při pokojové teplotě tekutý?|Rtuť|Cín|Olovo|Dřív byla v teploměrech, je ale jedovatá.
Podle koho se jmenuje ohřívání mléka, které ničí bakterie?|Podle Louise Pasteura|Podle Roberta Kocha|Podle Josepha Listera|Pasteurizace zničí choroboplodné zárodky.
Kdo dostal Nobelovu cenu za polarografii?|Jaroslav Heyrovský|Otto Wichterle|Jaroslav Seifert|Cenu za chemii získal v roce 1959.
Kdo objevil v roce 1953 spolu s Francisem Crickem strukturu DNA?|James Watson|Linus Pauling|Alexander Fleming|Pomohly jim rentgenové snímky Rosalind Franklinové.
`,`
Čím telefonuješ kamarádovi?|Mobilem|Žehličkou|Hrnkem|První mobil vážil víc než kilogram.
Co ukazují hodiny?|Čas|Teplotu|Váhu|Dřív se lidé řídili slunečními hodinami.
Který stroj uchovává jídlo v chladu?|Lednička|Pračka|Trouba|Dřív se jídlo chladilo ledem vysekaným z rybníka.
Čím měříme teplotu?|Teploměrem|Pravítkem|Váhou|Zdravý člověk má asi 36 až 37 stupňů.
Co táhne k sobě železné hřebíky?|Magnet|Kámen|Dřevo|Celá Země je jeden veliký magnet.
Jak se jmenuje loď, která umí plout pod vodou?|Ponorka|Trajekt|Plachetnice|Ven se posádka dívá periskopem.

Co potřebuješ, když prší a nechceš zmoknout?|Deštník|Brýle na plavání|Baterku|Už ve staré Číně chránily deštníky před sluncem i deštěm.
Který stroj ti pomůže vyprat tričko?|Pračka|Vysavač|Mixér|Dřív se pralo ručně na valše.
Co mají brýle, že přes ně lépe vidíme?|Čočky|Baterky|Zrcátka|Brýle se nosí už přes sedm set let.
Čím se dívají vědci na věci, které jsou moc malé?|Mikroskopem|Dalekohledem|Lupou na mraky|Uvidíš v něm třeba bakterie.
Který vynález pomáhá skočit z letadla a bezpečně přistát?|Padák|Deštník|Drak|Rozevřený padák zachytí spoustu vzduchu.
Co přeměňuje větrná elektrárna na elektřinu?|Vítr|Déšť|Sluneční světlo|Sluneční světlo přeměňují solární panely.

Na čem jezdíš a má to dvě kola a šlapky?|Na kole|Na lyžích|Na saních|První kola byla bez šlapek a lidé se odráželi nohama.
Jak se jmenuje stroj, který létá a má nahoře vrtuli?|Vrtulník|Balon|Raketa|Umí zůstat stát ve vzduchu na místě.
Co se stane s vodou, když hodně mrzne?|Změní se v led|Změní se v páru|Zmizí|Voda zamrzá při nula stupních.
Která stavebnice z barevných kostek pochází z Dánska?|Lego|Merkur|Puzzle|Název vznikl z dánských slov hraj si dobře.
Z čeho se vyrábí papír?|Ze dřeva|Z písku|Z vlny|Když papír třídíš, zachraňuješ stromy.
Z čeho se vyrábí sklo?|Z písku|Z ledu|Z papíru|Písek se musí roztavit při více než tisíci stupních.
`);

PRIDEJ(5,`
Ze které země pochází paella?|Ze Španělska|Z Portugalska|Z Mexika|Rýže se vaří na velké ploché pánvi, typicky ve Valencii.
Ze které země pochází sýr feta?|Z Řecka|Z Bulharska|Z Itálie|Dělá se z ovčího mléka, někdy s trochou kozího.
Který alkohol se pálí z modré agáve?|Tequila|Rum|Gin|Jmenuje se podle stejnojmenného mexického města.
Z čeho se vyrábí tofu?|Ze sóji|Z rýže|Z mandlí|Sójové mléko se srazí podobně jako při výrobě sýra.
Který sýr je v pravém tiramisu?|Mascarpone|Ricotta|Mozzarella|Italský název dezertu znamená povzbuď mě.
Čím se mimo Japonsko nejčastěji nahrazuje drahé wasabi?|Křenem|Hořčicí|Zázvorem|Pravé wasabi se strouhá z oddenku rostliny příbuzné křenu.

Který nápoj se podává v Anglii odpoledne v pět?|Čaj|Káva|Kakao|Do Anglie se dostal až v 17. století.
Z čeho je guacamole?|Z avokáda|Z hrášku|Z okurky|Avokádo pochází ze Střední Ameriky.
Která země je domovem croissantu, i když jeho předek je z Vídně?|Francie|Belgie|Itálie|Předkem je vídeňský rohlíček kipferl.
Z čeho se vaří ruská polévka boršč?|Z červené řepy|Z rajčat|Ze zelí a hub|Vaří se hlavně na Ukrajině, v Rusku a v Polsku.
Který národ vymyslel nudlovou polévku pho?|Vietnamci|Korejci|Indové|Vaří se z kostí, skořice a badyánu.
Které město dalo jméno boloňské omáčce?|Bologna|Benátky|Neapol|V Boloni se ragú podává s tagliatelle, ne se špagetami.

Ze kterého ovoce se dělá víno?|Z hroznů|Z jablek|Ze švestek|Červené víno získá barvu ze slupek.
Která země je známá sýrem gouda?|Nizozemsko|Švýcarsko|Dánsko|Jmenuje se podle města Gouda.
Který oříšek je v marcipánu?|Mandle|Lískový ořech|Kešu|Dělá se z mletých mandlí a cukru.
Jak se jmenuje skotský pokrm z ovčích vnitřností?|Haggis|Guláš|Kebab|Tradičně se vaří v ovčím žaludku.
Které koření barví indické kari dožluta?|Kurkuma|Paprika|Skořice|Je příbuzná se zázvorem.
Který kontinent je původním domovem rajčat?|Amerika|Evropa|Asie|Italská kuchyně je tedy bez rajčat starší než s nimi.
`,`
Jakou barvu má zralý banán?|Žlutou|Modrou|Fialovou|Banány se trhají zelené a dozrávají cestou.
Co snáší slepice?|Vejce|Mléko|Med|Slepice snese skoro jedno vejce denně.
Z čeho se peče chleba?|Z mouky|Z písku|Z cukru|Mouka se mele z obilí.
Co dává kráva a pijeme to?|Mléko|Džus|Čaj|Dělá se z něj i jogurt, máslo a sýr.
Kde roste mrkev?|V zemi|Na stromě|Ve vodě|Jíme její kořen.
Z čeho se dělá máslo?|Ze smetany|Z mouky|Z ovoce|Smetana se tluče tak dlouho, až ztuhne.

Které ovoce je červené a roste na stromě?|Jablko|Mrkev|Brambora|Na světě jsou tisíce druhů jablek.
Jaké jídlo se dává do rohlíku s kečupem a hořčicí?|Párek|Palačinka|Zmrzlina|Anglicky se mu říká hot dog, tedy horký pes.
Z čeho se dělají hranolky?|Z brambor|Z mrkve|Z jablek|Belgičané tvrdí, že je vymysleli oni.
Z čeho se vyrábí sýr?|Z mléka|Z vody|Z mouky|Některé sýry zrají i několik let.
Které jídlo tvoří dlouhé italské nudle?|Špagety|Rizoto|Pizza|Italové je namotávají na vidličku a nelámou.
Z čeho se vaří rýžový nákyp?|Z rýže a mléka|Z brambor|Z krupice a vody|Rýže roste na zaplavených polích, hlavně v Asii.

Co je studené, sladké a v létě se líže v kornoutu?|Zmrzlina|Polévka|Chleba|Nejoblíbenější bývá vanilková a čokoládová.
Která zelenina rozpláče toho, kdo ji krájí?|Cibule|Okurka|Rajče|Pouští do vzduchu látku, která dráždí oči.
Jak se jmenuje sušený hrozen?|Rozinka|Švestka|Ořech|Sluncem z něj zmizí voda a zůstane sladká chuť.
Co je uvnitř švestkového knedlíku?|Švestka|Maso|Vajíčko|Navrch patří tvaroh, máslo a cukr.
Z čeho se získává cukr na českých polích?|Z řepy|Z brambor|Ze zelí|V teplých zemích se vyrábí z cukrové třtiny.
Které zelené ovoce s chlupatou slupkou má jméno jako novozélandský pták?|Kiwi|Avokádo|Limetka|Pták kiwi neumí létat.
`);

PRIDEJ(6,`
Kterým jazykem se mluví v Rakousku?|Němčinou|Rakouštinou|Maďarštinou|Rakušané ale mají spoustu vlastních slov, třeba pro rajčata.
Která země slaví Den nezávislosti 4. července?|Spojené státy|Francie|Kanada|Připomíná vyhlášení nezávislosti v roce 1776.
Kolika jazyky se úředně mluví ve Švýcarsku?|Čtyřmi|Dvěma|Třemi|Německy, francouzsky, italsky a rétorománsky.
Která abeceda se používá v Bulharsku?|Cyrilice|Latinka|Řecká alfabeta|Vznikla na území tehdejší Bulharské říše.
Který svátek světel slaví hinduisté na podzim?|Diválí|Holi|Vesak|Holi je jarní svátek barev.
Který umělý jazyk vytvořil Ludvík Zamenhof?|Esperanto|Volapük|Klingonštinu|Jméno znamená ten, kdo doufá.

Ve které zemi se tančí flamenco?|Ve Španělsku|V Itálii|V Řecku|Pochází z Andalusie na jihu země.
Ve které zemi vznikl tanec tango?|V Argentině|V Portugalsku|Na Kubě|Zrodilo se v přístavních čtvrtích Buenos Aires.
Jak se čte arabské písmo?|Zprava doleva|Zleva doprava|Shora dolů|Číslice se ale píší zleva doprava.
Kterému náboženství patří svatyně Mekka?|Islámu|Hinduismu|Buddhismu|Muslim ji má navštívit alespoň jednou za život.
Která barva je v Číně tradiční barvou štěstí?|Červená|Bílá|Černá|Peníze se tam darují v červených obálkách.
Ve které zemi mluví lidé jazykem amharština?|V Etiopii|V Somálsku|V Súdánu|Má vlastní písmo s více než dvěma sty znaky.

Kterým jazykem se mluví v Mexiku?|Španělštinou|Mexičtinou|Portugalštinou|Mexiko je nejlidnatější španělsky mluvící země.
Který svátek připomíná vzkříšení Ježíše Krista?|Velikonoce|Vánoce|Letnice|Datum závisí na prvním jarním úplňku.
Ve kterém městě se koná slavný karneval se sambou?|V Riu de Janeiru|V Limě|V Havaně|Školy samby soutěží na sambodromu.
Který národ žije tradičně na dalekém severu Skandinávie a chová soby?|Sámové|Baskové|Maorové|Žijí v Norsku, Švédsku, Finsku a Rusku.
Jak se jmenuje rituální tanec Maorů, který předvádějí ragbisté?|Haka|Hula|Limbo|Tančí ho hráči Nového Zélandu před zápasem.
Který jazyk je úředním jazykem Íránu?|Perština|Arabština|Turečtina|Píše se arabským písmem, ale je příbuzná s češtinou.
`,`
Co říkáme, když nám někdo něco dá?|Děkuji|Dobrou noc|Promiň|Slovensky se řekne ďakujem a anglicky thank you.
Co lidé zdobí na Vánoce?|Stromeček|Auto|Lednici|Zvyk zdobit stromek přišel z Německa.
Jakou řečí mluví lidé v Německu?|Německy|Anglicky|Italsky|Dobrý den se řekne Guten Tag.
Kolik písmen se skrývá v českém slovu ahoj?|Čtyři|Tři|Pět|Slovo ahoj používali původně námořníci.
Co barvíme na Velikonoce?|Vajíčka|Kameny|Brambory|Nejkrásnějším se říká kraslice.
Jak se řekne anglicky pes?|Dog|Cat|Bird|Cat je kočka a bird je pták.

Co dostane oslavenec na narozeniny?|Dort se svíčkami|Vysvědčení|Vánoční stromek|Když sfoukneš svíčky, můžeš si něco přát.
Ve které zemi mluví lidé francouzsky?|Ve Francii|V Číně|V Polsku|Mluví se tak i v části Kanady a Afriky.
Kdo nosí dětem dárky 5. a 6. prosince?|Mikuláš|Ježíšek|Velikonoční zajíček|Chodí s ním anděl a čert.
Jak se anglicky řekne červená?|Red|Blue|Green|Blue je modrá a green zelená.
Co se podle českého zvyku krájí na Štědrý den napůl a hledá se v něm hvězdička?|Jablko|Kapr|Vánočka|Hvězdička prý znamená zdraví.
Který klobouk je typický pro Mexičany a má obří krempu?|Sombrero|Turban|Baret|Jméno pochází ze španělského slova stín.

Jak se loučíme před spaním?|Dobrou noc|Dobré ráno|Dobrou chuť|Anglicky se řekne good night.
Co dělají lidé o půlnoci na Silvestra?|Přejí si šťastný nový rok|Sázejí stromy|Barví vajíčka|Nejdřív ho slaví na ostrovech v Tichém oceánu.
Jak se italsky řekne ano?|Sì|Oui|Ja|Oui je francouzsky a ja německy.
Kde žijí Inuité, kterým se dřív říkalo Eskymáci?|Na dalekém severu|Na poušti|V džungli|Ze sněhu si uměli postavit přístřešek iglú.
Co znamená japonské slovo arigató?|Děkuji|Nashledanou|Promiňte|Ahoj se řekne konničiwa.
Do čeho hází lidé v Římě mince pro štěstí?|Do fontány di Trevi|Do Kolosea|Do řeky|Kdo hodí minci, ten se prý do Říma vrátí.
`);

PRIDEJ(7,`
Která skupina zpívala Yellow Submarine?|The Beatles|Queen|ABBA|Byli čtyři a pocházeli z Liverpoolu.
Kdo napsal Osudy dobrého vojáka Švejka?|Jaroslav Hašek|Karel Čapek|Bohumil Hrabal|Kniha je přeložená do desítek jazyků.
Kdo složil operu Kouzelná flétna?|Wolfgang Amadeus Mozart|Giuseppe Verdi|Richard Wagner|Premiéru měla ve Vídni v roce 1791, krátce před jeho smrtí.
Který malíř si uřízl část ucha?|Vincent van Gogh|Paul Gauguin|Claude Monet|Stalo se to v Arles po hádce s Gauguinem.
Kdo je autorem Novosvětské symfonie?|Antonín Dvořák|Bedřich Smetana|Leoš Janáček|Napsal ji v roce 1893 v New Yorku.
Kdo napsal Zločin a trest?|Fjodor Michajlovič Dostojevskij|Lev Nikolajevič Tolstoj|Anton Pavlovič Čechov|Hrdinou je student Raskolnikov.

Který detektiv bydlel na Baker Street 221B?|Sherlock Holmes|Hercule Poirot|Komisař Maigret|Vymyslel ho Arthur Conan Doyle.
Kdo namaloval strop Sixtinské kaple?|Michelangelo|Leonardo da Vinci|Raffael|Trvalo mu to asi čtyři roky.
Kdo napsal román 1984?|George Orwell|Aldous Huxley|Ray Bradbury|Pochází odtud Velký bratr, který tě sleduje.
Který norský malíř namaloval Výkřik?|Edvard Munch|Gustav Klimt|Henri Matisse|Existuje v několika verzích, dvě byly ukradeny a zase nalezeny.
Kdo složil balet Labutí jezero?|Petr Iljič Čajkovskij|Igor Stravinskij|Sergej Prokofjev|Napsal i Louskáčka a Šípkovou Růženku.
Který český malíř vytvořil Slovanskou epopej?|Alfons Mucha|František Kupka|Josef Lada|Je to dvacet obřích pláten.

Která kapela nazpívala Bohemian Rhapsody?|Queen|The Rolling Stones|Pink Floyd|Zpíval ji Freddie Mercury a vyšla v roce 1975.
Kdo napsal Pána prstenů?|J. R. R. Tolkien|C. S. Lewis|George R. R. Martin|Byl profesorem v Oxfordu a sám vymýšlel jazyky.
Kdo složil Čtvero ročních dob?|Antonio Vivaldi|Joseph Haydn|Georg Friedrich Händel|Pocházel z Benátek a byl to kněz.
Kdo napsal Dona Quijota?|Miguel de Cervantes|Federico García Lorca|Lope de Vega|První díl vyšel v roce 1605.
Kdo vytvořil sochu Myslitel?|Auguste Rodin|Alberto Giacometti|Constantin Brâncuși|Původně měla zdobit Bránu pekel.
Který slavný skladatel symfonií se narodil v Kališti u Humpolce?|Gustav Mahler|Anton Bruckner|Josef Suk|Narodil se tam v roce 1860. Proslavil se i jako dirigent.
`,`
Jakou barvu mají šmoulové?|Modrou|Zelenou|Žlutou|Bydlí v domečcích z hub a bojí se Gargamela.
Kdo šel v červeném čepečku za babičkou?|Karkulka|Popelka|Sněhurka|Cestou potkala vlka.
Kolik trpaslíků žilo se Sněhurkou?|Sedm|Tři|Deset|Pracovali v dole.
Co ztratila Popelka na plese?|Střevíček|Korunu|Prsten|Princ podle něj Popelku našel.
Komu rostl nos, když lhal?|Pinocchiovi|Petru Panovi|Aladinovi|Byl to dřevěný panáček z Itálie.
Kdo namaloval kocoura Mikeše?|Josef Lada|Jiří Trnka|Ondřej Sekora|Napsal i příběh o něm. Sekora vymyslel Ferdu Mravence.

Do čeho kousla Sněhurka a usnula?|Do jablka|Do hrušky|Do perníku|Jablko bylo otrávené od zlé královny.
Z čeho byla chaloupka, kterou našli Jeníček a Mařenka?|Z perníku|Ze sněhu|Ze slámy|Bydlela v ní ježibaba.
Na co se hraje paličkami?|Na buben|Na flétnu|Na housle|Bubny patří k nejstarším nástrojům na světě.
Který nástroj má černé a bílé klávesy?|Klavír|Kytara|Trumpeta|Má jich obvykle 88.
Jak se jmenuje kamarád krtečka Pata z pohádky A je to?|Mat|Bob|Spejbl|Pat a Mat vždycky všechno popletou.
Kdo je synem loutky Spejbla?|Hurvínek|Kašpárek|Večerníček|Vznikl v Plzni a jeho kamarádka je Mánička.

Který sněhulák zpívá v pohádce Ledové království?|Olaf|Shrek|Nemo|Moc by chtěl zažít léto.
Která tři zvířátka stavěla domečky před vlkem?|Prasátka|Kůzlátka|Koťátka|Nejlepší byl domek z cihel.
Jaké zvíře je Nemo?|Ryba|Pes|Medvěd|Je to klaun očkatý a bydlí v sasance.
Kdo létá do Země Nezemě a nikdy nevyroste?|Petr Pan|Harry Potter|Malý princ|Doprovází ho víla Zvonilka.
Kolik strun mají housle?|Čtyři|Šest|Osm|Hraje se na ně smyčcem z koňských žíní.
Kdo napsal knížku o Pipi Dlouhé punčoše?|Astrid Lindgrenová|Božena Němcová|Joanne Rowlingová|Pocházela ze Švédska.
`);

PRIDEJ('f',`
Kolik hráčů má na hřišti jeden volejbalový tým?|Šest|Pět|Sedm|V plážovém volejbalu jsou jen dva.
Který světadíl nemá žádné stálé obyvatele?|Antarktida|Austrálie|Jižní Amerika|Žijí tam jen vědci a pracovníci stanic.
Jaká měna se používá v Japonsku?|Jen|Jüan|Won|Jüan je čínský a won korejský.
Který stát má nejvíc časových pásem, když počítáme i zámořská území?|Francie|Rusko|Spojené státy|Má jich dvanáct díky ostrovům po celém světě.
Jaká je nejtvrdší přírodní látka?|Diamant|Korund|Křemen|Je to čistý uhlík, stejně jako tuha v tužce.
Ve kterém městě sídlí Mezinárodní olympijský výbor?|V Lausanne|V Ženevě|V Athénách|Sídlí tam od roku 1915.

Která krevní skupina se označuje za univerzálního dárce?|0 negativní|AB pozitivní|A pozitivní|AB pozitivní je naopak univerzální příjemce.
Kolik kostí má dospělý člověk?|Asi 206|Asi 106|Asi 406|Miminko jich má skoro tři sta, některé časem srostou.
Který stát má na vlajce cedr?|Libanon|Kypr|Izrael|Na vlajce Kypru je mapa ostrova.
Která země měla jako první papírové peníze?|Čína|Itálie|Švédsko|Používaly se tam už před tisíci lety.
Který stát se rozkládá na nejvíce ostrovech?|Švédsko|Indonésie|Filipíny|Má jich přes 200 tisíc, většina je neobydlená.
Jak se nazývá největší orgán lidského těla?|Kůže|Játra|Plíce|U dospělého měří skoro dva metry čtvereční.

Ve kterém sportu se hraje o Stanleyův pohár?|V hokeji|V basketbalu|V baseballu|Vítěz severoamerické NHL ho získává od roku 1927.
Kolik je na světě oceánů podle dnešního dělení?|Pět|Tři|Sedm|Tichý, Atlantský, Indický, Severní ledový a Jižní.
Ve které zemi se předává Nobelova cena míru?|V Norsku|Ve Švýcarsku|V Dánsku|Ostatní Nobelovy ceny se předávají ve švédském Stockholmu.
Ve kterém státě leží město Timbuktu?|V Mali|V Čadu|V Nigérii|Ve středověku bylo slavným centrem vzdělanosti.
Který kov má chemickou značku Au?|Zlato|Stříbro|Hliník|Zkratka je z latinského aurum.
Který papež je autorem dnešního gregoriánského kalendáře?|Řehoř XIII.|Pius IX.|Jan Pavel II.|Zavedl ho v roce 1582, vynechalo se deset dní.
`,`
Kolik měsíců má rok?|Dvanáct|Deset|Sedm|Nejkratší z nich je únor.
Kolik dní má týden?|Sedm|Pět|Deset|Víkend tvoří sobota a neděle.
Co svítí na semaforu, když musíš zastavit?|Červená|Zelená|Modrá|Na zelenou se jde, ale stejně se rozhlédni.
Kolik minut má hodina?|Šedesát|Sto|Třicet|A minuta má šedesát sekund.
Kolik nohou mají dohromady dva psi?|Osm|Šest|Čtyři|Každý má čtyři.
Které roční období přijde po zimě?|Jaro|Léto|Podzim|Začíná kolem 20. března.

Čím člověk čichá?|Nosem|Uchem|Loktem|Pes čichá mnohem lépe než člověk.
Kolik prstů máš na obou rukou?|Deset|Osm|Dvanáct|Každý prst má jiný otisk.
Kolik očí má člověk?|Dvě|Čtyři|Osm|Osm očí má většina pavouků.
Který den je po pátku?|Sobota|Čtvrtek|Pondělí|Sobotou začíná víkend.
Jaké číslo má u nás záchranka?|155|150|158|Číslo 150 mají hasiči a 158 policie.
Jaký tvar má fotbalový míč?|Kouli|Krychli|Kužel|Klasický míč je sešitý z pětiúhelníků a šestiúhelníků.

Kolik je dvakrát pět?|Deset|Sedm|Dvacet pět|Přesně tolik máš na rukou prstů.
Co vidíš na obloze po dešti, když svítí slunce?|Duhu|Měsíc|Polární záři|Vznikne, když se světlo láme v kapkách.
Kterou rukou píše levák?|Levou|Pravou|Oběma|Leváků je asi jeden z deseti lidí.
Na čem se hraje dáma a šachy?|Na šachovnici|Na hřišti|Na ledě|Má 64 políček.
Ve kterém sportu se střílí puk do branky?|V hokeji|Ve fotbale|V tenise|Puk je z tvrdé gumy.
Kolik zubů má zdravý dospělý člověk i se zuby moudrosti?|32|20|50|Dětských mléčných zubů je dvacet.
`);
