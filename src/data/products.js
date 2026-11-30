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
// (a sentence), a `gallery` of three photos (the first one shown big) and `details` (what Bottega
// makes in that category). Draft text, to be filled in. The gallery photos are Pexels stand-ins
// too, cut to 4:3 (portrait ones from their middle) and resized to 800 and 1280 px, about 3 MB in
// all; they load only when a card is pointed at or opened. pexels.com/photo/ kitchens 7060820,
// 7147286, 4194847; wardrobes 6580395, 6487951, 7166555; living rooms 6636320, 13722886, 6020432;
// hallways 7031766, 6933762, 6508346; kids' rooms 7167274, 3932930, 7587810; offices 7534175,
// 31771715, 7534216.
export const products = [
  {
    title: "Kuhinje",
    text: "Raspored, elementi, radne ploče i ručke po meri vašeg prostora i načina na koji kuvate.",
    image: photo(kitchen800, kitchen1280),
    alt: "Kuhinja sa elementima u dekoru drveta i sivozelenim frontovima, sa šankom i barskim stolicama",
    details: [
      "Donji, gornji i visoki elementi",
      "Ostrva i šankovi",
      "Mesto za ugradne aparate i sudoperu",
      "Iverica ili medijapan, u dekoru po vašem izboru",
    ],
    about:
      "Kuhinju crtamo prema vašem prostoru i navikama: koliko kuvate, šta vam treba pri ruci i gde vam treba više radne površine.",
    gallery: [
      galleryPhoto(
        "kitchen-tall-units",
        "Kuhinja sa visokim elementima u dekoru drveta, ugradnom rernom i belim gornjim elementima",
      ),
      galleryPhoto(
        "kitchen-island",
        "Kuhinjsko ostrvo sa ugradnom pločom za kuvanje, a iza njega zid visokih elemenata u dekoru drveta",
      ),
      galleryPhoto("kitchen-handle", "Crna ručka na beloj fioci, izbliza"),
    ],
  },
  {
    title: "Plakari i garderoberi",
    text: "Ugradni plakari i garderoberi koji koriste svaki centimetar, sa unutrašnjošću po vašoj meri.",
    image: photo(wardrobes800, wardrobes1280),
    alt: "Garderober sa otvorenim policama u dekoru drveta, šipkama za vešanje i osvetljenjem",
    details: [
      "Ugradni plakari od poda do plafona",
      "Otvoreni garderoberi i garderobne sobe",
      "Klizna ili krilna vrata",
      "Police, fioke i šipke po vašem rasporedu",
    ],
    about:
      "Plakar pravimo za zid koji imate, od poda do plafona, a unutrašnjost prema onome što u njemu držite: koliko vešanja, polica i fioka.",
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
    details: [
      "TV komode i viseći elementi",
      "Police, regali i vitrine",
      "Komode i niski ormarići",
      "Skriven prostor za uređaje i kablove",
    ],
    about:
      "Dnevnu sobu opremamo tako da televizor, knjige, uređaji i sitnice imaju svoje mesto, a prostor ostane prozračan.",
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
    details: [
      "Ormari za jakne i obuću",
      "Cipelarnici i klupe sa fiokama",
      "Zidne obloge sa kukama i policama",
      "Rešenja za uske i kratke hodnike",
    ],
    about:
      "Predsoblje je prvo što vidite kad uđete. Pravimo ga tako da primi jakne, obuću i sitnice, i kad je hodnik uzak.",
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
    details: [
      "Kreveti, i oni na sprat",
      "Radni stolovi i police za knjige",
      "Ormari i komode",
      "Mesto za igračke, nadohvat deteta",
    ],
    about:
      "Dečiju sobu pravimo prema uzrastu i navikama deteta, sa dovoljno mesta za spavanje, učenje i igru.",
    gallery: [
      galleryPhoto("kids-room-shelves", "Dečija soba sa ugradnim osvetljenim policama iznad krevetca"),
      galleryPhoto("kids-room-nursery", "Bela polica sa pletenim kutijama pored krevetca"),
      galleryPhoto("kids-room-bed", "Dečija soba sa niskim krevetom i belim policama duž zida"),
    ],
  },
  {
    title: "Poslovni prostori",
    text: "Radni stolovi, ormari i pultovi po meri za kancelarije, lokale i ordinacije.",
    image: photo(office800, office1280),
    alt: "Kancelarija sa radnim pločama duž zidova i gornjim ormarima u dekoru drveta",
    details: [
      "Radni stolovi i radna mesta",
      "Ormari za dokumentaciju",
      "Recepcijski i prodajni pultovi",
      "Police i vitrine za lokale",
    ],
    about:
      "Kancelarije, lokale i ordinacije opremamo nameštajem koji odgovara poslu koji se u njima obavlja i utisku koji želite da ostavite.",
    gallery: [
      galleryPhoto("office-desks", "Kancelarija sa radnim stolovima u dekoru drveta i belim ormarima"),
      galleryPhoto("office-reception", "Recepcija sa pultom i zidom obloženim drvetom"),
      galleryPhoto("office-meeting", "Sala za sastanke sa policama i gornjim ormarima duž zida"),
    ],
  },
];
