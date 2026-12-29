// ==========================================
// OFFICIAL BDI CONTACT INFORMATION
// ==========================================

export const BDI_EMAIL =
  "info.bdi.invest@gmail.com";

export const BDI_WHATSAPP =
  "https://wa.me/2348149193063";

export const BDI_WHATSAPP_CHANNEL =
  "https://whatsapp.com/channel/0029Vb8adqE3AzNK07hD0X3q";

export const BDI_LINKEDIN =
  "https://www.linkedin.com/company/bauchi-development-initiative-bdi/";

// ==========================================
// FAQ TYPES
// ==========================================

export interface FAQLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface FAQ {
  question: string;
  answer: string;
  keywords: string[];
  link?: FAQLink;
}

export interface FAQCategory {
  id: string;
  title: string;
  questions: FAQ[];
}

function faq(
  question: string,
  answer: string,
  keywords: string[],
  href?: string,
  label?: string
): FAQ {
  return {
    question,
    answer,
    keywords,

    ...(href
      ? {
          link: {
            href,
            label: label || "Learn more",
            external: /^https?:\/\//i.test(href),
          },
        }
      : {}),
  };
}

// ==========================================
// SHARED BDI KNOWLEDGE BASE
// ==========================================

export const BDI_FAQ_CATEGORIES: FAQCategory[] = [

  // ABOUT BDI

  {
    id: "about",
    title: "About BDI",

    questions: [

      faq(
        "What is the Bauchi State Development Initiative?",

        "BDI is a long-term development initiative led by ELI7 Foundation, with strategic, entrepreneurial and technological support from MX2 Extension ENT. Our objective is to advance Bauchi State's economic, social, technological and human potential through research, investment facilitation, entrepreneurship, employment and strategic partnerships.",

        [
          "what is bdi",
          "about bdi",
          "who are you",
          "who we are",
          "mission",
          "vision",
          "mandate",
        ],

        "/about/bdi",
        "Learn about BDI"
      ),

      faq(
        "Is BDI a government agency?",

        "No. BDI is an independent development initiative seeking collaboration with public institutions, private organisations and development partners. It is not a government agency.",

        [
          "government agency",
          "government organisation",
          "government owned",
          "private initiative",
        ],

        "/about/bdi",
        "About BDI"
      ),

      faq(
        "Does BDI operate only in Bauchi State?",

        "Bauchi State is our primary development focus. Our digital platforms, employment opportunities, institutional partnerships and investment engagements may extend beyond Bauchi and Nigeria.",

        [
          "only bauchi",
          "outside bauchi",
          "international",
          "nationwide",
        ]
      ),

      faq(
        "What is the 7-Phase Development Model?",

        "The 7-Phase Development Model is BDI's proposed long-term strategic framework, covering foundational research, land mapping, legal and institutional alignment, awareness, sector activation, infrastructure, investor participation and continuous development.",

        [
          "7 phase",
          "development model",
          "seven phases",
          "development framework",
          "land mapping",
          "zoning",
        ],

        "/about/bdi",
        "Explore our development framework"
      ),

      faq(
        "How does BDI support local entrepreneurs?",

        "BDI seeks to support entrepreneurship through digital participation, market access, investment awareness, business development and access to economic opportunities.",

        [
          "entrepreneurs",
          "entrepreneurship",
          "small business",
          "support businesses",
        ],

        "/innovation",
        "Explore innovation"
      ),

      faq(
        "What are BDI's long-term development targets?",

        "The current development framework includes a ten-year planning horizon, an initial investment mobilisation ambition of $700 million and a stretch ambition of $3 billion. Employment ambitions include an initial target of 30,000 opportunities and a stretch target of 70,000. These are planning ambitions, not secured investments, achieved outcomes or guaranteed forecasts.",

        [
          "development targets",
          "economic projections",
          "development outlook",
          "3 billion",
          "700 million",
          "70000 jobs",
          "10 years",
        ],

        "/about/bdi#development-outlook",
        "View the development outlook"
      ),

    ],
  },

  // INVESTMENT AND RESEARCH

  {
    id: "investment",
    title: "Investment and Research",

    questions: [

      faq(
        "How can I explore investment opportunities?",

        "Explore our investment sectors and Investment Map to learn about identified opportunities, regional economic potential and proposed development frameworks.",

        [
          "invest in bauchi",
          "investment opportunities",
          "how to invest",
          "investment research",
        ],

        "/investments",
        "Explore investment sectors"
      ),

      faq(
        "What investment sectors does BDI focus on?",

        "BDI focuses on areas including agriculture, solid minerals, tourism, energy, infrastructure, technology, healthcare, education and enterprise development.",

        [
          "investment sectors",
          "agriculture",
          "solid minerals",
          "energy",
          "tourism",
          "infrastructure",
          "strategic sectors",
        ],

        "/investments",
        "View investment sectors"
      ),

      faq(
        "What is the BDI Investment Map?",

        "The Investment Map is a collection of identified investment opportunities, research publications and proposed development frameworks, providing information about potential projects and areas of economic interest.",

        [
          "investment map",
          "investment proposals",
          "research proposals",
          "project frameworks",
        ],

        "/investment-map",
        "Visit the Investment Map"
      ),

      faq(
        "Can I download investment proposals and research documents?",

        "Investment information is available for reading directly on the website. Public PDF downloads are not currently provided. Visitors requiring supporting documentation should contact BDI directly.",

        [
          "download proposal",
          "download pdf",
          "research documents",
          "investment pdf",
          "proposal package",
        ],

        "/contact",
        "Contact our investment team"
      ),

      faq(
        "Does BDI guarantee investment returns or government approval?",

        "No. Our investment information is for general research and development purposes. Publication does not guarantee financial returns, government approval, funding or commercial viability. Investors should undertake independent due diligence.",

        [
          "guarantee returns",
          "guaranteed investment",
          "government approval",
          "guaranteed profit",
        ]
      ),

      faq(
        "Can I propose a new investment or development project?",

        "Yes. We welcome discussions with individuals, businesses, researchers and institutions interested in investment concepts, development projects and strategic collaboration.",

        [
          "propose investment",
          "submit proposal",
          "new project",
          "investment proposal submission",
        ],

        "/contact",
        "Discuss your proposal"
      ),

    ],
  },

  // EVENTS

  {
    id: "events",

    title: "Events in Bauchi",

    questions: [

      faq(
        "Where can I find upcoming events in Bauchi?",

        "Visit the BDI Events directory to discover published conferences, workshops, sporting activities, cultural festivals, exhibitions and community events. You can select a month or year and filter by event category.",

        [
          "upcoming events",
          "event calendar",
          "events in bauchi",
          "find events",
        ],

        "/events",
        "Explore the events calendar"
      ),

      faq(
        "How can I submit an event?",

        "Use the Submit an Event page to provide your event title, description, dates, venue, organiser, admission information and promotional image, where available. Submitted events are reviewed before publication.",

        [
          "submit event",
          "post event",
          "upload event",
          "publish event",
          "add event",
          "list my event",
        ],

        "/events/submit",
        "Submit an event"
      ),

      faq(
        "Can I submit an event taking place in a future month?",

        "Yes. Future events can be submitted in advance. After approval, they appear on the calendar in the month in which they are scheduled to take place.",

        [
          "future event",
          "submit in advance",
          "event next month",
          "future month submission",
        ],

        "/events/submit",
        "Submit a future event"
      ),

      faq(
        "Will my event appear immediately?",

        "No. Submitted events must first undergo administrative review. BDI may contact the organiser to confirm event details before approving publication.",

        [
          "event approval",
          "pending event",
          "event not showing",
          "review event",
        ]
      ),

      faq(
        "Can BDI publish an event on my behalf?",

        "Yes. Contact the BDI Events Desk through WhatsApp if you need assistance preparing or submitting your event listing. Our team can discuss the required information with you.",

        [
          "publish for me",
          "assist with event",
          "event help",
          "event organiser contact",
          "event desk",
        ],

        BDI_WHATSAPP,
        "Contact the BDI Events Desk"
      ),

      faq(
        "Can I promote or sponsor an event?",

        "Yes. BDI provides featured and sponsored event listing opportunities. Promotional arrangements, availability and applicable commercial terms can be discussed directly with our team.",

        [
          "sponsor event",
          "featured event",
          "promote event",
          "event advertising",
          "event sponsorship",
        ],

        BDI_WHATSAPP,
        "Discuss event promotion"
      ),

      faq(
        "How do I share an event?",

        "Open the individual event page and select Share Event, WhatsApp, LinkedIn or Copy Link. Published event pages provide social media preview information, including the promotional flyer where available.",

        [
          "share event",
          "event link",
          "share flyer",
          "send event",
        ],

        "/events",
        "Explore events"
      ),

      faq(
        "Can I receive upcoming event notifications?",

        "Follow the official BDI WhatsApp channel for available updates about events, development activities, employment and other opportunities.",

        [
          "event notifications",
          "whatsapp channel",
          "follow channel",
          "join channel",
        ],

        BDI_WHATSAPP_CHANNEL,
        "Follow our WhatsApp channel"
      ),

      faq(
        "What if an event is postponed or cancelled?",

        "Contact BDI as soon as possible with the event details and corrected information. Check the individual event page and confirm arrangements directly with the organiser before attending.",

        [
          "cancel event",
          "postpone event",
          "change event date",
          "edit event",
        ],

        BDI_WHATSAPP,
        "Contact BDI"
      ),

    ],
  },

  // CAREERS AND EMPLOYMENT

  {
    id: "careers",
    title: "Careers and Employment",

    questions: [

      faq(
        "Are all advertised jobs offered by BDI?",

        "No. The careers platform features opportunities from BDI and external businesses, institutions and organisations across Bauchi, Nigeria and beyond.",

        [
          "bdi jobs",
          "external employers",
          "who offers jobs",
        ],

        "/careers",
        "Browse opportunities"
      ),

      faq(
        "How do I apply for a job?",

        "Open the vacancy you are interested in and follow the application instructions provided by the employer. Applications may use an email address, telephone number or external website.",

        [
          "apply for job",
          "job application",
          "how to apply",
          "apply for vacancy",
          "submit cv",
        ],

        "/careers",
        "Find employment opportunities"
      ),

      faq(
        "Can my organisation advertise a job vacancy?",

        "Yes. Employers and organisations can submit vacancies through our careers platform. Every external vacancy is reviewed before publication.",

        [
          "post job",
          "post vacancy",
          "submit opportunity",
          "advertise vacancy",
          "upload job",
          "recruit staff",
          "hire staff",
        ],

        "/careers/post-job",
        "Post a vacancy"
      ),

      faq(
        "Do employers need to create an account?",

        "No. Employers can submit opportunities without creating an account. A vacancy reference and management access code are provided to manage the submitted opportunity.",

        [
          "employer account",
          "register employer",
          "employer login",
          "vacancy account",
        ],

        "/careers/post-job",
        "Submit a vacancy"
      ),

      faq(
        "Will my vacancy appear immediately?",

        "No. External vacancies must first undergo administrative review. Approved and published opportunities become visible on the careers page.",

        [
          "vacancy approval",
          "pending vacancy",
          "job not showing",
          "approve job",
        ]
      ),

      faq(
        "Can I edit a vacancy after publication?",

        "Yes. Use your vacancy reference and management access code to access your submitted opportunity. Updates requiring further review must be approved before publication.",

        [
          "edit job",
          "edit vacancy",
          "update vacancy",
          "manage job",
          "manage vacancy",
        ],

        "/careers/manage-job",
        "Manage your vacancy"
      ),

      faq(
        "How can I close a vacancy when recruitment is completed?",

        "Visit Manage Vacancy and enter your vacancy reference and management access code. You can close the opportunity once recruitment is completed.",

        [
          "remove job",
          "delete job",
          "close vacancy",
          "recruitment completed",
          "take down vacancy",
        ],

        "/careers/manage-job",
        "Close or manage a vacancy"
      ),

      faq(
        "What happens if I lose my vacancy management code?",

        "Contact BDI through our official WhatsApp number. We may request information to verify that you are authorised to manage the vacancy. Never share your secret management code in this chat.",

        [
          "lost code",
          "forgot code",
          "recover code",
          "lost vacancy reference",
          "management code",
        ],

        BDI_WHATSAPP,
        "Request assistance on WhatsApp"
      ),

      faq(
        "Can I request a faster review of my vacancy?",

        "Yes. After submitting a vacancy or update, contact BDI and provide its public vacancy reference. This does not guarantee immediate approval.",

        [
          "fast approval",
          "faster review",
          "urgent vacancy",
          "expedite approval",
        ],

        BDI_WHATSAPP,
        "Contact BDI"
      ),

      faq(
        "Does BDI offer employment opportunities for persons with disabilities?",

        "BDI encourages inclusive employment. Employers can identify opportunities that welcome persons with disabilities and describe available accommodations. Check the careers inclusion badge and vacancy details.",

        [
          "disability jobs",
          "inclusive jobs",
          "persons with disabilities",
          "special needs employment",
          "accessible jobs",
        ],

        "/careers",
        "Explore employment opportunities"
      ),

      faq(
        "What does the disability inclusion badge mean?",

        "The badge indicates that an employer identifies an opportunity as inclusive of persons with disabilities. Applicants should review the vacancy details and confirm individual accessibility arrangements with the employer.",

        [
          "inclusion badge",
          "disability badge",
          "inclusive opportunity",
        ],

        "/careers",
        "Explore vacancies"
      ),

      faq(
        "Is the disability inclusion option mandatory for employers?",

        "The inclusion designation is an optional feature that should be completed where applicable. It does not remove an employer's responsibilities under applicable employment and non-discrimination requirements.",

        [
          "inclusion mandatory",
          "optional disability",
          "inclusion checkbox",
          "must tick inclusion",
        ]
      ),

    ],
  },

  // ADVERTISING

  {
    id: "advertising",

    title: "Advertising and Sponsorship",

    questions: [

      faq(
        "Can I advertise my business on the BDI website?",

        "Yes. Businesses, institutions and organisations can submit advertising enquiries and discuss suitable promotional arrangements with BDI.",

        [
          "advertise business",
          "advertise with us",
          "submit advertisement",
          "advertising enquiry",
          "place advert",
        ],

        "/advertise",
        "Advertise with BDI"
      ),

      faq(
        "Where can advertisements appear?",

        "Advertisements may appear in designated placements across the homepage, news, careers, investment and event pages, depending on available placements and the agreed campaign.",

        [
          "advert placement",
          "where will advert show",
          "advertising sections",
        ],

        "/advertise",
        "Explore advertising options"
      ),

      faq(
        "How much does advertising cost?",

        "Advertising fees depend on the placement, format, duration and agreed commercial arrangements. Please submit an enquiry for a quotation.",

        [
          "advertising price",
          "advert cost",
          "advertising fees",
          "advertising rates",
          "how much advertising",
        ],

        "/advertise",
        "Request an advertising quotation"
      ),

      faq(
        "Will my advertisement occupy a placement exclusively?",

        "Not necessarily. Multiple approved advertisements may share a placement and rotate automatically. Exclusive arrangements must be specifically agreed with BDI.",

        [
          "exclusive advertising",
          "rotating ads",
          "advert rotation",
        ]
      ),

      faq(
        "Will my advertisement appear immediately?",

        "No. Enquiries and campaign materials are reviewed. Advertisements are displayed after the necessary arrangements have been agreed and the campaign has been activated.",

        [
          "advert approval",
          "advert not showing",
          "activate advertisement",
        ]
      ),

      faq(
        "How long will my advertisement remain visible?",

        "Advertisements are eligible to display during the agreed campaign schedule. Scheduled campaigns stop being eligible when their expiry date is reached unless extended.",

        [
          "advert duration",
          "advert expiry",
          "advert schedule",
          "campaign duration",
        ]
      ),

      faq(
        "Can visitors click my advertisement?",

        "Yes. Your advertisement may direct visitors to an approved external website, service page or campaign landing page.",

        [
          "advert destination",
          "advert link",
          "click advertisement",
        ]
      ),

      faq(
        "Can I extend or update an existing campaign?",

        "Yes. Contact BDI to discuss creative changes, campaign extensions, placement preferences and updated commercial arrangements.",

        [
          "extend advert",
          "update campaign",
          "edit advertisement",
        ],

        BDI_WHATSAPP,
        "Discuss your campaign"
      ),

      faq(
        "Does BDI guarantee sales or customers from advertising?",

        "No. Advertising provides visibility. Results depend on audience interest, the promotional material and the advertiser's products or services.",

        [
          "advert guarantee",
          "guaranteed customers",
          "guaranteed sales",
        ]
      ),

    ],
  },

  // HUMANITARIAN DEVELOPMENT

  {
    id: "humanitarian",

    title: "Humanitarian Development and Partnerships",

    questions: [

      faq(
        "What is BDI's approach to humanitarian development?",

        "BDI recognises humanitarian development as an essential component of sustainable economic transformation. We connect human dignity, education, inclusion, skills development and economic participation.",

        [
          "humanitarian development",
          "social impact",
          "human dignity",
          "community development",
        ],

        "/about/bdi",
        "Learn about our approach"
      ),

      faq(
        "What is ELI7 Foundation?",

        "ELI7 Foundation, also known as Extend Love Initiative Humanitarian Foundation, advances human dignity, women and girls' empowerment, disability inclusion, education and sustainable community development.",

        [
          "eli7",
          "eli7 foundation",
          "extend love initiative",
          "foundation",
        ],

        "https://www.eli7foundation.org",
        "Visit ELI7 Foundation"
      ),

      faq(
        "How does ELI7 Foundation collaborate with BDI?",

        "The collaboration connects humanitarian development with economic empowerment, supporting access to education, skills, entrepreneurship and meaningful opportunities for women, girls, persons with disabilities and underserved communities.",

        [
          "eli7 and bdi",
          "foundation collaboration",
          "humanitarian partnerships",
        ],

        "/about/bdi",
        "Explore BDI"
      ),

      faq(
        "What is FindOneCampus?",

        "FindOneCampus is a digital platform that connects service providers with customers, creating opportunities for individuals and businesses to participate in the digital economy.",

        [
          "findonecampus",
          "find one campus",
          "service provider",
          "register as provider",
          "campus platform",
        ],

        "https://www.findoncampus.com",
        "Visit FindOneCampus"
      ),

      faq(
        "How do BDI, ELI7 Foundation and FindOneCampus work together?",

        "The collaboration brings together humanitarian development, economic strategy and technology to expand access to skills, employment, entrepreneurship and income-generating opportunities.",

        [
          "ecosystem",
          "bdi eli7 findonecampus",
          "three initiatives",
          "mx2 extension",
        ],

        "/about/bdi",
        "Learn about our ecosystem"
      ),

      faq(
        "Can international organisations partner with BDI?",

        "Yes. BDI welcomes discussions with local and international businesses, humanitarian organisations, development institutions and research organisations whose objectives align with sustainable development.",

        [
          "international partnership",
          "partner with bdi",
          "partnership",
          "collaboration",
        ],

        "/contact",
        "Explore partnership opportunities"
      ),

      faq(
        "Can my organisation support BDI's development initiatives?",

        "Organisations may explore technical collaboration, corporate social responsibility, institutional partnerships, research assistance and other forms of participation.",

        [
          "support bdi",
          "corporate social responsibility",
          "csr",
          "sponsor development",
          "technical partnership",
        ],

        "/contact",
        "Discuss a partnership"
      ),

    ],
  },

  // WEBSITE SUPPORT

  {
    id: "support",

    title: "Website and General Support",

    questions: [

      faq(
        "Do I need an account to use the BDI website?",

        "No. Visitors can browse investment information, events, employment opportunities, news and development initiatives without registering.",

        [
          "create account",
          "need account",
          "visitor login",
          "website registration",
        ]
      ),

      faq(
        "How can I receive updates from BDI?",

        "Subscribe to the newsletter through the website footer or follow our WhatsApp channel and official social media accounts.",

        [
          "newsletter",
          "subscribe",
          "receive updates",
          "notifications",
          "follow bdi",
        ],

        BDI_WHATSAPP_CHANNEL,
        "Follow BDI on WhatsApp"
      ),

      faq(
        "How does BDI handle my personal information?",

        "Our Privacy Policy explains our handling of personal information. Avoid providing passwords, vacancy management codes, financial information or confidential documents through the assistant.",

        [
          "privacy",
          "personal information",
          "data protection",
        ],

        "/privacy-policy",
        "Read our Privacy Policy"
      ),

      faq(
        "How can I report misleading information or a suspicious vacancy?",

        "Contact BDI through our official communication channels and provide the relevant public vacancy, advertisement or publication link. Our team may review the information and take appropriate action.",

        [
          "report scam",
          "report vacancy",
          "fake job",
          "suspicious event",
          "report misleading information",
        ],

        BDI_WHATSAPP,
        "Report a concern"
      ),

      faq(
        "Where can I find the website terms of use?",

        "Our Terms of Use explain the responsibilities of visitors, employers, advertisers and other users.",

        [
          "terms",
          "conditions",
          "website rules",
        ],

        "/terms-of-use",
        "Read our Terms of Use"
      ),

      faq(
        "How can I contact BDI directly?",

        "Contact BDI by email at info.bdi.invest@gmail.com or WhatsApp on +234 814 919 3063.",

        [
          "contact",
          "phone number",
          "email address",
          "talk to someone",
          "human support",
          "whatsapp number",
        ],

        BDI_WHATSAPP,
        "Contact BDI on WhatsApp"
      ),

    ],
  },

];

// ==========================================
// ADDITIONAL WEBSITE ASSISTANT KNOWLEDGE
// ==========================================

export const BDI_ASSISTANT_EXTRA: FAQ[] = [

  faq(
    "Where is Bauchi State located?",

    "Bauchi State is located in North-East Nigeria and its capital is Bauchi. Visit our Bauchi State profile for more geographical and regional information.",

    [
      "where is bauchi",
      "bauchi location",
      "geography",
      "bauchi capital",
    ],

    "/about/bsg",
    "Explore Bauchi State"
  ),

  faq(
    "What is the population of Bauchi State?",

    "BDI's existing state profile has referenced an estimated population of approximately 7.5 million. This is planning information and should not be treated as a newly verified population count. See the state profile for context.",

    [
      "population",
      "demographics",
      "how many people",
      "census",
    ],

    "/about/bsg",
    "Bauchi State profile"
  ),

  faq(
    "What are Bauchi State's local government areas?",

    "Bauchi State has 20 local government areas: Alkaleri, Bauchi, Bogoro, Dambam, Darazo, Dass, Gamawa, Ganjuwa, Giade, Itas/Gadau, Jama'are, Katagum, Kirfi, Misau, Ningi, Shira, Tafawa Balewa, Toro, Warji and Zaki.",

    [
      "local government",
      "lga",
      "local government areas",
      "20 local governments",
    ],

    "/about/bsg",
    "View the state profile"
  ),

  faq(
    "When was Bauchi State created?",

    "Bauchi State was created in 1976. Gombe State was subsequently created from Bauchi in 1996.",

    [
      "bauchi history",
      "when was bauchi created",
      "1976",
      "historical background",
    ],

    "/about/bsg",
    "Explore Bauchi's history"
  ),

  faq(
    "What is Bauchi's cultural heritage?",

    "Bauchi State is home to diverse ethnic and cultural communities, traditional institutions, cultural festivals, crafts and forms of artistic expression.",

    [
      "ethnic groups",
      "emirate",
      "traditional rulers",
      "cultural heritage",
      "tribes",
    ],

    "/about/bsg",
    "Explore Bauchi's heritage"
  ),

  faq(
    "What is Bauchi's natural environment like?",

    "Bauchi includes Sudan and Sahel savannah landscapes and is associated with natural attractions, water resources, agricultural land and tourism destinations such as Yankari Game Reserve.",

    [
      "yankari",
      "savannah",
      "rivers",
      "dams",
      "natural resources",
      "vegetation",
    ],

    "/about/bsg",
    "Explore Bauchi State"
  ),

  faq(
    "Where can I view BDI's impact stories?",

    "Visit the Impact section for published development stories and institutional updates.",

    [
      "impact stories",
      "development impact",
      "achievements",
    ],

    "/impact",
    "Explore our impact"
  ),

  faq(
    "Where can I find BDI photographs?",

    "Visit the media gallery to explore published photographs and visual updates.",

    [
      "photos",
      "pictures",
      "gallery",
      "photographs",
    ],

    "/media/gallery",
    "View the gallery"
  ),

  faq(
    "Where can I see BDI's development projects?",

    "The Projects section contains published initiatives and development activities.",

    [
      "development projects",
      "projects list",
      "current projects",
      "initiatives",
    ],

    "/projects",
    "Explore projects"
  ),

];

export const BDI_ASSISTANT_KNOWLEDGE = [
  ...BDI_FAQ_CATEGORIES.flatMap(
    (category) => category.questions
  ),

  ...BDI_ASSISTANT_EXTRA,
];