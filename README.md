# Vesmírné riskuj

Hrát: https://vesmirne-riskuj.pages.dev

Rodinná kvízová hra se čtyřmi sadami otázek (Vesmír, Škola a inkluze, Svět kolem nás, Silvestr 18+) ve stylu televizního Riskuj. Hraje 2 až 6 hráčů u jedné obrazovky, děti dostávají vlastní, lehčí otázky.

## Spuštění

Otevřete `index.html` v prohlížeči. Nic se neinstaluje, z internetu se načítají jen písma.

## Soubory

- `index.html`: celá hra (vzhled, pravidla, zvuky)
- `otazky.js`: sada Vesmír
- `otazky-skola.js`: sada Škola a inkluze
- `otazky-svet.js`: sada Svět kolem nás (všeobecné znalosti)
- `otazky-svet-2.js` až `otazky-svet-5.js`: další otázky téže sady, zatím jen česky
- `otazky-svet-adv.js` až `otazky-svet-adv-4.js`: varianta Advanced téže sady s těžšími otázkami, jen česky
- `otazky-silvestr.js`: sada Silvestrovské riskuj, jen pro dospělé a jen česky (zvraty a moderátor jsou v `index.html`)
- `otazky-en.js`, `otazky-de.js`: všechny sady anglicky a německy
- `preklady.js`: anglické a německé texty hry

## Úprava otázek

Jeden řádek v souboru s otázkami je jedna otázka:

    otázka | správná odpověď | špatná | špatná | vysvětlení

Každé téma má řádky pro dospělé (`a`) a pro děti (`k`) po šesticích, v pořadí 500, 1000, 2000, 3000, 4000 a 5000 bodů. Když má téma víc šestic, hra pro každé políčko náhodně losuje mezi otázkami stejné hodnoty a dává přednost těm, které v daném prohlížeči padly nejméněkrát.

Přeložené soubory musí mít stejná témata a otázky ve stejném pořadí jako české. Když změníte českou otázku, upravte i její překlady.
