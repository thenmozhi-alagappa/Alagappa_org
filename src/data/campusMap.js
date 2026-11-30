// Alagappa campus, Alagappapuram, Karaikudi.
// Coordinates resolved from the Google Maps links supplied by the Trust.
// `pos` = metres east (x) / north (y) of the campus centre, derived from lat/lng
// and nudged slightly where two buildings would overlap in the illustration.

const LAT0 = 10.080955;
const LNG0 = 78.7915;
const M_LAT = 110574;
const M_LNG = 109600; // 111320 * cos(10.08°)
export const toLocal = (lat, lng) => [Math.round((lng - LNG0) * M_LNG), Math.round((lat - LAT0) * M_LAT)];

export const campusPlaces = [
  {
    id: "trust", n: 1, name: "Alagappa Trust Office", type: "Administration", icon: "Bank",
    lat: 10.0809316, lng: 78.7935839, pos: [250, 30],
    href: "https://www.google.com/maps?cid=11904418129587733499",
    shape: { kind: "heritage", w: 75, d: 45, h: 26 },
  },
  {
    id: "matric", n: 2, name: "Alagappa Matric Hr. Sec. School", type: "Secondary School", icon: "Student",
    lat: 10.0812731, lng: 78.7895679, pos: [-235, 10],
    href: "https://www.google.com/maps?cid=5661745654180683299",
    shape: { kind: "school", w: 110, d: 45, h: 40 },
  },
  {
    id: "cbse", n: 3, name: "Dr. Alagappa Academy (CBSE)", type: "Secondary School", icon: "Books",
    lat: 10.0818566, lng: 78.789325, pos: [-240, 110],
    href: "https://www.google.com/maps/place/Alagappa+Academy+-+CBSE+school/@10.0818566,78.789325,17z/data=!4m6!3m5!1s0x3b00677792f457f7:0x46555f90c8e463e7!8m2!3d10.0818566!4d78.789325",
    shape: { kind: "school", w: 84, d: 48, h: 36, wall: "#f6e3dc", accent: "#c98b7d" },
  },
  {
    id: "superkings", n: 4, name: "Super Kings Academy", type: "Cricket Academy", icon: "Trophy",
    lat: 10.0820436, lng: 78.7894209, pos: [-230, 215],
    href: "https://www.google.com/maps/place/Super+Kings+Academy+-+Alagappa+Institutions,+Karaikudi/data=!4m2!3m1!1s0x0:0x323b5942e5019ddc",
    shape: { kind: "cricket", rx: 60, ry: 45 },
  },
  {
    id: "montessori", n: 5, name: "Alagappa Montessori School", type: "Primary School", icon: "Baby",
    lat: 10.0809068, lng: 78.7910056, pos: [-50, 10],
    href: "https://www.google.com/maps/place/Alagappa+Montessori+School/data=!4m2!3m1!1s0x0:0x7e549bc2b5c0b69c",
    shape: { kind: "school", w: 69, d: 48, h: 28, wall: "#f8eee6", accent: "#d9a48f" },
  },
  {
    id: "gym", n: 6, name: "Alagappa Fitness Center", type: "Sports & Fitness", icon: "Barbell",
    lat: 10.0797616, lng: 78.7902883, pos: [-100, -140],
    href: "https://www.google.com/maps/place/alagappa+gym+karaikudi/data=!4m2!3m1!1s0x3b0067cbe6807117:0x2c4dd7697577698a",
    shape: { kind: "glass", w: 54, d: 39, h: 20 },
  },
  {
    id: "girls", n: 7, name: "Alagappa Girls Matric Hr. Sec. School", type: "Secondary School", icon: "Student",
    lat: 10.0788778, lng: 78.7908775, pos: [-70, -250],
    href: "https://www.google.com/maps/place/Alagappa+Girls+School/@10.0788778,78.7908775,17z/data=!4m6!3m5!1s0x3b0067c70ab126b5:0xb474792b5b9ec8c1!8m2!3d10.0788778!4d78.7908775",
    shape: { kind: "school", w: 84, d: 51, h: 36 },
  },
  {
    id: "nursing", n: 8, name: "Alagappa College of Nursing", type: "Professional College", icon: "FirstAid",
    lat: 10.0800511, lng: 78.7915329, pos: [5, -130],
    href: "https://www.google.com/maps/place/Alagappa+College+of+Nursing/data=!4m2!3m1!1s0x0:0xe4e6ec9b27140f32",
    shape: { kind: "school", w: 69, d: 45, h: 32, wall: "#fbf1e6", accent: "#e39a54", wing: { dx: -52, dy: 0, w: 36, d: 30, h: 22 } },
  },
  {
    id: "apaa", n: 9, name: "Alagappa Performing Arts Academy", type: "Performing Arts", icon: "MaskHappy",
    lat: 10.0806963, lng: 78.7926007, pos: [130, -20],
    href: "https://www.google.com/maps/place/Alagappa+College+of+Performing+Arts/data=!4m2!3m1!1s0x0:0x8c9305ce8cdb7aa9",
    shape: { kind: "school", w: 60, d: 45, h: 26, wall: "#efe9f7", accent: "#7d6bb3" },
  },
  {
    id: "smartstart", n: 10, name: "Alagappa Smart Start Play School", type: "Play School & Daycare", icon: "PuzzlePiece",
    lat: 10.0806673, lng: 78.7932898, pos: [215, -45],
    href: "https://www.google.com/maps/place/Smart+start+play+school+%26+Daycare+Centre/@10.0806673,78.7932898,17z/data=!4m6!3m5!1s0x3b00676eea31f07d:0x879435a09cb69dea!8m2!3d10.0806673!4d78.7932898",
    shape: { kind: "play", w: 51, d: 42, h: 18 },
  },
  {
    id: "urcw", n: 11, name: "Dr. Umayal Ramanathan College for Women", type: "Professional College", icon: "GraduationCap",
    lat: 10.0830282, lng: 78.7932435, pos: [200, 240],
    href: "https://www.google.com/maps/place/Dr.+Umayal+Ramanathan+College+for+Women,+Karaikudi/data=!4m2!3m1!1s0x0:0xd6c5097e589ceab1",
    shape: { kind: "school", w: 96, d: 45, h: 40, wall: "#eef3fb", accent: "#3f6fb5", wing: { dx: 66, dy: -8, w: 36, d: 40, h: 32 } },
  },
  {
    id: "medical", n: 12, name: "Alagappa College of Medical Sciences & Research Institute", type: "Medical College", icon: "Hospital",
    lat: 10.079076, lng: 78.7914123, pos: [22, -248],
    href: "https://www.google.com/maps/place/Alagappa+College+of+Medical+Sciences+%26+Research+Institute/data=!4m7!3m6!1s0x3b006744eee93dcd:0x7886aa4d0c16afaa!8m2!3d10.079076!4d78.7914123",
    shape: { kind: "school", w: 70, d: 46, h: 36, wall: "#f4f8fc", accent: "#d64534", medical: true },
  },
  {
    id: "ritz", n: 13, name: "Ritz Bistro & Cafe", type: "Café & Restaurant", icon: "Coffee",
    lat: 10.079003, lng: 78.7905492, pos: [-205, -120],
    href: "https://www.google.com/maps/place/Ritz+Bistro+%26+Cafe/@10.079003,78.7905492,17z/data=!4m6!3m5!1s0x3b0067007db5b10b:0xff3e331ab9a9f82c!8m2!3d10.079003!4d78.7905492",
    shape: { kind: "cafe", w: 32, d: 16, h: 10 },
  },
];

// Illustrative internal roads (metres, campus-local). Laid out between buildings.
export const campusRoads = [
  { x1: -150, y1: -293, x2: -150, y2: 283 },
  { x1: 70, y1: -293, x2: 70, y2: 283 },
  { x1: -150, y1: -80, x2: 308, y2: -80 },
  { x1: -150, y1: 80, x2: 308, y2: 80 },
  { x1: -150, y1: -195, x2: 70, y2: -195 },
  { x1: 70, y1: 160, x2: 308, y2: 160 },
  { x1: 298, y1: -80, x2: 298, y2: 160 },
];

export const campusBounds = { x0: -310, x1: 310, y0: -295, y1: 285 };

// Name boards painted on each building in the illustration
export const signNames = {
  trust: 'DR. ALAGAPPA CHETTIAR EDUCATIONAL TRUST',
  matric: 'ALAGAPPA MATRIC HR. SEC. SCHOOL',
  cbse: 'DR. ALAGAPPA ACADEMY (CBSE)',
  superkings: 'SUPER KINGS ACADEMY',
  montessori: 'ALAGAPPA MONTESSORI SCHOOL',
  gym: 'ALAGAPPA FITNESS CENTER',
  girls: 'ALAGAPPA GIRLS MATRIC HR. SEC. SCHOOL',
  nursing: 'ALAGAPPA COLLEGE OF NURSING',
  apaa: 'ALAGAPPA PERFORMING ARTS ACADEMY',
  smartstart: 'SMART START PLAY SCHOOL',
  urcw: 'DR. UMAYAL RAMANATHAN COLLEGE FOR WOMEN',
  medical: 'ALAGAPPA COLLEGE OF MEDICAL SCIENCES',
  ritz: 'RITZ BISTRO & CAFE',
};

// Guided "Campus Tour": the journey starts at the Trust Office and travels the
// campus roads to every institution. Taglines/highlights use facts from the
// institution pages, toppers list and the Drive photo albums.
export const tourStops = [
  {
    id: 'trust', photo: '/media/campus/05.webp',
    tagline: 'Where every Alagappa journey begins',
    text: "The Dr. Alagappa Chettiar Educational Trust carries forward the founder's mission across all our institutions.",
    highlights: ["Founded by Padma Bhushan Dr. RM. Alagappa Chettiar", "Guides 8,000+ students today", "Admissions & enquiries"],
  },
  {
    id: 'smartstart', photo: '/media/smartstart/12.webp',
    tagline: 'Your kindergarten journey starts here',
    text: 'A play school and daycare centre giving toddlers a safe, caring and joyful first step into learning.',
    highlights: ["Play-based early learning", "Daycare centre", "Graduation Day & Doctor's Day celebrations"],
  },
  {
    id: 'apaa', photo: '/media/apaa/01.webp',
    tagline: 'Where tradition takes the stage',
    text: 'Founded in 2005 by Dr. Ramanathan Vairavan to preserve and promote the performing arts of Tamil Nadu.',
    highlights: ["Bharatanatyam & classical arts", "Margazhi Natyanjali performances", "Founded in 2005"],
  },
  {
    id: 'montessori', photo: '/media/montessori/10.webp',
    tagline: 'Learning by doing, since 1953',
    text: 'Among the first Montessori schools in the region, founded by Dr. Alagappa Chettiar himself.',
    highlights: ["Montessori Play Way method", "Hands-on learning materials", "Computer lab for young learners"],
  },
  {
    id: 'nursing', photo: '/media/nursing/08.webp',
    tagline: 'Caring hands, healing hearts',
    text: 'Preparing skilled nursing professionals through undergraduate and postgraduate programmes.',
    highlights: ["Lamp Lighting ceremony", "Community medical camps", "First-aid workshops"],
  },
  {
    id: 'ritz', photo: null,
    tagline: 'Take a break on campus',
    text: 'A bistro and café on the Alagappa campus — a relaxing stop for students, parents and visitors.',
    highlights: ["Coffee, snacks & meals", "A relaxing spot for families", "Right beside the schools"],
  },
  {
    id: 'medical', photo: null,
    tagline: 'Healing the future',
    text: "Part of Dr. Ramanathan Vairavan's mission to bring medical sciences education and research to Karaikudi.",
    highlights: ["Medical sciences & research", "Dr. Vairavan's vision for healthcare education", "Beside the College of Nursing"],
  },
  {
    id: 'girls', photo: '/media/girls-school/03.webp',
    tagline: 'Empowering girls to lead',
    text: "Founded in 2014 to focus on girls' education — building skills, confidence and leadership.",
    highlights: ["State-level Silambam champions", "STEMIFON innovation competition", "Bharat Scouts & Guides"],
  },
  {
    id: 'gym', photo: null,
    tagline: 'Fit bodies, focused minds',
    text: 'The campus fitness centre, supporting the health and wellbeing of our students and staff.',
    highlights: ["On-campus fitness centre", "Health & wellbeing", "Open to the Alagappa community"],
  },
  {
    id: 'matric', photo: '/media/campus/03.webp',
    tagline: 'Where toppers are made',
    text: 'The Alagappa Matriculation Higher Secondary School — strong academics on the Alagappapuram campus.',
    highlights: ["593 / 600 — 12th board topper 2025-26", "LKG to Higher Secondary", "Science, computer & sports facilities"],
  },
  {
    id: 'cbse', photo: '/media/cbse-kkd/03.webp',
    tagline: 'A CBSE curriculum for future-ready learners',
    text: 'Founded by Dr. R. Vairavan in 2014 to bring CBSE education to the Alagappa group of institutions.',
    highlights: ["CBSE curriculum", "Olympiad participation", "Founded in 2014"],
  },
  {
    id: 'superkings', photo: null,
    tagline: 'Train like a champion',
    text: 'Super Kings Academy — cricket coaching on the Alagappa campus, right beside the schools.',
    highlights: ["Cricket coaching academy", "Turf pitch & ground", "Right next to the schools"],
  },
  {
    id: 'urcw', photo: null,
    tagline: 'Higher education for women',
    text: "The college for women named after Dr. Umayal Ramanathan, continuing her commitment to women's education.",
    highlights: ["Named after Dr. Umayal Ramanathan", "Degree programmes for women", "Karaikudi campus"],
  },
];
