export const SAFETY_TOPICS = [
  {
    slug: 'personal-safety',
    route: '/safety-resources/personal-safety',
    title: 'Personal Safety',
    shortDescription:
      'Build everyday situational awareness, personal boundary habits, and quick response routines.',
    iconName: 'Shield',
    audienceTag: 'All Ages',
    introduction:
      'Personal safety starts with calm everyday awareness, trusting your instincts early, and having simple repeatable habits when navigating public, campus, or unfamiliar spaces.',
    riskTypes: [
      {
        title: 'Following & Loitering',
        detail: 'Being tailed after classes, work shifts, or transit stops in low-footfall areas.',
      },
      {
        title: 'Social Engineering in Person',
        detail: 'Strangers pressuring you for personal routines, hostel addresses, or rides.',
      },
      {
        title: 'Distracted Commuting',
        detail: 'Losing awareness of surroundings due to loud earphones or staring at a phone screen.',
      },
    ],
    warningSigns: [
      'Someone matching your walking pace or turning down multiple streets behind you.',
      'Repeated intrusive questions about whether you live alone or when you return home.',
      'Anyone ignoring your verbal request for physical space.',
    ],
    realLifeExamples: [
      {
        title: 'Uncomfortable Follow-Along After Class',
        scenario:
          'A student notices someone repeatedly walking behind them near an empty bus stop after evening tuition.',
        action:
          'They step into a well-lit shop, call a family member, and wait inside until a safe ride or companion arrives instead of walking down an isolated lane.',
      },
      {
        title: 'Pressured to Share Personal Routine',
        scenario:
          'An acquaintance repeatedly asks for exact hostel timings and daily travel routes.',
        action:
          'They politely decline to share detailed schedules and keep location-sharing limited to trusted family.',
      },
    ],
    practicalSteps: [
      'Keep 112 and trusted family numbers on speed dial and enable the SOS power-button shortcut on your phone.',
      'Stick to well-lit, populated streets even if an alley shortcut looks 2 minutes faster.',
      'Trust early discomfort—you do not owe politeness to anyone violating your personal space.',
      'Identify safe spots (metro booths, pharmacies, security desks, police posts) along your regular routes.',
    ],
    dos: [
      'Trust your gut instincts and move toward bright, populated places immediately.',
      'Keep your phone charged above 20% or carry a compact power bank when out late.',
      'Share arrival updates with a trusted family member or roommate.',
    ],
    donts: [
      'Do not ignore persistent discomfort just to avoid appearing impolite.',
      'Do not wear noise-cancelling earphones at high volume in isolated areas.',
      'Do not broadcast real-time solo locations publicly on social stories.',
    ],
    reportingOptions: [
      'Dial 112 (ERSS) for immediate Police, Medical, or Fire emergency dispatch anywhere in India.',
      'Call 181 (Women Helpline) for 24x7 distress assistance and local police/shelter referral.',
      'Approach the nearest police beat box, station help desk, or transit security officer immediately.',
    ],
    relevantResources: [
      { label: 'ERSS Emergency Helpline (112)', detail: 'Call 112 for Police, Fire, or Ambulance', tel: '112' },
      { label: 'Women Helpline (181)', detail: '24x7 toll-free support and response', tel: '181' },
      { label: 'SafeConnect Get Help', detail: 'Guided safety checklists & actions', to: '/get-help' },
    ],
  },
  {
    slug: 'good-touch-bad-touch',
    route: '/safety-resources/good-touch-bad-touch',
    title: 'Good Touch & Bad Touch',
    shortDescription:
      'Understand safe vs. unsafe touch, personal body boundaries, and when to speak up to a trusted adult.',
    iconName: 'HeartHandshake',
    audienceTag: 'School & Youth',
    introduction:
      'Every child and young person has the right to feel safe and respected in their own body. Learning the difference between safe touch, unsafe touch, and healthy vs. harmful secrets empowers students to speak up without fear or shame.',
    riskTypes: [
      {
        title: 'Boundary-Crossing Physical Contact',
        detail: 'Unwanted hugging, tickling, or touching private body areas covered by swimwear.',
      },
      {
        title: 'Secrecy & Grooming Tactics',
        detail: 'Adults or older peers offering gifts/favours while asking you to hide touch from parents.',
      },
      {
        title: 'Unsafe Digital Requests',
        detail: 'Pressuring minors to turn on webcams or share private photos online.',
      },
    ],
    warningSigns: [
      'Someone tells you "Keep this between us, don\'t tell your parents."',
      'A touch makes you feel scared, confused, trapped, or hurt.',
      'Someone insists on hugging or touching after you already said no.',
    ],
    realLifeExamples: [
      {
        title: 'Secretive Behaviour by a Known Person',
        scenario:
          'A neighbour or tutor insists on touching a student inappropriately and says, "Don\'t tell your parents, this is our secret."',
        action:
          'The student says "NO" firmly, moves to a safe place, and immediately tells a parent, school counselor, or calls Childline 1098.',
      },
      {
        title: 'Uncomfortable Online Requests',
        scenario:
          'Someone online asks a school student to turn on their camera or send private photos.',
        action:
          'The student refuses, does not send any image, shows a trusted adult, and reports the account.',
      },
    ],
    practicalSteps: [
      'Follow the 3-step safety rule: Say NO clearly, Get AWAY to a safe place, and TELL a trusted adult.',
      'Identify at least three trusted adults (parents, teacher, school counselor, relative) you can talk to anytime.',
      'If the first adult does not listen, keep telling another trusted adult until you receive help.',
      'Remember: unsafe touch is NEVER the child or student\'s fault.',
    ],
    dos: [
      'Speak up right away if any touch, comment, or online request feels uncomfortable.',
      'Ask trusted parents or teachers whenever you feel unsure about a boundary.',
      'Call Childline 1098 if a child needs immediate care or protection.',
    ],
    donts: [
      'Do not keep unsafe touch a secret—even if someone offers gifts or threatens you.',
      'Do not blame yourself for another person\'s inappropriate behaviour.',
      'Do not go into isolated rooms or rides without a parent or guardian knowing.',
    ],
    reportingOptions: [
      'Tell a parent, guardian, school principal, or school counselor immediately.',
      'Call Childline India 1098 (24x7 toll-free) for immediate child protection support.',
      'Dial 112 in urgent danger; offences against children are strictly covered under the POCSO Act.',
    ],
    relevantResources: [
      { label: 'Childline India (1098)', detail: '24x7 helpline for children in need of protection', tel: '1098' },
      { label: 'Emergency Response (112)', detail: 'Immediate police assistance', tel: '112' },
      { label: 'Interactive Module & Quiz', detail: 'Practice scenarios in Good Touch & Bad Touch', to: '/safety-resources/modules/good-touch-bad-touch' },
    ],
  },
  {
    slug: 'online-harassment',
    route: '/safety-resources/online-harassment',
    title: 'Online Harassment & Cyber Safety',
    shortDescription:
      'Recognize cyberbullying, stalking, phishing, and blackmail—and preserve digital evidence properly.',
    iconName: 'Laptop',
    audienceTag: 'Students & Professionals',
    introduction:
      'Digital spaces should remain safe for learning, social connection, and work. Understanding cyber harassment tactics, locking down accounts, and preserving uncropped evidence protects both your well-being and legal options.',
    riskTypes: [
      {
        title: 'Cyberstalking & Doxxing',
        detail: 'Repeated unwanted tracking, threatening DMs, or leaking private phone numbers and addresses.',
      },
      {
        title: 'Fake Profiles & Impersonation',
        detail: 'Clone accounts created using your name or photos to harass you or message contacts.',
      },
      {
        title: 'Sextortion & Phishing Fraud',
        detail: 'Blackmail over edited/private media or deceptive OTP/UPI links designed to steal money or logins.',
      },
    ],
    warningSigns: [
      'Urgent messages threatening account suspension unless you click a short link.',
      'Unknown accounts rapidly liking/commenting across old posts or messaging your friends.',
      'Demands for money or more photos under threat of sharing screenshots.',
    ],
    realLifeExamples: [
      {
        title: 'Fake Impersonation Account',
        scenario:
          'A college student discovers a fake social media profile using their name and photos to message classmates.',
        action:
          'They copy the exact profile URL, capture screenshots showing the handle and posts, alert close friends, and report impersonation on the platform and cybercrime.gov.in.',
      },
      {
        title: 'Sextortion or Blackmail Threat',
        scenario:
          'A stranger threatens to leak edited or private screenshots unless money is sent via UPI.',
        action:
          'They do NOT pay, preserve screenshots and payment IDs, block communication, and report at cybercrime.gov.in or call 1930.',
      },
    ],
    practicalSteps: [
      'Turn on Two-Factor Authentication (2FA) via an authenticator app on email, banking, and social accounts.',
      'Use platform controls to restrict, mute, block, and report abusive accounts after capturing proof.',
      'Review active login sessions in Google/Instagram/WhatsApp and remove unfamiliar devices.',
      'Report financial scams immediately to 1930 and cyber harassment to https://cybercrime.gov.in.',
    ],
    dos: [
      'Capture uncropped screenshots showing usernames, timestamps, and full URLs.',
      'Inform a trusted friend, parent, or counselor so you do not handle threats alone.',
      'Use unique passwords across every major online account.',
    ],
    donts: [
      'Do not pay money to blackmailers—paying almost always invites repeated demands.',
      'Do not delete chats or block accounts before saving clear evidence.',
      'Do not share OTPs, UPI PINs, or screen-sharing codes with callers.',
    ],
    evidencePreservation: [
      'Take uncropped original screenshots showing sender username/handle, message content, and date/time.',
      'Copy and save the exact profile URL (https://...) because display names can be changed anytime.',
      'Save UPI transaction IDs, UTR numbers, bank SMS alerts, and caller phone numbers for financial fraud.',
      'Back up collected evidence to a secure personal drive or email folder so device loss does not erase proof.',
    ],
    reportingOptions: [
      'Report online cybercrime at https://cybercrime.gov.in (including dedicated Women & Children category).',
      'Call 1930 immediately during the golden hour for online financial or UPI fraud.',
      'Call 7827170170 (NCW 24x7 Helpline) for support with cyber harassment targeting women.',
    ],
    relevantResources: [
      { label: 'National Cyber Crime Portal', detail: 'Official MHA portal: cybercrime.gov.in', url: 'https://cybercrime.gov.in' },
      { label: 'Cyber Crime Helpline (1930)', detail: '24x7 toll-free cyber fraud helpline', tel: '1930' },
      { label: 'Module: Online Harassment & Digital Safety', detail: 'Interactive scenarios & quiz', to: '/safety-resources/modules/online-harassment-digital-safety' },
    ],
  },
  {
    slug: 'legal-rights',
    route: '/safety-resources/legal-rights',
    title: 'Legal Rights',
    shortDescription:
      'Know key Indian digital, workplace, and personal safety protections and official grievance channels.',
    iconName: 'Scale',
    audienceTag: 'Awareness & Rights',
    introduction:
      'Knowing your basic legal rights removes confusion and empowers you to approach cyber cells, police stations, campus cells, or workplace committees calmly and effectively.',
    riskTypes: [
      {
        title: 'Identity Theft & Impersonation',
        detail: 'Unauthorized use of your personal identity, photos, passwords, or digital signatures.',
      },
      {
        title: 'Non-Consensual Media & Voyeurism',
        detail: 'Capturing or transmitting private images without consent is strictly punishable under Indian law.',
      },
      {
        title: 'Workplace Sexual Harassment',
        detail: 'Unwelcome physical, verbal, or digital conduct at offices, remote teams, or internships.',
      },
    ],
    warningSigns: [
      'Someone claims "online messages aren\'t covered by law" to discourage you from reporting.',
      'A workplace lacks visible Internal Complaints Committee (ICC) contact information.',
      'Third-party sites ask for payment to "file a cyber police complaint" on your behalf.',
    ],
    realLifeExamples: [
      {
        title: 'Filing a Cyber Complaint Online',
        scenario:
          'A graduate faces repeated cyberstalking from an anonymous account and wants formal action without delay.',
        action:
          'They organize screenshots, dates, and URLs into a clear timeline and file a complaint on the National Cyber Crime Reporting Portal (cybercrime.gov.in).',
      },
      {
        title: 'Using Workplace Internal Committee',
        scenario:
          'An employee receives unwelcome, inappropriate messages from a colleague on work chat.',
        action:
          'They document timestamps and messages and submit a written complaint to the organization\'s Internal Complaints Committee (ICC) under the POSH framework.',
      },
    ],
    practicalSteps: [
      'Write down a clear chronological timeline (dates, platforms, usernames, and actions) before filing.',
      'Use Zero FIR rights if needed—any police station can record a cognizable complaint regardless of jurisdiction.',
      'For workplace harassment, submit a written grievance to your organization\'s ICC or District Local Committee.',
      'Keep every complaint acknowledgement number and email confirmation safely.',
    ],
    dos: [
      'Use official government portals like cybercrime.gov.in or local police help desks directly.',
      'Keep copies of all complaint reference numbers and submitted attachments.',
      'Bring a trusted family member, friend, or legal aid volunteer for support if visiting a station.',
    ],
    donts: [
      'Do not pay unofficial middlemen or fake recovery agents online.',
      'Do not assume harassment in private chats or campus groups is "too small" to report.',
      'Do not alter or crop timestamps out of supporting evidence.',
    ],
    evidencePreservation: [
      'Maintain chronological screenshots (messages, emails, caller logs) with visible dates and sender IDs.',
      'Export email headers or chat transcripts where the platform provides download options.',
      'Keep medical records or official HR acknowledgements if physical or workplace incidents occurred.',
    ],
    reportingOptions: [
      'National Cyber Crime Reporting Portal: https://cybercrime.gov.in (free official MHA portal).',
      'National Commission for Women: https://ncw.gov.in or 24x7 Helpline 7827170170.',
      'SafeConnect Complaint Draft Generator: structure your incident facts clearly before filing.',
    ],
    relevantResources: [
      { label: 'National Cyber Crime Portal', detail: 'Report cyber offences online', url: 'https://cybercrime.gov.in' },
      { label: 'National Commission for Women', detail: 'Official portal: ncw.gov.in', url: 'https://ncw.gov.in' },
      { label: 'Complaint Draft Generator', detail: 'Prepare your structured draft', to: '/complaint-draft' },
    ],
  },
  {
    slug: 'self-defense',
    route: '/safety-resources/self-defense',
    title: 'Self-Defense & Preparedness',
    shortDescription:
      'Learn de-escalation, boundary setting, break-away awareness, and practical emergency readiness.',
    iconName: 'Zap',
    audienceTag: 'All Users',
    introduction:
      'Effective self-defense prioritizes early awareness, assertive verbal boundaries, and breaking away quickly to reach safety—never staying to fight.',
    riskTypes: [
      {
        title: 'Cornering & Blocked Exits',
        detail: 'Someone blocking staircases, narrow corridors, or transit doors to intimidate you.',
      },
      {
        title: 'Sudden Wrist or Bag Grabs',
        detail: 'Physical holds meant to stop you from walking away or steal your phone/bag.',
      },
      {
        title: 'Freeze Response in Public',
        detail: 'Shock causing victims to stay silent even when bystanders are nearby.',
      },
    ],
    warningSigns: [
      'Someone stepping inside arm\'s length while ignoring verbal warnings.',
      'An aggressor attempting to steer you away from lighted, populated exits.',
      'Raised voices, sudden blocking posture, or gripping your sleeve/wrist.',
    ],
    realLifeExamples: [
      {
        title: 'Boundary Assertion in Public Transport',
        scenario:
          'Someone repeatedly leans too close in a crowded metro or bus despite space being available.',
        action:
          'Turn directly, speak loudly and clearly ("Please step back"), move toward the driver/conductor or women\'s coach, and alert transit staff if needed.',
      },
      {
        title: 'Wrist Grab Escape Mindset',
        scenario:
          'Someone grabs a commuter\'s wrist while trying to stop them from leaving.',
        action:
          'Pull forcefully toward the thumb gap (the weakest point of a grip), shout for help, and sprint immediately toward a crowded, well-lit spot.',
      },
    ],
    practicalSteps: [
      'Practice speaking loudly and firmly ("STEP BACK! LEAVE ME ALONE!") so you do not freeze under stress.',
      'Keep your posture upright and hands free when walking through isolated streets or parking lots.',
      'Break a wrist hold by rotating and pulling sharply toward the attacker\'s thumb opening.',
      'Run immediately toward shops, transit guards, or crowds once you create space.',
    ],
    dos: [
      'Prioritize escaping to a safe crowd or shelter over confronting an aggressor.',
      'Scan entrances and exits whenever entering unfamiliar buildings or halls.',
      'Attend certified community or campus self-defense workshops for hands-on practice.',
    ],
    donts: [
      'Do not stay arguing with someone acting aggressive when a safe exit is open.',
      'Do not carry items that violate local laws or that you have not safely trained to use.',
      'Do not hesitate to shout loudly to attract bystander help.',
    ],
    reportingOptions: [
      'Dial 112 immediately once you reach a safe spot or during an active threat.',
      'Alert metro/railway RPF, campus security, or local police beat officers right away.',
    ],
    relevantResources: [
      { label: 'ERSS Emergency (112)', detail: 'Immediate police & emergency dispatch', tel: '112' },
      { label: 'Module: Self-Defense Basics', detail: 'Scenarios & interactive quiz', to: '/safety-resources/modules/self-defense-basics' },
      { label: 'Women Helpline (181)', detail: '24x7 support and emergency referral', tel: '181' },
    ],
  },
  {
    slug: 'mental-health',
    route: '/safety-resources/mental-health',
    title: 'Mental Health & Support',
    shortDescription:
      'Cope with online stress, anxiety, and harassment trauma with healthy support and free official counseling.',
    iconName: 'Brain',
    audienceTag: 'Well-Being',
    introduction:
      'Experiencing cyberbullying, academic pressure, stalking, or harassment affects sleep, focus, and emotional confidence. Seeking support early helps you recover calmly and safely.',
    riskTypes: [
      {
        title: 'Harassment-Related Anxiety & Panic',
        detail: 'Constant worry, racing thoughts, or fear of opening messages after online abuse.',
      },
      {
        title: 'Social Withdrawal & Shame',
        detail: 'Pulling away from classes, friends, or family out of embarrassment caused by someone else\'s actions.',
      },
      {
        title: 'Digital Burnout & Doom-Scrolling',
        detail: 'Repeatedly checking hostile comment threads or scam threats late at night.',
      },
    ],
    warningSigns: [
      'Persistent sleeplessness, loss of appetite, or dread when notifications arrive.',
      'Feeling guilty or blaming yourself for someone else\'s bullying or fraud.',
      'Avoiding school, college, or work tasks due to fear or exhaustion.',
    ],
    realLifeExamples: [
      {
        title: 'Overwhelmed by Campus Cyberbullying',
        scenario:
          'A student stops attending classes after facing coordinated mocking comments in a group chat.',
        action:
          'They mute the group, ask a trusted friend to help capture screenshots, speak with the college counselor, and call Tele-MANAS (14416) for calm guidance.',
      },
      {
        title: 'Supporting a Distressed Friend',
        scenario:
          'A classmate seems withdrawn and anxious after receiving threatening online messages.',
        action:
          'Listen without judgment ("I believe you, this is not your fault"), help them avoid isolation, and encourage contacting a counselor or helpline.',
      },
    ],
    practicalSteps: [
      'Mute abusive threads and step away from the screen—ask a trusted friend to help preserve screenshots if needed.',
      'Use slow breathing (4-second inhale, 6-second exhale) during sudden moments of panic.',
      'Speak openly with a parent, mentor, campus counselor, or trained professional.',
      'Call Tele-MANAS (14416) anytime for free, confidential 24x7 mental health support.',
    ],
    dos: [
      'Reach out early to someone you trust before stress builds up in silence.',
      'Protect sleep, meals, and daily routine during recovery.',
      'Support friends calmly without blaming or dismissing their feelings.',
    ],
    donts: [
      'Do not isolate yourself or keep traumatic threats completely hidden.',
      'Do not re-read abusive messages repeatedly late at night.',
      'Do not hesitate to seek free official counseling when distress lingers.',
    ],
    relevantResources: [
      { label: 'Tele-MANAS Helpline (14416)', detail: '24x7 free national mental health counseling', tel: '14416' },
      { label: 'NCW Helpline (7827170170)', detail: 'Crisis intervention & emotional support', tel: '7827170170' },
      { label: 'Childline (1098)', detail: 'Support for children & teenagers', tel: '1098' },
    ],
  },
  {
    slug: 'student-safety',
    route: '/safety-resources/student-safety',
    title: 'Safety for Students',
    shortDescription:
      'Navigate school and college life safely—from campus chats and hostels to internships and scholarships.',
    iconName: 'GraduationCap',
    audienceTag: 'School & College',
    introduction:
      'School and college students balance classes, hostels, social apps, and early career opportunities—making them frequent targets of campus bullying, fake internships, and privacy leaks.',
    riskTypes: [
      {
        title: 'Fake Internships & Scholarship Scams',
        detail: 'Fraudulent recruiters asking for "registration fees", security deposits, or Aadhaar/OTP details.',
      },
      {
        title: 'Campus Ragging & Group Harassment',
        detail: 'Humiliating memes, non-consensual photos, or intimidation inside unofficial student chats.',
      },
      {
        title: 'ID Card & Uniform Location Leaks',
        detail: 'Sharing photos of school uniforms, admit cards, or hostel gates that reveal exact daily locations.',
      },
    ],
    warningSigns: [
      'An internship or scholarship asks for upfront payment via UPI before verification.',
      'Unknown phone numbers add you to random Telegram/WhatsApp study or crypto groups.',
      'Seniors or peers demand personal photos or threaten exclusion for not complying.',
    ],
    realLifeExamples: [
      {
        title: 'Fake Paid-Internship Scam',
        scenario:
          'A college student receives a WhatsApp message offering a high-paying remote internship after paying a ₹999 "registration fee".',
        action:
          'They check the company\'s official domain and college placement cell instead of paying, avoiding financial fraud.',
      },
      {
        title: 'Hostel & Campus Group Harassment',
        scenario:
          'Freshers face humiliating memes or pressure in an unofficial senior group chat.',
        action:
          'They save screenshots and report the incident to the college anti-ragging committee or student welfare dean.',
      },
    ],
    practicalSteps: [
      'Verify internships and scholarships through your college placement cell or official institutional portals.',
      'Set WhatsApp/Telegram group privacy to "My Contacts" so strangers cannot add you to random groups.',
      'Never post unblurred school/college ID cards, roll numbers, or hostel room photos publicly.',
      'Save campus security, hostel warden, and 112/1098 helpline numbers on your phone.',
    ],
    dos: [
      'Use separate strong passwords for college portals, primary email, and social accounts.',
      'Consult parents, teachers, or placement staff before paying any external fee.',
      'Report ragging or campus cyberbullying early to institutional grievance cells.',
    ],
    donts: [
      'Do not share OTPs, bank details, or ID scans for unverified "student rewards".',
      'Do not post daily hostel schedules or live campus check-ins publicly.',
      'Do not forward rumours, memes, or edited photos targeting classmates.',
    ],
    evidencePreservation: [
      'Save full group-chat screenshots showing sender phone numbers/usernames and timestamps.',
      'Keep payment receipts, UPI IDs, and job offer PDFs/emails if targeted by a fake internship scam.',
    ],
    reportingOptions: [
      'Approach your school counselor, principal, hostel warden, or college Anti-Ragging / Grievance Cell.',
      'Call 1098 (Childline) for school students, or 1930 / cybercrime.gov.in for scholarship/internship fraud.',
    ],
    relevantResources: [
      { label: 'Childline (1098)', detail: 'For school students needing support', tel: '1098' },
      { label: 'Cyber Crime Helpline (1930)', detail: 'Report scholarship or fee scams', tel: '1930' },
      { label: 'National Cyber Crime Portal', detail: 'Official reporting at cybercrime.gov.in', url: 'https://cybercrime.gov.in' },
    ],
  },
  {
    slug: 'workplace-safety',
    route: '/safety-resources/workplace-safety',
    title: 'Workplace Safety',
    shortDescription:
      'Maintain healthy professional boundaries, spot digital fraud at work, and know ICC reporting channels.',
    iconName: 'BriefcaseBusiness',
    audienceTag: 'Professionals',
    introduction:
      'Workplace safety covers physical offices, client visits, work travel, and digital communication channels such as corporate email, video meetings, and team chat.',
    riskTypes: [
      {
        title: 'Digital & Physical Workplace Harassment',
        detail: 'Unwelcome remarks, persistent late-night personal messages, or inappropriate conduct on calls.',
      },
      {
        title: 'Business Email Compromise (BEC)',
        detail: 'Spoofed emails pretending to be a manager or HR requesting urgent transfers or client files.',
      },
      {
        title: 'Professional Identity Misuse',
        detail: 'Fake LinkedIn or recruitment profiles impersonating your title or company to scam job seekers.',
      },
    ],
    warningSigns: [
      'A colleague or manager pressures you to move work conversations to late-night personal chats.',
      'An email claiming to be from leadership demands bypassing normal approval for a payment or password.',
      'Retaliation threats if you decline non-work personal invitations.',
    ],
    realLifeExamples: [
      {
        title: 'Late-Night Inappropriate Messages from a Senior',
        scenario:
          'An intern receives repeated personal compliments and pressure to meet alone late in the evening over work chat.',
        action:
          'They take screenshots with timestamps, politely keep communication strictly on official email, and consult HR or the Internal Complaints Committee (ICC).',
      },
      {
        title: 'Spoofed Manager Payment Request',
        scenario:
          'An employee gets an urgent email appearing to be from their manager asking for confidential client data or an immediate payment.',
        action:
          'They check the actual sender email domain and call the manager directly on a known number before acting.',
      },
    ],
    practicalSteps: [
      'Keep all professional discussions on official company email or approved work channels.',
      'Locate your organization\'s Internal Complaints Committee (ICC) policy and contacts.',
      'Lock your workstation whenever stepping away and keep personal social media separate from LinkedIn.',
      'Verify unusual payment, OTP, or data requests via an independent voice call.',
    ],
    dos: [
      'Document dates, times, chat screenshots, and witness names if boundaries are crossed.',
      'Report workplace sexual harassment in writing to HR or the ICC (applicable to interns and staff alike).',
      'Use multi-factor authentication on work email and VPN accounts.',
    ],
    donts: [
      'Do not stay silent out of fear of probation or seniority pressure.',
      'Do not send sensitive company spreadsheets or credentials to personal messaging apps.',
      'Do not rush urgent executive requests without checking the exact sender email address.',
    ],
    evidencePreservation: [
      'Export or screenshot unwelcome emails, chat threads, and call logs with clear timestamps.',
      'Keep a private dated log of incidents, witnesses, and any meetings with HR/management.',
    ],
    reportingOptions: [
      'File a written complaint with your organization\'s Internal Complaints Committee (ICC) under the POSH Act.',
      'If an organization lacks an ICC (or has fewer than 10 staff), approach the District Local Complaints Committee.',
      'Call 7827170170 (NCW Helpline) or report cyber/impersonation fraud on https://cybercrime.gov.in.',
    ],
    relevantResources: [
      { label: 'NCW Helpline (7827170170)', detail: '24x7 guidance on workplace harassment', tel: '7827170170' },
      { label: 'National Cyber Crime Portal', detail: 'Report work identity or cyber fraud', url: 'https://cybercrime.gov.in' },
      { label: 'Women Helpline (181)', detail: '24x7 support and referral', tel: '181' },
    ],
  },
  {
    slug: 'travel-safety',
    route: '/safety-resources/travel-safety',
    title: 'Travel Safety',
    shortDescription:
      'Practical precautions for solo commutes, cab rides, public transit, and outstation travel.',
    iconName: 'MapPin',
    audienceTag: 'Commute & Travel',
    introduction:
      'Whether commuting daily to college or office or travelling to another city, simple verification and check-in habits make every journey safer and more predictable.',
    riskTypes: [
      {
        title: 'Unverified Rides & Route Deviations',
        detail: 'Boarding cabs with mismatched number plates or drivers taking unexpected detours.',
      },
      {
        title: 'Real-Time Location Oversharing',
        detail: 'Posting live airport boarding passes, train seats, or solo hotel tags publicly.',
      },
      {
        title: 'Late-Night Transit Waiting Areas',
        detail: 'Waiting in unlit station parking lots or isolated bus stops.',
      },
    ],
    warningSigns: [
      'Cab driver asks you to cancel the app ride and pay cash off-platform.',
      'Vehicle registration number or driver photo does not match your booking app.',
      'Rear door child-lock prevents opening the door from inside.',
    ],
    realLifeExamples: [
      {
        title: 'Cab Driver Deviates from Route',
        scenario:
          'During an evening cab ride, the driver takes an unfamiliar turn away from the app map.',
        action:
          'The passenger stays calm, calls a trusted contact aloud mentioning their live location and vehicle number, and asks to stop at the nearest busy main-road intersection.',
      },
      {
        title: 'Waiting for Late-Night Train or Bus',
        scenario:
          'A traveller arrives at a station late at night with 45 minutes before pickup.',
        action:
          'They wait inside the bright official waiting room or near railway/station security personnel rather than outside the parking lot.',
      },
    ],
    practicalSteps: [
      'Match the license plate, vehicle model, and driver photo before entering any cab or auto.',
      'Share your live ride link and vehicle number with a family member or trusted friend.',
      'Test rear door handles/child-lock briefly when entering a cab alone.',
      'Sit near the driver, conductor, or designated women\'s coach during late commutes.',
    ],
    dos: [
      'Wait inside well-lit official waiting halls or manned booths during transit delays.',
      'Keep offline maps downloaded and carry a charged power bank.',
      'Keep emergency cash separate from your primary phone/wallet.',
    ],
    donts: [
      'Do not cancel app-tracked rides to travel off-record with strangers.',
      'Do not share hotel room numbers, boarding passes, or solo live check-ins publicly.',
      'Do not accept unsealed drinks or rides from unknown individuals.',
    ],
    reportingOptions: [
      'Use the in-app SOS button or dial 112 (ERSS) immediately during an unsafe ride.',
      'Contact railway/metro security staff or call 181 (Women Helpline) for travel distress support.',
    ],
    relevantResources: [
      { label: 'ERSS Emergency (112)', detail: 'Pan-India emergency police & 112 India app', tel: '112' },
      { label: 'Women Helpline (181)', detail: '24x7 emergency travel & distress support', tel: '181' },
      { label: 'Guide: Stay Safe Travelling', detail: 'Quick travel safety checklist', to: '/safety-resources/guides/stay-safe-travelling' },
    ],
  },
  {
    slug: 'home-safety',
    route: '/safety-resources/home-safety',
    title: 'Home Safety',
    shortDescription:
      'Secure doors, visitor verification, delivery habits, and smart-home Wi-Fi/camera privacy.',
    iconName: 'Home',
    audienceTag: 'Home & Digital',
    introduction:
      'Home safety combines physical security habits—for homes, PGs, and student flats—with digital home protection for Wi-Fi networks, smart cameras, and parcel privacy.',
    riskTypes: [
      {
        title: 'Unverified Visitors & Fake Deliveries',
        detail: 'Strangers posing as couriers, meter readers, or repair staff to gain entry.',
      },
      {
        title: 'Discarded Address Labels',
        detail: 'Throwing intact courier stickers containing your full name, phone number, and flat number.',
      },
      {
        title: 'Default Router & Smart Camera Logins',
        detail: 'Unchanged factory passwords on Wi-Fi routers or indoor cameras.',
      },
    ],
    warningSigns: [
      'Someone knocking insistently claiming a parcel you never ordered.',
      'Repair personnel arriving without prior notice from building management or service apps.',
      'Unknown devices appearing on your home Wi-Fi network list.',
    ],
    realLifeExamples: [
      {
        title: 'Unannounced Delivery at Door',
        scenario:
          'Someone knocks claiming to deliver a parcel when no order was placed, while a student is home alone.',
        action:
          'They keep the door chained/locked, ask the person to leave it at the gate/security desk, and verify with family before opening.',
      },
      {
        title: 'Shared PG or Home Wi-Fi Security',
        scenario:
          'A new tenant moves into a shared apartment and notices the router still uses the factory admin password.',
        action:
          'They update the Wi-Fi encryption to WPA2/WPA3 and change the router admin password with housemates.',
      },
    ],
    practicalSteps: [
      'Always use a peephole, intercom, or door chain before opening the door to anyone.',
      'Ask couriers to drop packages at the building gate/security desk when home alone.',
      'Remove or black out your phone number and address on courier boxes before recycling.',
      'Change default Wi-Fi router admin passwords and keep smart-device firmware updated.',
    ],
    dos: [
      'Verify maintenance or utility visitors through building security or official apps.',
      'Keep emergency contacts and spare keys only with trusted relatives or neighbours.',
      'Lock doors and balcony latches consistently before sleeping.',
    ],
    donts: [
      'Do not announce empty-house vacation dates publicly on social media.',
      'Do not share apartment gate passcodes or Wi-Fi passwords with casual visitors.',
      'Do not open the door to unverified strangers late at night.',
    ],
    relevantResources: [
      { label: 'ERSS Emergency (112)', detail: 'Police, Fire & Ambulance (24x7)', tel: '112' },
      { label: 'Women Helpline (181)', detail: 'Support for domestic or home safety issues', tel: '181' },
      { label: 'Download: Personal Safety Guide', detail: 'Printable home & travel checklist', to: '/safety-resources/downloads' },
    ],
  },
]

export const LEGACY_SLUG_REDIRECTS = {
  'online-harassment-cyber-safety': '/safety-resources/online-harassment',
  'self-defense-preparedness': '/safety-resources/self-defense',
  'mental-health-support': '/safety-resources/mental-health',
  'safety-for-students': '/safety-resources/student-safety',
  'personal-safety': '/safety-resources/personal-safety',
  'good-touch-bad-touch': '/safety-resources/good-touch-bad-touch',
  'legal-rights': '/safety-resources/legal-rights',
  'workplace-safety': '/safety-resources/workplace-safety',
  'travel-safety': '/safety-resources/travel-safety',
  'home-safety': '/safety-resources/home-safety',
}

export function getTopicBySlug(slug) {
  return SAFETY_TOPICS.find((topic) => topic.slug === slug) || null
}
