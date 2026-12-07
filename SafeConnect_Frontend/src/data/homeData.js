export const FEATURE_CARDS = [
  {
    id: 'get-help',
    title: 'Get Help',
    description:
      'Step-by-step guidance, safety precautions, and evidence checklists for urgent digital issues.',
    to: '/get-help',
    iconName: 'LifeBuoy',
  },
  {
    id: 'safety-learning',
    title: 'Safety Learning',
    description:
      'Short, practical lessons and quick quizzes tailored for students and professionals.',
    to: '/learning',
    iconName: 'BookOpenCheck',
  },
  {
    id: 'complaint-draft',
    title: 'Complaint Draft Generator',
    description:
      'Create a structured cyber incident draft to review, edit, copy, or download privately.',
    to: '/complaint-draft',
    iconName: 'FileText',
  },
  {
    id: 'support-directory',
    title: 'Support Directory',
    description:
      'Browse verified helplines, official reporting portals, and community support resources.',
    to: '/support',
    iconName: 'Handshake',
  },
  {
    id: 'digital-resources',
    title: 'Digital Safety Resources',
    description:
      'Actionable privacy settings, account protection guides, and awareness toolkits.',
    to: '/learning',
    iconName: 'ShieldAlert',
  },
]

export const INITIAL_PLATFORM_STATS = [
  {
    key: 'registeredUsers',
    label: 'Registered Users',
    value: 0,
    iconName: 'Users',
  },
  {
    key: 'partnerNgos',
    label: 'Partner NGOs',
    value: 0,
    iconName: 'Handshake',
  },
  {
    key: 'issuesReported',
    label: 'Issues Reported',
    value: 0,
    iconName: 'FileCheck2',
  },
  {
    key: 'casesResolved',
    label: 'Cases Resolved',
    value: 0,
    iconName: 'ShieldCheck',
  },
]

export const LEARNING_CATEGORIES = [
  {
    id: 'school',
    title: 'School Students',
    subtitle: 'Foundational Online Safety',
    description:
      'Internet safety, cyberbullying prevention, handling online strangers, personal boundaries, and password hygiene.',
    topics: ['Internet Safety', 'Cyberbullying', 'Unsafe Messages', 'Privacy Protection'],
    to: '/learning?audience=school',
    iconName: 'Backpack',
    accentBg: 'bg-lavender-100',
    accentText: 'text-purple-700',
  },
  {
    id: 'college',
    title: 'College Students',
    subtitle: 'Campus & Social Media Safety',
    description:
      'Recognizing fake profiles, deepfakes, online harassment, private media misuse, and cyber blackmail response.',
    topics: ['Fake Profiles', 'Deepfakes', 'Media Misuse', 'Online Blackmail'],
    to: '/learning?audience=college',
    iconName: 'GraduationCap',
    accentBg: 'bg-purple-100',
    accentText: 'text-purple-800',
  },
  {
    id: 'professional',
    title: 'Working Professionals',
    subtitle: 'Workplace & Identity Protection',
    description:
      'Managing workplace cyber harassment, online stalking, professional identity misuse, and financial cyber fraud.',
    topics: ['Workplace Harassment', 'Online Stalking', 'Identity Misuse', 'Cyber Fraud'],
    to: '/learning?audience=professional',
    iconName: 'BriefcaseBusiness',
    accentBg: 'bg-lavender-100',
    accentText: 'text-navy-800',
  },
]

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Learn & Prevent',
    description:
      'Explore bite-sized safety modules tailored for school students, college students, and working professionals.',
  },
  {
    step: '02',
    title: 'Respond Safely',
    description:
      'Select the digital problem you are facing to view immediate safety precautions, checklists, and official portals.',
  },
  {
    step: '03',
    title: 'Prepare & Connect',
    description:
      'Draft a clear, structured incident summary in your browser and find verified support organizations.',
  },
]
