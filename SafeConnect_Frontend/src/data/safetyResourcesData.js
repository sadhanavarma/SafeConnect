export const FEATURED_MODULES = [
  {
    slug: 'good-touch-bad-touch',
    title: 'Good Touch & Bad Touch',
    badge: 'Foundational Safety',
    duration: '5 min read + quiz',
    shortIntro:
      'Clear, respectful guidance to help young learners understand safe boundaries, recognize uncomfortable situations, and speak to trusted adults.',
    learningSections: [
      {
        heading: 'What Is a Safe (Good) Touch?',
        body: 'A safe touch makes you feel respected, cared for, and comfortable—for example, a warm hug from parents, a friendly high-five, or a doctor checkup when a parent or guardian is present.',
      },
      {
        heading: 'What Is an Unsafe (Bad) Touch?',
        body: 'An unsafe touch hurts your body, scares you, feels confusing, or touches private parts covered by swimwear without medical necessity and parent permission. Anyone forcing a hug or kiss when you say no is also crossing a boundary.',
      },
      {
        heading: 'The Safe vs. Unsafe Secret Rule',
        body: 'Safe secrets are happy surprises like a birthday gift that everyone finds out soon. Unsafe secrets make you feel scared or worried—never keep unsafe touch or threats a secret.',
      },
    ],
    scenarios: [
      {
        situation:
          'A relative insists you sit on their lap even after you say you want to play with your cousins instead.',
        guidance:
          'Your comfort matters. Politely step away ("No, thank you") and go sit near your parents or another trusted family member.',
      },
      {
        situation:
          'An acquaintance asks you not to tell your parents about a game or touch they initiated.',
        guidance:
          'Leave immediately and tell your parents, teacher, or school counselor right away. No safe adult asks children to hide touch from parents.',
      },
    ],
    takeaways: [
      'Your body belongs to you—you always have the right to say NO.',
      'Follow the 3-step rule: Say NO, Get AWAY, TELL a trusted adult.',
      'Unsafe behaviour is never your fault; keep telling trusted adults until you are heard.',
    ],
    quiz: [
      {
        question: 'Which statement best describes an unsafe secret?',
        options: [
          'Hiding a Mother\'s Day card for two days',
          'Someone telling you not to tell your parents about a touch that made you uncomfortable',
          'Planning a surprise birthday cake with your teacher',
        ],
        correctIndex: 1,
        explanation:
          'Any secret that involves fear, discomfort, or hiding someone\'s touch from parents/guardians is an unsafe secret and should be shared immediately.',
      },
      {
        question: 'If someone touches you in a way that feels uncomfortable, what is the first right step?',
        options: [
          'Stay silent so nobody gets upset',
          'Say NO firmly, move away, and tell a trusted adult',
          'Promise to keep it private',
        ],
        correctIndex: 1,
        explanation:
          'Say NO clearly, move to a safe space around trusted people, and tell a parent, teacher, counselor, or call Childline 1098.',
      },
      {
        question: 'Which official 24x7 helpline in India supports children needing care or protection?',
        options: ['1098 (Childline)', '9999', '1234'],
        correctIndex: 0,
        explanation: '1098 is India\'s official 24x7 Childline helpline for children in distress.',
      },
    ],
  },
  {
    slug: 'online-harassment-digital-safety',
    title: 'Online Harassment & Digital Safety',
    badge: 'Digital Protection',
    duration: '6 min read + quiz',
    shortIntro:
      'Learn how to spot fake profiles, stop cyberbullying and blackmail early, secure your accounts, and preserve evidence properly.',
    learningSections: [
      {
        heading: 'Why Preserve Evidence Before Blocking?',
        body: 'Once you block an account or delete a chat, usernames, URLs, and timestamps can disappear. Always take uncropped screenshots and copy the profile link first.',
      },
      {
        heading: 'Handling Blackmail & Sextortion',
        body: 'Blackmailers rely on panic and isolation. Paying money almost never stops threats—it tells the scammer you can be pressured again. Stop replying, save evidence, and report immediately.',
      },
      {
        heading: 'Account Lockdown in 3 Minutes',
        body: 'Turn on Two-Factor Authentication (2FA) via an authenticator app, change reused passwords, and check "Active Sessions" in your email and social apps to log out unfamiliar devices.',
      },
    ],
    scenarios: [
      {
        situation:
          'A stranger creates a fake account using your photos and starts messaging people in your college.',
        guidance:
          'Screenshot the fake profile and its exact URL, ask trusted friends to report the impersonation, and submit a report on cybercrime.gov.in.',
      },
      {
        situation:
          'You receive a message claiming your bank/UPI account is blocked and asking you to click a short link.',
        guidance:
          'Do not click the link or enter an OTP/PIN. Check your official banking app directly; if money was lost, call 1930 immediately.',
      },
    ],
    takeaways: [
      'Screenshot messages, timestamps, and profile URLs before blocking.',
      'Never pay blackmailers or share OTPs/recovery codes with anyone.',
      'Use 2FA and unique passwords across email, banking, and social accounts.',
    ],
    quiz: [
      {
        question: 'What should you do FIRST before blocking an abusive account online?',
        options: [
          'Delete the whole chat immediately',
          'Capture clear screenshots including the username, timestamps, and profile URL',
          'Send money if they threaten you',
        ],
        correctIndex: 1,
        explanation:
          'Preserving uncropped screenshots and the profile URL gives cyber authorities verifiable evidence before the account vanishes.',
      },
      {
        question: 'Which number should you call immediately in India for online financial cyber fraud?',
        options: ['1930', '1000', '5555'],
        correctIndex: 0,
        explanation:
          '1930 is the Ministry of Home Affairs 24x7 National Cyber Crime Helpline for reporting financial cyber frauds rapidly.',
      },
      {
        question: 'If an online blackmailer demands money not to share private or edited images, you should:',
        options: [
          'Pay once so they leave you alone',
          'Refuse payment, preserve evidence, and report at cybercrime.gov.in or to trusted elders',
          'Share your email password with them',
        ],
        correctIndex: 1,
        explanation:
          'Paying rarely stops extortion. Preserving evidence and reporting on cybercrime.gov.in with support is the safest response.',
      },
    ],
  },
  {
    slug: 'self-defense-basics',
    title: 'Self-Defense Basics',
    badge: 'Preparedness',
    duration: '5 min read + quiz',
    shortIntro:
      'Practical awareness habits, voice assertion, and simple escape principles designed to help you get to safety quickly.',
    learningSections: [
      {
        heading: 'Awareness & Prevention Come First',
        body: 'Confident posture, scanning exits, keeping one ear free in public spaces, and trusting early instincts help you avoid risky situations before physical contact ever happens.',
      },
      {
        heading: 'Voice & Space Boundaries',
        body: 'Using a firm, loud voice ("STEP BACK!" or "LEAVE ME ALONE!") shocks an aggressor, draws eyes from passersby, and establishes clear non-consent.',
      },
      {
        heading: 'Escape Over Confrontation',
        body: 'If someone grabs your wrist, pull toward the thumb opening (the weakest part of any hand grip) while stepping back, and run straight to a bright, crowded place or security desk.',
      },
    ],
    scenarios: [
      {
        situation:
          'Someone blocks your path on an empty staircase and refuses to move aside.',
        guidance:
          'Maintain distance, avoid turning your back completely, raise your voice clearly to draw attention, and move back toward the main floor or security desk.',
      },
      {
        situation:
          'Your phone is in your pocket while commuting alone at dusk.',
        guidance:
          'Know your phone\'s hardware SOS shortcut (pressing power 3 times on supported devices) and keep emergency contacts accessible.',
      },
    ],
    takeaways: [
      'The objective of self-defense is always creating space and escaping safely.',
      'A loud, assertive voice is one of your strongest immediate tools.',
      'Pull toward the thumb gap to break a wrist grip and move toward populated areas.',
    ],
    quiz: [
      {
        question: 'What is the primary goal of personal self-defense?',
        options: [
          'Staying to win a physical fight',
          'Creating space to break free and escape to safety',
          'Remaining quiet to avoid attention',
        ],
        correctIndex: 1,
        explanation:
          'Self-defense focuses on breaking away and reaching a safe, populated area or help as fast as possible.',
      },
      {
        question: 'Where is the weakest point of someone\'s grip if they grab your wrist?',
        options: [
          'Pulling directly against all four fingers',
          'Rotating and pulling toward the thumb gap',
          'Standing completely still',
        ],
        correctIndex: 1,
        explanation:
          'Pulling sharply toward the thumb—where the fingers and thumb meet—breaks a grip with minimal strength.',
      },
      {
        question: 'Why does using a loud, firm voice help in an uncomfortable public situation?',
        options: [
          'It signals clear boundaries and draws bystander attention',
          'It wastes energy without helping',
          'It replaces calling emergency services',
        ],
        correctIndex: 0,
        explanation:
          'Shouting clear boundaries alerts nearby people and disrupts an aggressor expecting silent compliance.',
      },
    ],
  },
]

export const QUICK_SAFETY_GUIDES = [
  {
    slug: 'emergency-response',
    title: 'What to do during an emergency?',
    summary: 'Calm, rapid 4-step action sequence when you or someone near you faces immediate danger.',
    iconName: 'Siren',
    steps: [
      'Move immediately toward a bright, populated space—such as a main road, shop, metro station, or security guard post.',
      'Dial 112 (National Emergency Response Support System) or trigger your phone SOS shortcut to share your live location.',
      'Call a trusted family member or friend and speak clearly: where you are, landmarks around you, and what help you need.',
      'Stay in a safe public spot until police or trusted family arrive; do not leave with unverified strangers.',
    ],
    checklist: [
      'Dial 112 for police/medical/fire emergency.',
      'Share live location with trusted family.',
      'Stay inside a well-lit public building until help arrives.',
    ],
  },
  {
    slug: 'protect-personal-info',
    title: 'How to protect personal information online?',
    summary: 'Lock down passwords, 2FA, social privacy settings, and everyday data sharing habits.',
    iconName: 'Lock',
    steps: [
      'Use unique 12+ character passwords for email, banking, and social accounts; never reuse your email password elsewhere.',
      'Enable Two-Factor Authentication (2FA) using an authenticator app rather than relying solely on SMS where available.',
      'Review app permissions on your phone and disable location, microphone, or contact access for apps that do not need them.',
      'Set social profiles to private, hide phone numbers/birth years, and remove location tags from home/college photos.',
    ],
    checklist: [
      '2FA active on primary email & banking.',
      'Phone number & address hidden in social bios.',
      'Unnecessary app permissions turned off.',
    ],
  },
  {
    slug: 'identify-fake-profiles',
    title: 'How to identify fake profiles?',
    summary: 'Spot common red flags of impersonation accounts, romance/job scams, and catfish profiles.',
    iconName: 'UserX',
    steps: [
      'Check account history: brand-new profiles with very few original posts, generic captions, or sudden bursts of stolen photos are red flags.',
      'Look closely at the handle/username—scammers often swap a letter (e.g., an extra underscore or number) to mimic someone you know.',
      'Run a reverse image check or notice overly polished stock/AI photos with inconsistent backgrounds or lighting.',
      'Watch behaviour patterns: rushing trust, avoiding live video/voice verification, or quickly asking for money, gift cards, or private photos.',
    ],
    checklist: [
      'Inspect exact username spelling and account age.',
      'Verify independently via a known contact number if someone claims to be a friend.',
      'Report impersonation accounts before blocking.',
    ],
  },
  {
    slug: 'report-online-harassment',
    title: 'How to report online harassment?',
    summary: 'Step-by-step reporting workflow across social platforms and India\'s official cyber portal.',
    iconName: 'Flag',
    steps: [
      'Preserve evidence first: capture screenshots showing the sender\'s username, message text, date/time, and full profile URL.',
      'Use the in-app Report & Block tools on Instagram, WhatsApp, X, or email to flag harassment or impersonation.',
      'Visit https://cybercrime.gov.in (National Cyber Crime Reporting Portal) and choose the relevant category (including Women/Children or Other Cyber Crime).',
      'For financial cyber scams, call 1930 immediately; for women facing cyber harassment, you can also reach NCW at 7827170170.',
    ],
    checklist: [
      'Screenshots + profile URLs saved safely.',
      'Platform report submitted and account blocked.',
      'Official complaint filed on cybercrime.gov.in with acknowledgement number saved.',
    ],
  },
  {
    slug: 'preserve-digital-evidence',
    title: 'How to preserve digital evidence?',
    summary: 'Capture valid screenshots, URLs, and transaction logs without accidentally losing proof.',
    iconName: 'FolderCheck',
    steps: [
      'Do NOT edit, crop out headers, or add doodles over original evidence screenshots—keep clean, uncropped originals.',
      'Capture the exact profile URL/ID (not only the display name, which can be changed anytime) and visible date/time.',
      'Save transaction IDs, UTR numbers, bank SMS alerts, and caller phone numbers in a dedicated folder.',
      'Back up original files to a secure personal drive or email draft to yourself so losing a phone does not erase proof.',
    ],
    checklist: [
      'Uncropped original screenshots preserved.',
      'Exact profile URLs and phone numbers noted.',
      'Backup copy stored in a safe cloud/email folder.',
    ],
  },
  {
    slug: 'stay-safe-travelling',
    title: 'How to stay safe while travelling?',
    summary: 'Smart commute habits for cabs, trains, buses, and solo trips.',
    iconName: 'Navigation',
    steps: [
      'Match the driver\'s face, name, and vehicle registration plate with your booking app before getting into any cab.',
      'Share your live trip link and vehicle number with a family member or trusted friend.',
      'Sit in well-lit, populated coaches or near the driver/conductor during early morning or late-night transit.',
      'Avoid sharing real-time location tags on public social media stories until after you have left the venue.',
    ],
    checklist: [
      'Vehicle number verified and shared with family.',
      'Power bank charged and 112 accessible.',
      'Public check-ins delayed until safely back.',
    ],
  },
]

export const VERIFIED_HELPLINES = [
  {
    id: 'erss-112',
    number: '112',
    telHref: 'tel:112',
    name: 'National Emergency Response Support System (ERSS)',
    authority: 'Government of India',
    availability: '24x7 Toll-Free',
    description:
      'Unified national emergency number across India for immediate assistance from Police, Fire, and Ambulance services.',
  },
  {
    id: 'cyber-1930',
    number: '1930',
    telHref: 'tel:1930',
    name: 'National Cyber Crime Helpline',
    authority: 'Ministry of Home Affairs (I4C)',
    availability: '24x7 Toll-Free',
    description:
      'Dedicated helpline to report online financial fraud and cybercrimes promptly so authorities can help freeze fraudulent transfers.',
    portalUrl: 'https://cybercrime.gov.in',
    portalLabel: 'cybercrime.gov.in',
  },
  {
    id: 'women-181',
    number: '181',
    telHref: 'tel:181',
    name: 'Women Helpline',
    authority: 'Ministry of Women & Child Development',
    availability: '24x7 Toll-Free',
    description:
      'Round-the-clock toll-free emergency response, support, and referral services for women facing violence or distress.',
  },
  {
    id: 'childline-1098',
    number: '1098',
    telHref: 'tel:1098',
    name: 'Childline India',
    authority: 'Ministry of Women & Child Development',
    availability: '24x7 Toll-Free',
    description:
      'Emergency phone outreach and assistance helpline dedicated to children in need of care, protection, and support.',
  },
  {
    id: 'ncw-7827170170',
    number: '7827170170',
    telHref: 'tel:7827170170',
    name: 'National Commission for Women (NCW) Helpline',
    authority: 'National Commission for Women (Short code: 14490)',
    availability: '24x7 Helpline',
    description:
      'Dedicated 24x7 helpline offering counseling, crisis intervention, and police/legal referral for women facing harassment or abuse.',
    portalUrl: 'https://ncw.gov.in',
    portalLabel: 'ncw.gov.in',
  },
  {
    id: 'telemanas-14416',
    number: '14416',
    telHref: 'tel:14416',
    name: 'Tele-MANAS Mental Health Helpline',
    authority: 'Ministry of Health & Family Welfare (Alt: 1800-891-4416)',
    availability: '24x7 Toll-Free',
    description:
      'Free national tele-mental health counseling and psychological support available in multiple regional languages.',
  },
]

export const AWARENESS_ARTICLES = [
  {
    slug: 'online-privacy',
    title: 'Online Privacy',
    readTime: '4 min read',
    summary:
      'Practical steps to control who sees your posts, photos, phone number, and location across everyday apps.',
    sections: [
      {
        heading: 'Why Default Privacy Settings Are Not Enough',
        body: 'Many social and messaging apps start with open defaults so profiles are easy to discover. Taking 10 minutes to adjust who can message you, tag you, or search your phone number prevents most unwanted contact.',
      },
      {
        heading: 'Three Habits That Make a Big Difference',
        body: 'Hide your phone number and birthdate on social bios, turn off automatic location tagging on photos, and audit cloud drive links so shared folders stay private.',
      },
    ],
    keyTakeaway:
      'Privacy is easier to protect upfront than to recover after personal details spread online.',
  },
  {
    slug: 'cyberbullying-awareness',
    title: 'Cyberbullying Awareness',
    readTime: '4 min read',
    summary:
      'Understand how online bullying works, how bystanders can help safely, and how targeted students can respond.',
    sections: [
      {
        heading: 'Recognizing Cyberbullying',
        body: 'Cyberbullying includes repeated insulting comments, spreading rumours in group chats, sharing embarrassing photos without consent, or excluding someone intentionally online.',
      },
      {
        heading: 'How to Respond Without Escalating',
        body: 'Do not get pulled into public comment wars. Save screenshots with timestamps, mute or block the sender, inform a trusted adult or school/college counselor, and report severe harassment.',
      },
    ],
    keyTakeaway:
      'Never blame yourself for cyberbullying—document it, step back, and ask a trusted person or authority for help.',
  },
  {
    slug: 'digital-footprint',
    title: 'Digital Footprint',
    readTime: '3 min read',
    summary:
      'How posts, comments, tags, and old accounts build a lasting online trail—and how to keep yours clean.',
    sections: [
      {
        heading: 'Active vs. Passive Digital Footprints',
        body: 'Your active footprint is everything you post, comment, or upload. Your passive footprint includes app permissions, tracking cookies, and photos friends tag you in.',
      },
      {
        heading: 'Spring-Cleaning Your Digital Trail',
        body: 'Search your own name in a browser once a semester, delete unused old accounts, enable tag approval, and think twice before posting anything containing ID cards or personal addresses.',
      },
    ],
    keyTakeaway:
      'Before posting anything online, ask: would I be comfortable if a future employer, teacher, or stranger saw this?',
  },
  {
    slug: 'legal-rights-and-awareness',
    title: 'Legal Rights and Awareness',
    readTime: '5 min read',
    summary:
      'Essential overview of cybercrime reporting, workplace protection committees, and preserving valid complaint records.',
    sections: [
      {
        heading: 'Your Right to Report Cyber Offences',
        body: 'Online stalking, impersonation, non-consensual photo sharing, and financial phishing are recognized offences in India. Citizens can report online through https://cybercrime.gov.in or at local police cyber cells.',
      },
      {
        heading: 'Workplace & Campus Protections',
        body: 'Educational institutions maintain anti-ragging and student grievance bodies, while workplaces with 10+ staff are required to maintain an Internal Complaints Committee (ICC) under the POSH framework.',
      },
    ],
    keyTakeaway:
      'Good documentation—dates, URLs, and uncropped screenshots—turns stress into an actionable formal report.',
  },
]

export const DOWNLOADABLE_RESOURCES = [
  {
    id: 'cyber-safety-checklist',
    title: 'Cyber Safety Checklist',
    description: 'Actionable checklist covering passwords, 2FA, scam prevention, and evidence capture.',
    fileName: 'cyber-safety-checklist.txt',
    filePath: '/downloads/cyber-safety-checklist.txt',
    formatLabel: 'TXT Checklist',
  },
  {
    id: 'personal-safety-guide',
    title: 'Personal Safety Guide',
    description: 'Compact guide for travel safety, personal boundaries, and verified Indian helplines.',
    fileName: 'personal-safety-guide.txt',
    filePath: '/downloads/personal-safety-guide.txt',
    formatLabel: 'TXT Guide',
  },
  {
    id: 'online-privacy-checklist',
    title: 'Online Privacy Checklist',
    description: 'Step-by-step audit for your digital footprint, phone permissions, and cloud folders.',
    fileName: 'online-privacy-checklist.txt',
    filePath: '/downloads/online-privacy-checklist.txt',
    formatLabel: 'TXT Checklist',
  },
]

export function getModuleBySlug(slug) {
  return FEATURED_MODULES.find((item) => item.slug === slug) || null
}

export function getGuideBySlug(slug) {
  return QUICK_SAFETY_GUIDES.find((item) => item.slug === slug) || null
}

export function getArticleBySlug(slug) {
  return AWARENESS_ARTICLES.find((item) => item.slug === slug) || null
}
