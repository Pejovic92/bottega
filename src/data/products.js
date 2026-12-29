import kitchen800 from "../assets/products/kitchen-800.jpg";
import kitchen1280 from "../assets/products/kitchen-1280.jpg";
import wardrobes800 from "../assets/products/wardrobes-800.jpg";
import wardrobes1280 from "../assets/products/wardrobes-1280.jpg";
import livingRoom800 from "../assets/products/living-room-800.jpg";
import livingRoom1280 from "../assets/products/living-room-1280.jpg";
import hallway800 from "../assets/products/hallway-800.jpg";
import hallway1280 from "../assets/products/hallway-1280.jpg";
import kidsRoom800 from "../assets/products/kids-room-800.jpg";
import kidsRoom1280 from "../assets/products/kids-room-1280.jpg";
import office800 from "../assets/products/office-800.jpg";
import office1280 from "../assets/products/office-1280.jpg";

// `thumb` is the small copy, for places that show the photo small (the quote form).
const photo = (small, large) => ({ src: large, srcSet: `${small} 800w, ${large} 1280w`, thumb: small });

// The photos on the cards' backs, found by name: <name>-800.jpg and <name>-1280.jpg in
// src/assets/products.
const files = import.meta.glob("../assets/products/*.jpg", { eager: true, import: "default" });
const galleryPhoto = (name, alt) => {
  const small = files[`../assets/products/${name}-800.jpg`];
  const large = files[`../assets/products/${name}-1280.jpg`];
  if (!small || !large) throw new Error(`Missing product photo: ${name}`);
  return { ...photo(small, large), alt };
};

// What Bottega makes to measure, used by the products section, the footer and the quote form.
// Draft text, to be refined. No product is the main one, so they all get the same treatment.
// The photos are free stock images from Pexels (pexels.com/license: commercial use, no credit
// required), cut to 4:3 and resized to 800 and 1280 px; they stand in until there are photos of
// Bottega's own work: pexels.com/photo/ kitchen 6782576, wardrobes 6585745, living room 6527054,
// hallway 6312075, kids' room 7045846, office 33827333 (portrait, cut from its middle).
// The back of each card in the products section, which opens in the middle of the screen: `about`
// (a sentence), a `gallery` of three photos (the first one shown big) and two lists of
// { icon, text } lines, with icons from src/components/Icon/Icon.jsx: `offer`, what Bottega makes
// in that category ("Izrađujemo" on the back), and `materials`, the boards, hardware and lighting
// ("Materijal i okov"), mostly the same on every card, so they are shown smaller under it. What
// comes with every product (`everyProject`) is in neither: every back shows it apart, in a strip of
// its own. "Radni prostori" puts a work corner at home first and small offices second; bigger commercial fit-outs (reception desks, shops, surgeries) are
// left out on purpose, so the card doesn't promise them. `emphasis` (optional) are words in
// `about` set in the headings' brown Fraunces italic, like "vaš." in the band under the hero;
// index.html loads that italic only for the letters used, so new words may need them added there.
// The gallery photos are Pexels stand-ins too, cut to 4:3 (portrait ones from their middle) and
// resized to 800 and 1280 px, about 3 MB in all; they load only when a card is pointed at or
// opened. pexels.com/photo/ kitchens 7060820, 6508358, 5033522 (cut close around the drawer,
// leaving out the cooktop's maker's badge); wardrobes 6580395, 6487951, 7166555; living rooms
// 6636320, 13722886, 6020432; hallways 7031766, 6933762, 6508346; kids' rooms 7167274, 3932930,
// 7587810; work spaces 11056534 (portrait, the niche and the desk cut from it), 10099172,
// 7534175.

// `materials` lines that several cards share, so they read the same everywhere.
const boards = { icon: "boards", text: "Oplemenjena iverica i MDF, farban po RAL karti ili oplemenjen" };
const hardware = { icon: "hardware", text: "Okov birate vi, prema budžetu, a svaki koji nudimo je proveren" };
const ledLight = { icon: "light", text: "Ugradna LED rasveta" };

// What comes with every product, the same on every card's back, where it stands apart from the
// list: a short `title` and a `note` under it. The non-breaking space keeps "20 dana" together where
// the title has to wrap (phones).
export const everyProject = [
  { icon: "measure", title: "Besplatno merenje", note: "na licu mesta" },
  { icon: "cube", title: "3D prikaz", note: "pre izrade" },
  { icon: "deadline", title: "Oko 20\u00a0dana", note: "rok izrade od dogovora" },
];

export const products = [
  {
    title: "Kuhinje",
    text: "Raspored, elementi, radne ploče i ručke po meri vašeg prostora i načina na koji kuvate.",
    image: photo(kitchen800, kitchen1280),
    alt: "Kuhinja sa elementima u dekoru drveta i sivozelenim frontovima, sa šankom i barskim stolicama",
    offer: [
      { icon: "shape", text: "Pravolinijske, u obliku slova L ili U, sa šankom ili sa ostrvom" },
      {
        icon: "connect",
        text: "Ugradnja svih uređaja i priključci za vodu, kanalizaciju i struju, uključeni u cenu",
      },
    ],
    materials: [
      { icon: "boards", text: "Oplemenjena ili furnirana iverica i MDF, farban po RAL karti ili oplemenjen" },
      { icon: "worktop", text: "Radne ploče: standardne od iverice, kompakt, kvarcne ili granitne" },
      hardware,
      ledLight,
    ],
    about:
      "Kuhinju ne osmišljavamo umesto vas, nego sa vama: čujemo šta želite, predložimo šta iz iskustva znamo da radi i zajedno nađemo rešenje.",
    emphasis: "sa vama",
    gallery: [
      galleryPhoto(
        "kitchen-tall-units",
        "Kuhinja sa visokim elementima u dekoru drveta, ugradnom rernom i belim gornjim elementima",
      ),
      galleryPhoto(
        "kitchen-white",
        "Bela kuhinja sa radnom pločom i zidnom oblogom u dekoru drveta, crnim ručkama i šankom",
      ),
      galleryPhoto("kitchen-drawer", "Otvorena fioka sa drvenim uloškom za pribor za jelo"),
    ],
  },
  {
    title: "Plakari i garderoberi",
    text: "Ugradni plakari i garderoberi koji koriste svaki centimetar, sa unutrašnjošću po vašoj meri.",
    image: photo(wardrobes800, wardrobes1280),
    alt: "Garderober sa otvorenim policama u dekoru drveta, šipkama za vešanje i osvetljenjem",
    offer: [
      {
        icon: "hanger",
        text: "Američki plakari sa kliznim vratima, klasični sa krilnim vratima i walk-in garderoberi",
      },
      {
        icon: "interior",
        text: "Unutrašnjost po meri: police, fioke, šipke, izvlačni cipelarnici i spuštajuće šipke za vešanje (pantografi)",
      },
      { icon: "door", text: "Vrata sa ogledalom, staklom ili u dekoru" },
    ],
    materials: [boards, hardware, ledLight],
    about:
      "Dobar plakar se ne prepoznaje po vratima, nego po tome koliko lako nađete ono što tražite. Zato unutrašnjost raspoređujemo prema vašim stvarima.",
    emphasis: "koliko lako nađete",
    gallery: [
      galleryPhoto("wardrobes-walk-in", "Garderobna soba sa sivim elementima, policama u dekoru drveta, fiokama i osvetljenjem"),
      galleryPhoto("wardrobes-bedroom", "Ugradni plakar u dekoru drveta pored kreveta, sa otvorenim policama i zavesom umesto vrata"),
      galleryPhoto("wardrobes-white", "Beli garderober sa otvorenim policama, šipkama za vešanje i fiokama"),
    ],
  },
  {
    title: "Dnevne sobe",
    text: "TV komode, police i vitrine koje se uklapaju u prostor i drže sve na svom mestu.",
    image: photo(livingRoom800, livingRoom1280),
    alt: "Dnevna soba sa TV komodom, visećim policama i visokim elementom u bež tonu",
    offer: [
      { icon: "tv", text: "TV komode" },
      { icon: "books", text: "Biblioteke, police i vitrine" },
      { icon: "dresser", text: "Komode i niski ormarići" },
      { icon: "slats", text: "Zidne obloge i paneli od letvica" },
    ],
    materials: [
      boards,
      {
        icon: "glass",
        text: "Stakleni frontovi u aluminijumskom ramu, sa Stopsol, Parsol ili običnim staklom",
      },
      hardware,
      ledLight,
    ],
    about:
      "Dnevnu sobu ne punimo nameštajem, nego pravimo mesta za ono što vam treba: televizor, knjige i sitnice, a soba ostaje prozračna.",
    emphasis: "pravimo mesta",
    gallery: [
      galleryPhoto("living-room-tv-wall", "Dnevna soba sa niskom TV komodom i visećim elementom u tamnom dekoru drveta"),
      galleryPhoto("living-room-dark", "Crni TV zid sa osvetljenim policama sa strane"),
      galleryPhoto("living-room-console", "Televizor na zidu iznad niske drvene klupe"),
    ],
  },
  {
    title: "Predsoblja",
    text: "Mesto za jakne, obuću i sitnice, praktično složeno čak i u najužem hodniku.",
    image: photo(hallway800, hallway1280),
    alt: "Predsoblje sa klupom i fiokama, a iznad nje zidna obloga od letvica sa kukama",
    offer: [
      {
        icon: "hanger",
        text: "Plakari za jakne i obuću, od poda do plafona, sa kliznim ili krilnim vratima",
      },
      { icon: "shoe", text: "Cipelarnici, i plitki, sa preklopnim (kip) vratima, za najuže hodnike" },
      { icon: "seat", text: "Klupe za obuvanje, sa fiokama ili prostorom za odlaganje ispod" },
      { icon: "key", text: "Zidne obloge sa kukama i policama, za jakne, torbe i ključeve" },
      { icon: "fullWidth", text: "Plakar sa kliznim vratima preko cele dužine hodnika" },
    ],
    materials: [boards, hardware, ledLight],
    about:
      "Predsoblje je prvo što vidite kad uđete i poslednje kad izlazite. Zato ga pravimo tako da jakne, obuća, ključevi i torbe imaju svoje mesto.",
    emphasis: "prvo što vidite",
    gallery: [
      galleryPhoto("hallway-mirror-wardrobe", "Hodnik sa ugradnim plakarom sa ogledalima na kliznim vratima"),
      galleryPhoto("hallway-bench", "Belo predsoblje sa visećim ormarićem, klupom i visokim plakarom"),
      galleryPhoto("hallway-sliding-door", "Plakar sa kliznim vratima, šipkom za vešanje i belim fiokama"),
    ],
  },
  {
    title: "Dečije sobe",
    text: "Kreveti, radni stolovi i ormari prilagođeni uzrastu deteta i prostoru koji imate.",
    image: photo(kidsRoom800, kidsRoom1280),
    alt: "Dečija soba sa krevetom na sprat, policama i belim ormarom",
    offer: [
      { icon: "bed", text: "Kreveti" },
      { icon: "desk", text: "Radni stolovi i police za knjige, za učenje i školu" },
      {
        icon: "hanger",
        text: "Ormari i komode, sa šipkama i policama na visini do koje dete može da dohvati",
      },
      { icon: "toy", text: "Prostor za igračke: niske police, kutije i fioke, nadohvat deteta" },
      {
        icon: "twoKids",
        text: "Sobe za dvoje dece, sa mestom za dva kreveta, dva stola i duplo više stvari",
      },
      {
        icon: "safety",
        text: "Zaobljene ivice, prigušivači na vratima i fiokama i nameštaj pričvršćen za zid",
      },
    ],
    materials: [boards, hardware, ledLight],
    about:
      "Deca brzo rastu, pa sobu planiramo tako da može da raste zajedno sa njima, od prvih igračaka do radnog stola za školu.",
    emphasis: "raste zajedno sa njima",
    gallery: [
      galleryPhoto("kids-room-shelves", "Dečija soba sa ugradnim osvetljenim policama iznad krevetca"),
      galleryPhoto("kids-room-nursery", "Bela polica sa pletenim kutijama pored krevetca"),
      galleryPhoto("kids-room-bed", "Dečija soba sa niskim krevetom i belim policama duž zida"),
    ],
  },
  {
    title: "Radni prostori",
    text: "Radni sto, police i ormari po meri, za radnu sobu kod kuće ili manju kancelariju.",
    image: photo(office800, office1280),
    alt: "Kancelarija sa radnim pločama duž zidova i gornjim ormarima u dekoru drveta",
    offer: [
      { icon: "desk", text: "Radni stolovi za jednu osobu ili ceo tim" },
      { icon: "books", text: "Police i biblioteke iznad i oko stola" },
      { icon: "documents", text: "Ormari i fioke za dokumentaciju, sa bravom" },
      { icon: "nook", text: "Radni kutak u niši, ispod kosine ili u delu dnevne sobe" },
      { icon: "office", text: "Opremanje manjih kancelarija: radna mesta i ormari" },
    ],
    materials: [boards, hardware, ledLight],
    about: "Dobar radni prostor radi za vas: sve je nadohvat ruke, bilo da radite od kuće ili u kancelariji.",
    emphasis: "radi za vas",
    gallery: [
      galleryPhoto("home-office-nook", "Radni kutak u niši, sa policama sa obe strane i stolom sa fiokama"),
      galleryPhoto("home-office-shelves", "Radni sto ispod zidnih polica sa pletenim kutijama"),
      galleryPhoto("office-desks", "Kancelarija sa radnim stolovima u dekoru drveta i belim ormarima"),
    ],
  },
];
