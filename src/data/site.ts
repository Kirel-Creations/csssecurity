// All site content lives here, taken from csssecurity.in.

export const company = {
  name: 'Crystal Staffing Solutions',
  short: 'CSS',
  tagline: 'Security & Facility Services',
  certification: 'ISO 9001:2008 Certified',
  email: 'csscochin@gmail.com',
  phones: ['+91 9645068884', '+91 9895205383'],
  // WhatsApp enquiry numbers. The first one is used by the WhatsApp buttons.
  whatsapp: ['+91 9895205383', '+91 9645068884'],
  hours: 'Mon–Sat, 8:00 am to 8:00 pm',
  address:
    'H3, 6th Floor, 140/390, KNA Plaza, Kundanoor Junction, Maradu, Ernakulam, Kerala, India – 682304',
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Who we are', href: '/about' },
  { label: 'Services', href: '/services', dropdown: true },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Clients', href: '/clients' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact', href: '/contact' },
];

export const stats = [
  { value: '2,500+', label: 'Trained security staff' },
  { value: '7', label: 'Cities we cover' },
  { value: '11', label: 'Offices across India' },
  { value: 'ISO 9001', label: 'Certified quality systems' },
];

export const cities = [
  'Cochin',
  'Calicut',
  'Trivandrum',
  'Delhi',
  'Mumbai',
  'Bangalore',
  'Coimbatore',
];

export type Service = {
  slug: string;
  title: string;
  short: string;
  cta: string;
  image: string;
  card: string;
  intro: string;
  body: string[];
};

export const services: Service[] = [
  {
    slug: 'security-guarding',
    card: '/images/css-guarding.webp',
    title: 'Security Guarding',
    short:
      'Well-trained security guards who protect your people, property and premises from all kinds of threats.',
    cta: 'Explore Guarding Solutions',
    image: '/images/css-guarding-wide.webp',
    intro:
      'The true objectives of industrial security are profit, productivity and industrial safety, delivered through well-trained security guards.',
    body: [
      'Security is mandatory everywhere for ensuring a safe and serene atmosphere for workers as well as customers. No matter how big or small the firm is, industrial safety is an inevitable factor favouring its growth. The role of the security staff is very large: they have to be prepared to face any kind of emergency situation and external attack. The major elements of effective security guarding are knowledge, skills and personal characteristics.',
      'CSS guarantees the overall security of its clients without compromise. We research, develop and apply the latest technologies to bring the most effective security systems to the building site scenario. CSS provides talented and trained security staff who put their utmost effort and sincerity into ensuring the continuous safety of the establishment.',
      'We provide security guarding services mainly at Cochin, Delhi, Mumbai, Coimbatore and Bangalore, and we are capable of providing security guards to any part of India, including Trivandrum, Kollam and Kottayam.',
    ],
  },
  {
    slug: 'gunman-services',
    card: '/images/css-gunman.webp',
    title: 'Gunman Services',
    short:
      'Armed security guards for banks, offices and other sites that need a higher level of protection.',
    cta: 'Gunman Services',
    image: '/images/css-gunman-wide.webp',
    intro:
      'CSS provides armed guards for banks, offices and other premises where an unarmed guard is not enough.',
    body: [
      'A gunman at the entrance is a visible deterrent. Our uniformed armed guards can be posted at entrances, cash counters and other sensitive points of your premises.',
      'Tell us about your site, its working hours and the risks you are concerned about. We work with your requirements and budget to plan the right cover, on its own or alongside our regular security guards.',
    ],
  },
  {
    slug: 'training-consultancy',
    card: '/images/css-training.webp',
    title: 'Training & Consultancy',
    short:
      'Structured training that turns recruits into capable, competent and professional security guards.',
    cta: 'Explore Training & Consultancy',
    image: '/images/css-training-wide.webp',
    intro:
      'The workforce in the private security industry is expected to be the most efficient and educated.',
    body: [
      'Security training is a must to develop a capable and strong security guard. It is essential that guards undergo a structured training programme that results in a recognised qualification. We have developed competency (skills) requirements as part of our training, preparing individuals to face any kind of external disturbance or attack. We train our guards to become more competent and professional — CSS is the best security training and consultancy centre in Cochin.',
      'There is a solution for every kind of problem. Whether it is a security problem or not, we give you a solution for it. Our workforce is well trained to give customised security solutions to all our clients, and will ensure your complete safety and satisfaction. We also provide our services in Delhi, Mumbai, Coimbatore and Bangalore.',
    ],
  },
  {
    slug: 'hotel-solutions',
    card: '/images/css-hotel.webp',
    title: 'Hotel Solutions',
    short:
      'Customised hotel security that protects guests, staff and the unique image of every property.',
    cta: 'Explore Hotel Security',
    image: '/images/css-hotel-wide.webp',
    intro:
      'CSS provides the highest level of hotel security services in Kochi and different parts of India.',
    body: [
      'Each hotel differs in construction, flow of customers and style of running, and usually has different safety and security concerns. Hotels may have a unique image to keep protected and many specialised needs. Our experience in hotel security helps us provide customised hotel security services to each of our clients.',
      'Hotel security is a very important factor that affects the overall safety of the hotel. We work closely with hotel management to ensure our hotel security services, with the most effective and trained security guards, meet their requirements, fit their budget and exceed their expectations. We have presence in Cochin, Calicut, Trivandrum, Bangalore and Coimbatore.',
    ],
  },
  {
    slug: 'cash-facility',
    card: '/images/css-facility-card.webp',
    title: 'Cash & Facility',
    short:
      'Temporary security solutions for construction sites, void properties and vulnerable premises.',
    cta: 'Explore Facility Security',
    image: '/images/css-facility-wide.webp',
    intro:
      'CSS is a specialist in providing temporary security solutions to construction sites and void properties.',
    body: [
      'Such sites are increasingly becoming a platform for illegal activities. Just as residences and business enterprises need security, these plots must also be protected with a strong and effective security force.',
      'We work with your security requirements and budget to find the solution that is right for your site. Each site or plot requires a different strength and type of security measures, and we identify the right mix at an acceptable expense to you.',
      'We hire out a range of security systems that we install for you to keep your site secure, and we take all measures to ensure your safety. We also help reduce your security costs and increase your profit margins — security is a must, but overspending on it isn’t profitable, so we provide our services in the most satisfactory range.',
    ],
  },
  {
    slug: 'housekeeping',
    card: '/images/css-housekeeping-card.webp',
    title: 'Housekeeping',
    short:
      'High-quality housekeeping that keeps homes and workplaces clean, organised and well managed.',
    cta: 'Housekeeping',
    image: '/images/css-housekeeping-wide.webp',
    intro:
      'Your home is where you live, relax and reflect who you are — and you have high expectations of how it looks and feels.',
    body: [
      'Our housekeeping services are available in all parts of Kochi, Calicut and Trivandrum in Kerala, and in major cities like Delhi, Mumbai, Coimbatore and Bangalore.',
      'CSS’s housekeeping service provides a high-quality alternative to the in-house approach. We deliver the best housekeeping services at a lower and acceptable cost, and you can experience the result in your own home.',
      'The experts at CSS deliver quality, trust, professionalism and attentiveness every single day. As you place your belief in us, we take it as our privilege to serve you with a pleasant heart and sincere work.',
    ],
  },
  {
    slug: 'pickers-packers',
    card: '/images/css-pickers-card.webp',
    title: 'Pickers and Packers',
    short:
      'Uniformed warehouse staff who pick, pack and move your goods so orders are ready to go out.',
    cta: 'Pickers and Packers',
    image: '/images/css-pickers-wide.webp',
    intro:
      'CSS provides pickers and packers for warehouses, stores and dispatch units that need dependable hands on the floor.',
    body: [
      'Our staff can help with picking items against an order, packing and labelling boxes, stacking and moving stock, and loading goods for dispatch.',
      'Tell us about your site, your shifts and the number of people you need. We work with your requirements and budget to plan the right team for the job.',
    ],
  },
];

export const approach = [
  {
    no: '01.',
    title: 'Understand the site',
    text: 'We work in close co-ordination with every client to understand the site, its risks and its staffing needs.',
    image: '/images/g12.jpg',
  },
  {
    no: '02.',
    title: 'Plan a custom solution',
    text: 'Specialised and customised security plans that fit each establishment’s requirements and budget.',
    image: '/images/g7.jpg',
  },
  {
    no: '03.',
    title: 'Assign trained guards',
    text: 'Smart, uniformed guards trained to handle external disturbances and emergency situations.',
    image: '/images/g13.jpg',
  },
  {
    no: '04.',
    title: 'Cover every shift',
    text: 'Our staff make sure the firm is working completely secure around the clock.',
    image: '/images/g6.jpg',
  },
  {
    no: '05.',
    title: 'Supervise and review',
    text: 'Every deployment is under continuous supervision, so duty is carried out with zeal and sincerity.',
    image: '/images/home1.jpg',
  },
];

export const faqs = [
  {
    q: 'What services does CSS provide?',
    a: 'CSS provides Security Guarding, Gunman Services, Training & Consultancy, Hotel Solutions, Cash & Facility security for construction sites and void properties, House Keeping Services, and Pickers and Packers for warehouses.',
  },
  {
    q: 'Which locations do you serve?',
    a: 'Our corporate office is in Kochi (Cochin), Kerala, with offices in New Delhi, Hyderabad, Calicut, Coimbatore, Raipur, Patna, Jaipur, Bhubaneswar, Guwahati and Ranchi. We operate mainly in Cochin, Calicut, Trivandrum, Delhi, Mumbai, Bangalore and Coimbatore, and can provide security guards to any part of India.',
  },
  {
    q: 'How many security staff does CSS have?',
    a: 'We have more than 2500 trained security staff working constantly towards our core objective of securing our clients.',
  },
  {
    q: 'Are your guards trained?',
    a: 'Yes. Our guards go through a structured training programme built on defined competency requirements, preparing them for external disturbances, attacks and emergency situations.',
  },
  {
    q: 'Do you supervise guards after deployment?',
    a: 'Yes. Our smart, uniformed, highly trained security personnel are under continuous supervision and perform their duty with extreme zeal and sincerity.',
  },
  {
    q: 'How can I make an enquiry?',
    a: 'Call +91 9645068884 or +91 9895205383, message us on WhatsApp at +91 9895205383 or +91 9645068884, email csscochin@gmail.com, or use the enquiry form on our Contact page. We’re available Mon–Sat, 8:00 am to 8:00 pm.',
  },
];

export const offices = [
  {
    city: 'Kerala (Corporate Office)',
    lines: [
      'Crystal Staffing Solutions',
      'H3, 6th Floor, 140/390, KNA Plaza,',
      'Kundanoor Junction, Maradu, Ernakulam,',
      'Kerala, India – 682304',
    ],
    phones: ['+91 9645068884', '+91 9895205383'],
    whatsapp: ['+91 9895205383', '+91 9645068884'],
  },
  {
    city: 'New Delhi',
    lines: [
      'Crystal Staffing Solutions',
      'S 6 Paradise Plaza, Alaknanda Shopping Complex,',
      'Tara Apartment, New Delhi, India',
    ],
    phones: ['+91 9319749098', '+91 9319749099'],
    whatsapp: ['+91 9319749098'],
  },
  {
    city: 'Hyderabad',
    lines: [
      'Crystal Staffing Solutions',
      '1-68/4 & 5, Flat No. 80/81, 2nd Floor,',
      'Sri Sai Enclave, Arunodaya Colony, Silicon Valley,',
      'Madhapur, Hyderabad – 81, Telangana, India',
    ],
    phones: ['+91 9502892266'],
    whatsapp: ['+91 9502892266'],
  },
  // Branch offices, from the CSS brochure
  {
    city: 'Calicut',
    kind: 'Branch office',
    lines: ['Crystal Staffing Solutions', 'Malakkal Avenue, MES College Road,', 'West Nadakkav, Kozhikode,', 'Kerala – 673011'],
    phones: [],
    whatsapp: [],
  },
  {
    city: 'Coimbatore',
    kind: 'Branch office',
    lines: ['Crystal Staffing Solutions', '1st Floor, Brooke Bond Layout, 13/1B, KSM Rd,', 'R.S. Puram, Coimbatore,', 'Tamil Nadu – 641002'],
    phones: [],
    whatsapp: [],
  },
  {
    city: 'Chhattisgarh',
    kind: 'Branch office',
    lines: ['Crystal Staffing Solutions', 'Near Ojaswee Public School No. 9,', 'Chotta Ashok Nagar, Gudhiyari, Raipur,', 'Chhattisgarh – 492009'],
    phones: [],
    whatsapp: [],
  },
  {
    city: 'Bihar',
    kind: 'Branch office',
    lines: [
      'Crystal Staffing Solutions',
      'Road No. 2, Plot No. 56, Ground Floor, Ganga Vihar Colony,',
      'Vaishnavi Hospital Road, Near Samarpan School, Bairiya Bus Stand,',
      'Patna, Bihar – 800007',
    ],
    phones: [],
    whatsapp: [],
  },
  {
    city: 'Rajasthan',
    kind: 'Branch office',
    lines: ['Crystal Staffing Solutions', 'Office No. K-1/2, Basement, Unnati Tower,', 'Central Spine, Vidyadhar Nagar,', 'Jaipur, Rajasthan – 302039'],
    phones: [],
    whatsapp: [],
  },
  {
    city: 'Odisha',
    kind: 'Branch office',
    lines: ['Crystal Staffing Solutions', 'Plot No. 524, First Floor, Jharapada,', 'Jagannath Nagar, Lane 1, PS Laxmisagar,', 'Bhubaneswar, Khorda, Odisha – 751006'],
    phones: [],
    whatsapp: [],
  },
  {
    city: 'Assam',
    kind: 'Branch office',
    lines: ['Crystal Staffing Solutions', 'Assam Engineering College Road, Pragjyotish Nagar,', 'Jalukbari, Amranga, Kamrup (M),', 'Guwahati, Assam – 781014'],
    phones: [],
    whatsapp: [],
  },
  {
    city: 'Jharkhand',
    kind: 'Branch office',
    lines: ['Crystal Staffing Solutions', 'Shop No. 214, Mahuram Toli,', 'Post Booty, Ranchi,', 'Jharkhand – 834009'],
    phones: [],
    whatsapp: [],
  },
];

// Other places listed on the brochure where CSS works
export const alsoServing = ['Punjab', 'Madhya Pradesh', 'Uttar Pradesh', 'Bangalore', 'Chennai'];

// Client logos, taken from the CSS brochure
export const clients = [
  { name: 'LuLu Mall', logo: '/images/clients/lulu-mall.webp', w: 360, h: 108 },
  { name: 'LuLu', logo: '/images/clients/lulu.webp', w: 219, h: 220 },
  { name: 'Muthoottu Mini Financiers', logo: '/images/clients/muthoottu-mini.webp', w: 250, h: 220 },
  { name: 'Forum, a Prestige Group enterprise', logo: '/images/clients/forum.webp', w: 268, h: 220 },
  { name: 'Grand Mall', logo: '/images/clients/grand-mall.webp', w: 360, h: 64 },
  { name: 'Ramada', logo: '/images/clients/ramada.webp', w: 360, h: 156 },
  { name: 'Holiday Inn', logo: '/images/clients/holiday-inn.webp', w: 360, h: 105 },
  { name: 'Federal Bank', logo: '/images/clients/federal-bank.webp', w: 360, h: 119 },
  { name: 'Volvo', logo: '/images/clients/volvo.webp', w: 234, h: 220 },
  { name: 'Kerala Gramin Bank', logo: '/images/clients/kerala-gramin-bank.webp', w: 217, h: 220 },
  { name: 'LuLu Connect', logo: '/images/clients/lulu-connect.webp', w: 360, h: 164 },
  { name: 'Union Bank of India', logo: '/images/clients/union-bank.webp', w: 284, h: 220 },
  { name: 'The Professional Couriers', logo: '/images/clients/professional-couriers.webp', w: 360, h: 102 },
  { name: 'PSN Automobiles', logo: '/images/clients/psn-automobiles.webp', w: 360, h: 168 },
  { name: 'MGF Hyundai', logo: '/images/clients/mgf-hyundai.webp', w: 360, h: 121 },
  { name: 'Nostrum Energy', logo: '/images/clients/nostrum-energy.webp', w: 360, h: 89 },
  { name: 'Kairali Ford', logo: '/images/clients/kairali-ford.webp', w: 360, h: 93 },
  { name: 'Meriiboy Ice Cream', logo: '/images/clients/meriiboy.webp', w: 223, h: 220 },
  { name: 'Aegis', logo: '/images/clients/aegis.webp', w: 211, h: 220 },
  { name: 'JK Tyre', logo: '/images/clients/jk-tyre.webp', w: 360, h: 90 },
  { name: 'LuLu Fashion Store', logo: '/images/clients/lulu-fashion-store.webp', w: 360, h: 117 },
  { name: 'Client logo', logo: '/images/clients/client-college.webp', w: 230, h: 220 },
  { name: 'Palaxi Cinemas', logo: '/images/clients/palaxi-cinemas.webp', w: 220, h: 220 },
  { name: 'Louis Philippe', logo: '/images/clients/louis-philippe.webp', w: 360, h: 205 },
  { name: 'Synergy Group', logo: '/images/clients/synergy-group.webp', w: 213, h: 220 },
  { name: 'Wipro', logo: '/images/clients/wipro.webp', w: 273, h: 220 },
  { name: 'D.V. Deo Industries', logo: '/images/clients/dv-deo.webp', w: 360, h: 87 },
  { name: 'Arc Fitness', logo: '/images/clients/arc-fitness.webp', w: 250, h: 220 },
  { name: 'Ubio', logo: '/images/clients/ubio.webp', w: 154, h: 220 },
  { name: 'CMFRI', logo: '/images/clients/cmfri.webp', w: 223, h: 220 },
  { name: 'House of Alapatt Properties', logo: '/images/clients/house-of-alapatt.webp', w: 277, h: 220 },
  { name: 'Hari Anand Private', logo: '/images/clients/hari-anand.webp', w: 360, h: 97 },
  { name: 'Kendriya Vidyalaya Sangathan', logo: '/images/clients/kendriya-vidyalaya.webp', w: 270, h: 220 },
  { name: 'Indel Corporation', logo: '/images/clients/indel.webp', w: 360, h: 179 },
  { name: 'Sumeru', logo: '/images/clients/sumeru.webp', w: 360, h: 171 },
  { name: 'Hotel C7', logo: '/images/clients/hotel-c7.webp', w: 170, h: 220 },
  { name: 'Infopark Kochi', logo: '/images/clients/infopark.webp', w: 360, h: 157 },
  { name: 'Gregorian Public School', logo: '/images/clients/gregorian-public-school.webp', w: 360, h: 194 },
  { name: 'Westside', logo: '/images/clients/westside.webp', w: 360, h: 114 },
  { name: 'Yash International', logo: '/images/clients/yash-international.webp', w: 132, h: 220 },
  { name: 'Client logo', logo: '/images/clients/client-society.webp', w: 193, h: 220 },
];

// "Our focus of areas" from the CSS brochure
export const sectors = [
  'Industrial establishments',
  'Banks',
  'Embassies and consulates',
  'Hospitals',
  'Schools and colleges',
  'Info parks and techno parks',
  'Corporate offices',
  'Residential apartments and malls',
];

export const jobs = [
  {
    title: 'Security Guards',
    text: 'Security guards patrol an area or building to prevent fire, trespassing, theft or robbery, and provide personal protection to clients.',
  },
  {
    title: 'Customer Care Executive',
    text: 'Customer care executives use their skills and experience to ensure the company delivers the highest standards of service to customers.',
  },
];

export const gallery = [
  ...Array.from({ length: 24 }, (_, i) => `/images/css-gallery-${String(i + 1).padStart(2, '0')}.webp`),
  ...[2, 4, 5, 6, 7, 8, 9, 11, 12, 14, 15, 17].map((n) => `/images/g${n}.jpg`),
];

export const tel = (p: string) => 'tel:' + p.replace(/[^\d+]/g, '');
// WhatsApp click-to-chat link. `text` is the message that is typed in for the visitor.
export const waText = 'Hello CSS, I would like to enquire about your security services.';
export const wa = (p: string, text = '') =>
  'https://wa.me/' + p.replace(/[^\d]/g, '') + (text ? '?text=' + encodeURIComponent(text) : '');
