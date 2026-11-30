// Rich per-institution details for the Institutions page.
// Text carried over from the old alagappa.org Institutions / Contact / About pages.
// Base fields (name, city, logo, cover) come from institutionGroups in ./site.js;
// entries here are matched by the exact `name` used there.
import { institutionGroups } from "./site";

export const tabMeta = {
  primary: {
    heading: "Primary Institutions",
    sub: "Nurturing young minds with a strong academic foundation from the very beginning.",
  },
  secondary: {
    heading: "Secondary Institutions",
    sub: "Shaping confident, curious learners through rigorous secondary education.",
  },
  professional: {
    heading: "Professional Institutions",
    sub: "Empowering students with career-ready skills and technical expertise.",
  },
  vocational: {
    heading: "Vocational Institutions",
    sub: "A network of partner institutions extending the Alagappa legacy of excellence.",
  },
};

const KKD_CAMPUS = "Alagappapuram, Karaikudi – 630 003";

const details = {
  "Alagappa Montessori School": {
    tag: "Montessori",
    founded: "1953",
    affiliation: "Tamil Nadu State Board",
    description:
      "Alagappa Montessori School was founded in 1953 by Dr. Alagappa Chettiar. Being among the first Montessori Schools in the region, education is imparted to children in the Play Way method paving way for a child to learn. The Montessori education method calls for free activity within a 'prepared environment', meaning an educational environment tailored to meet basic human characteristics, to the specific characteristics of children at different ages, and to the individual personalities of each child. This allows the child to develop independence in all areas according to his or her inner psychological directives. The school has a vast area for playing. There are six classrooms with sufficient ventilation and adequate furniture. The classes function from Lower Kindergarten to II Standard. A large number of play things are provided to educate and entertain the kids. Transport facility is available to the children.",
    address: KKD_CAMPUS,
    phone: "04565-230395",
    email: "montessori@alagappa.org",
    map: "https://www.google.com/maps/place/Alagappa+Montessori+School/data=!4m2!3m1!1s0x0:0x7e549bc2b5c0b69c",
    form: "/forms/Montessori.pdf",
  },
  "Alagappa Smart Start Play School & Daycare": {
    map: "https://www.google.com/maps/place/Smart+start+play+school+%26+Daycare+Centre/@10.0806673,78.7932898,17z/data=!4m6!3m5!1s0x3b00676eea31f07d:0x879435a09cb69dea!8m2!3d10.0806673!4d78.7932898",
    tag: "Play School & Daycare",
    affiliation: "Kindergarten & Daycare",
    description:
      "A play school and daycare centre on the Alagappa campus in Karaikudi, giving toddlers and young children a safe, caring and joyful start to their learning journey.",
    address: "Karaikudi, Tamil Nadu",
    phone: "044 – 4997 1111",
    email: "smartstartplayschool@alagappa.org",
    form: "/forms/Smart-Start.pdf",
  },
  "Umayal Play School": {
    tag: "Play School",
    founded: "2002",
    affiliation: "Tamil Nadu State Board",
    description:
      "Founded by Dr. Umayal Ramanathan in 2002 the school provides a caring environment for toddlers, as a home away from home. The goal is to nurture good habits and develop skill sets through play techniques. By imparting skill sets through interactive learning, students are encouraged to form good healthy habits and develop social skills. Spacious ventilated rooms are provided with a caring ambience to welcome toddlers in a hygienic environment. The faculty consists of specially qualified trained staff well–versed in play techniques to handle toddlers with utmost care and dedication.",
    address: "No. 90, Dr. Alagappa Road, Purasawalkam, Chennai – 600 084",
    phone: "044-26422008 / 26423545",
    email: "firdouse@alagappa.org",
    map: "https://www.google.com/maps?cid=16139538805760220198",
  },

  "Alagappa Matric Hr. Sec. School|Chennai": {
    tag: "Higher Secondary",
    founded: "1982",
    affiliation: "Tamil Nadu State Board",
    description:
      "The Alagappa Matriculation and Higher Secondary Wings were founded by Dr. Umayal Ramanathan in 1982 & 1989 respectively. School strength exceeds 1000 students with a team of highly qualified and efficient teaching staff. The school is recognized by the Ministry of Education, Government of Tamil Nadu and offers courses as per their curriculum. Set in the midst of a sprawling campus, the school is an oasis of serenity located in the heart of the city in Puraswalkam. In order to make learning interesting and interactive, knowledge is disseminated by bringing in a transformation in teaching methodologies, namely Educomp, the Smart class program and the digital boards have been installed to encourage students' participation and enhance learning trends.",
    address: "Purasawalkam, Chennai, Tamil Nadu",
    phone: "044 – 26422008 / 26423545",
    email: "alagappa.schools@gmail.com",
    website: "https://alagappaschoolchennai.com",
  },
  "Alagappa Matric Hr. Sec. School|Karaikudi": {
    map: "https://www.google.com/maps?cid=5661745654180683299",
    tag: "Matriculation School",
    affiliation: "Tamil Nadu State Board",
    description:
      "The Alagappa Matriculation Higher Secondary School on the Alagappa campus in Karaikudi follows the Tamil Nadu State Board curriculum from LKG to Standard XII, and its students are consistently among the top scorers in the Secondary and Higher Secondary board examinations.",
    address: "Karaikudi, Tamil Nadu",
    phone: "04565-225527",
    email: "matrickkd@alagappa.org",
    website: "https://alagappaschoolkaraikudi.com",
    forms: [
      { label: "LKG – X form", href: "/forms/AMHSS-LKG-to-X.pdf" },
      { label: "XI & XII form", href: "/forms/AMHSS-XI-to-XII.pdf" },
    ],
  },
  "Dr. Alagappa Academy (CBSE)": {
    map: "https://www.google.com/maps/place/Alagappa+Academy+-+CBSE+school/@10.0818566,78.789325,17z/data=!4m6!3m5!1s0x3b00677792f457f7:0x46555f90c8e463e7!8m2!3d10.0818566!4d78.789325",
    tag: "CBSE School",
    founded: "2014",
    affiliation: "Central Board (CBSE)",
    description:
      "The Alagappa Academy was founded by Dr. R. Vairavan in 2014 to establish a CBSE based academic program from LKG to 6th Standard in the Alagappa group of institutions and expand the student offerings to a multi-model schooling system. With engaging extra-curricular activities and a dedicated faculty each student is considered uniquely nurtured with individual attention to help channelize energies and bring out their best. Housed in a serene environment, qualified teaching and non-teaching staff cater to the needs of every child. Our standardized CBSE based curriculum focuses on skills like critical thinking and problem solving through interactive events, activities and role playing games in the classrooms. Robotics has now been added to the curriculum.",
    address: "Karaikudi, Tamil Nadu",
    phone: "044 – 4997 1111",
    email: "cbse@alagappa.org",
  },
  "Alagappa CBSE Academy": {
    tag: "CBSE School",
    affiliation: "Central Board (CBSE)",
    description:
      "The CBSE academy of the Alagappa Schools campus at Purasawalkam in the heart of Chennai, offering the Central Board curriculum with the same commitment to individual attention and all-round development.",
    address: "Purasawalkam, Chennai, Tamil Nadu",
    phone: "044 – 26422008 / 26423545",
    email: "alagappa.schools@gmail.com",
    website: "https://alagappaschoolchennai.com",
  },
  "Alagappa Girls Matric Hr. Sec. School": {
    map: "https://www.google.com/maps/place/Alagappa+Girls+School/@10.0788778,78.7908775,17z/data=!4m6!3m5!1s0x3b0067c70ab126b5:0xb474792b5b9ec8c1!8m2!3d10.0788778!4d78.7908775",
    tag: "Girls' School",
    founded: "2014",
    affiliation: "Tamil Nadu State Board",
    description:
      "To meet the needs of the emerging society, where education needs to be focused on girls, to surface their skill sets and get empowered, the Alagappa Girls Hr.Sec School was founded in 2014 by Dr. R. Vairavan. The school is focused to cultivate leadership skills in every young woman and promote the importance of service to others, both within and beyond the community. Beyond the classroom, girls learn that they can become athletes, journalists, computer technicians, musicians, debaters, activists, community service leaders, and artistes. Research confirms that graduates of girls' schools develop life-long friends and achieve greater success both in the Academics and professional worlds. Through a planned curriculum the girls are taught to be problem-solvers, learn to manage their time, and learn to speak up about issues of concern, locally and globally. They participate fully in a diverse and cohesive community. The girls come to discover their passions and their strengths. They come to know themselves the best preparation possible for the lives they will lead in the years ahead. Robotics is also added to the curriculum.",
    address: "Karaikudi, Tamil Nadu",
    phone: "+91 44 4997 1111",
    email: "girls@alagappa.org",
    form: "/forms/Girls-School.pdf",
  },

  "Dr. Umayal Ramanathan College for Women": {
    tag: "Arts & Science",
    affiliation: "Alagappa University",
    description:
      "A college for women in Karaikudi, affiliated to Alagappa University and named after Dr. Umayal Ramanathan, the founder's daughter, who carried forward his vision of educational excellence and women's empowerment for decades.",
    address: "Karaikudi, Tamil Nadu",
    phone: "044 – 4997 1111",
    email: "womenscollege@alagappa.org",
    map: "https://www.google.com/maps/place/Dr.+Umayal+Ramanathan+College+for+Women,+Karaikudi/data=!4m2!3m1!1s0x0:0xd6c5097e589ceab1",
  },
  "Alagappa College of Nursing": {
    map: "https://www.google.com/maps/place/Alagappa+College+of+Nursing/data=!4m2!3m1!1s0x0:0xe4e6ec9b27140f32",
    tag: "Nursing",
    affiliation: "Alagappa University",
    description:
      "The College of Nursing was established to meet the growing demand for skilled nursing professionals in the region. It offers undergraduate and postgraduate programs in nursing and is affiliated to Alagappa University. The college is known for its comprehensive curriculum, modern infrastructure, and strong emphasis on clinical training.",
    address: "Karaikudi, Tamil Nadu",
    phone: "044 – 4997 1111",
    email: "nursing@alagappa.org",
  },

  "Alagappa Performing Arts Academy": {
    tag: "Performing Arts",
    founded: "2005",
    affiliation: "Karaikudi · Chennai · USA",
    description:
      "Founded by Dr. Ramanathan Vairavan in 2005, the Alagappa Performing Arts Academy is dedicated to preserving and promoting the traditional performing arts of Tamil Nadu, with centres in Karaikudi, Chennai and the USA.",
    address: "Karaikudi, Tamil Nadu",
    phone: "044 4997 1111",
    email: "performingarts@alagappa.org",
    map: "https://www.google.com/maps/place/Alagappa+College+of+Performing+Arts/data=!4m2!3m1!1s0x0:0x8c9305ce8cdb7aa9",
    extraContacts: [
      { label: "Chennai & USA", phone: "73585 96403", email: "customersupport@alagappaarts.com" },
    ],
    website: "https://alagappaarts.com",
  },
};

export const institutionsByGroup = institutionGroups.map((g) => ({
  ...g,
  items: g.items.map((it) => ({
    ...it,
    ...(details[`${it.name}|${it.city}`] || details[it.name] || {}),
  })),
}));

export const govIntro = [
  "Following his premature death, his daughter Mrs. Umayal Ramanathan assumed the responsibility to manage all the institutions that he founded. In 1968 to fulfil her father's dream of making these institutions a University she donated 450 acres of land in Karaikudi with functioning professional institutions to the Tamil Nadu Government. Key institutions that were handed over were the Alagappa College of Arts & Science, Alagappa Chettiar College of Engineering & Technology, Alagappa Polytechnic and the Alagappa College of Physical Education.",
  "The Alagappa University was formed in 1985 by the State Government of Tamil Nadu and is recognized by the Government of India through the University Grants Commission. The remaining institutions are managed by Dr. Alagappa Chettiar Educational Trust & Asoka Charitable Trust that he established and is now being continued to be managed by his family.",
];
