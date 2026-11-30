// Gallery albums built from the Drive media (media.js).
// The old site's /Gallery/** folders (Smart Start Doctor's Day & Graduation Day,
// Matric KKD students, Chennai school infrastructure, Girls school achievers)
// are the same photos as the Drive set, so they are not repeated here —
// instead their event names are used as captions for the matching Drive photos.
import { media } from "./media.js";

export const albums = [
  { id: "campus", label: "Campus & Trust", keys: ["campus"], desc: "Alagappapuram, Karaikudi" },
  { id: "matric-kkd", label: "Matric School, Karaikudi", keys: ["matric-kkd"], desc: "Alagappa Matric Hr. Sec. School" },
  { id: "girls-school", label: "Girls School", keys: ["girls-school"], desc: "Alagappa Girls Matric Hr. Sec. School" },
  { id: "cbse-kkd", label: "CBSE Academy", keys: ["cbse-kkd"], desc: "Dr. Alagappa Academy, Karaikudi" },
  { id: "chennai-school", label: "Chennai School", keys: ["chennai-school"], desc: "Alagappa School, Purasawalkam" },
  { id: "montessori", label: "Montessori", keys: ["montessori"], desc: "Alagappa Montessori School" },
  { id: "smartstart", label: "Smart Start", keys: ["smartstart"], desc: "Smart Start Play School & Daycare" },
  { id: "nursing", label: "College of Nursing", keys: ["nursing"], desc: "Alagappa College of Nursing" },
  { id: "apaa", label: "Performing Arts Academy", keys: ["apaa", "margazhi"], desc: "Alagappa Performing Arts Academy" },
  { id: "celebrations", label: "Celebrations", keys: ["umayal-birthday"], desc: "Dr. Umayal Ramanathan birthday celebration 2025" },
];

// Captions for photos whose Drive filename is not descriptive (matched against the old site's albums)
const captions = {
  "smartstart/01": "Doctor's Day Celebration",
  "smartstart/02": "Doctor's Day Celebration",
  "smartstart/03": "Doctor's Day Celebration",
  "smartstart/04": "Doctor's Day Celebration",
  "smartstart/05": "Graduation Day",
  "smartstart/06": "Graduation Day",
  "girls-school/01": "Achiever — L. Nithin Anusiya",
  "girls-school/04": "Achiever — S. Udhaya Amirtha",
  "girls-school/02": "Pattam Quiz Competition",
  "girls-school/05": "STEMIFON Competition",
  "girls-school/06": "STEMIFON Competition",
  "girls-school/07": "Trithiya Sopan Camp",
  "nursing/13": "NKS Camp",
  "nursing/14": "NKS Camp",
  "nursing/15": "NKS Camp, Koviloor",
  "nursing/17": "NKS Camp, Koviloor",
  "nursing/06": "Freshers Welcome Programme",
  "nursing/04": "First Aid Workshop",
  "nursing/05": "First Aid Workshop",
  "nursing/09": "Lamp Lighting Ceremony",
  "nursing/12": "Leprosy Survey — 2nd Phase",
  "nursing/22": "Naan Mudhalvan English Class (Skill Development)",
  "nursing/29": "Suicide Prevention Programme",
  "nursing/07": "Guest Lecture on Cardiac Emergencies by Dr. Anita Radhakrishnan",
  "girls-school/08": "Zonal Silambam Champions",
  "girls-school/09": "State Level Silambam Champions",
  "chennai-school/02": "Campus",
  "chennai-school/04": "Classroom",
  "chennai-school/05": "Kindergarten",
  "chennai-school/07": "Computer Lab",
  "chennai-school/08": "Computer Lab",
  "chennai-school/09": "Library",
  "chennai-school/11": "Sports",
  "chennai-school/15": "Study Room",
  "chennai-school/16": "School Park",
  "chennai-school/18": "Annual Day",
  "chennai-school/24": "Matric Classroom",
  "chennai-school/25": "Matric Students",
  "chennai-school/26": "Matric Students",
  "montessori/01": "Montessori School",
  "montessori/27": "Montessori School, Karaikudi",
  "matric-kkd/01": "Matric School — News Feature",
  "matric-kkd/05": "Matric School — News Feature",
  "matric-kkd/02": "Class XI Achievers",
  "matric-kkd/03": "Class XII Achievers",
  "matric-kkd/04": "Class XII Achievers",
  "cbse-kkd/03": "Dr. Alagappa Academy Campus Panorama",
  "campus/03": "Matric Campus",
  "campus/04": "Trust Office",
  "campus/05": "Trust Office",
};

// Fallback captions per media key, used when a filename is just a camera/screenshot name
const fallback = {
  campus: "Alagappa Campus",
  "matric-kkd": "Students",
  "girls-school": "Girls School",
  "cbse-kkd": "Dr. Alagappa Academy",
  "chennai-school": "Campus & Infrastructure",
  montessori: "Montessori Moments",
  smartstart: "Smart Start Play School",
  nursing: "College of Nursing",
  apaa: "Performing Arts Academy",
  margazhi: "Margazhi Natyanjali",
  "umayal-birthday": "Dr. Umayal Ramanathan Birthday Celebration",
};

const JUNK = /^(img|_mg|dsc|812a|screenshot|whatsapp|chatgpt)/i;

const mediaId = (key, item) => `${key}/${item.src.split("/").pop().replace(/\.\w+$/, "")}`;

function caption(key, item) {
  const id = mediaId(key, item);
  if (captions[id]) return captions[id];
  const t = (item.title || "").trim();
  if (!t || JUNK.test(t)) return fallback[key];
  return t.charAt(0).toUpperCase() + t.slice(1);
}

// Byte-identical copies in the Drive export (verified by checksum) — shown once
const DUPES = new Set([
  "cbse-kkd/14",
  "nursing/16", "nursing/18", "nursing/19", "nursing/20", "nursing/21", "nursing/23",
  "nursing/26", "nursing/28", "nursing/30", "nursing/31", "nursing/33",
]);

export const galleryItems = [];
for (const album of albums) {
  for (const key of album.keys) {
    for (const item of media[key] || []) {
      if (!item.w || item.w < 50 || item.h < 50) continue; // skip broken/degenerate files
      if (DUPES.has(mediaId(key, item))) continue;
      const title = caption(key, item);
      galleryItems.push({
        src: item.src,
        thumb: item.thumb || item.src,
        w: item.w,
        h: item.h,
        title,
        album: album.id,
        albumLabel: album.label,
        sub: key === "margazhi" ? "Margazhi Natyanjali" : album.desc,
      });
    }
  }
}

export const albumCounts = galleryItems.reduce((acc, it) => {
  acc[it.album] = (acc[it.album] || 0) + 1;
  return acc;
}, {});
