/* Static site-wide navigation, contact, and partner data matching https://learnqoch.com/ */

export const SITE_INFO = {
  brandName: 'LearnQoch',
  tagline: 'One Institute, One Integrated Software',
  phoneDisplay: '+91 84519 01079',
  phoneHref: 'tel:+918451901079',
  email: 'sales@learnqoch.com',
  emailHref: 'mailto:sales@learnqoch.com',
  address: '918, Solus, Hiranandani Business Park, Thane West 400607, Maharashtra',
  loginUrl: 'https://ai.learnqoch.com/',
  whatsappUrl:
    "https://wa.me/8451901079?text=Hi,%20I'm%20interested%20in%20learning%20more%20about%20LearnQoch's%20educational%20solutions.%20Could%20you%20please%20assist%20me%20with%20my%20query?",
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.learnqoch&pli=1',
  appStoreUrl: 'https://apps.apple.com/in/app/learnqoch/id1591349489',
  announcement: {
    badge: 'New Blog',
    text: 'Marketing, Enquiries and Admissions: Is Your Institution Connecting the Dots?',
    to: '/blogs/',
  },
  socialLinks: [
    { label: 'Facebook', href: 'https://www.facebook.com/learnqoch' },
    { label: 'Instagram', href: 'https://www.instagram.com/learnqoch/' },
    { label: 'X (Twitter)', href: 'https://x.com/LearnQoch' },
    {
      label: 'YouTube',
      href: 'https://www.youtube.com/channel/UCUm663gEGzcTrtZ2vBPAmqg',
    },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/learnqoch/' },
  ],
};

export const HEADER_NAV = [
  {
    label: 'About Us',
    to: '/why-learnqoch/',
    children: [
      { label: 'Vision and Mission', to: '/vision-and-mission/' },
      { label: 'Why LearnQoch', to: '/why-learnqoch/' },
      { label: 'Leadership Team', to: '/leadership-team/' },
    ],
  },
  {
    label: 'K12',
    to: '/k-12/',
    children: [
      { label: 'Advanced LMS', to: '/lms/' },
      { label: 'School ERP Software', to: '/school-erp-software/' },
      { label: 'Coding for Schools', to: '/coding/' },
      { label: 'Career Assessment', to: '/career-assessment/' },
      { label: 'Digital Marketing', to: '/digital-marketing/' },
      { label: 'Website Management', to: '/website-management/' },
    ],
  },
  {
    label: 'Higher Education',
    to: '/higher-educational-institutions-hei/',
    children: [
      { label: 'Advanced LMS', to: '/lms/' },
      { label: 'HEI ERP Software', to: '/higher-education-erp-software/' },
      { label: 'Exam Management', to: '/exam-manegment/' },
      { label: 'OBE', to: '/outcome-based-education/' },
      { label: 'NAAC | NBA | NIRF', to: '/naac-accreditation-software/' },
      { label: 'Skill Development', to: '/skill-development/' },
      { label: 'Career Assessment', to: '/career-assessment/' },
      { label: 'Digital Marketing', to: '/digital-marketing/' },
      { label: 'Website Management', to: '/website-management/' },
    ],
  },
  {
    label: 'Admission CRM',
    to: '/admission-management/',
  },
  {
    label: 'Blogs',
    to: '/blogs/',
  },
  {
    label: 'Support',
    to: '/support/',
  },
];

export const FOOTER_QUICK_LINKS = [
  { label: 'K12', to: '/k-12/' },
  { label: 'Higher Education', to: '/higher-educational-institutions-hei/' },
  { label: 'Channel Partner', to: '/schedule-a-demo/' },
  { label: 'Careers', to: '/why-learnqoch/' },
  { label: 'Support', to: '/support/' },
  { label: 'Download Brochure', to: '/download-brochure/' },
];

export const ASSOCIATE_BODIES = [
  { name: 'nasscom' },
  { name: 'ICT' },
  { name: 'MUHS' },
  { name: 'AICTE' },
];

export const CLIENT_INSTITUTIONS = [
  'IIBM - Indira Institute of Management',
  'DMTIMS',
  'Western College of Business Management',
  'Datta Meghe College of Engineering',
  'Gondwana University',
  'The Wisdom Tree School',
  'LBS College Harda',
  'Anand Niketan College, Anandwan, Warora',
  'Dr. Vithalrao Vikhe Patil Foundation',
  'Government Science College',
  'Institute of Chemical Technology (ICT) Mumbai',
  'Rajiv Gandhi College',
  'Dr. Vithalrao Vikhe Patil Foundations Medical',
  'Dr. Vithalrao Vikhe Patil Foundations Nursing',
  'Vikhe Patil Foundation',
  'Training Ship Rahaman',
  'MUHS',
];
