// Obsah adventních okének.
// Každé okénko: nadpis, text (může obsahovat HTML), volitelně obrázek (cesta k souboru, např. "img/den1.jpg")
// a řešení (reseni: "Mouchnice 203") – zobrazí se dole schované s odkazem na Mapy.cz; jiný dotaz do mapy dá pole mapa.
// Okénko č. N se odemkne den předem – (N−1). prosince, okénko 1 už 30. listopadu (viz ROK_ADVENTU v index.html).
// V textu: <br> = nový řádek (verše), prázdný řádek (\n\n) = nový odstavec (sloka).

const OKENKA = {
  1:  { nadpis: "První okénko", text: "Mezi hostincem a kolejemi stojí nový domeček, tam běž za prvním okénkem a nezapomeň hrneček. Bude něco dobrého na zub a teplý nápoj k tomu, sněhulák stal se strážcem domu.", reseni: "Mouchnice 203" },
  2:  { nadpis: "Druhé okénko", text: "Chceš další hvězdičku na sběratelskou kartičku? Šest domů východně od hasičské stanice, svítí v okně dnešní číslice.", reseni: "Kaplánky, Mouchnice 139", mapa: "Mouchnice 139" },
  3:  { nadpis: "Třetí okénko", obrazek: "img/den3.png", text: "", reseni: "Společňák, Mouchnice 101", mapa: "Mouchnice 101" },
  4:  { nadpis: "Čtvrté okénko", text: "Na návsi stojí domeček, kde prodávají med,<br>tak vezmi si svůj hrneček a utíkej tam hned.<br>Tam dnešní číslo do daleka září<br>a paní starostka už teplý čaj vaří.<br>Bude i občerstvení, neměj žádné strachy,<br>tak nasaď teplou čepici a souseda vem taky.", reseni: "Mouchnice 106" },
  5:  { nadpis: "Páté okénko", obrazek: "img/den5.png", text: "<strong>Nápověda:</strong> Tam, kde děti rády tráví čas, kde ze školky zní dětí hlas, přes ulici se dobře rozhlédni, na Jestřabské hledej okénko adventní.", reseni: "Mouchnice 112", mapa: "Mouchnice 112" },
  6:  { nadpis: "Šesté okénko", obrazek: "img/den6.png", text: "", reseni: "Na Požárech, Mouchnice 170", mapa: "Mouchnice 170" },
  7:  { nadpis: "Sedmé okénko", text: "Před domem potůček Kyjovka si zpívá,<br>za domem stará kolej tiše odpočívá.<br>Mezi vodou a kolejemi domeček se skrývá,<br>v jeho okně sedmé adventní světýlko se dívá.", reseni: "Mouchnice 136" },
  8:  { nadpis: "Osmé okénko", text: "Po Jestřabské se vydej vzhůru,<br>do mírného kopečka, žádnou túru.<br>V půli ulice zastav se chvíli,<br>osmičku v okně zříš, víš, že jsi v cíli.", reseni: "Jestřabská, Mouchnice 113", mapa: "Mouchnice 113" },
  9:  { nadpis: "Deváté okénko", obrazek: "img/den9.png", text: "", reseni: "Úřad, Mouchnice 7", mapa: "Mouchnice 7" },
  10: { nadpis: "Desáté okénko", text: "Více domů v obci není, jako tento jediný. Před domem měl budku telefonní a nejvyšší je z dědiny. Až půjdete adventní okénko hledat, radím vám zrak vzhůru zvedat.", reseni: "Bytovka, Mouchnice 21", mapa: "Mouchnice 21" },
  11: { nadpis: "Jedenácté okénko", text: "Pod jednou střechou domov i dílna,<br>pro auta je tu péče vždy pilná.<br>Když motor zlobí, vyměnit chtějí kola,<br>David každý problém zdolá.\n\nKdyž budeš chtít hvězdičku na kartu přidat,<br>nezbývá než se na Požáry vydat.\n\nMožná pro nás i občerstvení připraví,<br>ať zdržet se může, kdo se tam vypraví.", reseni: "Mouchnice 168", mapa: "Mouchnice 168" },
  12: { nadpis: "Dvanácté okénko", obrazek: "img/den12.png", text: "", reseni: "Na Požárech, Mouchnice 185", mapa: "Mouchnice 185" },
  13: { nadpis: "Třinácté okénko", obrazek: "img/den13.png", text: "Podél potoka pár domků je, tam jdi na dnešní procházku. V předposledním pes Beruška kraluje, v okně uvidíš třináctku.", reseni: "U Potoka, Mouchnice 130", mapa: "Mouchnice 130" },
  14: { nadpis: "Čtrnácté okénko", text: "Stojí na návsi a má dvě garáže,<br>dnes nám 14. adventní okno ukáže.<br>Jak poznáte, že jste ho našli?<br>Na bílých dveřích má červenou mašli.", reseni: "Mouchnice 98" },
  15: { nadpis: "Patnácté okénko", obrazek: "img/den15.png", text: "", reseni: "Mouchnice 71" },
  16: { nadpis: "Šestnácté okénko", text: "Tam, kde před domem stojí žlutá lavička,<br>tam čeká tě dnešní hvězdička.\n\n<strong>Nápověda:</strong> Hledej na Kaplánkách.", reseni: "Kaplánky, Mouchnice 142", mapa: "Mouchnice 142" },
  17: { nadpis: "Sedmnácté okénko", text: "Do Mezírky dnes se vydej,<br>až na konec ulice.<br>Hvězdičku na kartu přidej,<br>v okně svítí číslice.", reseni: "Mouchnice 156", mapa: "Mouchnice 156" },
  18: { nadpis: "Osmnácté okénko", obrazek: "img/den18.png", text: "", reseni: "Hasička, Mouchnice 180", mapa: "Mouchnice 180" },
  19: { nadpis: "Devatenácté okénko", obrazek: "img/den19.png", text: "<strong>Nápověda:</strong> Vydej se po Jestřabské po straně levé,<br>ke svítícímu stromečku chodník tě vede.<br>Kdo betlém v okně spatří,<br>bude mít pod čepicí za tři.", reseni: "Jestřabská ulice, Mouchnice 183", mapa: "Mouchnice 183" },
  20: { nadpis: "Dvacáté okénko", text: "Na Kaplánkách v Mouchnicích, číslo najdeš svítící. Ten domek má zelená vrata, bydlí tam holčičky, Domča a Franta.", reseni: "Kaplánky, Mouchnice 125", mapa: "Mouchnice 125" },
  21: { nadpis: "Jednadvacáté okénko", obrazek: "img/den21.png", text: "", reseni: "Mlýn, Mouchnice 25", mapa: "Mouchnice 25" },
  22: { nadpis: "Dvaadvacáté okénko", text: "Když od hostince na západ půjdete,<br>minete pět domů a okénko najdete.", reseni: "Kouty, Mouchnice 53", mapa: "Mouchnice 53" },
  23: { nadpis: "Třiadvacáté okénko", obrazek: "img/den23.png", text: "Tam, kde příběhy tiše spí,<br>kde každý z nich svůj svět si sní.<br>Kde spousta hrdinů na jednom místě je,<br>ale nikdo tam skutečně nežije.<br>V kotlíku se tam dnes polévka vaří,<br>snad se to místo nalézt vám zdaří.", reseni: "Knihovna, Mouchnice 7", mapa: "Mouchnice 7" },
  24: { nadpis: "Poslední okénko", text: "Poslední okénko dnes nám zbývá,<br>vezmi si svíčku a vyprav se tam, odkud zvon se ozývá.<br>Betlémské světlo tam na tě čeká,<br>ať klid dnes najde i ten, kdo spěchá.\n\n<strong>Poznámka:</strong> Betlémské světlo je možné si vzít v čase 10:30–11:30, krabička s razítkem bude na místě v čase 10:00–12:00.", reseni: "Kaplička", mapa: "kaple Mouchnice" },
};
