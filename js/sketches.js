/*
  Sketchbook page: two carousels.
  SKETCHES = "Skicirka" (mixed media; keep techniques interleaved, not grouped).
  CLASSICS = "Klasika" (pencil studies).
  One entry = one image:  { src: "img/sketchbook/ime.webp", alt: "Kratek opis" }
  Images: cropped to the paper (no table or backdrop), about 1800 px on the long side.
  Digital drawings may have a transparent background; the carousel shows them on white.
*/

const SKETCHES = [
  { src: "img/sketchbook/portret-barvice.webp", alt: "Portret starca v barvnih voščenkah" },
  { src: "img/sketchbook/knjiznica.webp", alt: "Akvarel: dijaka v knjižnici" },
  { src: "img/sketchbook/breskev.webp", alt: "Breskev, digitalna ilustracija" },
  { src: "img/sketchbook/zmaj.webp", alt: "Tuš: zmaj med cvetovi" },
  { src: "img/sketchbook/orhideja.webp", alt: "Orhideja v živih barvah na rdeči podlagi" },
  { src: "img/sketchbook/grad-1.webp", alt: "Grad iz hišk in strojev, pokončna različica" },
  { src: "img/sketchbook/cvetovi.webp", alt: "Akvarel modrih cvetov s pečatom na riževem papirju" },
  { src: "img/sketchbook/zajtrk.webp", alt: "Tuš: fant in muca pri zajtrku" },
  { src: "img/sketchbook/portret-zelen.webp", alt: "Portret moškega s črno voščenko na zeleni podlagi" },
  { src: "img/sketchbook/glave.webp", alt: "Študije glave in senc z zapiski" },
  { src: "img/sketchbook/val.webp", alt: "Akvarel s tušem: domišljijski prizor nad valom" },
  { src: "img/sketchbook/ikigai.webp", alt: "Kaligrafija: 生き甲斐 (ikigai)" },
  { src: "img/sketchbook/roke.webp", alt: "Tuš: figura z rokami ob prsih" },
  { src: "img/sketchbook/obraza.webp", alt: "Akvarel: zelena obraza z rdečimi cvetovi" },
  { src: "img/sketchbook/portret-rdec.webp", alt: "Portret ženske s črno voščenko na rdeči podlagi" },
  { src: "img/sketchbook/obraz-1.webp", alt: "Skice obraza in oči" },
  { src: "img/sketchbook/ucilnica.webp", alt: "Tuš: učenci za klopmi v ptičji perspektivi" },
  { src: "img/sketchbook/ovcke.webp", alt: "Tri ovčke: mirna, zdolgočasena in obsedena" },
];

/* "Klasika": pencil studies shown in the carousel under the book. */
const CLASSICS = [
  { src: "img/klasika/klasika-01.webp", alt: "Mavčni odlitek glave" },
  { src: "img/klasika/klasika-02.webp", alt: "Torzo, študija mavčnega odlitka" },
  { src: "img/klasika/klasika-03.webp", alt: "Valj, prizma in stožec" },
  { src: "img/klasika/klasika-04.webp", alt: "Kocka, krogla in vrv" },
  { src: "img/klasika/klasika-05.webp", alt: "Lončka za rože" },
  { src: "img/klasika/klasika-06.webp", alt: "Kavni vrč, steklenička in draperija" },
  { src: "img/klasika/klasika-07.webp", alt: "Košara in french press" },
  { src: "img/klasika/klasika-08.webp", alt: "Dežnik" },
  { src: "img/klasika/klasika-09.webp", alt: "Roke s kozarcema" },
  { src: "img/klasika/klasika-11.webp", alt: "Hitra skica figure, pogled od zadaj" },
  { src: "img/klasika/klasika-12.webp", alt: "Hitra skica figure v profilu" },
  { src: "img/klasika/klasika-13.webp", alt: "Hitra skica figure v profilu z lokom" },
];
