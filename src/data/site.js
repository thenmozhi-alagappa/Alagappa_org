// Site-wide content for Alagappa.org
// Sourced from the existing alagappa.org React site and the Alagappa media Drive.

export const site = {
  name: "Alagappa Group of Educational Institutions",
  short: "Alagappa Group",
  tagline: "Inspiring the next generation",
  founder: "Padma Bhushan Dr. RM. Alagappa Chettiar",
  intro:
    "Founded by Padma Bhushan Dr. RM. Alagappa Chettiar, the Alagappa Group has been nurturing generations of students since the 1940s across primary, secondary, professional and vocational education in Karaikudi and Chennai.",
  contact: {
    address: "Alagappa Educational Trust, Alagappapuram, Karaikudi, Tamil Nadu",
    shortAddress: "Karaikudi, Tamil Nadu",
    phone: "04565 231151",
    phoneHref: "tel:04565231151",
    email: "info@alagappa.org",
    hours: "Mon – Sat: 9:00 AM – 5:00 PM",
    mapLink:
      "https://www.google.com/maps/search/Alagappa+Educational+Trust+Karaikudi/@10.080273,78.790121,15z",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15712.917968574926!2d78.790121!3d10.080273!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0067e86716b275%3A0xa534fd376fcc03fb!2sAlagappa%20Trust%20Office!5e0!3m2!1sen!2sin!4v1783145635445!5m2!1sen!2sin",
  },
  web3formsKey: "18c0ecc6-3e18-46a5-91a3-71e7163e5765",
  admissionsForm: "https://forms.gle/h9xPSTVEQcnBfvoa8",
  newsletterForm: "https://forms.gle/rYn4t1kbgjAP4x9F6",
  socials: [
    { label: "Facebook", key: "facebook", href: "https://www.facebook.com/people/Alagappa-Group-Of-Educational-Institutions/61578774906657/" },
    { label: "X (Twitter)", key: "x", href: "https://x.com/Alagappagr14894" },
    { label: "Instagram", key: "instagram", href: "https://www.instagram.com/alagappagroups?igsh=MXR0NGJjbmI0YWI5Zw==" },
    { label: "LinkedIn", key: "linkedin", href: "https://www.linkedin.com/in/alagappa-group-of-educational-institutions-a783573a5/" },
    { label: "YouTube", key: "youtube", href: "https://www.youtube.com/@thealagappagroup1288" },
  ],
  ticker: [
    "Admissions open for 2026 – 27",
    "Excellence in Education since the 1940s",
    "18+ institutions across Karaikudi & Chennai",
    "30,00,000+ alumni and counting",
  ],
};

export const stats = [
  { value: 3000000, display: "30L", suffix: "+", label: "Graduates since inception" },
  { value: 80, suffix: "+", label: "Years of excellence" },
  { value: 18, suffix: "+", label: "Institutions founded" },
  { value: 8000, suffix: "+", label: "Students today" },
];

export const navigation = [
  { title: "Home", href: "/" },
  {
    title: "About",
    href: "/about",
    children: [
      { title: "Management", href: "/about?tab=management" },
      { title: "Letter from Management", href: "/about?tab=letter" },
      { title: "Vision & Mission", href: "/about?tab=mission" },
      { title: "Press Releases", href: "/about?tab=press" },
    ],
  },
  {
    title: "Founder",
    href: "/founder",
    children: [
      { title: "Profile", href: "/founder?tab=profile" },
      { title: "Speeches", href: "/founder?tab=speeches" },
      { title: "Correspondence", href: "/founder?tab=correspondence" },
      { title: "Leaders & Dignitaries", href: "/founder?tab=leaders" },
      { title: "History", href: "/founder?tab=history" },
    ],
  },
  {
    title: "Institutions",
    href: "/institutions",
    children: [
      { title: "Primary", href: "/institutions?tab=primary" },
      { title: "Secondary", href: "/institutions?tab=secondary" },
      { title: "Professional", href: "/institutions?tab=professional" },
      { title: "Vocational", href: "/institutions?tab=vocational" },
    ],
  },
  {
    title: "Accomplishments",
    href: "/accomplishments",
    children: [
      { title: "Academics", href: "/accomplishments?tab=academics" },
      { title: "Admissions", href: "/accomplishments?tab=admissions" },
    ],
  },
  { title: "Gallery", href: "/gallery" },
  { title: "Inspire Zone", href: "/inspire-zone" },
  { title: "Contact", href: "/contact" },
];

// Institutions run by the Alagappa trusts (logos are in /public/logos)
export const institutionGroups = [
  {
    id: "primary",
    label: "Primary",
    items: [
      { name: "Alagappa Montessori School", city: "Karaikudi", logo: "/logos/montessori.png", cover: "/media/montessori/10.webp" },
      { name: "Alagappa Smart Start Play School & Daycare", city: "Karaikudi", logo: "/logos/smartstart.png", cover: "/media/smartstart/12.webp" },
      { name: "Umayal Play School", city: "Chennai", logo: "/logos/umayalPlayschl.png", cover: "/media/chennai-school/05.webp" },
    ],
  },
  {
    id: "secondary",
    label: "Secondary",
    items: [
      { name: "Alagappa Matric Hr. Sec. School", city: "Chennai", logo: "/logos/cbsechn.png", cover: "/media/chennai-school/01.webp" },
      { name: "Alagappa Matric Hr. Sec. School", city: "Karaikudi", logo: "/logos/matric.png", cover: "/media/campus/03.webp" },
      { name: "Dr. Alagappa Academy (CBSE)", city: "Karaikudi", logo: "/logos/cbse.png", cover: "/media/cbse-kkd/03.webp" },
      { name: "Alagappa CBSE Academy", city: "Chennai", logo: "/logos/cbsechn.png", cover: "/media/chennai-school/02.webp" },
      { name: "Alagappa Girls Matric Hr. Sec. School", city: "Karaikudi", logo: "/logos/girls.png", cover: "/media/girls-school/03.webp" },
    ],
  },
  {
    id: "professional",
    label: "Professional",
    items: [
      { name: "Dr. Umayal Ramanathan College for Women", city: "Karaikudi", logo: "/logos/urcw.png", cover: "/media/umayal-birthday/14.webp" },
      { name: "Alagappa College of Nursing", city: "Karaikudi", logo: "/logos/nursing.png", cover: "/media/nursing/08.webp" },
    ],
  },
  {
    id: "vocational",
    label: "Vocational",
    items: [
      { name: "Alagappa Performing Arts Academy", city: "Karaikudi", logo: "/logos/apaa.png", cover: "/media/apaa/01.webp" },
    ],
  },
];

// Institutions donated by the family to the Government of Tamil Nadu
export const govInstitutions = [
  { name: "Alagappa University", city: "Karaikudi", logo: "/logos/alagappauniversity.png" },
  { name: "Alagappa College of Technology", city: "Chennai", logo: "/logos/algclgtech.png" },
  { name: "Alagappa Chettiar Govt. College of Engg. & Technology", city: "Karaikudi", logo: "/logos/algclgengg.png" },
  { name: "Alagappa Govt. Arts College", city: "Karaikudi", logo: "/logos/algarts.png" },
  { name: "Alagappa Govt. Women's College", city: "Karaikudi", logo: "/logos/algwomens.png" },
];

export const quickLinks = [
  { title: "Alagappa Buzz", text: "Digital news from our Chennai campus", href: "https://alagappaschoolchennai.com/Diginews", icon: "Newspaper" },
  { title: "The Inspire Zone", text: "Alumni newsletter & success stories", href: "/inspire-zone", icon: "Sparkle", internal: true },
  { title: "Alagappa Waves", text: "Newsletter from our Karaikudi school", href: "https://alagappaschoolkaraikudi.com/Alagappa-waves/", icon: "Waves" },
];
