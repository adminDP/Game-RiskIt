// Sada Škola a inkluze. Stejný formát jako otazky.js.
// Údaje, které se časem mění, mají v textu uvedený rok (stav ke konci roku 2026).
const SKOLA=[
{n:'Inkluze v praxi',a:R(`
Co znamená inkluze neboli společné vzdělávání?|Děti s různými potřebami se učí spolu|Všichni dostávají stejné úkoly|Třídy se dělí podle nadání|Škola se snaží přizpůsobit dítěti, ne jen dítě škole.
Kdo doporučuje podpůrná opatření od druhého stupně výš?|Poradna nebo speciální centrum|Obecní úřad|Dětský lékař|Nejmírnější první stupeň může škola zavést sama, bez doporučení.
Na kolik stupňů se dělí podpůrná opatření?|Na pět|Na tři|Na deset|Od drobných úprav výuky až po nejvyšší míru podpory. Asistent pedagoga přichází na řadu od třetího stupně.
Co znamená zkratka IVP?|Individuální vzdělávací plán|Interní výkaz prospěchu|Inspekce výchovných programů|Popisuje, jak se výuka upraví konkrétnímu žákovi. Musí s ním souhlasit rodiče.
Od září kterého roku platí v Česku velká změna zákona o společném vzdělávání?|2016|2004|2021|Žákům od té doby vzniká na podpůrná opatření nárok a platí je stát.
Podle čeho mají školy dostávat peníze na asistenty podle návrhu, který vláda schválila v říjnu 2026?|Podle počtu tříd, žáků a míry znevýhodnění|Podle průměru známek|Podle počtu učitelů|Dosud rozhoduje doporučení poradny pro konkrétního žáka. O návrhu se vedou spory a po vládě ho musí projednat ještě parlament.`),k:R(`
Kdo ve třídě pomáhá dětem, které potřebují podporu?|Asistent pedagoga|Řidič autobusu|Pan pošťák|Asistent pracuje společně s učitelem a často pomáhá celé třídě.
Co pomůže spolužákovi na vozíku dostat se do patra?|Výtah|Žebřík|Skluzavka|Pomáhá také rampa. Místu, kam se dostane každý, se říká bezbariérové.
Nový spolužák ještě neumí česky. Co mu pomůže?|Mluvit pomalu a ukazovat|Křičet na něj|Nevšímat si ho|Hodí se i obrázky a trpělivost. A můžeš se od něj naučit slovo v jeho řeči.
Proč někdo dostane na písemku víc času?|Aby mohl ukázat, co umí|Protože přišel pozdě|Protože nosí svačinu|Někomu trvá čtení nebo psaní déle, i když látku zná výborně.
K čemu je ve třídě klidový koutek?|K uklidnění, když je toho moc|Ke schování svačiny|K focení třídy|Když je člověk naštvaný nebo unavený, chvilka klidu hodně pomůže.
Co znamená slovo inkluze?|Že mezi nás patří každý|Že jsou všichni stejní|Že se škola zavře|Každý jsme jiný a to je v pořádku. Slovo pochází z latiny a znamená zahrnutí.`)},
{n:'Různé potřeby',a:R(`
Která porucha učení se týká čtení?|Dyslexie|Dyskalkulie|Dyspraxie|Nesouvisí s inteligencí. Pomáhá více času, větší písmo nebo zvukové knihy.
Která porucha učení se týká počítání?|Dyskalkulie|Dysgrafie|Dysortografie|Dysgrafie se týká psaní a dysortografie pravopisu.
Co je typické pro ADHD?|Potíže s pozorností a impulzivitou|Nižší inteligence|Ztráta sluchu|Není to důsledek špatné výchovy. Pomáhá jasná struktura, kratší úkoly a pohyb.
Který žák má nárok na podporu, i když mu učení jde výborně?|Mimořádně nadaný|Předseda třídy|Žádný takový není|Může dostat náročnější úkoly, vlastní plán nebo i přeskočit ročník.
Co ve školách znamená zkratka OMJ?|Odlišný mateřský jazyk|Ostatní mimoškolní jazyky|Odborná metodika jazyka|Takoví žáci mohou dostat pomoc s češtinou, přibylo jich hlavně po roce 2022 s příchodem dětí z Ukrajiny.
Jaká zkratka patří zařízení, které pomáhá žákům s konkrétním postižením?|SPC|PPP|NPI|Speciálně pedagogické centrum. PPP je pedagogicko-psychologická poradna, NPI školí hlavně učitele.`),k:R(`
Jak čtou nevidomí lidé knihy?|Prsty|Loktem|Nemohou číst|Hmatají vystouplé tečky, kterým se říká Braillovo písmo. Také poslouchají audioknihy.
Jak si povídají lidé, kteří neslyší?|Znakovým jazykem|Pískáním|Nijak|Znakuje se rukama, ale důležitý je i výraz obličeje.
K čemu má nevidomý člověk bílou hůl?|Hledá s ní cestu|Hraje s ní golf|Zvoní s ní|Hůl mu prozradí schod, obrubník nebo překážku.
Někomu se při čtení pletou písmenka, i když je chytrý. Jak se tomu říká?|Dyslexie|Angína|Lenost|Dyslexii mají miliony lidí, i slavní herci a vynálezci.
Co může hodně vadit dítěti s autismem?|Velký hluk a nečekané změny|Klid|Rozvrh s obrázky|Pomáhá, když předem ví, co se bude dít. Někdo nosí i sluchátka proti hluku.
Z kolika bodů se skládá jeden znak Braillova písma?|Ze šesti|Ze dvou|Z dvaceti|Písmeno se pozná podle toho, které ze šesti bodů vystupují.`)},
{n:'Nerovné šance',a:R(`
Co podle šetření PISA silně ovlivňuje výsledky českých žáků?|Rodinné zázemí|Velikost školy|Měsíc narození|Snižování těchto rozdílů patří k hlavním cílům české vzdělávací strategie do roku 2030.
Kolik českých patnáctiletých nedosáhlo v PISA 2025 základní úrovně v matematice?|Asi 29 %|Asi 9 %|Asi 60 %|Ve čtení to bylo asi 27 % a v přírodních vědách 21 %.
Který soud v roce 2007 rozhodl, že Česko diskriminovalo romské děti ve vzdělávání?|Evropský soud pro lidská práva|Mezinárodní trestní soud|Nejvyšší správní soud|Rozsudek D. H. a ostatní: romské děti byly nepřiměřeně často posílány do zvláštních škol.
Z kterého města pocházelo osmnáct dětí, kterých se tento případ týkal?|Z Ostravy|Z Ústí nad Labem|Z Mostu|Podle soudních podkladů tam bylo zařazení do zvláštní školy u romského dítěte 27krát pravděpodobnější.
Které dva kraje mají dlouhodobě nejvíc dětí, které nedokončí základní školu?|Ústecký a Karlovarský|Zlínský a Vysočina|Plzeňský a Pardubický|Souvisí to hlavně s chudobou a vyloučenými lokalitami. Rozdíly jsou velké i mezi městy téhož kraje.
O kolik bodů se v PISA 2025 lišili čeští žáci ze zvýhodněných a znevýhodněných rodin?|O 96|O 12|O 310|Pro srovnání: průměrný výsledek českých žáků v přírodních vědách byl 490 bodů.`),k:R(`
Které děti mají právo chodit do školy?|Všechny|Jen ty se samými jedničkami|Jen ty z velkých měst|Právo na vzdělání má každé dítě na světě.
Kamarádovi doma chybí peníze na výlet. Co pomůže?|Říct o tom potichu učitelce|Smát se mu|Rozhlásit to po škole|Škola často ví o způsobech, jak výlet zaplatit, aby mohli jet všichni.
Kamarád nemá doma klid na úkoly. Kde se může učit?|V knihovně|Na střeše|Na kolotoči|Pomoci může i družina, doučování nebo společné učení u tebe doma.
Kolik let se v Česku povinně chodí do školy?|Devět|Čtyři|Dvacet|K tomu je povinný i poslední rok ve školce.
Kolik se platí za učení ve veřejné základní škole?|Nic|Sto korun za hodinu|Podle známek|Platí ho stát z daní. Rodiče kupují třeba sešity nebo platí obědy.
Jak se jmenuje dohoda skoro všech států světa o právech dětí?|Úmluva o právech dítěte|Zákon o prázdninách|Pohádková listina|Přijala ji OSN v roce 1989. Mluví i o právu na vzdělání, hru a bezpečí.`)},
{n:'Jak funguje škola',a:R(`
Kdo zřizuje většinu českých základních škol?|Obce|Kraje|Ministerstvo školství|Základních škol je přes čtyři tisíce, hodně jich je malých a venkovských.
Od kterého roku je povinný poslední ročník mateřské školy?|2017|2005|2023|Má dětem vyrovnat start před první třídou.
Co znamená zkratka RVP?|Rámcový vzdělávací program|Rada pro výchovu a poradenství|Roční výkaz prospěchu|Stát v něm říká, co se mají žáci naučit. Školy podle něj píšou vlastní programy.
Kolik šestiletých dětí mělo v září 2025 odklad školní docházky?|Asi 18 %|Asi 4 %|Asi 45 %|V roce 2021 to bylo ještě 24 %. Pravidla pro odklady se zpřísnila.
Do kolika oborů bez talentové zkoušky se dá nejvýš hlásit v prvním kole na střední?|Do tří|Do jednoho|Do deseti|Uchazeč je seřadí podle toho, kam chce nejvíc. S talentovými obory jich může být až pět.
Kolik žáků smí mít třída běžné základní školy, když nemá výjimku?|30|24|38|S povolenou výjimkou zřizovatele mohou být ve třídě až čtyři žáci navíc.`),k:R(`
Kdo vede celou školu?|Ředitel nebo ředitelka|Pan kuchař|Nejstarší žák|Rozhoduje třeba o tom, kdo bude ve škole učit.
Kam chodí mladší děti po vyučování, než si je vyzvednou rodiče?|Do družiny|Do sborovny|Na radnici|Hraje se tam, tvoří a chodí ven. Stará se o ně vychovatel.
Jak se jmenuje papír se známkami na konci pololetí?|Vysvědčení|Jízdenka|Recept|V prvních dvou třídách mohou být místo známek slova.
Kterou třídou končí první stupeň základní školy?|Pátou|Třetí|Osmou|Od šesté třídy začíná druhý stupeň a na každý předmět bývá jiný učitel.
Ve které třídě se dělají přijímačky na čtyřletou střední školu?|V deváté|V šesté|Ve druhé|Všichni píšou stejný test z češtiny a matematiky.
Jak se říká skupině zvolených žáků, kteří s vedením řeší, co ve škole zlepšit?|Žákovský parlament|Sbor hasičů|Učitelská porada|Díky parlamentům vznikly na školách třeba koutky na odpočinek nebo sběr papíru.`)},
{n:'Učitelé',a:R(`
Kolik procent průměrné mzdy mají podle zákona učitelé v průměru dostávat?|130 %|100 %|200 %|Záruka platí jen pro učitele, ne pro asistenty, vychovatele a další profese.
Jak se říká výuce za chybějícího kolegu?|Suplování|Hospitace|Inventura|Hospitace je naopak návštěva v hodině někoho jiného.
Kolik procent průměrné mzdy učitelé skutečně brali v roce 2025 podle ministerstva školství?|Asi 108 %|Asi 85 %|Asi 145 %|Zákonem slíbených 130 % se tedy nenaplnilo.
Co je tandemová výuka?|Dva učitelé učí společně jednu třídu|Jeden učitel učí na dvou školách|Žáci se střídají po týdnech|Pomáhá právě ve třídách, kde mají děti velmi různé potřeby.
Jak se jmenuje zkušený kolega, který pomáhá začínajícímu učiteli?|Uvádějící učitel|Výchovný poradce|Třídní učitel|Právě v prvních letech odchází z profese hodně mladých učitelů.
Kolik hodin týdně běžně učí učitel na druhém stupni základní školy?|22|35|12|K tomu patří přípravy, opravování, porady a jednání s rodiči, celkem do 40 hodin.`),k:R(`
Co dělá třídní učitel?|Stará se o jednu třídu|Opravuje topení|Vaří obědy|Řeší i to, jak se spolu děti ve třídě mají.
Co dělají učitelé na chodbě o přestávce?|Mají dozor|Hrají na schovávanou|Spí|Hlídají, aby se nikomu nic nestalo.
Co je suplování?|Hodina s jiným učitelem, když náš chybí|Druhá svačina|Zkoušení u tabule|Někdy se při něm učí úplně jiný předmět.
Kdo ve škole pomůže, když je ti dlouho smutno?|Školní psycholog|Pan údržbář|Účetní|Nemusí mít psychologa každá škola. Svěřit se můžeš i učiteli, kterému věříš.
Kdo poradí deváťákům s výběrem střední školy?|Výchovný poradce|Plavčík|Vedoucí jídelny|Výchovný poradce také pomáhá dětem, kterým učení dělá potíže.
Ve kterém měsíci se slaví Den učitelů?|V březnu|V srpnu|V prosinci|Je to 28. března, v den narození Jana Amose Komenského.`)},
{n:'Bezpečí a vztahy',a:R(`
Čím se šikana liší od běžné hádky?|Opakuje se a síly nejsou vyrovnané|Je vždy fyzická|Týká se jen starších žáků|Patří sem i vylučování z party, posměšky nebo braní věcí.
Jaké číslo má Linka bezpečí pro děti a studenty?|116 111|112|158|Je zdarma a funguje ve dne v noci.
Jak se říká opakovanému ubližování po internetu a mobilu?|Kyberšikana|Phishing|Spam|Oběti před ní nemají klid ani doma. Důkazy je dobré uložit.
Jak se jmenuje pracovník školy, který má na starosti předcházení šikaně?|Školní metodik prevence|Školní inspektor|Zástupce zřizovatele|Tuto práci dělá obvykle některý z učitelů navíc ke své výuce.
Kdo musí šikanu mezi žáky ve škole řešit?|Škola|Jen rodiče oběti|Jen policie|Škola odpovídá za bezpečí žáků při vyučování i na školních akcích.
Proč se oběť šikany nemá vyslýchat spolu s agresorem?|Ze strachu nepromluví|Zakazuje to ústava|Trvalo by to moc dlouho|Nejdřív se mluví zvlášť s obětí a svědky a oběť se musí ochránit.`),k:R(`
Někdo ubližuje spolužákovi. Co uděláš?|Řeknu to dospělému|Natočím to na mobil|Budu se smát|Pomůže i to, když se oběti zastaneš nebo s ní zůstaneš.
Nový spolužák stojí o přestávce sám. Co je nejlepší?|Pozvat ho mezi nás|Ukazovat si na něj|Počkat, až odejde|Být někde nový není lehké. Stačí jedno Ahoj, pojď s námi.
Je říct o šikaně žalování?|Ne, je to pomoc|Ano, vždycky|Jen v pondělí|Žalováním chceš někomu uškodit. Tady chceš někoho ochránit.
Přišla ti ošklivá zpráva. Co s ní?|Uložit ji a ukázat dospělému|Odepsat ještě hůř|Poslat ji celé třídě|Snímek obrazovky je důkaz. Odesílatele pak můžeš zablokovat.
Kam může dítě zavolat zdarma, když má trápení?|Na Linku bezpečí|Do pizzerie|Na nádraží|Můžeš volat kdykoliv a nemusíš říkat své jméno.
Jaké číslo má Linka bezpečí?|116 111|155|150|Číslo 155 je záchranka a 150 hasiči. Linka bezpečí je na povídání o trápení.`)},
{n:'Od Komenského k dnešku',a:R(`
Komu se říká učitel národů?|Janu Amosi Komenskému|Tomáši G. Masarykovi|Josefu Dobrovskému|Už v 17. století chtěl školu pro všechny, chudé i bohaté, chlapce i dívky.
Která panovnice zavedla v roce 1774 povinné základní vzdělávání?|Marie Terezie|Alžběta Bavorská|Eliška Přemyslovna|Děti se měly naučit hlavně číst, psát, počítat a náboženství.
Jak se jmenuje Komenského slavná obrázková učebnice?|Orbis pictus|Labyrint světa|Slabikář|Vyšla roku 1658. Ukazovala svět v obrázcích a používala se po celé Evropě.
Na kolik let prodloužil povinnou docházku školský zákon z roku 1869?|Na osm|Na pět|Na deset|Říká se mu Hasnerův zákon a školu zároveň vymanil z dohledu církve.
Který ústav začal v roce 1913 v Praze vzdělávat děti s tělesným postižením?|Jedličkův|Hlávkův|Tyršův|Založil ho lékař Rudolf Jedlička a funguje dodnes.
Od kterého roku už školský zákon nezná zvláštní školy?|2005|1990|2016|Mnohé se tehdy změnily na základní školy praktické, takže spor o jejich roli pokračoval.`),k:R(`
Jaká měla být podle Jana Amose Komenského škola?|Hrou|Trestem|Závodem|Věřil, že když nás učení baví, naučíme se víc.
Na co psaly děti ve škole před sto padesáti lety?|Na břidlicovou tabulku|Na tablet|Na ubrousek|Psalo se kamínkem a pak se to smazalo hubkou.
Do čeho si děti dřív namáčely pero?|Do inkoustu|Do kakaa|Do medu|Kalamář s inkoustem býval přímo v lavici. A kaňky byly všude!
Na které bankovce najdeš Jana Amose Komenského?|Na dvousetkoruně|Na stokoruně|Na tisícikoruně|Na druhé straně se dotýkají ruce dospělého a dítěte.
Která panovnice nařídila, že se mají učit všechny děti?|Marie Terezie|Zlatovláska|Kněžna Libuše|Bylo to před více než 250 lety.
Kdo vymyslel písmo pro nevidomé?|Louis Braille|Jan Žižka|Albert Einstein|Sám jako malý oslepl a písmo vymyslel už v patnácti letech.`)}
];
const FINALE_SKOLA={a:R(`
Která organizace připravuje jednotné přijímačky a státní maturitu?|Cermat|Česká školní inspekce|Národní pedagogický institut|Inspekce naopak hodnotí kvalitu škol.
Kolikaleté žáky testuje mezinárodní šetření PISA?|Patnáctileté|Desetileté|Osmnáctileté|Zajímá ho, jak umějí znalosti použít v běžném životě.
Jak si čeští žáci vedli v PISA 2025 proti průměru zemí OECD?|Byli nad průměrem|Byli pod průměrem|Česko se neúčastnilo|Platí to ve všech třech oblastech. Proti roku 2022 se ale výrazně zhoršili ve čtení a matematice.
Která organizace stála v roce 1994 za Prohlášením ze Salamanky o inkluzivním vzdělávání?|UNESCO|NATO|Světová banka|Podepsali ho zástupci 92 vlád. Je to důležitá výzva, aby běžné školy přijímaly všechny děti.
Ve kterém nizozemském městě je pohřben Jan Amos Komenský?|V Naardenu|V Rotterdamu|V Utrechtu|Žil a zemřel v Amsterdamu, muzeum a mauzoleum má v Naardenu.
Jak se jmenuje program, který si podle státního rámce píše každá škola sama?|Školní vzdělávací program|Výroční zpráva|Školní řád|Zkracuje se ŠVP. Rodiče mají právo do něj nahlédnout.`),k:R(`
Je fér, že brýle dostane jen ten, kdo špatně vidí?|Ano, každý potřebuje něco jiného|Ne, musí je mít všichni|Ne, brýle jsou zakázané|Fér neznamená, že všichni dostanou totéž, ale že každý dostane to, co potřebuje.
Jak tleskají neslyšící lidé?|Třepou rukama ve vzduchu|Dupou nohama|Pískají|Takový potlesk není slyšet, ale je krásně vidět.
Jak se jmenují velké závody pro sportovce s postižením?|Paralympijské hry|Školní hry|Karneval|Konají se vždy po olympijských hrách ve stejném městě.
Co dělá vodicí pes?|Pomáhá nevidomému chodit|Hlídá školu|Závodí v běhu|Když má postroj, pracuje. Tehdy ho nehlaď a neruš.
Která známka je v českých školách nejhorší?|Pětka|Trojka|Desítka|Známka ale neříká, jaký jsi člověk. Ukazuje jen, co je potřeba dotrénovat.
Ve kterém měsíci začíná školní rok?|V září|V lednu|V květnu|V Česku začíná obvykle 1. září a končí 30. června.`)};
