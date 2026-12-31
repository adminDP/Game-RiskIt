// Sada Svět kolem nás, varianta Advanced: těžší otázky, žádná z nich není v Basic.
// Šestice řádků jdou po hodnotách 500, 1000, 2000, 3000, 4000, 5000 stejně jako v otazky-svet-2.js.
const ADV=SVET.map(c=>({n:c.n,a:[],k:[]})),FINALE_ADV={a:[],k:[]};
const PRIDEJ_ADV=(tema,a,k)=>{const o=tema=='f'?FINALE_ADV:ADV[tema],r=s=>R(s.replace(/\n\s*\n/g,'\n'));o.a.push(...r(a));o.k.push(...r(k))};

PRIDEJ_ADV(0,`
Které město je hlavním městem Nigérie?|Abuja|Lagos|Kano|Lagos je největší, ale hlavním městem je od roku 1991 Abuja.
Které město je hlavním městem Pákistánu?|Islámábád|Karáčí|Láhaur|Postavili ho v 60. letech 20. století, předtím vláda sídlila v Karáčí.
Který stát má hlavní město Paramaribo?|Surinam|Guyana|Belize|Bývalá nizozemská kolonie je nejmenší samostatný stát Jižní Ameriky.
Který africký stát je kromě krátkého pobřeží celý obklopený Senegalem?|Gambie|Guinea-Bissau|Togo|Je to úzký pás země podél stejnojmenné řeky.
Které město je hlavním městem Tádžikistánu?|Dušanbe|Biškek|Ašchabad|Jméno znamená pondělí, protože se tam v pondělí konal trh.
Která země má jako jediná na každé straně státní vlajky jiný znak?|Paraguay|Bolívie|Ekvádor|Na líci je státní znak, na rubu pečeť ministerstva financí se lvem.

Které město je hlavním městem Ekvádoru?|Quito|Guayaquil|Cuenca|Leží v Andách asi 2 850 metrů nad mořem, jen kousek od rovníku.
Ve kterém státě leží město Marseille?|Ve Francii|V Itálii|Ve Španělsku|Založili ho Řekové už kolem roku 600 před naším letopočtem.
Které město je hlavním městem Srbska?|Bělehrad|Niš|Novi Sad|Leží na soutoku Dunaje a Sávy.
Který stát se do roku 1984 jmenoval Horní Volta?|Burkina Faso|Benin|Niger|Nové jméno se překládá jako země čestných lidí.
Které město je hlavním městem Myanmaru?|Neipyijto|Rangún|Mandalaj|Vláda se tam z Rangúnu přestěhovala v roce 2005.
Který stát tvoří ostrovy na obou stranách rovníku i datové hranice, takže leží na všech čtyřech polokoulích?|Kiribati|Fidži|Samoa|Obyvatel má jen něco přes sto tisíc, ale moře mu patří plocha větší než Indie.

Které město je hlavním městem Kolumbie?|Bogota|Medellín|Cali|Leží ve výšce kolem 2 600 metrů.
Ke kterému státu patří Azorské ostrovy?|K Portugalsku|Ke Španělsku|K Francii|Leží v Atlantiku asi 1 400 kilometrů od Lisabonu.
Které město je hlavním městem Etiopie?|Addis Abeba|Asmara|Mogadišo|Sídlí tam Africká unie. Jméno znamená nový květ.
Který stát se dříve jmenoval Persie?|Írán|Irák|Sýrie|O změnu názvu v zahraničí požádal šáh v roce 1935.
Které město je hlavním městem Bangladéše?|Dháka|Kalkata|Čattagram|Patří k nejlidnatějším městům světa.
Který stát má hlavní město jménem Lilongwe?|Malawi|Zambie|Rwanda|Největším městem Malawi je dnes právě Lilongwe, dřív to bylo Blantyre.

Které město je hlavním městem Albánie?|Tirana|Skadar|Priština|Priština je hlavní město Kosova.
Ve kterém státě leží Transylvánie?|V Rumunsku|V Bulharsku|V Moldavsku|Kraj proslavil hrabě Drákula, česky se mu říká také Sedmihradsko.
Které město je hlavním městem Lotyšska?|Riga|Tallinn|Vilnius|Tallinn patří Estonsku a Vilnius Litvě.
Která země sousedí s největším počtem států, tedy se čtrnácti?|Čína|Brazílie|Německo|Stejně sousedů má i Rusko. Německo jich má devět.
Které město je ústavním hlavním městem Bolívie?|Sucre|La Paz|Santa Cruz|Vláda sídlí v La Paz, ale podle ústavy je hlavním městem Sucre.
Který stát má jen kolem deseti tisíc obyvatel a proslavila ho internetová doména .tv?|Tuvalu|Tonga|Tokelau|Pronájem domény tvoří důležitou část státního příjmu.

Ve kterém státě leží město Dubrovník?|V Chorvatsku|V Černé Hoře|V Bosně a Hercegovině|Natáčela se tam Hra o trůny.
Které město je hlavním městem Saúdské Arábie?|Rijád|Džidda|Mekka|Leží uprostřed pouště, více než 600 metrů nad mořem.
Které město je hlavním městem Rumunska?|Bukurešť|Kluž|Temešvár|Stojí tam Palác parlamentu, jedna z největších budov světa.
Který stát je celý uvnitř Itálie a není to Vatikán?|San Marino|Monako|Malta|Považuje se za nejstarší dosud existující republiku.
Které město je hlavním městem Madagaskaru?|Antananarivo|Toamasina|Antsirabe|Jméno se vykládá jako město tisíce.
Která země má jako jediná na vlajce Bibli?|Dominikánská republika|Haiti|Honduras|Otevřená Bible je uprostřed státního znaku.

Které město je hlavním městem Kypru?|Nikósie|Limassol|Larnaka|Od roku 1974 ji rozděluje hranice mezi řeckou a tureckou částí.
Do kterého státu patří Tasmánie?|Do Austrálie|Na Nový Zéland|Do Indonésie|Pevninu od ní odděluje Bassův průliv.
Které město je hlavním městem Libye?|Tripolis|Benghází|Tunis|Jméno znamená řecky trojměstí.
Který středoamerický stát nemá od roku 1948 armádu?|Kostarika|Panama|Nikaragua|Peníze dala země raději na školy a zdravotnictví.
Které město je hlavním městem Kyrgyzstánu?|Biškek|Oš|Taškent|V sovětské době se jmenoval Frunze.
Ke kterému státu patří exkláva Cabinda?|K Angole|K Demokratické republice Kongo|K Gabonu|Od zbytku Angoly ji odděluje pruh konžského území a je bohatá na ropu.`,`
Které město je hlavním městem Belgie?|Brusel|Antverpy|Amsterdam|Sídlí tam i úřady Evropské unie.
Ve které zemi leží město Barcelona?|Ve Španělsku|V Itálii|V Portugalsku|Je druhé největší ve Španělsku a leží u moře.
Které město je hlavním městem Chile?|Santiago|Valparaíso|Lima|Lima je hlavní město Peru.
Který stát sousedí s Českem na jihu?|Rakousko|Maďarsko|Slovinsko|Na jihu Moravy je hranice i na řece Dyji.
Na kterém světadílu leží Keňa?|V Africe|V Asii|V Jižní Americe|Jezdí se tam na safari za lvy a slony.
Která země má na vlajce žlutý kříž na modrém poli?|Švédsko|Finsko|Řecko|Finsko má modrý kříž na bílém poli.

Ve kterém městě sedí na kameni socha Malé mořské víly?|V Kodani|V Oslu|V Hamburku|Pohádku o ní napsal Dán Hans Christian Andersen.
Ve které zemi stojí Koloseum?|V Itálii|V Řecku|V Turecku|Vešlo se do něj asi padesát tisíc diváků.
Které krajské město leží na soutoku Labe a Orlice?|Hradec Králové|Liberec|Olomouc|Stojí tam Bílá věž.
Ve které zemi leží ostrovy Sumatra a Jáva?|V Indonésii|V Indii|V Japonsku|Celkem má tahle země přes 17 tisíc ostrovů.
Která země má na zelené vlajce žlutý kosočtverec a modrou kouli s hvězdami?|Brazílie|Portugalsko|Austrálie|Hvězdy ukazují oblohu nad Rio de Janeirem.
Které město je hlavním městem Islandu?|Reykjavík|Bergen|Dublin|Je to nejsevernější hlavní město samostatného státu na světě.

Která evropská metropole vznikla spojením měst Budín a Pešť?|Budapešť|Bukurešť|Bratislava|Obě části dělí Dunaj.
Ve které zemi leží Tádž Mahal?|V Indii|V Íránu|V Egyptě|Nechal ho postavit císař jako hrobku pro svou ženu.
Které město je hlavním městem Estonska?|Tallinn|Riga|Helsinky|Z Tallinnu do Helsinek se jezdí trajektem asi dvě hodiny.
Ke kterému státu patří ostrov Sardinie?|K Itálii|Ke Španělsku|K Řecku|Je to druhý největší ostrov Středozemního moře.
Ve kterém českém městě stojí hrad Špilberk?|V Brně|V Olomouci|V Plzni|Dřív to bylo obávané vězení.
Kolik krajů má Česko, když počítáme i Prahu?|14|10|8|Krajů je třináct a k tomu hlavní město Praha.

Které město je hlavním městem Irska?|Dublin|Belfast|Edinburgh|Belfast je hlavní město Severního Irska, které patří k Velké Británii.
Ve které zemi leží Machu Picchu?|V Peru|V Mexiku|V Chile|Staré město Inků je vysoko v Andách.
Ve kterém městě je Zakázané město čínských císařů?|V Pekingu|V Šanghaji|V Tokiu|Obyčejní lidé tam dřív nesměli.
Ve kterém městě stojí Opera ve tvaru bílých plachet?|V Sydney|V Dubaji|V Singapuru|Navrhl ji dánský architekt Jørn Utzon.
Který stát leží na Pyrenejském poloostrově vedle Španělska?|Portugalsko|Itálie|Francie|Je to nejzápadnější stát pevninské Evropy.
Která země má na vlajce bílý půlměsíc s hvězdou na červeném poli?|Turecko|Maroko|Izrael|Maroko má na červené vlajce jen zelenou hvězdu.

Ve kterém českém městě stojí Ještěd s vysílačem ve tvaru kužele?|V Liberci|V Ostravě|V Pardubicích|Uvnitř vysílače je i hotel.
Které město je hlavním městem Litvy?|Vilnius|Riga|Minsk|Riga patří Lotyšsku a Minsk Bělorusku.
Ve které zemi leží Bagdád?|V Iráku|V Íránu|V Saúdské Arábii|Odehrávají se tam některé pohádky Tisíce a jedné noci.
Na kterém světadílu leží Argentina?|V Jižní Americe|V Severní Americe|V Africe|Sahá skoro až k Antarktidě.
Které město je hlavním městem Bulharska?|Sofie|Varna|Skopje|Varna leží u Černého moře a jezdí se tam na dovolenou.
Který americký stát je nejsevernější?|Aljaška|Texas|Maine|Spojené státy ji koupily od Ruska v roce 1867.

Ve kterém městě na Vltavě je zámek s otáčivým hledištěm?|V Českém Krumlově|V Praze|V Týně nad Vltavou|Historické centrum chrání UNESCO.
Ve které zemi mají města Rio de Janeiro a São Paulo?|V Brazílii|V Argentině|V Portugalsku|V Riu stojí na hoře obrovská socha Krista.
Které město je hlavním městem Nizozemska?|Amsterdam|Rotterdam|Haag|Vláda ale sídlí v Haagu.
Která země se skládá z ostrovů Honšú, Hokkaidó, Kjúšú a Šikoku?|Japonsko|Filipíny|Jižní Korea|Menších ostrovů má ještě tisíce.
Ve které zemi leží městečko Rovaniemi, kde má prý domov Santa Claus?|Ve Finsku|V Kanadě|V Estonsku|Leží v Laponsku přímo u polárního kruhu.
Které město je hlavním městem Jižní Koreje?|Soul|Pchjongjang|Pusan|Pchjongjang je hlavní město Severní Koreje.`);

PRIDEJ_ADV(1,`
Která řeka protéká Budapeští, Bratislavou i Bělehradem?|Dunaj|Sáva|Tisa|Ústí do Černého moře v Rumunsku a na Ukrajině.
Jak se jmenuje nejvyšší hora Ruska i celého Kavkazu?|Elbrus|Kazbek|Ararat|Je to spící sopka vysoká 5 642 metrů.
Který průliv odděluje Anglii od Francie v nejužším místě?|Doverský|Bosporský|Skagerrak|Je široký asi 33 kilometrů.
Která řeka je nejdelší v Asii?|Jang-c’-ťiang|Mekong|Žlutá řeka|Měří asi 6 300 kilometrů.
Které moře nemá žádné pobřeží, protože ho ohraničují jen mořské proudy?|Sargasové|Korálové|Tasmanovo|Leží v Atlantiku a plavou v něm chaluhy.
Který africký ostrov s nejvyšší horou Piton des Neiges patří Francii?|Réunion|Mauricius|Mayotte|Je na něm i jedna z nejaktivnějších sopek světa, Piton de la Fournaise.

Který průplav vede přes Německo a spojuje Severní moře s Baltským?|Kielský|Mittelland|Korintský|Lodě si díky němu ušetří cestu kolem Dánska.
Která hora je nejvyšší v Řecku a sídlili na ní podle bájí bohové?|Olymp|Parnas|Athos|Měří 2 917 metrů.
Která dvě Velká jezera spojuje řeka Niagara?|Erijské a Ontario|Hořejší a Huronské|Michiganské a Huronské|Niagarské vodopády na ní kvůli erozi pomalu ustupují proti proudu.
Jak se jmenuje nejvyšší hora Rakouska?|Grossglockner|Dachstein|Zugspitze|Měří 3 798 metrů. Zugspitze je nejvyšší v Německu.
Které prastaré jezero leží na hranici Severní Makedonie a Albánie?|Ohridské|Skadarské|Bodamské|Je staré přes milion let a žijí v něm ryby, které jinde nejsou.
Která řeka vytéká z jezera Bajkal jako jediná?|Angara|Lena|Ob|Do Bajkalu přitéká přes tři sta řek a potoků.

Jak se nazývá nejvyšší hora Moravy?|Praděd|Lysá hora|Radhošť|Měří 1 491 metrů a stojí v Jeseníkách.
Které pohoří se táhne podél severu Maroka, Alžírska a Tuniska?|Atlas|Taurus|Dračí hory|Jméno má po obrovi, který podle bájí držel nebeskou klenbu.
Které moře leží mezi Řeckem a Tureckem?|Egejské|Jónské|Marmarské|Jsou v něm stovky řeckých ostrovů.
Která řeka tvoří velkou část hranice mezi USA a Mexikem?|Rio Grande|Missouri|Orinoko|V Mexiku jí říkají Río Bravo.
Jak se jmenuje nejhlubší jezero Afriky?|Tanganika|Malawi|Čadské|Je druhé nejhlubší na světě, hned po Bajkalu.
Která sopka způsobila v roce 1883 výbuch, který bylo slyšet tisíce kilometrů daleko?|Krakatoa|Pinatubo|Etna|Výbuch slyšeli i na ostrově Rodrigues, vzdáleném skoro 4 800 kilometrů.

Který oceán omývá východní pobřeží Afriky?|Indický|Atlantský|Tichý|Leží v něm Madagaskar, Seychely i Maledivy.
Která řeka protéká Římem?|Tibera|Arno|Pád|Arno teče Florencií a Pád severní Itálií.
Která řeka je nejdelší ve Francii?|Loira|Seina|Rhôna|Podél ní stojí desítky slavných zámků.
Na hranici Argentiny a které další země stojí nejvyšší sopka světa Ojos del Salado?|Chile|Peru|Bolívie|Měří skoro 6 900 metrů.
Který vodopád leží na hranici Brazílie a Argentiny?|Iguaçu|Kaieteur|Tugela|Tvoří ho asi 275 jednotlivých kaskád.
Jak se jmenuje nejníže položené sladkovodní jezero světa?|Galilejské|Nakuru|Ohridské|Leží víc než 200 metrů pod hladinou moře.

Které pohoří se táhne po celé délce italského poloostrova?|Apeniny|Dolomity|Karpaty|Nejvyšší vrchol je Corno Grande s 2 912 metry.
Kterým jezerem protéká Rýn na hranici Švýcarska, Rakouska a Německa?|Bodamským|Ženevským|Balatonem|Na břehu leží i Kostnice, kde upálili Jana Husa.
Který ostrov je druhý největší na světě?|Nová Guinea|Borneo|Madagaskar|Větší je jen Grónsko. Borneo je třetí.
Která řeka protéká Krakovem i Varšavou?|Visla|Odra|Varta|Je to nejdelší řeka Polska, vlévá se do Baltu.
Na kterém souostroví leží město Longyearbyen?|Na Špicberkách|Na Lofotách|Na Faerských ostrovech|Slunce tam v létě nezapadá asi čtyři měsíce.
Která poušť zabírá velkou část Botswany?|Kalahari|Namib|Núbijská|Žijí tam Sanové, dříve nazývaní Křováci.

Které jezero je největší ve střední Evropě a leží v Maďarsku?|Balaton|Neziderské|Bodamské|Průměrně je hluboké jen asi tři metry.
Který průliv spojuje Černé moře s Marmarským?|Bospor|Dardanely|Kerčský|Dardanely spojují Marmarské moře s Egejským.
Která řeka protéká německým Hamburkem i Drážďany?|Labe|Rýn|Vezera|Pramení u nás v Krkonoších.
Jaká hora je nejvyšší v Turecku a podle Bible na ní přistála Noemova archa?|Ararat|Sinaj|Erciyes|Měří 5 137 metrů.
Která řeka má největší deltu světa, společnou s Brahmaputrou?|Ganga|Indus|Mekong|Delta leží v Bangladéši a v Indii a žijí v ní bengálští tygři.
Který obávaný mys leží na jihu souostroví Ohňová země?|Hornův|Mys Dobré naděje|Střelkový|Námořníci se ho báli kvůli bouřím, vlnám a ledovcům.`,`
Která řeka je nejdelší na území Česka?|Vltava|Labe|Morava|Měří asi 430 kilometrů, Labe má u nás jen kolem 370.
Ve kterém oceánu leží Havajské ostrovy?|V Tichém|V Atlantském|V Indickém|Od nejbližší pevniny jsou skoro čtyři tisíce kilometrů.
Které pohoří se táhne podél celého západu Jižní Ameriky?|Andy|Himálaj|Skalnaté hory|Je to nejdelší pohoří na pevnině, má přes sedm tisíc kilometrů.
Která řeka se vlévá do Vltavy pod hradem Zvíkov?|Otava|Morava|Ohře|Kdysi se v ní rýžovalo zlato.
Ve kterém pohoří leží Gerlachovský štít?|Ve Vysokých Tatrách|V Alpách|V Beskydech|Je to nejvyšší hora Slovenska i celých Karpat.
Jak se jmenuje nejhlubší místo světového oceánu?|Mariánský příkop|Bajkalská propast|Portorický příkop|Je hluboký skoro 11 kilometrů.

Které moře leží mezi Afrikou a Arabským poloostrovem?|Rudé|Černé|Baltské|Potápěči tam obdivují korály, třeba u Egypta.
Jak se jmenuje pohoří na východě Česka, kde stojí Lysá hora?|Beskydy|Krkonoše|Krušné hory|Radegast, kterého tam uvidíš, je starý slovanský bůh.
Kterou řekou se dostaneš z Prahy lodí až do Hamburku, když vyplujete z Vltavy?|Labem|Dunajem|Odrou|Vltava se do ní vlévá v Mělníku.
Na kterém světadílu leží poušť Gobi?|V Asii|V Africe|V Austrálii|V zimě tam mrzne i pod minus třicet stupňů.
Které jezero je tak slané, že v něm lidé plavou na hladině jako korek?|Mrtvé moře|Balaton|Bajkal|Leží mezi Izraelem a Jordánskem.
Jak se jmenuje moře, které je vlastně největší slané jezero na světě?|Kaspické|Rudé|Baltské|Leží mezi Evropou a Asií a nemá spojení s oceánem.

Co je delta?|Místo, kde se řeka před ústím dělí na ramena|Nejhlubší místo jezera|Vrchol sopky|Jméno má podle řeckého písmene ve tvaru trojúhelníku.
Jak se jmenuje pohoří na severozápadě Česka u hranic se Saskem?|Krušné hory|Orlické hory|Jeseníky|Kdysi se tam těžilo stříbro.
Která řeka teče Brnem?|Svratka|Ohře|Sázava|Druhá brněnská řeka je Svitava.
Která činná sopka stojí na Sicílii?|Etna|Vesuv|Fudži|Je nejvyšší činnou sopkou Evropy.
Jaký je rozdíl mezi stalagmitem a stalaktitem?|Stalagmit roste ze země nahoru|Stalagmit je z ledu|Stalagmit roste jen pod mořem|Když se oba krápníky spojí, vznikne stalagnát.
Kolik procent povrchu Země zhruba pokrývá voda?|Asi 70|Asi 50|Asi 30|Většina je slaná, sladké vody jsou jen asi tři procenta.

Přes kterou řeku vede londýnský zvedací most Tower Bridge?|Přes Temži|Přes Seinu|Přes Rýn|Most se zvedá pro vysoké lodě asi osmsetkrát za rok.
Na kterém světadílu leží všechny hory vyšší než osm kilometrů?|V Asii|V Jižní Americe|V Africe|Je jich čtrnáct a říká se jim osmitisícovky.
Jak se říká kruhovému korálovému ostrovu s mělkou vodou uprostřed?|Atol|Fjord|Kráter|Atolů je hodně třeba na Maledivách.
U kterého moře leží polské město Gdaňsk?|U Baltského|U Severního|U Černého|Na plážích se tam dá najít jantar.
Ve kterém jezeře žije tuleň, který jinde na světě není?|V Bajkalu|V Balatonu|V Ženevském|Je to nejhlubší jezero světa a leží na Sibiři.
Co způsobuje příliv a odliv nejvíc?|Měsíc|Vítr|Ryby a velryby|Měsíc přitahuje vodu v oceánech.

Jak se jmenuje úzký hluboký záliv, jaké jsou v Norsku?|Fjord|Laguna|Kaňon|Vyhloubily ho ledovce a pak ho zalilo moře.
Kde pramení Vltava?|Na Šumavě|V Krkonoších|Na Vysočině|Pramen najdeš pod Černou horou.
Které moře leží mezi Evropou a Afrikou?|Středozemní|Rudé|Baltské|Omývá i Itálii, Řecko a Egypt.
Která hora v Alpách je nejvyšší?|Mont Blanc|Matterhorn|Grossglockner|Měří asi 4 806 metrů a její jméno znamená Bílá hora.
Do kterého moře se vlévá Dunaj?|Do Černého|Do Jaderského|Do Baltského|Cestou proteče deseti státy.
Jak se jmenuje největší jeskynní systém v Moravském krasu, kterým teče Punkva?|Amatérská jeskyně|Koněpruské jeskyně|Jeskyně Na Pomezí|Objevili ji v roce 1969 amatérští jeskyňáři.

Jak se říká velké mořské vlně, kterou způsobí zemětřesení?|Tsunami|Tornádo|Monzun|Slovo pochází z japonštiny a znamená vlna v přístavu.
Který ostrov je největší ve Středozemním moři?|Sicílie|Kréta|Kypr|Od italské pevniny ji dělí jen úzký průliv.
Jak se říká sněhu, který se utrhne a řítí se z hory dolů?|Lavina|Moréna|Závěj|Může letět i přes dvě stě kilometrů za hodinu.
Kterým směrem od Česka leží Baltské moře?|Na sever|Na jih|Na západ|Cestou k němu projedeš Polsko nebo Německo.
Jak se jmenuje největší jihočeská přehrada na Vltavě?|Lipno|Orlík|Slapy|Má největší plochu ze všech českých přehrad.
Které slavné vodopády leží mezi Zambií a Zimbabwe?|Viktoriiny|Niagarské|Iguaçu|Místní jim říkají Kouř, který hřmí.`);
