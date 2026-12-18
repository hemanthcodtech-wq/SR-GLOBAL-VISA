export const DESTINATIONS = [
  {
    slug: 'united-states',
    name: 'United States',
    region: 'North America',
    flag: '🇺🇸',
    image:
      'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&w=1200&q=80',
    services: ['Student Visa', 'Visit Visa', 'Work Visa'],
    summary:
      'Explore leading universities, global business hubs, and iconic destinations across the United States with structured visa consultation.',
    officialSource: 'https://travel.state.gov/content/travel/en/us-visas.html',
    officialSourceName: 'U.S. Department of State — Bureau of Consular Affairs',
    lastReviewed: 'December 2026',
    educationOverview:
      'The United States hosts globally recognized universities and research institutions. Student visa applicants typically require an offer of admission and supporting documentation.',
    travelOverview:
      'From New York and San Francisco to national parks, short-term visitor visas support tourism, family visits, and eligible business travel.',
    workOverview:
      'Employment-based visa categories generally require employer sponsorship and specific qualification criteria determined by U.S. immigration authorities.',
  },
  {
    slug: 'united-kingdom',
    name: 'United Kingdom',
    region: 'Europe',
    flag: '🇬🇧',
    image:
      'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80',
    services: ['Student Visa', 'Visit Visa', 'Work Visa'],
    summary:
      'Navigate UK student, visitor, and skilled work visa pathways with clear documentation guidance.',
    officialSource: 'https://www.gov.uk/browse/visas-immigration',
    officialSourceName: 'UK Visas and Immigration (GOV.UK)',
    lastReviewed: 'December 2026',
    educationOverview:
      'The UK offers prestigious academic programs with a rich heritage. Applicants generally need a Confirmation of Acceptance for Studies (CAS) from a licensed sponsor.',
    travelOverview:
      'Standard Visitor visas allow eligible travellers to visit the UK for tourism, family gatherings, and short-term engagements.',
    workOverview:
      'Skilled Worker and other employment routes require a valid job offer from a UK-licensed sponsor and meeting points-based criteria.',
  },
  {
    slug: 'canada',
    name: 'Canada',
    region: 'North America',
    flag: '🇨🇦',
    image:
      'https://images.unsplash.com/photo-1517935706615-2717063c2225?auto=format&fit=crop&w=1200&q=80',
    services: ['Student Visa', 'Visit Visa', 'Work Visa'],
    summary:
      'Discover study, travel, and career opportunities across Canada with personalized application support.',
    officialSource: 'https://www.canada.ca/en/services/immigration-citizenship.html',
    officialSourceName: 'Immigration, Refugees and Citizenship Canada (IRCC)',
    lastReviewed: 'December 2026',
    educationOverview:
      'Canadian colleges and universities welcome international students. Study permit applications require a Letter of Acceptance from a Designated Learning Institution.',
    travelOverview:
      'Visitor visas (Temporary Resident Visas) enable tourism and family visits across Canada’s vibrant cities and natural landscapes.',
    workOverview:
      'Work permit pathways vary based on employer-specific offers, Labour Market Impact Assessments (LMIA), or eligible open work categories.',
  },
  {
    slug: 'australia',
    name: 'Australia',
    region: 'Oceania',
    flag: '🇦🇺',
    image:
      'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1200&q=80',
    services: ['Student Visa', 'Visit Visa', 'Work Visa'],
    summary:
      'Prepare your Australian study, visit, or skilled work visa application with tailored consultation.',
    officialSource: 'https://immi.homeaffairs.gov.au/',
    officialSourceName: 'Australian Department of Home Affairs',
    lastReviewed: 'December 2026',
    educationOverview:
      'Australia is a premier destination for higher education and vocational training, requiring a Confirmation of Enrolment (CoE) for student visa applications.',
    travelOverview:
      'Visitor visas support holidays, sightseeing, and visiting family or friends across Australia.',
    workOverview:
      'Employer-sponsored and skilled migration pathways depend on occupation lists, skills assessments, and official departmental criteria.',
  },
  {
    slug: 'germany',
    name: 'Germany',
    region: 'Europe',
    flag: '🇩🇪',
    image:
      'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1200&q=80',
    services: ['Student Visa', 'Visit Visa', 'Work Visa'],
    summary:
      'Explore engineering, research, and career opportunities in Germany with structured visa guidance.',
    officialSource: 'https://www.make-it-in-germany.com/en/',
    officialSourceName: 'Make it in Germany — Official Portal',
    lastReviewed: 'December 2026',
    educationOverview:
      'Germany offers world-renowned public and private universities, often requiring blocked account financial proof and university admission.',
    travelOverview:
      'Schengen short-stay visas allow eligible travellers to visit Germany and travel within the Schengen Area.',
    workOverview:
      'Germany provides skilled worker visas, EU Blue Card pathways, and job-seeker options subject to qualification recognition.',
  },
  {
    slug: 'new-zealand',
    name: 'New Zealand',
    region: 'Oceania',
    flag: '🇳🇿',
    image:
      'https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=1200&q=80',
    services: ['Student Visa', 'Visit Visa', 'Work Visa'],
    summary:
      'Plan your New Zealand education, travel, or work journey with clear documentation assistance.',
    officialSource: 'https://www.immigration.govt.nz/',
    officialSourceName: 'Immigration New Zealand',
    lastReviewed: 'December 2026',
    educationOverview:
      'New Zealand’s universities and institutes offer quality education in a safe, scenic environment.',
    travelOverview:
      'Visitor visas allow travellers to explore New Zealand’s landscapes or visit family.',
    workOverview:
      'Accredited Employer Work Visas and other categories require meeting specific employment and skill criteria.',
  },
  {
    slug: 'united-arab-emirates',
    name: 'United Arab Emirates',
    region: 'Middle East',
    flag: '🇦🇪',
    image:
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
    services: ['Visit Visa', 'Work Visa', 'Student Visa'],
    summary:
      'Guidance for UAE visit, employment, and study visa documentation.',
    officialSource: 'https://u.ae/en/information-and-services/visa-and-emirates-id',
    officialSourceName: 'Official Portal of the UAE Government',
    lastReviewed: 'December 2026',
    educationOverview:
      'The UAE hosts international branch campuses and regional universities.',
    travelOverview:
      'Tourist and visit visas support short-term leisure, family visits, and business travel to Dubai, Abu Dhabi, and beyond.',
    workOverview:
      'Employment visas in the UAE are typically sponsored by UAE-based employers.',
  },
  {
    slug: 'europe',
    name: 'European Destinations',
    region: 'Europe',
    flag: '🇪🇺',
    image:
      'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1200&q=80',
    services: ['Student Visa', 'Visit Visa', 'Work Visa'],
    summary:
      'Explore Schengen and European destinations for higher education, tourism, and international careers.',
    officialSource: 'https://home-affairs.ec.europa.eu/policies/schengen-borders-and-visa_en',
    officialSourceName: 'European Commission — Migration and Home Affairs',
    lastReviewed: 'December 2026',
    educationOverview:
      'European universities offer diverse English-taught and local-language degree programs.',
    travelOverview:
      'Schengen visas enable eligible short-term travel across participating European countries.',
    workOverview:
      'National work permits and EU Blue Card options vary by member state.',
  },
];

export const REGIONS = ['All Destinations', 'North America', 'Europe', 'Oceania', 'Middle East'];
