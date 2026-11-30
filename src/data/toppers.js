// Board examination toppers, carried over from the old alagappa.org Accomplishments page.
// Photos live in /public/Toppers (some file names contain spaces — always encodeURI the path).

export const toppersYear = "2025-2026";

export const toppersSchools = [
  { id: "matric-kkd", name: "Alagappa Matriculation Higher Secondary School", short: "Matric, Karaikudi", location: "Karaikudi, Tamil Nadu", logo: "/logos/matric.png" },
  { id: "cbse-kkd", name: "Alagappa CBSE School", short: "CBSE, Karaikudi", location: "Karaikudi, Tamil Nadu", logo: "/logos/cbse.png" },
  { id: "girls-kkd", name: "Alagappa Girls Higher Secondary School", short: "Girls, Karaikudi", location: "Karaikudi, Tamil Nadu", logo: "/logos/girls.png" },
  { id: "matric-chn", name: "Alagappa Matriculation School", short: "Matric, Chennai", location: "Chennai, Tamil Nadu", logo: "/logos/cbsechn.png" },
];

export const toppersByClass = {
  "12th": {
    label: "12th Standard",
    stage: "Higher Secondary",
    description:
      "Celebrating our outstanding students who have excelled in their Higher Secondary examinations across all our institutions.",
    schools: {
      "matric-kkd": [
        { name: "AL. Meiyammai", score: "593/600", image: "/Toppers/MatricKKd/12th/ALMeiyammai.png" },
        { name: "C. Sathyapriya", score: "573/600", image: "/Toppers/MatricKKd/12th/sathyapriya.png" },
        { name: "E. Jessica", score: "566/600", image: "/Toppers/MatricKKd/12th/jessica.png" },
      ],
      "cbse-kkd": [
        { name: "Vignesh Raja", score: "452/500", image: "/Toppers/CbseKKd/12th/VIGNESH RAJA PLACE I (452).jpg" },
        { name: "Nihil Ram J", score: "449/500", image: "/Toppers/CbseKKd/12th/NIHIL RAM J  Place II (449).jpg" },
        { name: "Sree Meena", score: "446/500", image: "/Toppers/CbseKKd/12th/SREE MEENA  PLACE  III  (446).jpg" },
      ],
      "girls-kkd": [
        { name: "N. Vadivu", score: "568/600", image: "/Toppers/GirlsKKd/12th/vadivu.jpeg" },
        { name: "SI. Kaarunyaa", score: "555/600", image: "/Toppers/GirlsKKd/12th/karunya.jpeg" },
        { name: "S. Amudhini", score: "550/600", image: "/Toppers/GirlsKKd/12th/amudhini.jpeg" },
      ],
      "matric-chn": [
        { name: "Aasim Khan Y", score: "570/600", image: "/Toppers/MatricChn/12th/Aasimkhan.jpeg" },
        { name: "Gowri Sankar M", score: "552/600", image: "/Toppers/MatricChn/12th/gaurishankar.jpeg" },
        { name: "Somanth Jalinder Chavan", score: "549/600", image: "/Toppers/MatricChn/12th/somanth.jpeg" },
      ],
    },
  },
  "10th": {
    label: "10th Standard",
    stage: "Secondary",
    description:
      "Celebrating our outstanding students who have excelled in their Secondary School Certificate (Class 10) examinations across all our institutions.",
    schools: {
      "matric-kkd": [
        { name: "S.S. Nandakishore", score: "487/500", image: "/Toppers/MatricKKd/10th/nandakishore.jpg" },
        { name: "L. John Sebastin Paul", score: "479/500", image: "/Toppers/MatricKKd/10th/johnSebastinPaul.jpg" },
        { name: "S. Abhishek", score: "478/500", image: "/Toppers/MatricKKd/10th/abishek.jpg" },
      ],
      "cbse-kkd": [
        { name: "G S Fiona", score: "468/500", image: "/Toppers/CbseKKd/10th/G S FIONA PLACE I (553).jpeg" },
        { name: "Prithiv Ravindran", score: "467/500", image: "/Toppers/CbseKKd/10th/PRITHIV RAVINDRAN   PLACE II ( 554).jpg" },
        { name: "Viji K", score: "454/500", image: "/Toppers/CbseKKd/10th/VIJI.K   PLACE III(532).jpg" },
      ],
      "girls-kkd": [
        { name: "R. Harini Shri", score: "486/500", image: "/Toppers/GirlsKKd/10th/harinisri.jpeg" },
        { name: "K. Nithya Sri", score: "480/500", image: "/Toppers/GirlsKKd/10th/nithyasree.jpeg" },
        { name: "S. Surjetha", score: "468/500", image: "/Toppers/GirlsKKd/10th/surjeetha.jpeg" },
      ],
      "matric-chn": [
        { name: "Pavan Kumar S", score: "473/500", image: "/Toppers/MatricChn/10th/pavankumar.jpeg" },
        { name: "KayalVizhi K", score: "465/500", image: "/Toppers/MatricChn/10th/kayalvizhi.jpeg" },
        { name: "Deepesh N", score: "460/500", image: "/Toppers/MatricChn/10th/deepesh.jpeg" },
      ],
    },
  },
};

// Achievement posters & photos from the Drive media (girls-school, matric-kkd)
export const highlights = [
  { src: "/media/matric-kkd/01.webp", thumb: "/media/matric-kkd/01-sm.webp", w: 1131, h: 1600, tag: "Board Results", title: "XII Std Results 2025-26", text: "Alagappa Matric Hr. Sec. School, Karaikudi — school first 593/600, with 2 centums in Computer Science." },
  { src: "/media/matric-kkd/05.webp", thumb: "/media/matric-kkd/05-sm.webp", w: 1131, h: 1600, tag: "Board Results", title: "X Std Results 2025-26", text: "Alagappa Matric Hr. Sec. School, Karaikudi — school first 487/500, with a centum in Mathematics." },
  { src: "/media/girls-school/09.webp", thumb: "/media/girls-school/09-sm.webp", w: 1080, h: 1080, tag: "Sports", title: "State Level Silambam Champions", text: "Alagappa Girls Matriculation School secured first place in the State Level Silambam Open Championship 2025." },
  { src: "/media/girls-school/08.webp", thumb: "/media/girls-school/08-sm.webp", w: 1080, h: 1080, tag: "Sports", title: "Zonal Silambam Champions", text: "B. Bavishya & L. Nithin Anusiya won Gold and Bronze in Silambam at the Zonal Tournament 2025." },
  { src: "/media/girls-school/01.webp", thumb: "/media/girls-school/01-sm.webp", w: 1500, h: 1000, tag: "Felicitation", title: "L. Nithin Anusiya", text: "Felicitated by the Chairman for her Silambam medal." },
  { src: "/media/girls-school/04.webp", thumb: "/media/girls-school/04-sm.webp", w: 960, h: 1280, tag: "Achievement", title: "S. Udhaya Amirtha", text: "Certificate of Achievement and trophy." },
  { src: "/media/girls-school/02.webp", thumb: "/media/girls-school/02-sm.webp", w: 1200, h: 1600, tag: "Quiz", title: "Pattam Quiz Competition", text: "Young winners with their medals at the Pattam quiz competition." },
  { src: "/media/girls-school/06.webp", thumb: "/media/girls-school/06-sm.webp", w: 1280, h: 1280, tag: "Innovation", title: "STEMIFON Competition", text: "Alagappa Girls School team at Codeavour 7.0 International innovation fest." },
];

// Admission forms
export const admissionForms = [
  { name: "Alagappa Matriculation Higher Secondary School for LKG to X", location: "Karaikudi, Tamil Nadu", type: "Higher Secondary School", formUrl: "/forms/AMHSS-LKG-to-X.pdf", logo: "/logos/matric.png" },
  { name: "Alagappa Matriculation Higher Secondary School for XI & XII", location: "Karaikudi, Tamil Nadu", type: "Higher Secondary School", formUrl: "/forms/AMHSS-XI-to-XII.pdf", logo: "/logos/matric.png" },
  { name: "Alagappa Girls Matriculation Higher Secondary School", location: "Karaikudi, Tamil Nadu", type: "Higher Secondary School", formUrl: "/forms/Girls-School.pdf", logo: "/logos/girls.png" },
  { name: "Alagappa Montessori School, Karaikudi", location: "Karaikudi, Tamil Nadu", type: "Primary and Nursery Education", formUrl: "/forms/Montessori.pdf", logo: "/logos/montessori.png" },
  { name: "Smart Start Playschool & Daycare center, Karaikudi", location: "Karaikudi, Tamil Nadu", type: "Kindergarten & Daycare", formUrl: "/forms/Smart-Start.pdf", logo: "/logos/smartstart.png" },
];
