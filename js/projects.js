/*
  All portfolio projects live here. The order of this list is the order on the site.

  Each project:
    slug      – used in the address, e.g. index.html#od-cveta-do-cipke (letters, digits, hyphens)
    title     – { sl, en }
    type      – { sl, en }  short label shown on the card
    tags      – filter keys: "identity", "print", "photo", "digital", "illustration"
    year      – shown on the card and project page (leave "" if unknown)
    cover     – image for the card
    meta      – optional list of [label, value] rows on the project page, both { sl, en }
    lead      – { sl, en } opening paragraph
    blocks    – the page, top to bottom. Block kinds:
                { img: "path", alt: "…" }               one wide image
                { imgs: ["a", "b", …], alt: "…" }       a row of images (2–4)
                { h: { sl, en }, p: { sl, en } }        heading + paragraph (h is optional)
*/

const PROJECTS = [
  {
    slug: "breada-studio",
    title: { sl: "BREADa studio", en: "BREADa studio" },
    type: { sl: "Fotografija", en: "Photography" },
    tags: ["photo"],
    year: "2026",
    cover: "img/breada/breada-16.webp",
    meta: [
      [{ sl: "Ekipa", en: "Team" }, { sl: "Lea Jazbinšek in Marcel Žgajnar", en: "Lea Jazbinšek and Marcel Žgajnar" }],
      [{ sl: "Naročnik", en: "Client" }, { sl: "BREADa studio, pekarna", en: "BREADa studio, bakery" }],
    ],
    lead: {
      sl: "Fotografirali smo peko Ajdo pri delu v BREADa studiu: proces od testa do končnega izdelka. Fotografije so namenjene Instagramu in spletni strani pekarne, zato imajo vse enoten slog.",
      en: "We photographed baker Ajda at work in BREADa studio, following the process from dough to finished pastry. The photos are made for the bakery’s Instagram and website, so they share one consistent style.",
    },
    blocks: [
      { img: "img/breada/breada-15.webp", alt: "Posipanje sladkorja po cimetovih zvitkih" },
      { h: { sl: "Pristop", en: "Approach" }, p: { sl: "Delo, ne poziranje. Pred snemanjem sva pripravila analizo stila in načrt petnajstih kadrov: mehka svetloba z okna, plitva globinska ostrina in topli rjavi toni. Prednost je imela produktna fotografija, poudarek pa pekarna kot prizorišče.", en: "Work, not posing. Before the shoot we wrote a style analysis and a plan of fifteen shots: soft window light, shallow depth of field and warm brown tones. Product photography came first, with the bakery itself as the stage." } },
      { carousel: Array.from({ length: 26 }, (_, i) => `img/breada/breada-${i + 1}.webp`), alt: "Fotografija iz serije BREADa studio" },
      { h: { sl: "Oprema", en: "Equipment" }, p: { sl: "Nikon Z6 II z objektivoma NIKKOR Z 24–200 mm f/4–6.3 VR in NIKKOR Z 35 mm f/1.8 S. Obdelava v Adobe Lightroom Classic.", en: "Nikon Z6 II with NIKKOR Z 24–200 mm f/4–6.3 VR and NIKKOR Z 35 mm f/1.8 S lenses. Edited in Adobe Lightroom Classic." } },
      { h: { sl: "Izzivi", en: "Challenges" }, p: { sl: "V pekarni je bilo svetlobe manj, kot sva načrtovala, zato sva večino kadrov posnela pri ISO 2000 do 16000 in pri tem pazila, da šum ne prekrije tekstur testa. Zoom objektiv se odpre le do f/6.3, zato sva plitvo ostrino dosegla z dolgo goriščnico in bližino, ne z odprto zaslonko.", en: "There was less light in the bakery than we had planned, so most frames were shot at ISO 2000 to 16000, while keeping noise from swallowing the texture of the dough. The zoom only opens to f/6.3, so we got shallow focus from long focal lengths and getting close rather than from a wide aperture." } },
    ],
  },

  {
    slug: "premiki",
    title: { sl: "Premiki", en: "Movements" },
    type: { sl: "Grafika, plakat", en: "Print, poster" },
    tags: ["print", "illustration"],
    year: "2026",
    cover: "img/premiki/koncni-50x70.webp",
    meta: [
      [{ sl: "Kontekst", en: "Context" }, { sl: "Študijski projekt, NTF", en: "University project, NTF" }],
      [{ sl: "Formati", en: "Formats" }, { sl: "47 × 140 cm, 50 × 70 cm", en: "47 × 140 cm, 50 × 70 cm" }],
    ],
    lead: {
      sl: "Grafika na temo premikov, ki iz naključne vintage embalaže Delamaris prevzame barve in grafične elemente. Plesalci se držijo za roke in se vrtinčijo v dva kroga, ki se skoraj povežeta. Ples se nadaljuje v svetlobi v projektu Premiki 2: Svetlobna gverila.",
      en: "A print on the theme of movement that borrows colours and graphic elements from random vintage Delamaris packaging. Dancers hold hands and swirl into two circles that almost join. The dance continues in light in Movements 2: Light Guerrilla.",
    },
    blocks: [
      { img: "img/premiki/koncni-47x140.webp", alt: "Končna grafika 47 × 140 cm: rdeči plesalci v dveh krogih na zelenem trikotnem rastru, med njima temna iskra" },
      { imgs: ["img/premiki/koncni-50x70.webp", "img/premiki/koncni-50x70-diagonala.webp"], alt: "Končni različici 50 × 70 cm, pokončna in diagonalna" },
      { h: { sl: "Ozadje naloge", en: "The brief" }, p: { sl: "Naloga je bila na formatu 47 × 140 cm oblikovati grafiko na temo premikov, ki iz naključnih vintage embalaž Delamaris prevzame barve ali katerikoli drug element. Barve sem vzela z embalaže Gospodinje, okrogline paradižnikov pa so izhodišče za gibanje plesalcev. Trikotniki v zrnatem ozadju izhajajo iz dizajna mlete pražene kave.", en: "The brief was to design a 47 × 140 cm print on the theme of movement that takes colours or any other element from random vintage Delamaris packaging. I took the colours from the Gospodinje label, and the round shapes of its tomatoes became the starting point for the dancers’ movement. The grainy triangles in the background come from the ground roast coffee packaging." } },
      { mosaic: ["img/premiki/izvirnik-3.webp", "img/premiki/izvirnik-1.webp", "img/premiki/izvirnik-4.webp"], alt: "Izhodiščne embalaže Delamaris: Gospodinje, mleta pražena kava in instant kava" },
      { h: { sl: "Kompozicija", en: "Composition" }, p: { sl: "Plesalci, ki se držijo za roke, izražajo kontinuiteto: kroga se skoraj povežeta. V sredini je nazobčana oblika, iskra, ki doda žarišče. Tako pogled vodijo tri točke, dva kroga plesalcev in iskra.", en: "Dancers holding hands express continuity: the two circles almost connect. In the middle sits a jagged shape, a spark, that adds a focal point. The eye is led by three points: the two circles of dancers and the spark." } },
      { h: { sl: "Asseti in različice", en: "Assets and versions" }, p: { sl: "Motivi, izluščeni iz embalaže, in tri vmesne različice postavitve.", en: "Motifs taken from the packaging, and three in-between versions of the layout." } },
      { imgs: ["img/premiki/motiv-1.webp", "img/premiki/motiv-2.webp", "img/premiki/motiv-3.webp", "img/premiki/motiv-4.webp"], alt: "Motivi, izluščeni iz embalaže" },
      { imgs: ["img/premiki/verzija-iskra.webp", "img/premiki/trak-1.webp", "img/premiki/trak-3.webp"], alt: "Tri vmesne različice ozkega formata" },
    ],
  },

  {
    slug: "premiki-2-svetlobna-gverila",
    title: { sl: "Premiki 2: Svetlobna gverila", en: "Movements 2: Light Guerrilla" },
    type: { sl: "Svetlobna grafika", en: "Light-reactive print" },
    tags: ["illustration", "print"],
    year: "2026",
    cover: "img/gverila/grafika.webp",
    meta: [
      [{ sl: "V sodelovanju z", en: "In collaboration with" }, { sl: "Svetlobna gverila Ljubljana", en: "Svetlobna gverila (Light Guerrilla) Ljubljana" }],
      [{ sl: "Razstava", en: "Exhibition" }, { sl: "Ljubljana, začetek 2027", en: "Ljubljana, early 2027" }],
    ],
    lead: {
      sl: "Nadaljevanje Premikov, ustvarjeno v sodelovanju s festivalom Svetlobna gverila Ljubljana. Plesalci iz prve grafike so razstavljeni na tri barvne sloje, ki se pod različno svetlobo pokažejo ali skrijejo. Izdelki bodo razstavljeni v Ljubljani v začetku leta 2027.",
      en: "A continuation of Movements, made in collaboration with the Svetlobna gverila (Light Guerrilla) festival in Ljubljana. The dancers from the first print are split into three colour layers that appear or disappear under different light. The pieces will be exhibited in Ljubljana in early 2027.",
    },
    blocks: [
      { imgs: ["img/gverila/grafika.webp", "img/gverila/sloj-cian.webp", "img/gverila/sloj-magenta.webp", "img/gverila/sloj-rumen.webp"], alt: "Grafika z vsemi sloji ter posamezni sloji: cian, magenta, rumen" },
      { h: { sl: "Barve v svetlobi", en: "Colour in light" }, p: { sl: "Barve se v svetlobi ne mešajo tako kot barve na papirju: svetloba se sešteva (aditivno mešanje), pigmenti pa svetlobo odvzemajo (subtraktivno mešanje). Na tem temelji grafika. Cian plesalci, magenta okostja in rumeni žarki so natisnjeni drug čez drugega, barvna svetloba pa izbere, kateri sloj bo viden.", en: "Colours don’t mix in light the way they do on paper: light adds up (additive mixing), while pigments take light away (subtractive mixing). The print is built on this. Cyan dancers, magenta skeletons and yellow starbursts are printed on top of each other, and coloured light chooses which layer you see." } },
      { img: "img/gverila/rgb-luci.gif", alt: "Grafika pod rdečo, zeleno in modro svetlobo, ki se izmenjujejo (simulacija)" },
      { h: { sl: "Pod rdečo, zeleno in modro", en: "Under red, green and blue" }, p: { sl: "Pod rdečo lučjo se izrišejo plesalci, pod zeleno okostja, pod modro žarki. Pri delu s svetlobo je ključno eksperimentiranje, zato je grafika nastajala skozi več različic.", en: "Red light brings out the dancers, green the skeletons, blue the starbursts. Working with light depends on experimenting, so the print went through several versions." } },
    ],
  },

  {
    slug: "prosto",
    title: { sl: "Prosto", en: "Prosto" },
    type: { sl: "UX/UI, aplikacija", en: "UX/UI, mobile app" },
    tags: ["digital", "identity"],
    year: "2026",
    cover: "img/prosto/mockup.webp",
    meta: [
      [{ sl: "Ekipa", en: "Team" }, { sl: "Lea Jazbinšek, Maks Tomše, Gaja Kolenc", en: "Lea Jazbinšek, Maks Tomše, Gaja Kolenc" }],
      [{ sl: "Kontekst", en: "Context" }, { sl: "Študijski projekt, NTF", en: "University project, NTF" }],
    ],
    lead: {
      sl: "Študenti, ki čakajo na sobo v študentskem domu, poznajo svoje mesto na prednostni listi, ne vedo pa, kdaj bodo na vrsti. Prosto je aplikacija, ki najprej odgovori na vprašanje »kdaj« in študenta vodi od obvestila do vselitve.",
      en: "Students waiting for a dorm room know their place on the waiting list but not when their turn will come. Prosto is an app that answers “when?” first and guides students from the notice to move-in day.",
    },
    blocks: [
      { img: "img/prosto/naslovnica.webp", alt: "Logotip Prosto na vijolični podlagi" },
      { h: { sl: "Raziskava", en: "Research" }, p: { sl: "Pregledali smo javne vire in izvedli simulirano fokusno skupino. Pokazale so se tri težave: ni časovnega okvira, obvestila so redka in raztresena med eVŠ, spletno stran doma in e-pošto, poziv na vselitev pa pride nenadoma.", en: "We reviewed public sources and ran a simulated focus group. Three problems stood out: there is no timeframe, notices are rare and scattered across the eVŠ portal, the dorm’s website and email, and the call to move in arrives suddenly." } },
      { img: "img/prosto/raziskava.webp", alt: "Izjave študentov iz raziskave" },
      { imgs: ["img/prosto/arhitektura.webp", "img/prosto/tok.webp"], alt: "Informacijska arhitektura in uporabniški tok" },
      { imgs: ["img/prosto/wireframe.webp", "img/prosto/lofi.webp"], alt: "Wireframe in lo-fi zasnova" },
      { h: { sl: "Podoba", en: "Visual identity" }, p: { sl: "Znak sestavljajo štirje kvadratki, od katerih je en drugačen: prosto mesto. Vijolična nosi znamko, limetina označuje prosto. Za naslove smo izbrali Plus Jakarta Sans, za besedilo in gumbe Inter.", en: "The mark is four squares, one of them different: the free spot. Violet carries the brand, lime marks what is free. Headings are set in Plus Jakarta Sans, body text and buttons in Inter." } },
      { imgs: ["img/prosto/podoba.webp", "img/prosto/tipografija.webp"], alt: "Barvna paleta in tipografija" },
      { img: "img/prosto/mockup.webp", alt: "Aplikacija Prosto na dveh telefonih" },
    ],
  },

  {
    slug: "zasita-orhideja",
    title: { sl: "Zašita orhideja", en: "Sewn-Shut Orchid" },
    type: { sl: "Predloga za tkano preprogo", en: "Design for a woven rug" },
    tags: ["illustration"],
    year: "2026",
    cover: "img/orhideja/plakat.webp",
    meta: [
      [{ sl: "Tema", en: "Theme" }, { sl: "Feminizem", en: "Feminism" }],
      [{ sl: "Projekt", en: "Project" }, { sl: "HUD", en: "HUD" }],
      [{ sl: "Izvedba", en: "Medium" }, { sl: "Tkana preproga za razstavo (v nastajanju)", en: "Woven rug for an exhibition (in progress)" }],
    ],
    lead: {
      sl: "Predloga za tkano preprogo na temo feminizma, ki bo v okviru projekta HUD nastala kot tkan izdelek za razstavo. Orhideja, pogost simbol ženskosti, je zašita kot metafora, da so ženske še danes zatirane, čeprav je feminizem na Zahodu razširjen in samoumeven.",
      en: "A design for a woven rug on the theme of feminism, which will become a woven piece for an exhibition as part of the HUD project. An orchid, a common symbol of womanhood, is sewn shut as a metaphor: women are still oppressed today, even though feminism is widespread and taken for granted in the West.",
    },
    blocks: [
      { img: "img/orhideja/plakat.webp", alt: "Pikselna orhideja z zašitim cvetom na rdeči podlagi" },
      { h: { sl: "Šiv", en: "The stitch" }, p: { sl: "Šiv čez sredino cveta predstavlja klitoridektomijo, obrezovanje ženskih spolovil, ki se v svetu še vedno izvaja. Rdeče ozadje je namenoma neprijetno, grdo in spominja na kri. Pikselna mreža sledi logiki tkanja, saj vsak kvadratek postane ena točka v preprogi.", en: "The stitch across the centre of the flower stands for clitoridectomy, female genital cutting that is still practised around the world. The red background is deliberately unpleasant, ugly, and recalls blood. The pixel grid follows the logic of weaving: every square becomes one point in the rug." } },
    ],
  },

  {
    slug: "utrip",
    title: { sl: "Utrip", en: "Utrip" },
    type: { sl: "Glasilo, prelom", en: "Newsletter, editorial layout" },
    tags: ["print"],
    year: "2026",
    cover: "img/utrip/naslovnica-drevo.webp",
    meta: [
      [{ sl: "Naročnik", en: "Client" }, { sl: "Društvo invalidov Sevnica", en: "Disabled People’s Association Sevnica" }],
      [{ sl: "Obseg", en: "Extent" }, { sl: "24 strani, tisk", en: "24 pages, print" }],
    ],
    lead: {
      sl: "Interno glasilo Društva invalidov Sevnica, ki ga člani dobijo enkrat letno. Bralci so večinoma starejši, zato so prelom, velikost pisave in kontrast podrejeni berljivosti.",
      en: "The annual internal newsletter of the Disabled People’s Association in Sevnica. Most readers are older, so the layout, type size and contrast all put legibility first.",
    },
    blocks: [
      { imgs: ["img/utrip/naslovnica.webp", "img/utrip/spread-4-5.webp"], ratios: [0.707, 1.414], alt: "Naslovnica in kazalo" },
      { img: "img/utrip/spread-8-9.webp", alt: "Dvostranski razpored s člankom in ilustracijo drevesa" },
      { img: "img/utrip/spread-6-7.webp", alt: "Koledar aktivnosti in razpored terminov" },
      { img: "img/utrip/spread-10-11.webp", alt: "Reportaža s fotografijami članov" },
    ],
  },

  {
    slug: "cvetlicarna-viktorija",
    title: { sl: "Cvetličarna Viktorija", en: "Cvetličarna Viktorija" },
    type: { sl: "Logotip", en: "Logo" },
    tags: ["identity"],
    year: "",
    cover: "img/viktorija/logo.webp",
    meta: [[{ sl: "Naročnik", en: "Client" }, { sl: "Cvetličarna Viktorija", en: "Cvetličarna Viktorija, florist" }]],
    lead: {
      sl: "Logotip za majhno cvetličarno, katere lastnica je tudi vešča rokodelka. Število 3 ji veliko pomeni, osebno in poslovno, saj je cvetličarna na naslovu Planinska cesta 3.",
      en: "A logo for a small florist whose owner is also a skilled craftswoman. The number 3 means a lot to her, personally and in business, since the shop is at Planinska cesta 3.",
    },
    blocks: [
      { img: "img/viktorija/logo.webp", alt: "Logotip Cvetličarna Viktorija" },
      { h: { sl: "Simbol", en: "The symbol" }, p: { sl: "Dlani držijo cvet s tremi cvetovi, ki skupaj tvorijo mehko cvetočo obliko. Trije cvetovi pomenijo preteklost, sedanjost in prihodnost cvetličarne, ki deluje že več kot 30 let. Ime je zapisano v eleganten, a berljiv antikvi, ki uravnoteži mehko obliko znaka.", en: "Open hands hold a stem with three blossoms that form one soft, blooming shape. The three blossoms stand for the past, present and future of a shop that has been open for over 30 years. The name is set in an elegant but legible serif that balances the soft mark." } },
      { imgs: ["img/viktorija/konstrukcija.webp", "img/viktorija/razvoj.webp"], alt: "Konstrukcija in razvoj znaka" },
    ],
  },

  {
    slug: "kava",
    title: { sl: "Kava", en: "Kava" },
    type: { sl: "Celostna podoba", en: "Brand identity" },
    tags: ["identity", "print"],
    year: "",
    cover: "img/kava/naslovnica.webp",
    meta: [
      [{ sl: "Kontekst", en: "Context" }, { sl: "Študijski projekt, NTF", en: "Student project, NTF" }],
      [{ sl: "Orodja", en: "Tools" }, { sl: "Illustrator, InDesign, Photoshop", en: "Illustrator, InDesign, Photoshop" }],
    ],
    lead: {
      sl: "Celostna grafična podoba za produkt, kavo. Cilj je bil ustvariti preprost in povezan vizualni sistem iz nekaj močnih elementov: znaka, ročno risanih ilustracij in jasne barvne palete.",
      en: "A visual identity for a product: coffee. The aim was a simple, coherent visual system built from a few strong elements: a mark, hand-drawn illustrations and a clear colour palette.",
    },
    blocks: [
      { split: ["img/kava/kuhalnik-poln.webp", "img/kava/kuhalnik-obris.webp"], layout: "row cutout small", flip: true, alt: "Moka kuhalnik z debelo in tanko linijo", h: { sl: "Debela in tanka linija", en: "Bold and fine line" }, p: { sl: "Osrednji motiv je ročno narisan moka kuhalnik, ki ga skoraj vsak pozna iz domače kuhinje. Debela linija je čitljiva tudi majhna in na daljavo, tanka pa je bolj natančna za večje formate. Iz kuhalnika nastane tudi vzorec.", en: "The central motif is a hand-drawn moka pot that almost everyone knows from their own kitchen. The bold line stays legible small and from a distance, while the fine one is more detailed for larger formats. The pot also becomes a pattern." } },
      { split: ["img/kava/vejica-obris.webp"], layout: "single cutout", alt: "Obrisna vejica kavovca z zrni in cvetovi", h: { sl: "Kavovec", en: "The coffee plant" }, p: { sl: "Kuhalnik predstavlja pripravo kave, vejice kavovca z zrni in cvetovi pa njen izvor. Uporabne so tudi kot okras ob robovih.", en: "The pot stands for making coffee; branches of the coffee plant, with cherries and blossoms, stand for where it comes from. They also work as decoration along the edges." } },
      { split: ["img/kava/animacija.gif"], flip: true, alt: "Animacija znaka v štirih barvnih različicah", h: { sl: "Znak", en: "The mark" }, p: { sl: "Znak sestavljata obe črki »a« iz besede kava, povezani v eno neprekinjeno linijo. Je dovolj preprost, da deluje majhen na vizitki in velik kot grafični element čez celo površino. Celoten sistem uporablja največ dve pisavi.", en: "The mark is built from the two letters “a” in the word kava, joined into one continuous line. It is simple enough to work small on a business card and large as a graphic element across a whole surface. The whole system uses no more than two typefaces." } },
      { split: ["img/kava/plakat.webp"], alt: "Pregled sistema: barve, znak, napis, kuhalnik in vzorec", h: { sl: "Barve", en: "Colour" }, p: { sl: "Paleta sledi kavi: od temno rjave praženih zrn do kremne barve mlečne pene. Rdeča je edini poudarek in je prihranjena za napis ter vzorec, da izstopi.", en: "The palette follows coffee itself: from the dark brown of roasted beans to the cream of milk foam. Red is the only accent, saved for the wordmark and the pattern so it stands out." } },
      { split: ["img/kava/kljucna-podoba.webp"], flip: true, alt: "Ključna podoba: kuhalniki, znak in napis kava čez fotografijo kave, ki teče v skodelico", h: { sl: "Vse skupaj", en: "All together" }, p: { sl: "V ključni podobi se elementi povežejo s fotografijo: kuhalniki, znak in napis sledijo curku kave od aparata do skodelice.", en: "In the key visual the elements meet a photograph: the pots, the mark and the wordmark follow the stream of coffee from the machine down to the cup." } },
    ],
  },

  {
    slug: "razumnih-20",
    title: { sl: "Razumnih 20", en: "Razumnih 20" },
    type: { sl: "Ilustriran plakat", en: "Illustrated poster" },
    tags: ["illustration", "print"],
    year: "2025",
    cover: "img/razumnih/mockup.webp",
    meta: [[{ sl: "Kontekst", en: "Context" }, { sl: "Praksa, Razum d.o.o.", en: "Internship, Razum d.o.o." }]],
    lead: {
      sl: "Plakat za interni dogodek ob 20. obletnici podjetja, na katerem so presenečenje pripravili glasbeni nastopi. Maskota podjetja je opica, zato sem jo narisala z električno bas kitaro.",
      en: "A poster for the company’s internal 20th anniversary party, where live music was the surprise. The company mascot is a monkey, so I drew it playing an electric bass.",
    },
    blocks: [
      { imgs: ["img/razumnih/ilustracija.webp", "img/razumnih/plakat-tisk.webp"], alt: "Ilustracija opice z bas kitaro in plakat, pripravljen za tisk" },
      { h: { sl: "Proces", en: "Process" }, p: { sl: "Skica v Procreate, vektorizacija v Illustratorju, prelom in priprava za tisk v InDesignu (CMYK, 3 mm dodatka za porezavo, 300 DPI). Komplementarna modra podlaga poudari oranžno in črno barvo podjetja.", en: "Sketched in Procreate, vectorised in Illustrator, laid out and prepared for print in InDesign (CMYK, 3 mm bleed, 300 DPI). A complementary blue background makes the company’s orange and black stand out." } },
      { video: "video/razumnih-proces.mp4", alt: "Timelapse risanja opice v Procreate" },
    ],
  },
];
