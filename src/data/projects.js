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
// reflections in the floor were removed from all four.
// Videos: 10 to 20 seconds of something a photo can't show (fronts sliding or opening, lighting
// coming on, a walk past the piece), filmed on a phone. The web copy has no sound and no metadata,
// 30 frames a second, H.264, about 1 Mbit/s with the index at the front, so it starts playing
// while it loads: about 3 MB for 20 seconds. It loads only once the project is opened.
// The one video so far is Bottega's own (ormar-video.mp4 in src/assets/radovi: a sliding-door
// wardrobe), put into a stand-in project only to show how a video sits among the photos.
import slidingWardrobeVideo from "../assets/projects/sliding-wardrobe-video.mp4";
import slidingWardrobePoster from "../assets/projects/sliding-wardrobe-video-poster.jpg";
import plural from "../utils/plural";

const productFiles = import.meta.glob("../assets/products/*.jpg", { eager: true, import: "default" });
const projectFiles = import.meta.glob("../assets/projects/*.jpg", { eager: true, import: "default" });
const photoFrom = (files, folder, width, height) => (name, alt) => {
  const small = files[`../assets/${folder}/${name}-800.jpg`];
  const large = files[`../assets/${folder}/${name}-1280.jpg`];
  if (!small || !large) throw new Error(`Missing gallery photo: ${folder}/${name}`);
  return { type: "photo", src: large, srcSet: `${small} 800w, ${large} 1280w`, thumb: small, width, height, alt };
};
// Stand-ins: the product cards' Pexels photos, 4:3 landscape.
const photo = photoFrom(productFiles, "products", 1280, 960);
// Bottega's own photos: 3:4 portrait, in src/assets/projects.
const ownPhoto = photoFrom(projectFiles, "projects", 1280, 1707);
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
      photo("hallway-mirror-wardrobe", "Hodnik sa ugradnim plakarom sa ogledalima na kliznim vratima"),
      video(
        slidingWardrobeVideo,
        slidingWardrobePoster,
        720,
        1280,
        "Plakar sa kliznim vratima od ogledala i svetlog dekora kamena; unutra bele police sa LED osvetljenjem i lift za garderobu",
      ),
      photo("hallway-sliding-door", "Plakar sa kliznim vratima, šipkom za vešanje i belim fiokama"),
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
    place: "Užice",
    category: "Kuhinje",
    media: [
      photo(
        "kitchen-white",
        "Bela kuhinja sa radnom pločom i zidnom oblogom u dekoru drveta, crnim ručkama i šankom",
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
