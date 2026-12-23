# Dyagnostik SYMLIB : Ki poto ki fèb nan baz ou a ?

Tès gratis an kreyòl ayisyen (8 kesyon, 2 minit) ki akonpaye liv **« Pèsonn pap vin sove w »** (Seri Libète Finansye, Pati 1 : KONSTWI).
Li montre ki poto ki fèb nan baz moun nan (Konpetans, Metòd, Repitasyon, Jesyon finansye), epi li di ki prensip li dwe li an premye.

## Estrikti dosye a

```
dyagnostik/
├── index.html          paj la (estrikti ak tèks)
├── logo.png            logo SYMLIB
├── styles/style.css    koulè, police, mizanpaj
└── script/script.js    kesyon, kalkil, bouton WhatsApp ak Payhip
```

## Kisa pou modifye ak ki kote

| Sa w vle chanje | Fichye | Kote |
|---|---|---|
| Nimewo WhatsApp Business | `script/script.js` | `WA_NUMBER` |
| Lyen pou achte sou WhatsApp (katalòg) | `script/script.js` | `WA_BUY_URL` |
| Adrès final paj la (pou bouton Pataje) | `script/script.js` | `PAGE_URL` |
| Kesyon ak repons yo | `script/script.js` | lis `Q` |
| Tèks rezilta pa poto | `script/script.js` | lis `R` |
| Koulè | `styles/style.css` | variab yo nan `:root` |
| Lyen Payhip | `index.html` | bouton `id="buy"` |

Si w chanje kesyon yo, chanje non kle `K` nan `script.js` (egzanp `symlib_dyagnostik_v4`) pou vye pwogresyon yo pa melanje ak nouvo repons yo.

## Teste lokalman

Louvri `index.html` nan yon navigatè. Pa gen anyen pou enstale.

## Mete l sou entènèt

GitHub Pages : *Settings → Pages → Deploy from a branch → `main` / `(root)`*.

## Avi

Dyagnostik sa a se yon zouti refleksyon. Li pa yon evalyasyon syantifik, ni yon konsèy finansye, ni yon pwomès rezilta.
SYMLIB pa gen okenn afilyasyon ak Steve Jobs oswa Apple.

© SYMLIB. Tout dwa rezève.
