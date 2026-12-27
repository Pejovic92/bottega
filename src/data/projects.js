// Bottega's finished work: the gallery page (/radovi) and the "Naši radovi" band on the home page.
// One entry per project (a room or a piece in one home), with its photos:
// - `slug`: its address, /radovi/<slug>;
// - `title`;
// - `place`: only the town, never the client's name;
// - `category`: one of the product titles in src/data/products.js, so the gallery's filter
//   matches the products section;
// - `featured`: shown on the home page too (four of them, of four different kinds);
// - `media`: the photos, and at most one short video, in the order they are shown. The first one
//   is the cover and has to be a photo. A photo has 800 and 1280px copies, its size and an `alt`;
//   a video (`type: "video"`) is one MP4 with a poster (its first frame, also its small picture in
//   the project view's strip), its size and an `alt` saying what it shows.
//
// STAND-INS: until there are photos of Bottega's own finished pieces, these projects are made up
// from the Pexels photos on the product cards (src/assets/products; where each one is from is in
// src/data/products.js), grouped by kind, so the titles and places are placeholders too. Those
// photos are 4:3 landscape. Bottega's own are 3:4 portrait, the shape the gallery's covers are
// cut to, so the stand-ins lose their sides on the covers; the project view shows them whole.
// The real photos go the same way as the slideshow's: originals in src/assets/radovi (not
// committed), 800 and 1280px copies with generic names in src/assets/projects (`ownPhoto`).
// The first four are the green kitchen's (kuhinjaMDF1, kuhinjaMdf2, kuhinjaMDF3 and kuhinjaMDF4,
// retouched: things on the worktops, the bar and the shelves, their shadows, and the logo removed;
// the pots in the drawers stay, they show what the drawers are for); its other three photos are
// still stand-ins. "Američki plakar" has only Bottega's own photos (AmerickiPlakar1 to 4; the first
// three were stored sideways and are turned upright, the fourth had the logo removed; 5 is the same
// shot as 3, so it isn't used). Retouched: the mirrors reflected the unfinished room (paint
// buckets, boards, a leaning mirror, a vacuum cleaner, cables), so that clutter and its
// reflections in the floor were removed from all four. "Cipelarnik" has only Bottega's own photos
// too (Cipelar1 to 3, stored sideways and turned upright). Retouched: the barcode stickers on the
// doors, the clutter seen through the doorway and a tripod leg (1), a plastic bag on the floor by
// the wall (2), a small box, screws and a pencil on the shelves and the dust on the bottom panel (3).
// Videos: 10 to 20 seconds of something a photo can't show (fronts sliding or opening, lighting
// coming on, a walk past the piece), filmed on a phone. The web copy has no sound and no metadata,
// 30 frames a second, H.264, about 1 Mbit/s with the index at the front, so it starts playing
// while it loads: about 3 MB for 20 seconds. It loads only once the project is opened.
// "Američki plakar" has Bottega's own video (ormar-video.mp4 in src/assets/radovi) as its last
// item. It isn't retouched: its mirrors still show the unfinished room.
// "Bela kuhinja" (Zlatibor) has only Bottega's own photos and video: ZlatiborKuhinja9 (a full-size
// photo, the cover), then 1 to 8 in order. 1 to 4 and 6 to 8 are phone screenshots, so they keep
// their 9:16 frame (`SCREENSHOT`); 5 is the video (the empty room, the design in SketchUp on a
// laptop, the finished kitchen). Not retouched.
// "Kuhinja u potkrovlju" (Užice; the title is a placeholder) has only Bottega's own photos
// (kuhinjaUzice1 to 9): 2 is the cover, then 9, then 1 and 3 to 7 (8 is nearly the same shot as
// 6, so it isn't used). 4, 6 and 9 are landscape (`LANDSCAPE`). Not retouched, at the user's wish.
// "Ugaoni ormar" (Beograd) has only Bottega's own photos (ugaoniOrmar1 to 7, stored sideways and
// turned upright): 4 is the cover, then 3, 6, 1 and 7. 2 and 5 (the open wardrobe from the side) aren't
// used: they show the client's clothes. Retouched: all the clothes were taken out of 6 (the open
// wardrobe), so its shelves, rods and back panels are partly rebuilt.
// "Ugradni ormar" (Beograd) has only Bottega's own photos (ugradniOrmar1 to 4, stored sideways and
// turned upright): 4 is the cover, then 3, 2 and 1. Not retouched.
import slidingWardrobeVideo from "../assets/projects/sliding-wardrobe-video.mp4";
import slidingWardrobePoster from "../assets/projects/sliding-wardrobe-video-poster.jpg";
import whiteKitchenVideo from "../assets/projects/kitchen-white-oak-video.mp4";
import whiteKitchenPoster from "../assets/projects/kitchen-white-oak-video-poster.jpg";
import plural from "../utils/plural";

const productFiles = import.meta.glob("../assets/products/*.jpg", { eager: true, import: "default" });
const projectFiles = import.meta.glob("../assets/projects/*.jpg", { eager: true, import: "default" });
// `size`: the large copy's width and height; it is named after its width (`<name>-1280.jpg`).
const photoFrom = (files, folder, width, height) => (name, alt, size = { width, height }) => {
  const small = files[`../assets/${folder}/${name}-800.jpg`];
  const large = files[`../assets/${folder}/${name}-${size.width}.jpg`];
  if (!small || !large) throw new Error(`Missing gallery photo: ${folder}/${name}`);
  return { type: "photo", src: large, srcSet: `${small} 800w, ${large} ${size.width}w`, thumb: small, ...size, alt };
};
// Stand-ins: the product cards' Pexels photos, 4:3 landscape.
const photo = photoFrom(productFiles, "products", 1280, 960);
// Bottega's own photos: 3:4 portrait, in src/assets/projects.
const ownPhoto = photoFrom(projectFiles, "projects", 1280, 1707);
// Some of them only exist as phone screenshots: 1080px wide, 9:16 once the black bars are cut off.
// Those keep the whole frame (the covers are cut to 3:4 anyway) and have 800 and 1080px copies.
const SCREENSHOT = { width: 1080, height: 1920 };
// Some were taken landscape: 4:3, with 800 and 1280px copies like the rest.
const LANDSCAPE = { width: 1280, height: 960 };
const video = (src, poster, width, height, alt) => ({ type: "video", src, poster, thumb: poster, width, height, alt });

// What a project holds, in words: "3 fotografije", "2 fotografije i video", "video".
export const describeMedia = (media) => {
  const photos = media.filter((item) => item.type === "photo").length;
  const videos = media.length - photos;
  const parts = [];
  if (photos) parts.push(`${photos} ${plural(photos, "fotografija", "fotografije", "fotografija")}`);
  if (videos) parts.push(videos === 1 ? "video" : `${videos} videa`);
  return parts.join(" i ");
};

export const projects = [
  {
    slug: "kuhinja-od-farbanog-mdf-a",
    title: "Kuhinja od farbanog MDF-a",
    place: "Beograd",
    category: "Kuhinje",
    featured: true,
    media: [
      ownPhoto(
        "kitchen-green-mdf",
        "Kuhinja sa zelenim frontovima od farbanog MDF-a, svetlom radnom pločom i crnom slavinom, uz visoke elemente i šank u dekoru drveta",
      ),
      ownPhoto(
        "kitchen-green-mdf-worktop",
        "Svetla radna ploča sa šarom kamena na zelenom poluostrvu, snimljena iz niskog ugla; iza su visoki elementi u dekoru drveta i šank",
      ),
      ownPhoto(
        "kitchen-green-mdf-drawers",
        "Izvučene fioke u zelenom poluostrvu, sa šerpama, tiganjima i staklenim poklopcima, snimljene iz niskog ugla",
      ),
      ownPhoto(
        "kitchen-green-mdf-tall-unit",
        "Visoki element u dekoru drveta sa otvorenim podiznim vratima i dve izvlačne police, uz šank u dekoru drveta",
      ),
      photo(
        "kitchen",
        "Kuhinja sa elementima u dekoru drveta i sivozelenim frontovima, sa šankom i barskim stolicama",
      ),
      photo(
        "kitchen-tall-units",
        "Kuhinja sa visokim elementima u dekoru drveta, ugradnom rernom i belim gornjim elementima",
      ),
      photo("kitchen-drawer", "Otvorena fioka sa drvenim uloškom za pribor za jelo"),
    ],
  },
  {
    slug: "americki-plakar",
    title: "Američki plakar",
    place: "Beograd",
    category: "Plakari i garderoberi",
    featured: true,
    media: [
      ownPhoto(
        "sliding-wardrobe-concrete",
        "Američki plakar sa kliznim vratima u dekoru betona i ogledalom; iza pomerenih vrata su bele police sa LED osvetljenjem i šipka za vešanje",
      ),
      ownPhoto(
        "sliding-wardrobe-concrete-mirror",
        "Klizna vrata sa ogledalom između dva otvorena dela plakara sa belim policama i LED osvetljenjem",
      ),
      ownPhoto(
        "sliding-wardrobe-concrete-open",
        "Otvoren deo plakara sa spuštajućom šipkom za vešanje, belim policama, LED osvetljenjem i izvučenom fiokom",
      ),
      ownPhoto(
        "sliding-wardrobe-concrete-front",
        "Plakar preko celog zida sa četiri klizna vrata u dekoru betona, od kojih dva imaju ogledalo",
      ),
      video(
        slidingWardrobeVideo,
        slidingWardrobePoster,
        720,
        1280,
        "Plakar sa kliznim vratima u dekoru betona i sa ogledalima; unutra bele police sa LED osvetljenjem i spuštajuća šipka za vešanje",
      ),
    ],
  },
  {
    slug: "tv-komoda",
    title: "TV komoda",
    place: "Beograd",
    category: "Dnevne sobe",
    featured: true,
    media: [
      photo("living-room", "Dnevna soba sa TV komodom, visećim policama i visokim elementom u bež tonu"),
      photo("living-room-tv-wall", "Dnevna soba sa niskom TV komodom i visećim elementom u tamnom dekoru drveta"),
      photo("living-room-console", "Televizor na zidu iznad niske drvene klupe"),
    ],
  },
  {
    slug: "cipelarnik",
    title: "Cipelarnik",
    place: "Beograd",
    category: "Predsoblja",
    featured: true,
    media: [
      ownPhoto(
        "shoe-cabinet",
        "Visok cipelarnik u predsoblju, sa četiri vrata u svetlom bež dekoru i dugim crnim ručkama",
      ),
      ownPhoto(
        "shoe-cabinet-corner",
        "Cipelarnik od poda do plafona u uglu predsoblja, snimljen sa strane, sa dugim crnim ručkama",
      ),
      ownPhoto(
        "shoe-cabinet-open",
        "Otvoren cipelarnik: iza četiri vrata je niz belih polica za obuću, od poda do vrha",
      ),
    ],
  },
  {
    slug: "predsoblje-sa-klupom",
    title: "Predsoblje sa klupom",
    place: "Užice",
    category: "Predsoblja",
    media: [
      photo("hallway", "Predsoblje sa klupom i fiokama, a iznad nje zidna obloga od letvica sa kukama"),
      photo("hallway-bench", "Belo predsoblje sa visećim ormarićem, klupom i visokim plakarom"),
    ],
  },
  {
    slug: "decija-soba-sa-krevetom-na-sprat",
    title: "Dečija soba sa krevetom na sprat",
    place: "Beograd",
    category: "Dečije sobe",
    media: [
      photo("kids-room", "Dečija soba sa krevetom na sprat, policama i belim ormarom"),
      photo("kids-room-shelves", "Dečija soba sa ugradnim osvetljenim policama iznad krevetca"),
      photo("kids-room-bed", "Dečija soba sa niskim krevetom i belim policama duž zida"),
    ],
  },
  {
    slug: "radni-kutak-u-nisi",
    title: "Radni kutak u niši",
    place: "Zlatibor",
    category: "Radni prostori",
    media: [
      photo("home-office-nook", "Radni kutak u niši, sa policama sa obe strane i stolom sa fiokama"),
      photo("home-office-shelves", "Radni sto ispod zidnih polica sa pletenim kutijama"),
    ],
  },
  {
    slug: "bela-kuhinja",
    title: "Bela kuhinja",
    place: "Zlatibor",
    category: "Kuhinje",
    media: [
      ownPhoto(
        "kitchen-white-oak",
        "Bela kuhinja sa radnom pločom u dekoru hrasta i crnim ručkama, uz visoki element u sivosmeđem dekoru drveta sa ugradnom rernom i mikrotalasnom",
      ),
      ownPhoto(
        "kitchen-white-oak-dining",
        "Pogled na belu kuhinju iz trpezarije, sa visokim elementom u dekoru drveta pored ulaza i parketom u prvom planu",
        SCREENSHOT,
      ),
      ownPhoto(
        "kitchen-white-oak-corner-wall",
        "Otvoren ugaoni gornji element sa belim policama iznad sudopere, ispod njega otvorena polica u dekoru hrasta",
        SCREENSHOT,
      ),
      ownPhoto(
        "kitchen-white-oak-sink-corner",
        "Otvoren ugaoni donji element ispod sudopere, sa policom u obliku slova L oko odvoda",
        SCREENSHOT,
      ),
      ownPhoto(
        "kitchen-white-oak-tall-unit",
        "Otvoren visoki element sa belim policama i šarkama na vratima",
        SCREENSHOT,
      ),
      video(
        whiteKitchenVideo,
        whiteKitchenPoster,
        720,
        1280,
        "Prazna kuhinja pre radova, zatim projekat kuhinje u 3D programu na laptopu, pa gotova bela kuhinja",
      ),
      ownPhoto(
        "kitchen-white-oak-cooktop",
        "Indukciona ploča u radnoj ploči u dekoru hrasta, iznad belih fioka sa crnim ručkama",
        SCREENSHOT,
      ),
      ownPhoto(
        "kitchen-white-oak-wall-units",
        "Otvoreni gornji elementi sa belim policama, a ispod njih otvorena polica u dekoru hrasta",
        SCREENSHOT,
      ),
      ownPhoto(
        "kitchen-white-oak-hood",
        "Otvoren gornji element iznad aspiratora, sa policom kroz koju prolazi cev za odvod vazduha",
        SCREENSHOT,
      ),
    ],
  },
  {
    slug: "kuhinja-u-potkrovlju",
    title: "Kuhinja u potkrovlju",
    place: "Užice",
    category: "Kuhinje",
    media: [
      ownPhoto(
        "kitchen-attic",
        "Kuhinja u potkrovlju sa sivozelenim frontovima i radnom pločom u dekoru hrasta; gornji elementi prate kosinu krova, pored prozora",
      ),
      ownPhoto(
        "kitchen-attic-closed",
        "Zatvorena kuhinja u potkrovlju: gornji elementi stepenasto prate kosi plafon, ispod je radna ploča u dekoru hrasta i donji elementi sa fiokama",
        LANDSCAPE,
      ),
      ownPhoto(
        "kitchen-attic-worktop",
        "Duga radna ploča u dekoru hrasta duž zida, sa poklopcem ugradne utičnice",
      ),
      ownPhoto(
        "kitchen-attic-upper",
        "Radna ploča u dekoru hrasta između sivozelenih gornjih i donjih elemenata sa metalnim ručkama",
      ),
      ownPhoto(
        "kitchen-attic-open",
        "Kuhinja sa otvorenim vratima i izvučenim fiokama; uz prozor je kutija koja krije cevi ispod kotla za grejanje",
        LANDSCAPE,
      ),
      ownPhoto(
        "kitchen-attic-wall-units",
        "Otvoreni gornji elementi ispod kosog plafona, sa belim policama unutra",
      ),
      ownPhoto(
        "kitchen-attic-boiler",
        "Kuhinja spreda, otvorena: police iza vrata donjih elemenata, tri izvučene fioke i kotao za grejanje u gornjem elementu uz prozor",
        LANDSCAPE,
      ),
      ownPhoto(
        "kitchen-attic-low-angle",
        "Donji elementi sa fiokama i gornji elementi uz kosi plafon, snimljeni iz niskog ugla",
      ),
    ],
  },
  {
    slug: "ugaoni-ormar",
    title: "Ugaoni ormar",
    place: "Beograd",
    category: "Plakari i garderoberi",
    media: [
      ownPhoto(
        "corner-wardrobe",
        "Ugaoni ormar od poda do plafona u spavaćoj sobi, sa bež vratima, tamnobraon fiokama po sredini i nišom sa odlagalištem pored kreveta",
      ),
      ownPhoto(
        "corner-wardrobe-front",
        "Zatvoren ugaoni ormar iza kreveta: bež vrata sa tamnim metalnim ručkama, traka tamnobraon fioka i niša sa utičnicom",
      ),
      ownPhoto(
        "corner-wardrobe-open",
        "Otvoren prazan ugaoni ormar: u uglu prostor sa šipkama za vešanje, desno dva reda polica, ispod njih tri izvučene fioke i donji elementi sa policama",
      ),
      ownPhoto(
        "corner-wardrobe-drawers",
        "Ugaoni ormar izbliza: tamnobraon fioke između gornjih i donjih bež vrata, a u uglu niša sa tamnom pločom i utičnicom",
      ),
      ownPhoto(
        "corner-wardrobe-side",
        "Bočna strana ugaonog ormara u bež dekoru, pored vrata sobe; iza su niša i gornji element uz krevet",
      ),
    ],
  },
  {
    slug: "ugradni-ormar",
    title: "Ugradni ormar",
    place: "Beograd",
    category: "Plakari i garderoberi",
    media: [
      ownPhoto(
        "built-in-wardrobe",
        "Ugradni ormar od poda do plafona u niši hodnika, sa dva visoka bela krila i gornjim vratima u dekoru drveta, sa metalnim ručkama",
      ),
      ownPhoto(
        "built-in-wardrobe-open",
        "Otvoren ugradni ormar: levo šipka za vešanje iznad polica, desno visok prostor sa šipkom za dugu odeću, a gore dve pregrade",
      ),
      ownPhoto(
        "built-in-wardrobe-angle",
        "Zatvoren ugradni ormar snimljen iz ugla, između dvoja belih sobnih vrata",
      ),
      ownPhoto(
        "built-in-wardrobe-hallway",
        "Hodnik sa belim ugradnim ormarom u ravni zida; gornja vrata u dekoru drveta slažu se sa podom",
      ),
    ],
  },
  {
    slug: "plakar-u-spavacoj-sobi",
    title: "Plakar u spavaćoj sobi",
    place: "Beograd",
    category: "Plakari i garderoberi",
    media: [
      photo(
        "wardrobes-bedroom",
        "Ugradni plakar u dekoru drveta pored kreveta, sa otvorenim policama i zavesom umesto vrata",
      ),
      photo("wardrobes-white", "Beli garderober sa otvorenim policama, šipkama za vešanje i fiokama"),
    ],
  },
  {
    slug: "crni-tv-zid",
    title: "Crni TV zid",
    place: "Zlatibor",
    category: "Dnevne sobe",
    media: [photo("living-room-dark", "Crni TV zid sa osvetljenim policama sa strane")],
  },
  {
    slug: "soba-za-bebu",
    title: "Soba za bebu",
    place: "Užice",
    category: "Dečije sobe",
    media: [photo("kids-room-nursery", "Bela polica sa pletenim kutijama pored krevetca")],
  },
  {
    slug: "mala-kancelarija",
    title: "Mala kancelarija",
    place: "Beograd",
    category: "Radni prostori",
    media: [
      photo("office", "Kancelarija sa radnim pločama duž zidova i gornjim ormarima u dekoru drveta"),
      photo("office-desks", "Kancelarija sa radnim stolovima u dekoru drveta i belim ormarima"),
    ],
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
