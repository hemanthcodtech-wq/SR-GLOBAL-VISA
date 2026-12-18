import studentVisaImg from '../assets/images/student-visa.jpg';

export const VISA_SERVICES = [
  {
    id: 'student-visa',
    title: 'Student Visa',
    heading: 'Study Beyond Boundaries.',
    shortDescription:
      'Take the next step towards international education with personalized student visa consultation and application guidance.',
    path: '/services/student-visa',
    image: studentVisaImg,
    features: [
      'Student visa consultation',
      'Destination guidance',
      'Documentation assistance',
      'Application preparation',
      'Interview guidance where applicable',
    ],
    checklist: [
      'Valid passport',
      'Academic certificates and transcripts',
      'Admission or offer letter from a recognized institution',
      'Financial supporting documents',
      'Language proficiency evidence where required',
      'Passport-sized photographs',
      'Additional destination-specific documents',
    ],
  },
  {
    id: 'visit-visa',
    title: 'Visit Visa',
    heading: 'Discover a World of Possibilities.',
    shortDescription:
      'Explore international destinations with professional guidance for tourism, family visits and other eligible short-term travel purposes.',
    path: '/services/visit-visa',
    image:
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Tourist visa guidance',
      'Family visit assistance',
      'Travel documentation',
      'Application preparation',
      'Appointment guidance',
    ],
    checklist: [
      'Valid passport',
      'Completed visa application forms',
      'Travel itinerary and accommodation details',
      'Financial supporting documents',
      'Invitation letter where applicable (for family/friends visits)',
      'Employment or business ties documentation',
      'Travel insurance where required',
    ],
  },
  {
    id: 'work-visa',
    title: 'Work Visa',
    heading: 'Build Your Career Beyond Borders.',
    shortDescription:
      'Explore overseas career opportunities and understand the relevant work visa requirements with professional consultation and documentation assistance.',
    path: '/services/work-visa',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Work visa consultation',
      'Eligibility requirement guidance',
      'Employment documentation',
      'Application assistance',
      'Sponsorship documentation guidance where applicable',
    ],
    checklist: [
      'Valid passport',
      'Educational qualifications and degree certificates',
      'Professional experience certificates',
      'Updated curriculum vitae / resume',
      'Employment offer or sponsorship documents where required',
      'Professional licences or registrations where applicable',
    ],
  },
];
