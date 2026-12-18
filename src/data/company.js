export const COMPANY = {
  name: 'SR Global Visas And Immigrations',
  shortName: 'SR Global Visas',
  website: 'https://www.srglobalvisas.com',
  tagline: 'Your Global Adventure Starts Now.',
  experienceYears: 9,
  industry: 'Visa and Immigration Consultancy',
  phone: '+91 7702021277',
  phoneHref: 'tel:+917702021277',
  whatsappNumber: '917702021277',
  whatsappMessage:
    'Hello SR Global Visas & Immigrations, I would like to enquire about your visa consultation services.',
  email: 'srglobalvisas@gmail.com',
  emailHref: 'mailto:srglobalvisas@gmail.com',
  address:
    'C/O WORKAFELLA, 6-3-252/2, ERRAM MANZIL, BANJARA HILLS MAIN ROAD, HYDERABAD, TELANGANA - 500 004.',
  city: 'Hyderabad, Telangana, India',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Workafella+Erram+Manzil+Banjara+Hills+Hyderabad+500004',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Workafella+Erram+Manzil+Banjara+Hills+Hyderabad+500004&output=embed',
};

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  {
    label: 'Services',
    path: '/services',
    children: [
      { label: 'All Services', path: '/services' },
      { label: 'Student Visa', path: '/services/student-visa' },
      { label: 'Visit Visa', path: '/services/visit-visa' },
      { label: 'Work Visa', path: '/services/work-visa' },
    ],
  },
  { label: 'Destinations', path: '/destinations' },
  { label: 'How It Works', path: '/how-it-works' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact Us', path: '/contact' },
];

export const CORE_VALUES = [
  {
    title: 'Integrity',
    description: 'Ethical and honest guidance at every stage of your visa consultation.',
  },
  {
    title: 'Transparency',
    description: 'Clear communication regarding processes, documentation, and timelines.',
  },
  {
    title: 'Professionalism',
    description: 'Structured, detail-oriented support tailored to your international goals.',
  },
  {
    title: 'Customer Commitment',
    description: 'Dedicated attention to each applicant’s unique aspirations and needs.',
  },
  {
    title: 'Confidentiality',
    description: 'Respectful and secure handling of your personal and academic records.',
  },
  {
    title: 'Continuous Improvement',
    description: 'Staying attentive to evolving global immigration guidelines and practices.',
  },
];
