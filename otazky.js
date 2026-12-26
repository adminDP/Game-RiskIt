// Každý řádek: otázka | správná odpověď | špatná | špatná | vysvětlení
// V každé kategorii je 6 řádků podle hodnoty 500, 1000, 2000, 3000, 4000, 5000.
// a = otázky pro dospělé, k = otázky pro děti
const R=s=>s.trim().split('\n').map(r=>r.split('|').map(x=>x.trim()));
const OTAZKY=[
{n:'Planety',a:R(`
Která planeta Sluneční soustavy je největší?|Jupiter|Saturn|Neptun|Objemem by se do něj vešlo přes 1 300 Zemí.
Na které planetě je největší horko?|Na Venuši|Na Merkuru|Na Marsu|Hustá atmosféra tam drží teplo jako skleník, na povrchu je asi 465 °C. Merkur je Slunci blíž, ale teplo neudrží.
Na které planetě trvá jedna otočka kolem osy déle než celý její rok?|Na Venuši|Na Jupiteru|Na Uranu|Venuše se otočí jednou za 243 pozemských dní, ale Slunce oběhne už za 225 dní.
Která planeta obíhá Slunce skoro „vleže“, s osou skloněnou asi o 98 stupňů?|Uran|Neptun|Saturn|Nejspíš ho kdysi převrátila srážka s jiným velkým tělesem.
Jak se jmenuje nejvyšší sopka na Marsu?|Olympus Mons|Mauna Kea|Maxwell Montes|Tyčí se přes 21 kilometrů vysoko, víc než dvakrát tolik co Mount Everest.
Která planeta byla nejdřív nalezena výpočtem a teprve potom dalekohledem?|Neptun|Uran|Saturn|V roce 1846 ho Johann Galle našel téměř přesně tam, kam ukázaly výpočty Urbaina Le Verriera.`),k:R(`
Na které planetě žijeme?|Na Zemi|Na Marsu|Na Venuši|Země je jediné místo ve vesmíru, o kterém víme, že na něm je život.
Které planetě se říká rudá planeta?|Marsu|Neptunu|Saturnu|Mars je červený, protože jeho prach obsahuje rez.
Která planeta má největší a nejjasnější prstence?|Saturn|Země|Merkur|Prstence jsou z kousků ledu a kamení. Některé jsou jako zrnko písku, jiné jako dům.
Kolik planet má naše Sluneční soustava?|Osm|Pět|Dvanáct|Merkur, Venuše, Země, Mars, Jupiter, Saturn, Uran a Neptun.
Která planeta je nejblíž Slunci?|Merkur|Venuše|Země|Merkur je také nejmenší planeta. Slunce oběhne za pouhých 88 dní.
Co je Velká rudá skvrna na Jupiteru?|Obrovská bouře|Vysoká sopka|Jezero z lávy|Je to vichřice větší než celá Země a fouká už stovky let.`)},
{n:'Slunce a hvězdy',a:R(`
Jak dlouho letí světlo ze Slunce na Zemi?|Asi 8 minut|Asi 8 sekund|Asi 8 hodin|Slunce tedy vždycky vidíme takové, jaké bylo před osmi minutami.
Který prvek tvoří většinu hmoty Slunce?|Vodík|Kyslík|Železo|Vodík tvoří asi tři čtvrtiny hmoty Slunce, většinu zbytku helium.
Která hvězda je nám po Slunci nejblíž?|Proxima Centauri|Sirius|Polárka|Je vzdálená asi 4,2 světelného roku. Z Česka vidět není, leží na jižní obloze.
Jakou barvu mají nejžhavější hvězdy?|Modrou|Červenou|Žlutou|Je to opačně než na vodovodním kohoutku: modré hvězdy jsou nejteplejší, červené nejchladnější.
Co nakonec zbude ze Slunce, až skončí jako rudý obr?|Bílý trpaslík|Černá díra|Neutronová hvězda|Na černou díru ani neutronovou hvězdu nemá Slunce dost hmoty.
Jak se jmenuje největší možná hmotnost bílého trpaslíka, asi 1,4 hmotnosti Slunce?|Chandrasekharova mez|Rocheova mez|Hubbleova mez|Spočítal ji indický fyzik Subrahmanyan Chandrasekhar, nositel Nobelovy ceny za rok 1983.`),k:R(`
Co je Slunce?|Hvězda|Planeta|Kometa|Slunce je hvězda jako ty na noční obloze, jen je nám mnohem blíž.
Co z toho je největší?|Slunce|Země|Měsíc|Napříč přes Slunce by se vedle sebe vešlo asi 109 Zemí.
Proč se nikdy nesmíme dívat přímo do Slunce?|Může nám poškodit oči|Slunce by zhaslo|Začalo by pršet|Ani obyčejné sluneční brýle nestačí. Na zatmění potřebujeme speciální.
Která hvězda nám v noci ukáže sever?|Polárka|Sirius|Betelgeuze|Celá obloha se jakoby otáčí kolem Polárky, a ta zůstává skoro na místě.
Proč se střídá den a noc?|Protože se Země otáčí|Protože Slunce zhasíná|Protože Měsíc zakryje Slunce|Země se otočí jednou za 24 hodin. Den je na té straně, na kterou svítí Slunce.
Co se děje při zatmění Slunce?|Měsíc zakryje Slunce|Slunce na chvíli zhasne|Mars zakryje Slunce|Měsíc se postaví přesně mezi Slunce a Zemi a jeho stín dopadne na nás.`)},
{n:'Měsíc',a:R(`
Za jak dlouho Měsíc oběhne Zemi?|Asi za 27 dní|Asi za 7 dní|Asi za 90 dní|Vzhledem ke hvězdám je to 27,3 dne. Od úplňku k úplňku uplyne asi 29,5 dne.
Co na Zemi způsobuje hlavně přitažlivost Měsíce?|Příliv a odliv|Střídání ročních období|Polární záři|Pomáhá i Slunce, ale jeho vliv na příliv je asi poloviční.
Kolik byste na Měsíci vážili ve srovnání se Zemí?|Asi šestinu|Asi polovinu|Asi setinu|Osobní váha by člověku s 60 kilogramy ukázala jen asi 10.
Při které fázi Měsíce může nastat zatmění Slunce?|Při novu|Při úplňku|V první čtvrti|Měsíc musí být mezi Sluncem a Zemí. Zatmění Měsíce naopak nastává jen při úplňku.
Při které misi lidé zatím naposledy chodili po Měsíci?|Apollo 17|Apollo 11|Apollo 13|Bylo to v prosinci 1972. Posledním člověkem na povrchu byl Eugene Cernan.
Jak se říká tělesu, které podle hlavní hypotézy narazilo do mladé Země a dalo vznik Měsíci?|Theia|Ceres|Nibiru|Mělo být velké asi jako Mars. V řecké mytologii je Theia matkou bohyně Měsíce Seléné.`),k:R(`
Co obíhá kolem Země?|Měsíc|Slunce|Mars|Měsíc je jediná přirozená družice Země.
Jak se říká, když vidíme celý kulatý Měsíc?|Úplněk|Nov|Půlměsíc|Při úplňku na Měsíc svítí Slunce z naší strany, a proto ho vidíme celý.
Kdo jako první člověk vstoupil na Měsíc?|Neil Armstrong|Jurij Gagarin|Albert Einstein|Bylo to v červenci 1969 při letu Apollo 11.
Kterému písmenu se u nás podobá Měsíc, když dorůstá?|Písmenu D|Písmenu C|Písmenu X|Pomůcka zní: D dorůstá, C couvá.
Jak vznikla většina kráterů na Měsíci?|Narazily tam kameny z vesmíru|Vykopali je astronauti|Vymlela je voda|Měsíc nemá vzduch, který by malé kameny spálil, a tak na něj dopadají všechny.
Proč na Měsíci pořád zůstávají stopy astronautů?|Nefouká tam vítr a neprší|Hlídají je roboti|Jsou z betonu|Měsíc nemá počasí, takže stopy mohou vydržet miliony let.`)},
{n:'Sondy a vozítka',a:R(`
Které vozítko přistálo na Marsu v únoru 2021?|Perseverance|Opportunity|Sojourner|Přistálo v kráteru Jezero a sbírá vzorky hornin.
Která sonda jako první proletěla kolem Pluta?|New Horizons|Cassini|Juno|V červenci 2015 vyfotila na Plutu ledovou pláň ve tvaru srdce.
Která sonda se v listopadu 2026 po osmi letech cesty dostala na oběžnou dráhu Merkuru?|BepiColombo|Europa Clipper|Juice|Evropsko-japonská mise se v prosinci 2026 u Merkuru rozdělila na dvě samostatné sondy, MPO a Mio.
Který stroj vyrobený lidmi je od Země nejdál?|Voyager 1|New Horizons|Pioneer 10|Odstartoval v roce 1977 a dnes letí mezihvězdným prostorem.
Jak se jmenoval první vrtulník, který létal na Marsu?|Ingenuity|Dragonfly|Curiosity|Mezi lety 2021 a 2024 zvládl 72 letů, i když jich původně mělo být nejvýš pět.
Na kterém měsíci přistál v roce 2005 evropský modul Huygens?|Na Titanu|Na Europě|Na Enceladu|Titan je největší měsíc Saturnu. Modul tam dopravila sonda Cassini.`),k:R(`
Co je vesmírná sonda?|Stroj, který zkoumá vesmír bez lidí|Hodně jasná hvězda|Oblek pro astronauta|Sondy létají tam, kam je to pro lidi moc daleko nebo nebezpečné.
Na které planetě jezdí vozítko Perseverance?|Na Marsu|Na Jupiteru|Na Saturnu|Je velké jako auto a hledá stopy dávného života.
Ke které planetě doletěla v listopadu 2026 sonda BepiColombo?|K Merkuru|K Neptunu|K Uranu|Cesta trvala osm let. Teď tam kolem planety krouží dvě sondy, evropská a japonská.
Odkud bere většina sond elektřinu?|Ze slunečních panelů|Z benzinu|Ze zásuvky na Měsíci|Panely mění sluneční světlo na elektřinu. Daleko od Slunce se používá jaderná baterie.
Jak sondy posílají fotky na Zemi?|Rádiovými vlnami|Dlouhým kabelem|V balíčku s padákem|Signál z Marsu k nám letí několik minut, protože je to opravdu daleko.
Co vezou sondy Voyager pro případné mimozemšťany?|Zlatou desku se zvuky Země|Krabici čokolády|Plyšového medvěda|Jsou na ní pozdravy v 55 jazycích, hudba, zpěv ptáků i velryb.`)},
{n:'Lidé ve vesmíru',a:R(`
Kdo byl prvním člověkem ve vesmíru?|Jurij Gagarin|Neil Armstrong|John Glenn|Letěl 12. dubna 1961 a jeho let trval 108 minut.
Která mise poprvé dopravila lidi na povrch Měsíce?|Apollo 11|Apollo 8|Gemini 4|Po povrchu chodili Neil Armstrong a Buzz Aldrin. Michael Collins zůstal na oběžné dráze.
Kdo byl první ženou ve vesmíru?|Valentina Těreškovová|Sally Rideová|Světlana Savická|V červnu 1963 strávila na lodi Vostok 6 skoro tři dny.
Co udělala posádka mise Artemis II v dubnu 2026?|Obletěla Měsíc|Přistála na Měsíci|Vyměnila posádku ISS|Čtyři astronauti byli prvními lidmi u Měsíce od roku 1972. Na povrch nesestoupili.
Kolikrát za jeden den přibližně oběhne Mezinárodní vesmírná stanice Zemi?|Šestnáctkrát|Jednou|Čtyřikrát|Jeden oblet trvá asi 90 minut, posádka tak vidí 16 východů Slunce denně.
Kdo jako první vystoupil z lodi do volného vesmíru?|Alexej Leonov|Edward White|German Titov|V březnu 1965 byl venku asi 12 minut. Skafandr se mu nafoukl tak, že se sotva vrátil dovnitř.`),k:R(`
Jak se říká člověku, který letí do vesmíru?|Kosmonaut|Potápěč|Strojvedoucí|Říká se také astronaut. Obě slova znamenají totéž.
Co dělají lidé na vesmírné stanici, když se odrazí od stěny?|Vznášejí se|Spadnou na zem|Rozsvítí se|Říká se tomu stav beztíže. I voda tam létá v kuličkách.
Jaké zvíře byla Lajka, která letěla do vesmíru?|Pes|Kočka|Želva|Lajka letěla v roce 1957 a byla prvním živým tvorem na oběžné dráze.
Kde spí astronauti na vesmírné stanici?|Ve spacáku připnutém ke stěně|Ve vaně s vodou|Na palandě s peřinou|Kdyby se nepřipnuli, vznášeli by se po celé stanici.
Proč potřebuje astronaut venku ve vesmíru skafandr?|Není tam vzduch|Aby ho neštípli komáři|Aby byl vidět ze Země|Skafandr mu dává kyslík a chrání ho před mrazem, horkem i zářením.
Jakou zkratku má Mezinárodní vesmírná stanice?|ISS|USB|GPS|Je velká skoro jako fotbalové hřiště. Večer ji můžeš vidět jako jasnou tečku letící po obloze.`)},
{n:'Souhvězdí',a:R(`
Do kterého souhvězdí patří Velký vůz?|Do Velké medvědice|Do Malého lva|Do Vozky|Sedm hvězd Velkého vozu tvoří jen část celého souhvězdí.
Které souhvězdí poznáme podle tvaru písmene W?|Kasiopeju|Labuť|Lyru|Leží na opačné straně od Polárky než Velký vůz a z Česka je vidět celý rok.
Na kolik souhvězdí je dnes oficiálně rozdělena celá obloha?|Na 88|Na 12|Na 150|Hranice souhvězdí schválila Mezinárodní astronomická unie ve 20. letech 20. století.
Které hvězdy tvoří takzvaný letní trojúhelník?|Vega, Deneb a Altair|Sirius, Rigel a Polárka|Castor, Pollux a Regulus|Patří do tří různých souhvězdí: Lyry, Labutě a Orla.
Kterým souhvězdím prochází Slunce v první polovině prosince?|Hadonošem|Orionem|Pegasem|Slunce ročně projde třinácti souhvězdími. V Hadonoši je zhruba od 30. listopadu do 17. prosince.
Jak se jmenuje nejjasnější hvězda souhvězdí Štíra?|Antares|Aldebaran|Regulus|Je to rudý veleobr. Jméno znamená „soupeř Marsu“, protože je podobně červená.`),k:R(`
Co je souhvězdí?|Hvězdy, které tvoří obrázek|Jedna obří hvězda|Mrak plný deště|Lidé si odedávna spojovali hvězdy čarami a viděli v nich zvířata a hrdiny.
Které z těchto zvířat má na obloze své souhvězdí?|Labuť|Slon|Tučňák|Labuť letí v létě vysoko nad námi podél Mléčné dráhy.
Jaké písmeno připomíná souhvězdí Kasiopeja?|W|O|S|Podle toho, jak je otočená, vypadá někdy i jako M.
Kolik hvězd tvoří Velký vůz?|Sedm|Tři|Dvacet|Čtyři hvězdy jsou korba vozu a tři oj, za kterou se táhne.
Ve kterém souhvězdí najdeš Polárku?|V Malém medvědovi|V Labuti|Ve Lvu|Polárka je na samém konci ocasu Malého medvěda.
Které zimní souhvězdí je lovec se třemi hvězdami v pásku?|Orion|Kasiopeja|Pegas|Podívej se v zimě večer na jih. Tři hvězdy v řadě se nedají přehlédnout.`)},
{n:'Češi a vesmír',a:R(`
Kdo byl prvním Čechoslovákem ve vesmíru?|Vladimír Remek|Oldřich Pelčák|Ivan Bella|Letěl v březnu 1978. Pelčák byl jeho náhradník, Bella letěl v roce 1999 za Slovensko.
Kde stojí největší dalekohled v Česku, s dvoumetrovým zrcadlem?|V Ondřejově|Na Petříně|Na Kleti|Jmenuje se Perkův dalekohled a pracuje od roku 1967.
Který český pilot se dostal v roce 2022 do záložního týmu astronautů ESA?|Aleš Svoboda|Petr Pavel|Jiří Grygar|Je stíhacím pilotem a připravuje se na let k Mezinárodní vesmírné stanici.
Jak se jmenovala první československá družice?|Magion|Sputnik|Meteosat|Na oběžnou dráhu se dostala v roce 1978 a zkoumala okolí Země.
Který astronaut s československými předky chodil po Měsíci?|Eugene Cernan|John Young|Alan Shepard|Matka byla českého a otec slovenského původu. Na Měsíc vzal i československou vlajku.
Čím se proslavil meteorit Příbram z roku 1959?|Jako prvnímu mu z fotografií spočítali dráhu|Byl to první meteorit z Marsu|Je to největší meteorit světa|Pád zachytily kamery astronomů z Ondřejova a vědci poprvé zjistili, odkud meteorit přiletěl.`),k:R(`
Která česká postavička letěla raketoplánem do vesmíru?|Krteček|Rumcajs|Maková panenka|V roce 2011 vzal plyšového Krtečka s sebou astronaut Andrew Feustel.
Jak se jmenuje náš první kosmonaut?|Vladimír Remek|Jaromír Jágr|Emil Zátopek|Letěl v roce 1978 a strávil ve vesmíru skoro osm dní.
Kde se můžeš dívat na umělou hvězdnou oblohu na kupoli?|V planetáriu|V akváriu|V terráriu|V Česku je planetárium třeba v Praze, Brně, Ostravě, Plzni nebo Hradci Králové.
Na kterém pražském kopci je Štefánikova hvězdárna?|Na Petříně|Na Vyšehradě|Na Vítkově|Stojí kousek od petřínské rozhledny a můžeš se tam podívat dalekohledem.
Co ukazuje pražský orloj kromě času?|Polohu Slunce a Měsíce|Počasí na zítra|Odjezdy tramvají|Funguje od roku 1410 a najdeš na něm i znamení zvěrokruhu.
Jak se jmenuje český pilot, který se chystá letět na vesmírnou stanici?|Aleš Svoboda|Karel Čapek|Jan Železný|Je to stíhací pilot a potápěč. Na cestu do vesmíru trénoval v Německu.`)},
{n:'Komety a planetky',a:R(`
Z čeho je hlavně jádro komety?|Z ledu a prachu|Ze železa a zlata|Ze žhavé lávy|Proto se kometám říká špinavé sněhové koule.
Mezi kterými planetami leží hlavní pás planetek?|Mezi Marsem a Jupiterem|Mezi Zemí a Marsem|Mezi Saturnem a Uranem|Kdybychom všechny jeho planetky spojili, byly by lehčí než náš Měsíc.
Jak často se vrací Halleyova kometa?|Asi jednou za 76 let|Asi jednou za 12 let|Asi jednou za 300 let|Naposledy přiletěla v roce 1986, znovu ji uvidíme v roce 2061.
Do které planetky v roce 2022 schválně narazila sonda DART?|Do Dimorphosu|Do Apophisu|Do Bennu|Náraz zkrátil její oběh asi o půl hodiny. Byla to zkouška obrany Země.
Které těleso je v hlavním pásu planetek největší?|Ceres|Vesta|Pallas|Má v průměru asi 940 kilometrů a řadí se mezi trpasličí planety.
Které těleso má na svědomí prosincový meteorický roj Geminid?|Planetka Phaethon|Halleyova kometa|Kometa Swift-Tuttle|Většina rojů pochází z komet, Geminidy jsou vzácnou výjimkou.`),k:R(`
Co má kometa, když letí blízko Slunce?|Dlouhý ohon|Křídla|Kola|Slunce zahřívá její led, ten se mění v plyn a vznikne ohon.
Co je doopravdy „padající hvězda“?|Kamínek, který svítí ve vzduchu|Hvězda, která spadla z oblohy|Rozbitá lampa z rakety|Kamínky z vesmíru letí tak rychle, že se rozžhaví a shoří.
Kvůli čemu nejspíš vyhynuli dinosauři?|Kvůli dopadu velké planetky|Kvůli výbuchu Slunce|Kvůli pádu Měsíce|Stalo se to před 66 miliony let. Kráter leží v Mexiku.
Ve kterém měsíci je u nás vidět nejvíc letních padajících hvězd, Perseid?|V srpnu|V květnu|V říjnu|Nejvíc jich létá kolem 12. srpna. Vezmi si deku a dívej se na tmavou oblohu.
Jak se jmenuje kámen z vesmíru, který dopadl až na zem?|Meteorit|Satelit|Diamant|Dokud letí vesmírem, je to meteoroid. Světlu na obloze se říká meteor.
Kterým směrem míří ohon komety?|Od Slunce|Ke Slunci|Vždycky k Zemi|Odfukuje ho sluneční vítr. Když kometa od Slunce odlétá, letí ohonem napřed!`)},
{n:'Daleký vesmír',a:R(`
Jak se jmenuje galaxie, ve které žijeme?|Mléčná dráha|Andromeda|Sombrero|Obsahuje nejméně 100 miliard hvězd.
Co se měří ve světelných letech?|Vzdálenost|Čas|Jasnost|Světelný rok je dráha, kterou světlo urazí za rok, asi 9,5 bilionu kilometrů.
Který velký dalekohled odstartoval na Vánoce 2021?|Dalekohled Jamese Webba|Hubbleův dalekohled|Dalekohled Euclid|Má zlacené zrcadlo o průměru 6,5 metru a pracuje asi 1,5 milionu kilometrů od Země.
Jak starý je podle vědců vesmír?|Asi 13,8 miliardy let|Asi 4,6 miliardy let|Asi 100 miliard let|Číslo 4,6 miliardy let je stáří Slunce a Sluneční soustavy.
Jak se jmenuje obří černá díra uprostřed naší galaxie?|Sagittarius A*|Cygnus X-1|M87*|Má hmotnost asi čtyř milionů Sluncí. Její snímek byl zveřejněn v roce 2022.
Co tvoří podle současných měření největší část vesmíru?|Temná energie|Temná hmota|Běžná hmota|Temná energie je asi 68 procent, temná hmota 27 a běžná hmota jen 5 procent.`),k:R(`
Čím se hvězdáři dívají na vzdálené hvězdy?|Dalekohledem|Mikroskopem|Kukátkem ve dveřích|Největší dalekohledy mají zrcadla větší než autobus.
Co je galaxie?|Obrovské společenství hvězd|Jedna velká planeta|Druh rakety|V jedné galaxii mohou být miliardy hvězd.
Jak se jmenuje naše galaxie?|Mléčná dráha|Čokoládová cesta|Hvězdná ulice|Za tmavé noci ji uvidíš jako světlý pás přes celou oblohu.
Co dokáže uletět z černé díry?|Nic, ani světlo|Jen rychlá raketa|Jen světlo|Černá díra má tak silnou přitažlivost, že nepustí ani světlo.
Co je ve vesmíru nejrychlejší?|Světlo|Raketa|Zvuk|Za jednu sekundu by světlo oběhlo Zemi víc než sedmkrát.
Jak se říká začátku vesmíru?|Velký třesk|Velký déšť|Velký skok|Stal se před necelými 14 miliardami let a vesmír se od té doby pořád zvětšuje.`)},
{n:'Slavní hvězdáři',a:R(`
Kdo v roce 1543 vydal dílo o tom, že Země obíhá kolem Slunce?|Mikuláš Koperník|Klaudios Ptolemaios|Isaac Newton|Kniha O obězích nebeských sfér vyšla v roce jeho smrti.
Kdo v roce 1610 objevil čtyři největší měsíce Jupiteru?|Galileo Galilei|Johannes Kepler|Edmond Halley|Io, Europě, Ganymedu a Callistu se dodnes říká galileovské měsíce.
Který dánský astronom je pohřben v Týnském chrámu v Praze?|Tycho Brahe|Niels Bohr|Ole Rømer|Pracoval pro císaře Rudolfa II. Zemřel v Praze v roce 1601.
Kdo v Praze odvodil první dva zákony o pohybu planet?|Johannes Kepler|Galileo Galilei|Tadeáš Hájek z Hájku|Vydal je v roce 1609 v díle Astronomia nova. Opíral se o měření Tychona Brahe.
Kdo v roce 1781 objevil planetu Uran?|William Herschel|Charles Messier|Giovanni Cassini|Byl povoláním hudebník a dalekohledy si stavěl sám.
Která astronomka objevila v roce 1967 jako studentka pulsary?|Jocelyn Bellová Burnellová|Vera Rubinová|Henrietta Leavittová|Nobelovu cenu za objev dostal její školitel, ona ne.`),k:R(`
Jak se říká vědci, který zkoumá hvězdy?|Astronom|Gastronom|Agronom|Česky mu říkáme hvězdář.
Kde hvězdáři pozorují oblohu?|Ve hvězdárně|V lékárně|V kavárně|Hvězdárna má otáčivou kupoli s velkým dalekohledem.
Co podle vyprávění spadlo ze stromu, když Newton přemýšlel o přitažlivosti?|Jablko|Kokos|Veverka|Newton přišel na to, že stejná síla drží i Měsíc u Země.
Čím se slavný Galileo Galilei díval na Měsíc?|Dalekohledem|Fotoaparátem|Mobilem|Bylo to před více než 400 lety a dalekohled si sám postavil.
Na co přišel Mikuláš Koperník?|Že Země obíhá kolem Slunce|Že Země je placatá|Že Měsíc je ze sýra|Předtím si skoro všichni mysleli, že se všechno točí kolem Země.
Ve kterém městě pracoval hvězdář Tycho Brahe pro císaře Rudolfa II.?|V Praze|V Paříži|V Londýně|Tycho měl umělý nos, protože o kus svého přišel v souboji.`)}
];
const FINALE={a:R(`
Který měsíc je největší v celé Sluneční soustavě?|Ganymed|Titan|Náš Měsíc|Obíhá Jupiter a je větší než planeta Merkur.
Jak rychle letí světlo ve vakuu?|Asi 300 000 km za sekundu|Asi 3 000 km za sekundu|Asi 30 milionů km za sekundu|Přesně je to 299 792 458 metrů za sekundu.
Jak se jmenovala první umělá družice Země?|Sputnik 1|Explorer 1|Vostok 1|Odstartovala 4. října 1957 a vysílala slavné pípání.
Ve kterém roce přestalo být Pluto oficiálně planetou?|2006|1996|2016|O nové definici planety hlasovali astronomové právě v Praze.
Ze kterého měsíce Saturnu tryskají gejzíry vody?|Z Enceladu|Z Mimasu|Z Rheiy|Pod jeho ledovou kůrou je slaný oceán.
Kolik lidí celkem chodilo po Měsíci v programu Apollo?|Dvanáct|Šest|Dvacet čtyři|Šestkrát přistála dvojice. K Měsíci letělo celkem 24 lidí.`),k:R(`
Co je k Zemi nejblíž?|Měsíc|Slunce|Mars|Na Měsíc je to asi 384 tisíc kilometrů, raketě to trvá několik dní.
Za jak dlouho oběhne Země Slunce?|Za rok|Za den|Za týden|Každé tvé narozeniny znamenají jedno další kolečko kolem Slunce.
Jaká barva je na Zemi z vesmíru vidět nejvíc?|Modrá|Fialová|Oranžová|Je to barva oceánů. Voda pokrývá skoro tři čtvrtiny Země.
Která planeta je největší?|Jupiter|Země|Mars|Všechny ostatní planety by se do něj pohodlně vešly.
Co dopadne na Měsíci dřív, kladivo, nebo pírko?|Obojí stejně|Kladivo|Pírko|Není tam vzduch, který by pírko brzdil. Astronaut David Scott to roku 1971 opravdu vyzkoušel.
Kam doletěli astronauti v lodích Apollo?|Na Měsíc|Na Mars|Na Slunce|Dál od Země než k Měsíci zatím žádný člověk nedoletěl.`)};
