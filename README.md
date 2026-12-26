# Vesmírné riskuj

Hrát: https://vesmirne-riskuj.pages.dev

Rodinná kvízová hra se dvěma sadami otázek (Vesmír, Škola a inkluze) ve stylu televizního Riskuj. Hraje 2 až 6 hráčů u jedné obrazovky, děti dostávají vlastní, lehčí otázky.

## Spuštění

Otevřete `index.html` v prohlížeči. Nic se neinstaluje, z internetu se načítají jen písma.

## Soubory

- `index.html`: celá hra (vzhled, pravidla, zvuky)
- `otazky.js`: sada Vesmír
- `otazky-skola.js`: sada Škola a inkluze
- `otazky-en.js`, `otazky-de.js`: obě sady anglicky a německy
- `preklady.js`: anglické a německé texty hry

## Úprava otázek

Jeden řádek v souboru s otázkami je jedna otázka:

    otázka | správná odpověď | špatná | špatná | vysvětlení

Každé téma má 6 řádků pro dospělé (`a`) a 6 pro děti (`k`), v pořadí 500, 1000, 2000, 3000, 4000 a 5000 bodů.

Přeložené soubory musí mít stejná témata a otázky ve stejném pořadí jako české. Když změníte českou otázku, upravte i její překlady.
