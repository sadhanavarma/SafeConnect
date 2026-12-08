export const JOURNEY_STEPS = [
  {
    step: '01',
    label: 'STEP 1',
    title: 'Visit SafeConnect',
    description: 'Explore the platform freely without creating an account.',
    to: '/',
    cta: 'Go to Home',
  },
  {
    step: '02',
    label: 'STEP 2',
    title: 'Explore Safety Resources',
    description:
      'Learn about digital safety, personal safety, legal rights, emergency precautions and practical safety guidelines.',
    to: '/safety-resources',
    cta: 'Browse Resources',
  },
  {
    step: '03',
    label: 'STEP 3',
    title: 'Get the Help You Need',
    description:
      'Find guidance, prepare complaint drafts, preserve evidence, explore government portals and locate support organizations.',
    to: '/get-help',
    cta: 'Open Get Help',
  },
  {
    step: '04',
    label: 'STEP 4',
    title: 'Join SakhiCircle',
    description:
      'Create an account to participate in the community, share stories, ask questions and interact with other members.',
    to: '/sakhicircle',
    cta: 'Visit SakhiCircle',
  },
]

export const SAFETY_RESOURCE_ITEMS = [
  {
    label: 'Safety Topics',
    detail: '10 core digital & personal safety topic guides',
    to: '/safety-resources/topics',
  },
  {
    label: 'Interactive Learning Modules',
    detail: 'Audience-tailored safety lessons & quizzes',
    to: '/safety-resources/learning',
  },
  {
    label: 'Safety Guides',
    detail: 'Actionable step-by-step response checklists',
    to: '/safety-resources/guides',
  },
  {
    label: 'Emergency Helplines',
    detail: 'Verified national helpline numbers & portals',
    to: '/safety-resources/helplines',
  },
  {
    label: 'Awareness Articles',
    detail: 'Practical insights on prevention & safety',
    to: '/safety-resources/articles',
  },
  {
    label: 'Downloadable Resources',
    detail: 'Printable checklists & pocket guides',
    to: '/safety-resources/downloads',
  },
]

export const GET_HELP_TOOLS = [
  {
    num: '1',
    name: 'Complaint Draft Generator',
    what: 'Step-by-step builder to organize incident details, evidence info, preview, edit, and download a PDF complaint draft privately.',
    when: 'Use when preparing a clear, well-structured report before filing on an official portal or with authorities.',
    to: '/complaint-draft',
  },
  {
    num: '2',
    name: 'Official Government Portals',
    what: 'Category-organized directory of verified Indian government websites with explanations of what each portal handles.',
    when: 'Use when you are ready to submit an official complaint directly on an external government portal.',
    to: '/get-help/official-portals',
  },
  {
    num: '3',
    name: 'Emergency Assistance',
    what: 'Immediate safety steps alongside 24x7 toll-free emergency contact numbers grouped by urgency.',
    when: 'Use when facing immediate physical danger, active cyber financial fraud, harassment, or emotional distress.',
    to: '/get-help/emergency',
  },
  {
    num: '4',
    name: 'Evidence Preservation Guide',
    what: 'Practical instructions for saving uncropped screenshots, URLs, timestamps, and chat logs, plus an interactive readiness checklist.',
    when: 'Use immediately after an online incident—before blocking accounts or deleting chats—so proof stays intact.',
    to: '/get-help/evidence-guide',
  },
  {
    num: '5',
    name: 'Learn About Your Problem',
    what: 'Detailed Online Safety and Personal Safety guides explaining warning signs, examples, and safe action steps.',
    when: 'Use when you want clarity on a specific issue (such as cyberstalking, blackmail, fake profiles, or bullying).',
    to: '/get-help/problems',
  },
  {
    num: '6',
    name: 'NGO & Support Directory',
    what: 'Filterable directory of verified published support organizations with available phone, email, and website details.',
    when: 'Use when looking for counseling, legal referral, or verified community support organizations.',
    to: '/support',
  },
]

export const SAKHICIRCLE_FEATURES = [
  'Community Feed',
  'Share a Story',
  'Ask a Question',
  'Like and Comment',
  'Anonymous Posting',
  'Save Posts',
  'Notifications',
  'My Profile',
]

export const PUBLIC_ACCESS_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Safety Resources', to: '/safety-resources' },
  { label: 'Topics', to: '/safety-resources/topics' },
  { label: 'Learning Modules', to: '/safety-resources/learning' },
  { label: 'Guides', to: '/safety-resources/guides' },
  { label: 'Helplines', to: '/safety-resources/helplines' },
  { label: 'Articles', to: '/safety-resources/articles' },
  { label: 'Downloads', to: '/safety-resources/downloads' },
  { label: 'Get Help', to: '/get-help' },
  { label: 'Complaint Draft Preparation and Download', to: '/complaint-draft' },
  { label: 'Government Portals', to: '/get-help/official-portals' },
  { label: 'Evidence Preservation Guides', to: '/get-help/evidence-guide' },
  { label: 'Support Directory', to: '/support' },
]

export const AUTH_REQUIRED_ITEMS = [
  'Create Community Posts',
  'Share Stories',
  'Ask Questions',
  'Like Posts',
  'Comment on Posts',
  'Save Posts',
  'My Profile',
  'Notifications',
  'Other SakhiCircle participation features',
]

export const REGISTRATION_STEPS = [
  'Click Register.',
  'Enter Full Name & Username.',
  'Enter Email Address.',
  'Create Password.',
  'Confirm Password.',
  'Create Account.',
]

export const LOGIN_STEPS = [
  'Click Login.',
  'Enter registered username.',
  'Enter password.',
  'Access your account.',
]

export const HOW_IT_WORKS_FAQS = [
  {
    question: 'Do I need to register to use SafeConnect?',
    answer:
      'No. You can freely browse the homepage, About Us, How It Works, Safety Resources, Get Help tools, verified emergency helplines, and the Support Directory without registering or logging in.',
  },
  {
    question: 'Can I access safety resources without logging in?',
    answer:
      'Yes. All Safety Topics, Interactive Learning Modules, Safety Guides, Emergency Helplines, Awareness Articles, and Downloadable Resources are publicly accessible with no account required.',
  },
  {
    question: 'Can I prepare a complaint draft without an account?',
    answer:
      'Yes. The Complaint Draft Generator works without logging in—you can enter incident details, preview the structured draft, edit it, and download the PDF directly on your device.',
  },
  {
    question: 'How can I contact emergency services?',
    answer:
      'Open the Emergency Assistance page or Helplines directory to view verified official numbers and tap the direct call button on your phone. In an immediate emergency, contact official emergency services directly—SafeConnect does not dispatch rescue services.',
  },
  {
    question: 'How do I join SakhiCircle?',
    answer:
      'Click Register in the top bar, enter your Full Name, Username, Email Address, Password, and Confirm Password to create a standard account, then log in with your username via the Login page to access SakhiCircle.',
  },
  {
    question: 'Can I post anonymously in SakhiCircle?',
    answer:
      'Yes. Once logged in to SakhiCircle, the Create Post composer includes an option to publish posts or questions anonymously so your real display name is hidden from the community feed.',
  },
  {
    question: 'Does SafeConnect directly submit complaints to authorities?',
    answer:
      'No. SafeConnect helps you preserve evidence, prepare a structured complaint draft PDF, and find the right Official Government Portal, where you submit the complaint yourself.',
  },
  {
    question: 'Can I access NGO contact information without logging in?',
    answer:
      'Yes. The NGO & Support Directory is completely public—you can filter verified published organizations and view their available phone, email, and website details without an account.',
  },
]
