// Obsah adventních okének.
// Každé okénko: nadpis, text (může obsahovat HTML), volitelně obrázek (cesta k souboru, např. "img/den1.jpg")
// a řešení (reseni: "Mouchnice 203") – zobrazí se dole schované s odkazem na Mapy.cz; jiný dotaz do mapy dá pole mapa.
// Okénko č. N se odemkne den předem – (N−1). prosince, okénko 1 už 30. listopadu (viz ROK_ADVENTU v index.html).
// V textu: <br> = nový řádek (verše), prázdný řádek (\n\n) = nový odstavec (sloka).

const OKENKA = {
  1:  { nadpis: "První okénko", text: "Mezi hostincem a kolejemi stojí nový domeček, tam běž za prvním okénkem a nezapomeň hrneček. Bude něco dobrého na zub a teplý nápoj k tomu, výzdoba se rozzáří okolo domu.", reseni: "Mouchnice 203" },
  2:  { nadpis: "Druhé okénko", text: "Chceš další hvězdičku na sběratelskou kartičku? Šest domů východně od hasičské stanice, svítí v okně dnešní číslice.", reseni: "Kaplánky, Mouchnice 139", mapa: "Mouchnice 139" },
  3:  { nadpis: "Třetí okénko", obrazek: "img/den3.png", text: "", reseni: "Společňák, Mouchnice 101", mapa: "Mouchnice 101" },
  4:  { nadpis: "Čtvrté okénko", text: "Na návsi stojí domeček, kde prodávají med, tak vem si s sebou hrneček a utíkej tam hned. Tam dnešní číslo do dáli září a paní starostka už teplý čaj vaří.", reseni: "Mouchnice 106" },
  5:  { nadpis: "Páté okénko", obrazek: "img/den5.png", text: "<strong>Nápověda:</strong> Tam, kde děti rády tráví čas, kde ze školky zní dětí hlas, přes ulici se dobře rozhlédni, na Jestřabské hledej okénko adventní.", reseni: "Jestřabská, Mouchnice 112", mapa: "Mouchnice 112" },
  6:  { nadpis: "Šesté okénko", obrazek: "img/den6.png", text: "", reseni: "Na Požárech, Mouchnice 170", mapa: "Mouchnice 170" },
  7:  { nadpis: "Sedmé okénko", text: "Před domem potůček Kyjovka si zpívá,<br>za domem stará kolej tiše odpočívá.<br>Mezi vodou a kolejemi domeček se skrývá,<br>v jeho okně další adventní světýlko se dívá.", reseni: "Mouchnice 136" },
  8:  { nadpis: "Osmé okénko", obrazek: "img/den8.png", text: "", reseni: "Jestřabská, Mouchnice 113", mapa: "Mouchnice 113" },
  9:  { nadpis: "Deváté okénko", obrazek: "img/den9.png", text: "", reseni: "Obecní úřad, Mouchnice 7", mapa: "Mouchnice 7" },
  // TODO: doplnit reseni – v podkladech „Bytovka, Mouchnice 21???, ověřit“
  10: { nadpis: "Desáté okénko", text: "Není více takových domů, jako tento jediný. Má ze všech nejvíce schodů a je uprostřed dědiny. Až půjdete adventní okénko hledat, radím vám zrak vzhůru zvedat." },
  11: { nadpis: "Jedenácté okénko", text: "Pod jednou střechou domov i dílna,<br>pro auta je tu péče vždy pilná.<br>Když motor zlobí, vyměnit chtějí kola,<br>David každý problém zdolá.\n\nKdyž budeš chtít hvězdičku na kartu přidat,<br>nezbývá než se na Požáry vydat.\n\nMožná pro nás i občerstvení připraví,<br>ať zdržet se může, kdo se tam vypraví.", reseni: "Na Požárech, Mouchnice 168", mapa: "Mouchnice 168" },
  12: { nadpis: "Dvanácté okénko", obrazek: "img/den12.png", text: "", reseni: "Na Požárech, Mouchnice 185", mapa: "Mouchnice 185" },
  13: { nadpis: "Třinácté okénko", obrazek: "img/den13.png", text: "", reseni: "U Potoka, Mouchnice 130", mapa: "Mouchnice 130" },
  14: { nadpis: "Čtrnácté okénko", obrazek: "img/den14.png", text: "", reseni: "Kaplánky, Mouchnice 142", mapa: "Mouchnice 142" },
  15: { nadpis: "Patnácté okénko", obrazek: "img/den15.png", text: "", reseni: "Mouchnice 71" },
  16: { nadpis: "Okénko č. 16", text: "Hádanka se připravuje." },
  17: { nadpis: "Sedmnácté okénko", text: "Do Mezírky dnes se vydej,<br>až na konec ulice.<br>Hvězdičku na kartu přidej,<br>v okně svítí číslice.", reseni: "Mezírka, Mouchnice 156", mapa: "Mouchnice 156" },
  18: { nadpis: "Osmnácté okénko", obrazek: "img/den18.png", text: "", reseni: "Hasičská zbrojnice, Mouchnice 180", mapa: "Mouchnice 180" },
  19: { nadpis: "Devatenácté okénko", obrazek: "img/den19.png", text: "", reseni: "Jestřabská, Mouchnice 183", mapa: "Mouchnice 183" },
  20: { nadpis: "Dvacáté okénko", text: "Na Kaplánkách v Mouchnicích, číslo najdeš svítící. Ten domek má zelená vrata, bydlí tam holky, Domča a Franta.", reseni: "Kaplánky, Mouchnice 125", mapa: "Mouchnice 125" },
  21: { nadpis: "Okénko č. 21", text: "Hádanka se připravuje." },
  22: { nadpis: "Dvaadvacáté okénko", obrazek: "img/den22.png", text: "", reseni: "Mlýn, Mouchnice 25", mapa: "Mouchnice 25" },
  23: { nadpis: "Třiadvacáté okénko", obrazek: "img/den23.png", text: "", reseni: "Knihovna", mapa: "knihovna Mouchnice" },
  24: { nadpis: "Poslední okénko", text: "Poslední okénko dnes nám zbývá,<br>vyprav se tam, odkud zvon se ozývá.<br>Betlémské světlo tam na tě čeká,<br>ať klid dnes najde i ten, kdo spěchá.\n\n<strong>Pozor, na Štědrý den svítí okénko už od 10:00 do 12:00.</strong>", reseni: "Kaplička", mapa: "kaple Mouchnice" },
};
