package com.safeconnect.config;

import com.safeconnect.dto.AwarenessArticleDto;
import com.safeconnect.dto.HelplineDto;
import com.safeconnect.dto.LearningModuleDto;
import com.safeconnect.dto.QuickGuideDto;
import com.safeconnect.dto.TopicDto;
import com.safeconnect.entity.DownloadableResource;
import com.safeconnect.repository.AwarenessArticleRepository;
import com.safeconnect.repository.DownloadableResourceRepository;
import com.safeconnect.repository.HelplineRepository;
import com.safeconnect.repository.LearningModuleRepository;
import com.safeconnect.repository.QuickSafetyGuideRepository;
import com.safeconnect.repository.SafetyTopicRepository;
import com.safeconnect.service.AwarenessArticleService;
import com.safeconnect.service.FileStorageService;
import com.safeconnect.service.HelplineService;
import com.safeconnect.service.LearningModuleService;
import com.safeconnect.service.QuickGuideService;
import com.safeconnect.service.SafetyTopicService;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

/**
 * Seeds initial SafeConnect Safety Resources content into MySQL when tables are empty.
 * Preserves all 10 safety topics, modules with quizzes, guides, articles, downloadable checklists,
 * and verified Indian helplines without fabricating unverified NGOs or helplines.
 */
@Component
public class ContentDataSeeder implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(ContentDataSeeder.class);
    private static final String SEED_DOWNLOAD_CLASSPATH_DIR = "seed-downloads/";
    private static final Set<String> BUNDLED_SEED_FILES = Set.of(
        "seed_cyber-safety-checklist.txt",
        "seed_personal-safety-guide.txt",
        "seed_online-privacy-checklist.txt"
    );

    private final SafetyTopicRepository topicRepository;
    private final SafetyTopicService topicService;
    private final LearningModuleRepository moduleRepository;
    private final LearningModuleService moduleService;
    private final QuickSafetyGuideRepository guideRepository;
    private final QuickGuideService guideService;
    private final AwarenessArticleRepository articleRepository;
    private final AwarenessArticleService articleService;
    private final DownloadableResourceRepository downloadRepository;
    private final FileStorageService fileStorageService;
    private final HelplineRepository helplineRepository;
    private final HelplineService helplineService;

    public ContentDataSeeder(
        SafetyTopicRepository topicRepository,
        SafetyTopicService topicService,
        LearningModuleRepository moduleRepository,
        LearningModuleService moduleService,
        QuickSafetyGuideRepository guideRepository,
        QuickGuideService guideService,
        AwarenessArticleRepository articleRepository,
        AwarenessArticleService articleService,
        DownloadableResourceRepository downloadRepository,
        FileStorageService fileStorageService,
        HelplineRepository helplineRepository,
        HelplineService helplineService
    ) {
        this.topicRepository = topicRepository;
        this.topicService = topicService;
        this.moduleRepository = moduleRepository;
        this.moduleService = moduleService;
        this.guideRepository = guideRepository;
        this.guideService = guideService;
        this.articleRepository = articleRepository;
        this.articleService = articleService;
        this.downloadRepository = downloadRepository;
        this.fileStorageService = fileStorageService;
        this.helplineRepository = helplineRepository;
        this.helplineService = helplineService;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        if (topicRepository.count() == 0) {
            seedTopics();
            log.info("Seeded 10 default safety topics.");
        }
        if (moduleRepository.count() == 0) {
            seedLearningModules();
            log.info("Seeded 3 default learning modules with quizzes.");
        }
        if (guideRepository.count() == 0) {
            seedQuickGuides();
            log.info("Seeded 6 default quick safety guides.");
        }
        if (articleRepository.count() == 0) {
            seedAwarenessArticles();
            log.info("Seeded 4 default awareness articles.");
        }
        if (downloadRepository.count() == 0) {
            seedDownloadableResources();
            log.info("Seeded 3 default downloadable safety resources.");
        } else {
            int restored = restoreMissingSeedDownloadFiles();
            if (restored > 0) {
                log.info("Restored {} missing seeded downloadable resource file(s) from classpath.", restored);
            }
        }
        if (helplineRepository.count() == 0) {
            seedVerifiedHelplines();
            log.info("Seeded 6 verified official Indian helplines.");
        }
    }

    private void seedTopics() {
        List<TopicDto> topics = List.of(
            topic(
                "personal-safety",
                "Personal Safety",
                "Build everyday situational awareness, personal boundary habits, and quick response routines.",
                "Personal safety starts with calm everyday awareness, trusting your instincts early, and having simple repeatable habits when navigating public, campus, or unfamiliar spaces.",
                "Personal Safety",
                "All Ages",
                "Shield",
                1,
                List.of(
                    new TopicDto.RiskItem("Following & Loitering", "Being tailed after classes, work shifts, or transit stops in low-footfall areas."),
                    new TopicDto.RiskItem("Social Engineering in Person", "Strangers pressuring you for personal routines, hostel addresses, or rides."),
                    new TopicDto.RiskItem("Distracted Commuting", "Losing awareness of surroundings due to loud earphones or staring at a phone screen.")
                ),
                List.of(
                    "Someone matching your walking pace or turning down multiple streets behind you.",
                    "Repeated intrusive questions about whether you live alone or when you return home.",
                    "Anyone ignoring your verbal request for physical space."
                ),
                List.of(
                    new TopicDto.ExampleItem(
                        "Uncomfortable Follow-Along After Class",
                        "A student notices someone repeatedly walking behind them near an empty bus stop after evening tuition.",
                        "They step into a well-lit shop, call a family member, and wait inside until a safe ride or companion arrives instead of walking down an isolated lane."
                    ),
                    new TopicDto.ExampleItem(
                        "Pressured to Share Personal Routine",
                        "An acquaintance repeatedly asks for exact hostel timings and daily travel routes.",
                        "They politely decline to share detailed schedules and keep location-sharing limited to trusted family."
                    )
                ),
                List.of(
                    "Keep 112 and trusted family numbers on speed dial and enable the SOS power-button shortcut on your phone.",
                    "Stick to well-lit, populated streets even if an alley shortcut looks 2 minutes faster.",
                    "Trust early discomfort—you do not owe politeness to anyone violating your personal space.",
                    "Identify safe spots (metro booths, pharmacies, security desks, police posts) along your regular routes."
                ),
                List.of(
                    "Trust your gut instincts and move toward bright, populated places immediately.",
                    "Keep your phone charged above 20% or carry a compact power bank when out late.",
                    "Share arrival updates with a trusted family member or roommate."
                ),
                List.of(
                    "Do not ignore persistent discomfort just to avoid appearing impolite.",
                    "Do not wear noise-cancelling earphones at high volume in isolated areas.",
                    "Do not broadcast real-time solo locations publicly on social stories."
                ),
                List.of(),
                List.of(
                    "Dial 112 (ERSS) for immediate Police, Medical, or Fire emergency dispatch anywhere in India.",
                    "Call 181 (Women Helpline) for 24x7 distress assistance and local police/shelter referral.",
                    "Approach the nearest police beat box, station help desk, or transit security officer immediately."
                ),
                List.of(
                    resTel("ERSS Emergency Helpline (112)", "Call 112 for Police, Fire, or Ambulance", "112"),
                    resTel("Women Helpline (181)", "24x7 toll-free support and response", "181"),
                    resTo("SafeConnect Get Help", "Guided safety checklists & actions", "/get-help")
                )
            ),
            topic(
                "good-touch-bad-touch",
                "Good Touch & Bad Touch",
                "Understand safe vs. unsafe touch, personal body boundaries, and when to speak up to a trusted adult.",
                "Every child and young person has the right to feel safe and respected in their own body. Learning the difference between safe touch, unsafe touch, and healthy vs. harmful secrets empowers students to speak up without fear or shame.",
                "Child & Youth Safety",
                "School & Youth",
                "HeartHandshake",
                2,
                List.of(
                    new TopicDto.RiskItem("Boundary-Crossing Physical Contact", "Unwanted hugging, tickling, or touching private body areas covered by swimwear."),
                    new TopicDto.RiskItem("Secrecy & Grooming Tactics", "Adults or older peers offering gifts/favours while asking you to hide touch from parents."),
                    new TopicDto.RiskItem("Unsafe Digital Requests", "Pressuring minors to turn on webcams or share private photos online.")
                ),
                List.of(
                    "Someone tells you \"Keep this between us, don't tell your parents.\"",
                    "A touch makes you feel scared, confused, trapped, or hurt.",
                    "Someone insists on hugging or touching after you already said no."
                ),
                List.of(
                    new TopicDto.ExampleItem(
                        "Secretive Behaviour by a Known Person",
                        "A neighbour or tutor insists on touching a student inappropriately and says, \"Don't tell your parents, this is our secret.\"",
                        "The student says \"NO\" firmly, moves to a safe place, and immediately tells a parent, school counselor, or calls Childline 1098."
                    ),
                    new TopicDto.ExampleItem(
                        "Uncomfortable Online Requests",
                        "Someone online asks a school student to turn on their camera or send private photos.",
                        "The student refuses, does not send any image, shows a trusted adult, and reports the account."
                    )
                ),
                List.of(
                    "Follow the 3-step safety rule: Say NO clearly, Get AWAY to a safe place, and TELL a trusted adult.",
                    "Identify at least three trusted adults (parents, teacher, school counselor, relative) you can talk to anytime.",
                    "If the first adult does not listen, keep telling another trusted adult until you receive help.",
                    "Remember: unsafe touch is NEVER the child or student's fault."
                ),
                List.of(
                    "Speak up right away if any touch, comment, or online request feels uncomfortable.",
                    "Ask trusted parents or teachers whenever you feel unsure about a boundary.",
                    "Call Childline 1098 if a child needs immediate care or protection."
                ),
                List.of(
                    "Do not keep unsafe touch a secret—even if someone offers gifts or threatens you.",
                    "Do not blame yourself for another person's inappropriate behaviour.",
                    "Do not go into isolated rooms or rides without a parent or guardian knowing."
                ),
                List.of(),
                List.of(
                    "Tell a parent, guardian, school principal, or school counselor immediately.",
                    "Call Childline India 1098 (24x7 toll-free) for immediate child protection support.",
                    "Dial 112 in urgent danger; offences against children are strictly covered under the POCSO Act."
                ),
                List.of(
                    resTel("Childline India (1098)", "24x7 helpline for children in need of protection", "1098"),
                    resTel("Emergency Response (112)", "Immediate police assistance", "112"),
                    resTo("Interactive Module & Quiz", "Practice scenarios in Good Touch & Bad Touch", "/safety-resources/modules/good-touch-bad-touch")
                )
            ),
            topic(
                "online-harassment",
                "Online Harassment & Cyber Safety",
                "Recognize cyberbullying, stalking, phishing, and blackmail—and preserve digital evidence properly.",
                "Digital spaces should remain safe for learning, social connection, and work. Understanding cyber harassment tactics, locking down accounts, and preserving uncropped evidence protects both your well-being and legal options.",
                "Digital & Cyber Safety",
                "Students & Professionals",
                "Laptop",
                3,
                List.of(
                    new TopicDto.RiskItem("Cyberstalking & Doxxing", "Repeated unwanted tracking, threatening DMs, or leaking private phone numbers and addresses."),
                    new TopicDto.RiskItem("Fake Profiles & Impersonation", "Clone accounts created using your name or photos to harass you or message contacts."),
                    new TopicDto.RiskItem("Sextortion & Phishing Fraud", "Blackmail over edited/private media or deceptive OTP/UPI links designed to steal money or logins.")
                ),
                List.of(
                    "Urgent messages threatening account suspension unless you click a short link.",
                    "Unknown accounts rapidly liking/commenting across old posts or messaging your friends.",
                    "Demands for money or more photos under threat of sharing screenshots."
                ),
                List.of(
                    new TopicDto.ExampleItem(
                        "Fake Impersonation Account",
                        "A college student discovers a fake social media profile using their name and photos to message classmates.",
                        "They copy the exact profile URL, capture screenshots showing the handle and posts, alert close friends, and report impersonation on the platform and cybercrime.gov.in."
                    ),
                    new TopicDto.ExampleItem(
                        "Sextortion or Blackmail Threat",
                        "A stranger threatens to leak edited or private screenshots unless money is sent via UPI.",
                        "They do NOT pay, preserve screenshots and payment IDs, block communication, and report at cybercrime.gov.in or call 1930."
                    )
                ),
                List.of(
                    "Turn on Two-Factor Authentication (2FA) via an authenticator app on email, banking, and social accounts.",
                    "Use platform controls to restrict, mute, block, and report abusive accounts after capturing proof.",
                    "Review active login sessions in Google/Instagram/WhatsApp and remove unfamiliar devices.",
                    "Report financial scams immediately to 1930 and cyber harassment to https://cybercrime.gov.in."
                ),
                List.of(
                    "Capture uncropped screenshots showing usernames, timestamps, and full URLs.",
                    "Inform a trusted friend, parent, or counselor so you do not handle threats alone.",
                    "Use unique passwords across every major online account."
                ),
                List.of(
                    "Do not pay money to blackmailers—paying almost always invites repeated demands.",
                    "Do not delete chats or block accounts before saving clear evidence.",
                    "Do not share OTPs, UPI PINs, or screen-sharing codes with callers."
                ),
                List.of(
                    "Take uncropped original screenshots showing sender username/handle, message content, and date/time.",
                    "Copy and save the exact profile URL (https://...) because display names can be changed anytime.",
                    "Save UPI transaction IDs, UTR numbers, bank SMS alerts, and caller phone numbers for financial fraud.",
                    "Back up collected evidence to a secure personal drive or email folder so device loss does not erase proof."
                ),
                List.of(
                    "Report online cybercrime at https://cybercrime.gov.in (including dedicated Women & Children category).",
                    "Call 1930 immediately during the golden hour for online financial or UPI fraud.",
                    "Call 7827170170 (NCW 24x7 Helpline) for support with cyber harassment targeting women."
                ),
                List.of(
                    resUrl("National Cyber Crime Portal", "Official MHA portal: cybercrime.gov.in", "https://cybercrime.gov.in"),
                    resTel("Cyber Crime Helpline (1930)", "24x7 toll-free cyber fraud helpline", "1930"),
                    resTo("Module: Online Harassment & Digital Safety", "Interactive scenarios & quiz", "/safety-resources/modules/online-harassment-digital-safety")
                )
            ),
            topic(
                "legal-rights",
                "Legal Rights",
                "Know key Indian digital, workplace, and personal safety protections and official grievance channels.",
                "Knowing your basic legal rights removes confusion and empowers you to approach cyber cells, police stations, campus cells, or workplace committees calmly and effectively.",
                "Legal & Rights",
                "Awareness & Rights",
                "Scale",
                4,
                List.of(
                    new TopicDto.RiskItem("Identity Theft & Impersonation", "Unauthorized use of your personal identity, photos, passwords, or digital signatures."),
                    new TopicDto.RiskItem("Non-Consensual Media & Voyeurism", "Capturing or transmitting private images without consent is strictly punishable under Indian law."),
                    new TopicDto.RiskItem("Workplace Sexual Harassment", "Unwelcome physical, verbal, or digital conduct at offices, remote teams, or internships.")
                ),
                List.of(
                    "Someone claims \"online messages aren't covered by law\" to discourage you from reporting.",
                    "A workplace lacks visible Internal Complaints Committee (ICC) contact information.",
                    "Third-party sites ask for payment to \"file a cyber police complaint\" on your behalf."
                ),
                List.of(
                    new TopicDto.ExampleItem(
                        "Filing a Cyber Complaint Online",
                        "A graduate faces repeated cyberstalking from an anonymous account and wants formal action without delay.",
                        "They organize screenshots, dates, and URLs into a clear timeline and file a complaint on the National Cyber Crime Reporting Portal (cybercrime.gov.in)."
                    ),
                    new TopicDto.ExampleItem(
                        "Using Workplace Internal Committee",
                        "An employee receives unwelcome, inappropriate messages from a colleague on work chat.",
                        "They document timestamps and messages and submit a written complaint to the organization's Internal Complaints Committee (ICC) under the POSH framework."
                    )
                ),
                List.of(
                    "Write down a clear chronological timeline (dates, platforms, usernames, and actions) before filing.",
                    "Use Zero FIR rights if needed—any police station can record a cognizable complaint regardless of jurisdiction.",
                    "For workplace harassment, submit a written grievance to your organization's ICC or District Local Committee.",
                    "Keep every complaint acknowledgement number and email confirmation safely."
                ),
                List.of(
                    "Use official government portals like cybercrime.gov.in or local police help desks directly.",
                    "Keep copies of all complaint reference numbers and submitted attachments.",
                    "Bring a trusted family member, friend, or legal aid volunteer for support if visiting a station."
                ),
                List.of(
                    "Do not pay unofficial middlemen or fake recovery agents online.",
                    "Do not assume harassment in private chats or campus groups is \"too small\" to report.",
                    "Do not alter or crop timestamps out of supporting evidence."
                ),
                List.of(
                    "Maintain chronological screenshots (messages, emails, caller logs) with visible dates and sender IDs.",
                    "Export email headers or chat transcripts where the platform provides download options.",
                    "Keep medical records or official HR acknowledgements if physical or workplace incidents occurred."
                ),
                List.of(
                    "National Cyber Crime Reporting Portal: https://cybercrime.gov.in (free official MHA portal).",
                    "National Commission for Women: https://ncw.gov.in or 24x7 Helpline 7827170170.",
                    "SafeConnect Complaint Draft Generator: structure your incident facts clearly before filing."
                ),
                List.of(
                    resUrl("National Cyber Crime Portal", "Report cyber offences online", "https://cybercrime.gov.in"),
                    resUrl("National Commission for Women", "Official portal: ncw.gov.in", "https://ncw.gov.in"),
                    resTo("Complaint Draft Generator", "Prepare your structured draft", "/complaint-draft")
                )
            ),
            topic(
                "self-defense",
                "Self-Defense & Preparedness",
                "Learn de-escalation, boundary setting, break-away awareness, and practical emergency readiness.",
                "Effective self-defense prioritizes early awareness, assertive verbal boundaries, and breaking away quickly to reach safety—never staying to fight.",
                "Preparedness",
                "All Users",
                "Zap",
                5,
                List.of(
                    new TopicDto.RiskItem("Cornering & Blocked Exits", "Someone blocking staircases, narrow corridors, or transit doors to intimidate you."),
                    new TopicDto.RiskItem("Sudden Wrist or Bag Grabs", "Physical holds meant to stop you from walking away or steal your phone/bag."),
                    new TopicDto.RiskItem("Freeze Response in Public", "Shock causing victims to stay silent even when bystanders are nearby.")
                ),
                List.of(
                    "Someone stepping inside arm's length while ignoring verbal warnings.",
                    "An aggressor attempting to steer you away from lighted, populated exits.",
                    "Raised voices, sudden blocking posture, or gripping your sleeve/wrist."
                ),
                List.of(
                    new TopicDto.ExampleItem(
                        "Boundary Assertion in Public Transport",
                        "Someone repeatedly leans too close in a crowded metro or bus despite space being available.",
                        "Turn directly, speak loudly and clearly (\"Please step back\"), move toward the driver/conductor or women's coach, and alert transit staff if needed."
                    ),
                    new TopicDto.ExampleItem(
                        "Wrist Grab Escape Mindset",
                        "Someone grabs a commuter's wrist while trying to stop them from leaving.",
                        "Pull forcefully toward the thumb gap (the weakest point of a grip), shout for help, and sprint immediately toward a crowded, well-lit spot."
                    )
                ),
                List.of(
                    "Practice speaking loudly and firmly (\"STEP BACK! LEAVE ME ALONE!\") so you do not freeze under stress.",
                    "Keep your posture upright and hands free when walking through isolated streets or parking lots.",
                    "Break a wrist hold by rotating and pulling sharply toward the attacker's thumb opening.",
                    "Run immediately toward shops, transit guards, or crowds once you create space."
                ),
                List.of(
                    "Prioritize escaping to a safe crowd or shelter over confronting an aggressor.",
                    "Scan entrances and exits whenever entering unfamiliar buildings or halls.",
                    "Attend certified community or campus self-defense workshops for hands-on practice."
                ),
                List.of(
                    "Do not stay arguing with someone acting aggressive when a safe exit is open.",
                    "Do not carry items that violate local laws or that you have not safely trained to use.",
                    "Do not hesitate to shout loudly to attract bystander help."
                ),
                List.of(),
                List.of(
                    "Dial 112 immediately once you reach a safe spot or during an active threat.",
                    "Alert metro/railway RPF, campus security, or local police beat officers right away."
                ),
                List.of(
                    resTel("ERSS Emergency (112)", "Immediate police & emergency dispatch", "112"),
                    resTo("Module: Self-Defense Basics", "Scenarios & interactive quiz", "/safety-resources/modules/self-defense-basics"),
                    resTel("Women Helpline (181)", "24x7 support and emergency referral", "181")
                )
            ),
            topic(
                "mental-health",
                "Mental Health & Support",
                "Cope with online stress, anxiety, and harassment trauma with healthy support and free official counseling.",
                "Experiencing cyberbullying, academic pressure, stalking, or harassment affects sleep, focus, and emotional confidence. Seeking support early helps you recover calmly and safely.",
                "Well-Being",
                "Well-Being",
                "Brain",
                6,
                List.of(
                    new TopicDto.RiskItem("Harassment-Related Anxiety & Panic", "Constant worry, racing thoughts, or fear of opening messages after online abuse."),
                    new TopicDto.RiskItem("Social Withdrawal & Shame", "Pulling away from classes, friends, or family out of embarrassment caused by someone else's actions."),
                    new TopicDto.RiskItem("Digital Burnout & Doom-Scrolling", "Repeatedly checking hostile comment threads or scam threats late at night.")
                ),
                List.of(
                    "Persistent sleeplessness, loss of appetite, or dread when notifications arrive.",
                    "Feeling guilty or blaming yourself for someone else's bullying or fraud.",
                    "Avoiding school, college, or work tasks due to fear or exhaustion."
                ),
                List.of(
                    new TopicDto.ExampleItem(
                        "Overwhelmed by Campus Cyberbullying",
                        "A student stops attending classes after facing coordinated mocking comments in a group chat.",
                        "They mute the group, ask a trusted friend to help capture screenshots, speak with the college counselor, and call Tele-MANAS (14416) for calm guidance."
                    ),
                    new TopicDto.ExampleItem(
                        "Supporting a Distressed Friend",
                        "A classmate seems withdrawn and anxious after receiving threatening online messages.",
                        "Listen without judgment (\"I believe you, this is not your fault\"), help them avoid isolation, and encourage contacting a counselor or helpline."
                    )
                ),
                List.of(
                    "Mute abusive threads and step away from the screen—ask a trusted friend to help preserve screenshots if needed.",
                    "Use slow breathing (4-second inhale, 6-second exhale) during sudden moments of panic.",
                    "Speak openly with a parent, mentor, campus counselor, or trained professional.",
                    "Call Tele-MANAS (14416) anytime for free, confidential 24x7 mental health support."
                ),
                List.of(
                    "Reach out early to someone you trust before stress builds up in silence.",
                    "Protect sleep, meals, and daily routine during recovery.",
                    "Support friends calmly without blaming or dismissing their feelings."
                ),
                List.of(
                    "Do not isolate yourself or keep traumatic threats completely hidden.",
                    "Do not re-read abusive messages repeatedly late at night.",
                    "Do not hesitate to seek free official counseling when distress lingers."
                ),
                List.of(),
                List.of(),
                List.of(
                    resTel("Tele-MANAS Helpline (14416)", "24x7 free national mental health counseling", "14416"),
                    resTel("NCW Helpline (7827170170)", "Crisis intervention & emotional support", "7827170170"),
                    resTel("Childline (1098)", "Support for children & teenagers", "1098")
                )
            ),
            topic(
                "student-safety",
                "Safety for Students",
                "Navigate school and college life safely—from campus chats and hostels to internships and scholarships.",
                "School and college students balance classes, hostels, social apps, and early career opportunities—making them frequent targets of campus bullying, fake internships, and privacy leaks.",
                "Campus Safety",
                "School & College",
                "GraduationCap",
                7,
                List.of(
                    new TopicDto.RiskItem("Fake Internships & Scholarship Scams", "Fraudulent recruiters asking for \"registration fees\", security deposits, or Aadhaar/OTP details."),
                    new TopicDto.RiskItem("Campus Ragging & Group Harassment", "Humiliating memes, non-consensual photos, or intimidation inside unofficial student chats."),
                    new TopicDto.RiskItem("ID Card & Uniform Location Leaks", "Sharing photos of school uniforms, admit cards, or hostel gates that reveal exact daily locations.")
                ),
                List.of(
                    "An internship or scholarship asks for upfront payment via UPI before verification.",
                    "Unknown phone numbers add you to random Telegram/WhatsApp study or crypto groups.",
                    "Seniors or peers demand personal photos or threaten exclusion for not complying."
                ),
                List.of(
                    new TopicDto.ExampleItem(
                        "Fake Paid-Internship Scam",
                        "A college student receives a WhatsApp message offering a high-paying remote internship after paying a ₹999 \"registration fee\".",
                        "They check the company's official domain and college placement cell instead of paying, avoiding financial fraud."
                    ),
                    new TopicDto.ExampleItem(
                        "Hostel & Campus Group Harassment",
                        "Freshers face humiliating memes or pressure in an unofficial senior group chat.",
                        "They save screenshots and report the incident to the college anti-ragging committee or student welfare dean."
                    )
                ),
                List.of(
                    "Verify internships and scholarships through your college placement cell or official institutional portals.",
                    "Set WhatsApp/Telegram group privacy to \"My Contacts\" so strangers cannot add you to random groups.",
                    "Never post unblurred school/college ID cards, roll numbers, or hostel room photos publicly.",
                    "Save campus security, hostel warden, and 112/1098 helpline numbers on your phone."
                ),
                List.of(
                    "Use separate strong passwords for college portals, primary email, and social accounts.",
                    "Consult parents, teachers, or placement staff before paying any external fee.",
                    "Report ragging or campus cyberbullying early to institutional grievance cells."
                ),
                List.of(
                    "Do not share OTPs, bank details, or ID scans for unverified \"student rewards\".",
                    "Do not post daily hostel schedules or live campus check-ins publicly.",
                    "Do not forward rumours, memes, or edited photos targeting classmates."
                ),
                List.of(
                    "Save full group-chat screenshots showing sender phone numbers/usernames and timestamps.",
                    "Keep payment receipts, UPI IDs, and job offer PDFs/emails if targeted by a fake internship scam."
                ),
                List.of(
                    "Approach your school counselor, principal, hostel warden, or college Anti-Ragging / Grievance Cell.",
                    "Call 1098 (Childline) for school students, or 1930 / cybercrime.gov.in for scholarship/internship fraud."
                ),
                List.of(
                    resTel("Childline (1098)", "For school students needing support", "1098"),
                    resTel("Cyber Crime Helpline (1930)", "Report scholarship or fee scams", "1930"),
                    resUrl("National Cyber Crime Portal", "Official reporting at cybercrime.gov.in", "https://cybercrime.gov.in")
                )
            ),
            topic(
                "workplace-safety",
                "Workplace Safety",
                "Maintain healthy professional boundaries, spot digital fraud at work, and know ICC reporting channels.",
                "Workplace safety covers physical offices, client visits, work travel, and digital communication channels such as corporate email, video meetings, and team chat.",
                "Workplace Safety",
                "Professionals",
                "BriefcaseBusiness",
                8,
                List.of(
                    new TopicDto.RiskItem("Digital & Physical Workplace Harassment", "Unwelcome remarks, persistent late-night personal messages, or inappropriate conduct on calls."),
                    new TopicDto.RiskItem("Business Email Compromise (BEC)", "Spoofed emails pretending to be a manager or HR requesting urgent transfers or client files."),
                    new TopicDto.RiskItem("Professional Identity Misuse", "Fake LinkedIn or recruitment profiles impersonating your title or company to scam job seekers.")
                ),
                List.of(
                    "A colleague or manager pressures you to move work conversations to late-night personal chats.",
                    "An email claiming to be from leadership demands bypassing normal approval for a payment or password.",
                    "Retaliation threats if you decline non-work personal invitations."
                ),
                List.of(
                    new TopicDto.ExampleItem(
                        "Late-Night Inappropriate Messages from a Senior",
                        "An intern receives repeated personal compliments and pressure to meet alone late in the evening over work chat.",
                        "They take screenshots with timestamps, politely keep communication strictly on official email, and consult HR or the Internal Complaints Committee (ICC)."
                    ),
                    new TopicDto.ExampleItem(
                        "Spoofed Manager Payment Request",
                        "An employee gets an urgent email appearing to be from their manager asking for confidential client data or an immediate payment.",
                        "They check the actual sender email domain and call the manager directly on a known number before acting."
                    )
                ),
                List.of(
                    "Keep all professional discussions on official company email or approved work channels.",
                    "Locate your organization's Internal Complaints Committee (ICC) policy and contacts.",
                    "Lock your workstation whenever stepping away and keep personal social media separate from LinkedIn.",
                    "Verify unusual payment, OTP, or data requests via an independent voice call."
                ),
                List.of(
                    "Document dates, times, chat screenshots, and witness names if boundaries are crossed.",
                    "Report workplace sexual harassment in writing to HR or the ICC (applicable to interns and staff alike).",
                    "Use multi-factor authentication on work email and VPN accounts."
                ),
                List.of(
                    "Do not stay silent out of fear of probation or seniority pressure.",
                    "Do not send sensitive company spreadsheets or credentials to personal messaging apps.",
                    "Do not rush urgent executive requests without checking the exact sender email address."
                ),
                List.of(
                    "Export or screenshot unwelcome emails, chat threads, and call logs with clear timestamps.",
                    "Keep a private dated log of incidents, witnesses, and any meetings with HR/management."
                ),
                List.of(
                    "File a written complaint with your organization's Internal Complaints Committee (ICC) under the POSH Act.",
                    "If an organization lacks an ICC (or has fewer than 10 staff), approach the District Local Complaints Committee.",
                    "Call 7827170170 (NCW Helpline) or report cyber/impersonation fraud on https://cybercrime.gov.in."
                ),
                List.of(
                    resTel("NCW Helpline (7827170170)", "24x7 guidance on workplace harassment", "7827170170"),
                    resUrl("National Cyber Crime Portal", "Report work identity or cyber fraud", "https://cybercrime.gov.in"),
                    resTel("Women Helpline (181)", "24x7 support and referral", "181")
                )
            ),
            topic(
                "travel-safety",
                "Travel Safety",
                "Practical precautions for solo commutes, cab rides, public transit, and outstation travel.",
                "Whether commuting daily to college or office or travelling to another city, simple verification and check-in habits make every journey safer and more predictable.",
                "Travel & Commute",
                "Commute & Travel",
                "MapPin",
                9,
                List.of(
                    new TopicDto.RiskItem("Unverified Rides & Route Deviations", "Boarding cabs with mismatched number plates or drivers taking unexpected detours."),
                    new TopicDto.RiskItem("Real-Time Location Oversharing", "Posting live airport boarding passes, train seats, or solo hotel tags publicly."),
                    new TopicDto.RiskItem("Late-Night Transit Waiting Areas", "Waiting in unlit station parking lots or isolated bus stops.")
                ),
                List.of(
                    "Cab driver asks you to cancel the app ride and pay cash off-platform.",
                    "Vehicle registration number or driver photo does not match your booking app.",
                    "Rear door child-lock prevents opening the door from inside."
                ),
                List.of(
                    new TopicDto.ExampleItem(
                        "Cab Driver Deviates from Route",
                        "During an evening cab ride, the driver takes an unfamiliar turn away from the app map.",
                        "The passenger stays calm, calls a trusted contact aloud mentioning their live location and vehicle number, and asks to stop at the nearest busy main-road intersection."
                    ),
                    new TopicDto.ExampleItem(
                        "Waiting for Late-Night Train or Bus",
                        "A traveller arrives at a station late at night with 45 minutes before pickup.",
                        "They wait inside the bright official waiting room or near railway/station security personnel rather than outside the parking lot."
                    )
                ),
                List.of(
                    "Match the license plate, vehicle model, and driver photo before entering any cab or auto.",
                    "Share your live ride link and vehicle number with a family member or trusted friend.",
                    "Test rear door handles/child-lock briefly when entering a cab alone.",
                    "Sit near the driver, conductor, or designated women's coach during late commutes."
                ),
                List.of(
                    "Wait inside well-lit official waiting halls or manned booths during transit delays.",
                    "Keep offline maps downloaded and carry a charged power bank.",
                    "Keep emergency cash separate from your primary phone/wallet."
                ),
                List.of(
                    "Do not cancel app-tracked rides to travel off-record with strangers.",
                    "Do not share hotel room numbers, boarding passes, or solo live check-ins publicly.",
                    "Do not accept unsealed drinks or rides from unknown individuals."
                ),
                List.of(),
                List.of(
                    "Use the in-app SOS button or dial 112 (ERSS) immediately during an unsafe ride.",
                    "Contact railway/metro security staff or call 181 (Women Helpline) for travel distress support."
                ),
                List.of(
                    resTel("ERSS Emergency (112)", "Pan-India emergency police & 112 India app", "112"),
                    resTel("Women Helpline (181)", "24x7 emergency travel & distress support", "181"),
                    resTo("Guide: Stay Safe Travelling", "Quick travel safety checklist", "/safety-resources/guides/stay-safe-travelling")
                )
            ),
            topic(
                "home-safety",
                "Home Safety",
                "Secure doors, visitor verification, delivery habits, and smart-home Wi-Fi/camera privacy.",
                "Home safety combines physical security habits—for homes, PGs, and student flats—with digital home protection for Wi-Fi networks, smart cameras, and parcel privacy.",
                "Home & Digital",
                "Home & Digital",
                "Home",
                10,
                List.of(
                    new TopicDto.RiskItem("Unverified Visitors & Fake Deliveries", "Strangers posing as couriers, meter readers, or repair staff to gain entry."),
                    new TopicDto.RiskItem("Discarded Address Labels", "Throwing intact courier stickers containing your full name, phone number, and flat number."),
                    new TopicDto.RiskItem("Default Router & Smart Camera Logins", "Unchanged factory passwords on Wi-Fi routers or indoor cameras.")
                ),
                List.of(
                    "Someone knocking insistently claiming a parcel you never ordered.",
                    "Repair personnel arriving without prior notice from building management or service apps.",
                    "Unknown devices appearing on your home Wi-Fi network list."
                ),
                List.of(
                    new TopicDto.ExampleItem(
                        "Unannounced Delivery at Door",
                        "Someone knocks claiming to deliver a parcel when no order was placed, while a student is home alone.",
                        "They keep the door chained/locked, ask the person to leave it at the gate/security desk, and verify with family before opening."
                    ),
                    new TopicDto.ExampleItem(
                        "Shared PG or Home Wi-Fi Security",
                        "A new tenant moves into a shared apartment and notices the router still uses the factory admin password.",
                        "They update the Wi-Fi encryption to WPA2/WPA3 and change the router admin password with housemates."
                    )
                ),
                List.of(
                    "Always use a peephole, intercom, or door chain before opening the door to anyone.",
                    "Ask couriers to drop packages at the building gate/security desk when home alone.",
                    "Remove or black out your phone number and address on courier boxes before recycling.",
                    "Change default Wi-Fi router admin passwords and keep smart-device firmware updated."
                ),
                List.of(
                    "Verify maintenance or utility visitors through building security or official apps.",
                    "Keep emergency contacts and spare keys only with trusted relatives or neighbours.",
                    "Lock doors and balcony latches consistently before sleeping."
                ),
                List.of(
                    "Do not announce empty-house vacation dates publicly on social media.",
                    "Do not share apartment gate passcodes or Wi-Fi passwords with casual visitors.",
                    "Do not open the door to unverified strangers late at night."
                ),
                List.of(),
                List.of(),
                List.of(
                    resTel("ERSS Emergency (112)", "Police, Fire & Ambulance (24x7)", "112"),
                    resTel("Women Helpline (181)", "Support for domestic or home safety issues", "181"),
                    resTo("Download: Personal Safety Guide", "Printable home & travel checklist", "/safety-resources/downloads")
                )
            )
        );

        topics.forEach(topicService::create);
    }

    private void seedLearningModules() {
        List<LearningModuleDto> modules = List.of(
            module(
                "good-touch-bad-touch",
                "Good Touch & Bad Touch",
                "Foundational Safety",
                "5 min read + quiz",
                "Clear, respectful guidance to help young learners understand safe boundaries, recognize uncomfortable situations, and speak to trusted adults.",
                List.of(
                    new LearningModuleDto.SectionItem(
                        "What Is a Safe (Good) Touch?",
                        "A safe touch makes you feel respected, cared for, and comfortable—for example, a warm hug from parents, a friendly high-five, or a doctor checkup when a parent or guardian is present."
                    ),
                    new LearningModuleDto.SectionItem(
                        "What Is an Unsafe (Bad) Touch?",
                        "An unsafe touch hurts your body, scares you, feels confusing, or touches private parts covered by swimwear without medical necessity and parent permission. Anyone forcing a hug or kiss when you say no is also crossing a boundary."
                    ),
                    new LearningModuleDto.SectionItem(
                        "The Safe vs. Unsafe Secret Rule",
                        "Safe secrets are happy surprises like a birthday gift that everyone finds out soon. Unsafe secrets make you feel scared or worried—never keep unsafe touch or threats a secret."
                    )
                ),
                List.of(
                    new LearningModuleDto.ScenarioItem(
                        "A relative insists you sit on their lap even after you say you want to play with your cousins instead.",
                        "Your comfort matters. Politely step away (\"No, thank you\") and go sit near your parents or another trusted family member."
                    ),
                    new LearningModuleDto.ScenarioItem(
                        "An acquaintance asks you not to tell your parents about a game or touch they initiated.",
                        "Leave immediately and tell your parents, teacher, or school counselor right away. No safe adult asks children to hide touch from parents."
                    )
                ),
                List.of(
                    "Your body belongs to you—you always have the right to say NO.",
                    "Follow the 3-step rule: Say NO, Get AWAY, TELL a trusted adult.",
                    "Unsafe behaviour is never your fault; keep telling trusted adults until you are heard."
                ),
                List.of(
                    quizItem(
                        "Which statement best describes an unsafe secret?",
                        List.of(
                            "Hiding a Mother's Day card for two days",
                            "Someone telling you not to tell your parents about a touch that made you uncomfortable",
                            "Planning a surprise birthday cake with your teacher"
                        ),
                        1,
                        "Any secret that involves fear, discomfort, or hiding someone's touch from parents/guardians is an unsafe secret and should be shared immediately."
                    ),
                    quizItem(
                        "If someone touches you in a way that feels uncomfortable, what is the first right step?",
                        List.of(
                            "Stay silent so nobody gets upset",
                            "Say NO firmly, move away, and tell a trusted adult",
                            "Promise to keep it private"
                        ),
                        1,
                        "Say NO clearly, move to a safe space around trusted people, and tell a parent, teacher, counselor, or call Childline 1098."
                    ),
                    quizItem(
                        "Which official 24x7 helpline in India supports children needing care or protection?",
                        List.of("1098 (Childline)", "9999", "1234"),
                        0,
                        "1098 is India's official 24x7 Childline helpline for children in distress."
                    )
                )
            ),
            module(
                "online-harassment-digital-safety",
                "Online Harassment & Digital Safety",
                "Digital Protection",
                "6 min read + quiz",
                "Learn how to spot fake profiles, stop cyberbullying and blackmail early, secure your accounts, and preserve evidence properly.",
                List.of(
                    new LearningModuleDto.SectionItem(
                        "Why Preserve Evidence Before Blocking?",
                        "Once you block an account or delete a chat, usernames, URLs, and timestamps can disappear. Always take uncropped screenshots and copy the profile link first."
                    ),
                    new LearningModuleDto.SectionItem(
                        "Handling Blackmail & Sextortion",
                        "Blackmailers rely on panic and isolation. Paying money almost never stops threats—it tells the scammer you can be pressured again. Stop replying, save evidence, and report immediately."
                    ),
                    new LearningModuleDto.SectionItem(
                        "Account Lockdown in 3 Minutes",
                        "Turn on Two-Factor Authentication (2FA) via an authenticator app, change reused passwords, and check \"Active Sessions\" in your email and social apps to log out unfamiliar devices."
                    )
                ),
                List.of(
                    new LearningModuleDto.ScenarioItem(
                        "A stranger creates a fake account using your photos and starts messaging people in your college.",
                        "Screenshot the fake profile and its exact URL, ask trusted friends to report the impersonation, and submit a report on cybercrime.gov.in."
                    ),
                    new LearningModuleDto.ScenarioItem(
                        "You receive a message claiming your bank/UPI account is blocked and asking you to click a short link.",
                        "Do not click the link or enter an OTP/PIN. Check your official banking app directly; if money was lost, call 1930 immediately."
                    )
                ),
                List.of(
                    "Screenshot messages, timestamps, and profile URLs before blocking.",
                    "Never pay blackmailers or share OTPs/recovery codes with anyone.",
                    "Use 2FA and unique passwords across email, banking, and social accounts."
                ),
                List.of(
                    quizItem(
                        "What should you do FIRST before blocking an abusive account online?",
                        List.of(
                            "Delete the whole chat immediately",
                            "Capture clear screenshots including the username, timestamps, and profile URL",
                            "Send money if they threaten you"
                        ),
                        1,
                        "Preserving uncropped screenshots and the profile URL gives cyber authorities verifiable evidence before the account vanishes."
                    ),
                    quizItem(
                        "Which number should you call immediately in India for online financial cyber fraud?",
                        List.of("1930", "1000", "5555"),
                        0,
                        "1930 is the Ministry of Home Affairs 24x7 National Cyber Crime Helpline for reporting financial cyber frauds rapidly."
                    ),
                    quizItem(
                        "If an online blackmailer demands money not to share private or edited images, you should:",
                        List.of(
                            "Pay once so they leave you alone",
                            "Refuse payment, preserve evidence, and report at cybercrime.gov.in or to trusted elders",
                            "Share your email password with them"
                        ),
                        1,
                        "Paying rarely stops extortion. Preserving evidence and reporting on cybercrime.gov.in with support is the safest response."
                    )
                )
            ),
            module(
                "self-defense-basics",
                "Self-Defense Basics",
                "Preparedness",
                "5 min read + quiz",
                "Practical awareness habits, voice assertion, and simple escape principles designed to help you get to safety quickly.",
                List.of(
                    new LearningModuleDto.SectionItem(
                        "Awareness & Prevention Come First",
                        "Confident posture, scanning exits, keeping one ear free in public spaces, and trusting early instincts help you avoid risky situations before physical contact ever happens."
                    ),
                    new LearningModuleDto.SectionItem(
                        "Voice & Space Boundaries",
                        "Using a firm, loud voice (\"STEP BACK!\" or \"LEAVE ME ALONE!\") shocks an aggressor, draws eyes from passersby, and establishes clear non-consent."
                    ),
                    new LearningModuleDto.SectionItem(
                        "Escape Over Confrontation",
                        "If someone grabs your wrist, pull toward the thumb opening (the weakest part of any hand grip) while stepping back, and run straight to a bright, crowded place or security desk."
                    )
                ),
                List.of(
                    new LearningModuleDto.ScenarioItem(
                        "Someone blocks your path on an empty staircase and refuses to move aside.",
                        "Maintain distance, avoid turning your back completely, raise your voice clearly to draw attention, and move back toward the main floor or security desk."
                    ),
                    new LearningModuleDto.ScenarioItem(
                        "Your phone is in your pocket while commuting alone at dusk.",
                        "Know your phone's hardware SOS shortcut (pressing power 3 times on supported devices) and keep emergency contacts accessible."
                    )
                ),
                List.of(
                    "The objective of self-defense is always creating space and escaping safely.",
                    "A loud, assertive voice is one of your strongest immediate tools.",
                    "Pull toward the thumb gap to break a wrist grip and move toward populated areas."
                ),
                List.of(
                    quizItem(
                        "What is the primary goal of personal self-defense?",
                        List.of(
                            "Staying to win a physical fight",
                            "Creating space to break free and escape to safety",
                            "Remaining quiet to avoid attention"
                        ),
                        1,
                        "Self-defense focuses on breaking away and reaching a safe, populated area or help as fast as possible."
                    ),
                    quizItem(
                        "Where is the weakest point of someone's grip if they grab your wrist?",
                        List.of(
                            "Pulling directly against all four fingers",
                            "Rotating and pulling toward the thumb gap",
                            "Standing completely still"
                        ),
                        1,
                        "Pulling sharply toward the thumb—where the fingers and thumb meet—breaks a grip with minimal strength."
                    ),
                    quizItem(
                        "Why does using a loud, firm voice help in an uncomfortable public situation?",
                        List.of(
                            "It signals clear boundaries and draws bystander attention",
                            "It wastes energy without helping",
                            "It replaces calling emergency services"
                        ),
                        0,
                        "Shouting clear boundaries alerts nearby people and disrupts an aggressor expecting silent compliance."
                    )
                )
            )
        );

        modules.forEach(moduleService::create);
    }

    private void seedQuickGuides() {
        List<QuickGuideDto> guides = List.of(
            guide(
                "emergency-response",
                "What to do during an emergency?",
                "Calm, rapid 4-step action sequence when you or someone near you faces immediate danger.",
                "Siren",
                List.of(
                    "Move immediately toward a bright, populated space—such as a main road, shop, metro station, or security guard post.",
                    "Dial 112 (National Emergency Response Support System) or trigger your phone SOS shortcut to share your live location.",
                    "Call a trusted family member or friend and speak clearly: where you are, landmarks around you, and what help you need.",
                    "Stay in a safe public spot until police or trusted family arrive; do not leave with unverified strangers."
                ),
                List.of(
                    "Dial 112 for police/medical/fire emergency.",
                    "Share live location with trusted family.",
                    "Stay inside a well-lit public building until help arrives."
                )
            ),
            guide(
                "protect-personal-info",
                "How to protect personal information online?",
                "Lock down passwords, 2FA, social privacy settings, and everyday data sharing habits.",
                "Lock",
                List.of(
                    "Use unique 12+ character passwords for email, banking, and social accounts; never reuse your email password elsewhere.",
                    "Enable Two-Factor Authentication (2FA) using an authenticator app rather than relying solely on SMS where available.",
                    "Review app permissions on your phone and disable location, microphone, or contact access for apps that do not need them.",
                    "Set social profiles to private, hide phone numbers/birth years, and remove location tags from home/college photos."
                ),
                List.of(
                    "2FA active on primary email & banking.",
                    "Phone number & address hidden in social bios.",
                    "Unnecessary app permissions turned off."
                )
            ),
            guide(
                "identify-fake-profiles",
                "How to identify fake profiles?",
                "Spot common red flags of impersonation accounts, romance/job scams, and catfish profiles.",
                "UserX",
                List.of(
                    "Check account history: brand-new profiles with very few original posts, generic captions, or sudden bursts of stolen photos are red flags.",
                    "Look closely at the handle/username—scammers often swap a letter (e.g., an extra underscore or number) to mimic someone you know.",
                    "Run a reverse image check or notice overly polished stock/AI photos with inconsistent backgrounds or lighting.",
                    "Watch behaviour patterns: rushing trust, avoiding live video/voice verification, or quickly asking for money, gift cards, or private photos."
                ),
                List.of(
                    "Inspect exact username spelling and account age.",
                    "Verify independently via a known contact number if someone claims to be a friend.",
                    "Report impersonation accounts before blocking."
                )
            ),
            guide(
                "report-online-harassment",
                "How to report online harassment?",
                "Step-by-step reporting workflow across social platforms and India's official cyber portal.",
                "Flag",
                List.of(
                    "Preserve evidence first: capture screenshots showing the sender's username, message text, date/time, and full profile URL.",
                    "Use the in-app Report & Block tools on Instagram, WhatsApp, X, or email to flag harassment or impersonation.",
                    "Visit https://cybercrime.gov.in (National Cyber Crime Reporting Portal) and choose the relevant category (including Women/Children or Other Cyber Crime).",
                    "For financial cyber scams, call 1930 immediately; for women facing cyber harassment, you can also reach NCW at 7827170170."
                ),
                List.of(
                    "Screenshots + profile URLs saved safely.",
                    "Platform report submitted and account blocked.",
                    "Official complaint filed on cybercrime.gov.in with acknowledgement number saved."
                )
            ),
            guide(
                "preserve-digital-evidence",
                "How to preserve digital evidence?",
                "Capture valid screenshots, URLs, and transaction logs without accidentally losing proof.",
                "FolderCheck",
                List.of(
                    "Do NOT edit, crop out headers, or add doodles over original evidence screenshots—keep clean, uncropped originals.",
                    "Capture the exact profile URL/ID (not only the display name, which can be changed anytime) and visible date/time.",
                    "Save transaction IDs, UTR numbers, bank SMS alerts, and caller phone numbers in a dedicated folder.",
                    "Back up original files to a secure personal drive or email draft to yourself so losing a phone does not erase proof."
                ),
                List.of(
                    "Uncropped original screenshots preserved.",
                    "Exact profile URLs and phone numbers noted.",
                    "Backup copy stored in a safe cloud/email folder."
                )
            ),
            guide(
                "stay-safe-travelling",
                "How to stay safe while travelling?",
                "Smart commute habits for cabs, trains, buses, and solo trips.",
                "Navigation",
                List.of(
                    "Match the driver's face, name, and vehicle registration plate with your booking app before getting into any cab.",
                    "Share your live trip link and vehicle number with a family member or trusted friend.",
                    "Sit in well-lit, populated coaches or near the driver/conductor during early morning or late-night transit.",
                    "Avoid sharing real-time location tags on public social media stories until after you have left the venue."
                ),
                List.of(
                    "Vehicle number verified and shared with family.",
                    "Power bank charged and 112 accessible.",
                    "Public check-ins delayed until safely back."
                )
            )
        );

        guides.forEach(guideService::create);
    }

    private void seedAwarenessArticles() {
        List<AwarenessArticleDto> articles = List.of(
            article(
                "online-privacy",
                "Online Privacy",
                "4 min read",
                "Practical steps to control who sees your posts, photos, phone number, and location across everyday apps.",
                List.of(
                    new AwarenessArticleDto.ArticleSection(
                        "Why Default Privacy Settings Are Not Enough",
                        "Many social and messaging apps start with open defaults so profiles are easy to discover. Taking 10 minutes to adjust who can message you, tag you, or search your phone number prevents most unwanted contact."
                    ),
                    new AwarenessArticleDto.ArticleSection(
                        "Three Habits That Make a Big Difference",
                        "Hide your phone number and birthdate on social bios, turn off automatic location tagging on photos, and audit cloud drive links so shared folders stay private."
                    )
                ),
                "Privacy is easier to protect upfront than to recover after personal details spread online."
            ),
            article(
                "cyberbullying-awareness",
                "Cyberbullying Awareness",
                "4 min read",
                "Understand how online bullying works, how bystanders can help safely, and how targeted students can respond.",
                List.of(
                    new AwarenessArticleDto.ArticleSection(
                        "Recognizing Cyberbullying",
                        "Cyberbullying includes repeated insulting comments, spreading rumours in group chats, sharing embarrassing photos without consent, or excluding someone intentionally online."
                    ),
                    new AwarenessArticleDto.ArticleSection(
                        "How to Respond Without Escalating",
                        "Do not get pulled into public comment wars. Save screenshots with timestamps, mute or block the sender, inform a trusted adult or school/college counselor, and report severe harassment."
                    )
                ),
                "Never blame yourself for cyberbullying—document it, step back, and ask a trusted person or authority for help."
            ),
            article(
                "digital-footprint",
                "Digital Footprint",
                "3 min read",
                "How posts, comments, tags, and old accounts build a lasting online trail—and how to keep yours clean.",
                List.of(
                    new AwarenessArticleDto.ArticleSection(
                        "Active vs. Passive Digital Footprints",
                        "Your active footprint is everything you post, comment, or upload. Your passive footprint includes app permissions, tracking cookies, and photos friends tag you in."
                    ),
                    new AwarenessArticleDto.ArticleSection(
                        "Spring-Cleaning Your Digital Trail",
                        "Search your own name in a browser once a semester, delete unused old accounts, enable tag approval, and think twice before posting anything containing ID cards or personal addresses."
                    )
                ),
                "Before posting anything online, ask: would I be comfortable if a future employer, teacher, or stranger saw this?"
            ),
            article(
                "legal-rights-and-awareness",
                "Legal Rights and Awareness",
                "5 min read",
                "Essential overview of cybercrime reporting, workplace protection committees, and preserving valid complaint records.",
                List.of(
                    new AwarenessArticleDto.ArticleSection(
                        "Your Right to Report Cyber Offences",
                        "Online stalking, impersonation, non-consensual photo sharing, and financial phishing are recognized offences in India. Citizens can report online through https://cybercrime.gov.in or at local police cyber cells."
                    ),
                    new AwarenessArticleDto.ArticleSection(
                        "Workplace & Campus Protections",
                        "Educational institutions maintain anti-ragging and student grievance bodies, while workplaces with 10+ staff are required to maintain an Internal Complaints Committee (ICC) under the POSH framework."
                    )
                ),
                "Good documentation—dates, URLs, and uncropped screenshots—turns stress into an actionable formal report."
            )
        );

        articles.forEach(articleService::create);
    }

    private void seedDownloadableResources() {
        saveSeedDownload(
            "Cyber Safety Checklist",
            "Actionable checklist covering passwords, 2FA, scam prevention, and evidence capture.",
            "cyber-safety-checklist.txt",
            "TXT Checklist",
            """
            SAFECONNECT - CYBER SAFETY CHECKLIST
            ======================================

            1. ACCOUNT & PASSWORD SECURITY
            [ ] Use a unique password (12+ characters) for every major account.
            [ ] Turn on Two-Factor Authentication (2FA) via an authenticator app or SMS.
            [ ] Never share OTPs, PINs, CVV numbers, or recovery codes with anyone.
            [ ] Review active login sessions regularly and sign out of unknown devices.

            2. PRIVACY & SOCIAL MEDIA SETTINGS
            [ ] Set personal social media accounts to Private where appropriate.
            [ ] Hide your phone number, email address, and home/college location from public view.
            [ ] Review tagged photos and disable automatic public tagging.
            [ ] Think before posting school/college ID cards, boarding passes, or daily routines.

            3. PHISHING, SCAMS & SUSPICIOUS LINKS
            [ ] Verify sender email domains and URLs before clicking links or logging in.
            [ ] Never scan unknown QR codes or approve "collect/request" links to receive money.
            [ ] Avoid downloading unverified APK files or browser extensions.
            [ ] Verify urgent money or emergency requests from friends via a separate voice call.

            4. IF YOU FACE ONLINE HARASSMENT OR FRAUD
            [ ] Do not panic or delete threatening messages right away.
            [ ] Take full screenshots showing usernames, profile URLs, timestamps, and messages.
            [ ] Block and report the account on the platform immediately.
            [ ] For financial cyber fraud in India, call 1930 immediately or report at https://cybercrime.gov.in.
            [ ] For emergencies in India, call 112.
            """
        );

        saveSeedDownload(
            "Personal Safety Guide",
            "Compact guide for travel safety, personal boundaries, and verified Indian helplines.",
            "personal-safety-guide.txt",
            "TXT Guide",
            """
            SAFECONNECT - PERSONAL SAFETY GUIDE
            ===================================

            1. EVERYDAY SITUATIONAL AWARENESS
            [ ] Stay alert to your surroundings in crowded or unfamiliar spaces.
            [ ] Keep your phone charged and carry a backup power bank when travelling.
            [ ] Trust your instincts: if a place, ride, or person feels unsafe, move toward a public, well-lit area.
            [ ] Keep emergency contacts accessible from your lock screen or speed dial.

            2. SAFE TRAVEL PRACTICES
            [ ] Share your live trip location with a trusted family member or friend.
            [ ] Verify vehicle registration numbers and driver details before boarding cabs/autos.
            [ ] Avoid sharing real-time solo travel check-ins publicly until after you leave.
            [ ] Know the nearest police help desk, station, or well-lit shop along your route.

            3. BOUNDARIES & CONSENT (GOOD TOUCH & BAD TOUCH)
            [ ] Your body and personal boundaries belong to you.
            [ ] Safe touch makes you feel cared for and respected; unsafe or secretive touch is never okay.
            [ ] You always have the right to say "NO", move away, and tell a trusted adult or authority.
            [ ] Safe secrets are surprises (like birthday gifts); unsafe secrets that cause fear or discomfort should always be told to a trusted adult.

            4. EMERGENCY HELPLINES (INDIA - OFFICIAL GOVERNMENT NUMBERS)
            - 112 : National Emergency Response Support System (Police, Fire, Ambulance)
            - 181 : Women Helpline (24x7 toll-free support and emergency response)
            - 1098: Childline (24x7 outreach helpline for children in need of care & protection)
            - 1930: National Cyber Crime Helpline (https://cybercrime.gov.in)
            - 14416: Tele-MANAS Mental Health Helpline (24x7 free counseling)
            """
        );

        saveSeedDownload(
            "Online Privacy Checklist",
            "Step-by-step audit for your digital footprint, phone permissions, and cloud folders.",
            "online-privacy-checklist.txt",
            "TXT Checklist",
            """
            SAFECONNECT - ONLINE PRIVACY CHECKLIST
            ========================================

            1. MINIMIZE YOUR DIGITAL FOOTPRINT
            [ ] Search your own name and phone number online to see what is publicly visible.
            [ ] Delete or deactivate old unused accounts that still hold your personal data.
            [ ] Remove personal address, birthdate, and family details from public bios.

            2. DEVICE & BROWSER HYGIENE
            [ ] Keep your phone OS, browser, and apps updated with security patches.
            [ ] Audit app permissions (Camera, Microphone, Location, Contacts) and disable unnecessary access.
            [ ] Use screen locks (PIN/biometric) and turn on "Find My Device" for theft protection.
            [ ] Avoid logging into banking or sensitive accounts over open public Wi-Fi without a trusted connection.

            3. PROTECTING PHOTOS, DOCUMENTS & IDENTITY
            [ ] Check cloud backup sharing permissions (Google Drive, iCloud, OneDrive) so private folders are restricted.
            [ ] Watermark or blur sensitive ID numbers when sharing documents only where legally required.
            [ ] Be cautious with unknown video calls or unsolicited screen-sharing requests.
            [ ] Report non-consensual sharing of private images immediately on the platform and at https://cybercrime.gov.in.
            """
        );
    }

    /**
     * Ensures bundled seed checklist files exist in the active upload directory whenever
     * downloadable_resources rows already exist (e.g. ephemeral container restarts on Render).
     */
    private int restoreMissingSeedDownloadFiles() {
        Set<String> candidateStoredNames = new LinkedHashSet<>();
        List<DownloadableResource> existingRecords = downloadRepository.findAllByOrderByIdAsc();
        if (existingRecords.isEmpty()) {
            candidateStoredNames.addAll(BUNDLED_SEED_FILES);
        } else {
            for (DownloadableResource record : existingRecords) {
                String storedName = record.getStoredFileName();
                if (storedName != null && BUNDLED_SEED_FILES.contains(storedName)) {
                    candidateStoredNames.add(storedName);
                }
            }
        }

        int restoredCount = 0;
        for (String storedName : candidateStoredNames) {
            boolean restored = fileStorageService.restoreFromClasspathIfMissing(
                storedName,
                SEED_DOWNLOAD_CLASSPATH_DIR + storedName
            );
            if (restored) {
                restoredCount++;
            }
        }
        return restoredCount;
    }

    private void saveSeedDownload(
        String title,
        String description,
        String fileName,
        String formatLabel,
        String content
    ) {
        String storedFileName = "seed_" + fileName.replaceAll("[^a-zA-Z0-9._-]", "_");
        if (BUNDLED_SEED_FILES.contains(storedFileName)) {
            fileStorageService.restoreFromClasspathIfMissing(
                storedFileName,
                SEED_DOWNLOAD_CLASSPATH_DIR + storedFileName
            );
        }
        FileStorageService.StoredFileMeta meta = fileStorageService.storeSeedTextFile(fileName, content);
        DownloadableResource entity = new DownloadableResource();
        entity.setTitle(title);
        entity.setDescription(description);
        entity.setFileName(meta.originalFileName());
        entity.setStoredFileName(meta.storedFileName());
        entity.setContentType(meta.contentType());
        entity.setFileSizeBytes(meta.sizeBytes());
        entity.setFormatLabel(formatLabel);
        entity.setPublished(true);
        downloadRepository.save(entity);
    }

    private void seedVerifiedHelplines() {
        List<HelplineDto> helplines = List.of(
            helpline(
                "National Emergency Response Support System (ERSS)",
                "112",
                "Unified national emergency number across India for immediate assistance from Police, Fire, and Ambulance services.",
                null,
                "Government of India",
                "Emergency",
                "24x7 Toll-Free"
            ),
            helpline(
                "National Cyber Crime Helpline",
                "1930",
                "Dedicated helpline to report online financial fraud and cybercrimes promptly so authorities can help freeze fraudulent transfers.",
                "https://cybercrime.gov.in",
                "Ministry of Home Affairs (I4C)",
                "Cyber Safety",
                "24x7 Toll-Free"
            ),
            helpline(
                "Women Helpline",
                "181",
                "Round-the-clock toll-free emergency response, support, and referral services for women facing violence or distress.",
                null,
                "Ministry of Women & Child Development",
                "Women Safety",
                "24x7 Toll-Free"
            ),
            helpline(
                "Childline India",
                "1098",
                "Emergency phone outreach and assistance helpline dedicated to children in need of care, protection, and support.",
                null,
                "Ministry of Women & Child Development",
                "Child Protection",
                "24x7 Toll-Free"
            ),
            helpline(
                "National Commission for Women (NCW) Helpline",
                "7827170170",
                "Dedicated 24x7 helpline offering counseling, crisis intervention, and police/legal referral for women facing harassment or abuse.",
                "https://ncw.gov.in",
                "National Commission for Women (Short code: 14490)",
                "Women Support",
                "24x7 Helpline"
            ),
            helpline(
                "Tele-MANAS Mental Health Helpline",
                "14416",
                "Free national tele-mental health counseling and psychological support available in multiple regional languages.",
                null,
                "Ministry of Health & Family Welfare (Alt: 1800-891-4416)",
                "Mental Health",
                "24x7 Toll-Free"
            )
        );

        helplines.forEach(helplineService::create);
    }

    private TopicDto topic(
        String slug,
        String title,
        String shortDescription,
        String introduction,
        String category,
        String targetAudience,
        String iconName,
        int displayOrder,
        List<TopicDto.RiskItem> riskTypes,
        List<String> warningSigns,
        List<TopicDto.ExampleItem> realLifeExamples,
        List<String> practicalSteps,
        List<String> dos,
        List<String> donts,
        List<String> evidencePreservation,
        List<String> reportingOptions,
        List<TopicDto.ResourceItem> relevantResources
    ) {
        TopicDto dto = new TopicDto();
        dto.setSlug(slug);
        dto.setTitle(title);
        dto.setShortDescription(shortDescription);
        dto.setIntroduction(introduction);
        dto.setCategory(category);
        dto.setTargetAudience(targetAudience);
        dto.setIconName(iconName);
        dto.setDisplayOrder(displayOrder);
        dto.setRiskTypes(riskTypes);
        dto.setWarningSigns(warningSigns);
        dto.setRealLifeExamples(realLifeExamples);
        dto.setPracticalSteps(practicalSteps);
        dto.setDos(dos);
        dto.setDonts(donts);
        dto.setEvidencePreservation(evidencePreservation);
        dto.setReportingOptions(reportingOptions);
        dto.setRelevantResources(relevantResources);
        dto.setPublished(true);
        return dto;
    }

    private TopicDto.ResourceItem resTel(String label, String detail, String tel) {
        return new TopicDto.ResourceItem(label, detail, tel, null, null);
    }

    private TopicDto.ResourceItem resUrl(String label, String detail, String url) {
        return new TopicDto.ResourceItem(label, detail, null, url, null);
    }

    private TopicDto.ResourceItem resTo(String label, String detail, String to) {
        return new TopicDto.ResourceItem(label, detail, null, null, to);
    }

    private LearningModuleDto module(
        String slug,
        String title,
        String badge,
        String duration,
        String shortIntro,
        List<LearningModuleDto.SectionItem> sections,
        List<LearningModuleDto.ScenarioItem> scenarios,
        List<String> takeaways,
        List<LearningModuleDto.QuizQuestionItem> quiz
    ) {
        LearningModuleDto dto = new LearningModuleDto();
        dto.setSlug(slug);
        dto.setTitle(title);
        dto.setBadge(badge);
        dto.setDuration(duration);
        dto.setShortIntro(shortIntro);
        dto.setLearningSections(sections);
        dto.setScenarios(scenarios);
        dto.setTakeaways(takeaways);
        dto.setQuiz(quiz);
        dto.setPublished(true);
        return dto;
    }

    private LearningModuleDto.QuizQuestionItem quizItem(
        String question,
        List<String> options,
        int correctIndex,
        String explanation
    ) {
        return new LearningModuleDto.QuizQuestionItem(null, question, options, correctIndex, explanation);
    }

    private QuickGuideDto guide(
        String slug,
        String title,
        String summary,
        String iconName,
        List<String> steps,
        List<String> checklist
    ) {
        QuickGuideDto dto = new QuickGuideDto();
        dto.setSlug(slug);
        dto.setTitle(title);
        dto.setSummary(summary);
        dto.setIconName(iconName);
        dto.setSteps(steps);
        dto.setChecklist(checklist);
        dto.setPublished(true);
        return dto;
    }

    private AwarenessArticleDto article(
        String slug,
        String title,
        String readTime,
        String summary,
        List<AwarenessArticleDto.ArticleSection> sections,
        String keyTakeaway
    ) {
        AwarenessArticleDto dto = new AwarenessArticleDto();
        dto.setSlug(slug);
        dto.setTitle(title);
        dto.setReadTime(readTime);
        dto.setSummary(summary);
        dto.setContent(summary);
        dto.setSections(sections);
        dto.setKeyTakeaway(keyTakeaway);
        dto.setPublished(true);
        return dto;
    }

    private HelplineDto helpline(
        String name,
        String contactNumber,
        String description,
        String officialWebsite,
        String authority,
        String category,
        String availability
    ) {
        HelplineDto dto = new HelplineDto();
        dto.setName(name);
        dto.setContactNumber(contactNumber);
        dto.setDescription(description);
        dto.setOfficialWebsite(officialWebsite);
        dto.setAuthority(authority);
        dto.setCategory(category);
        dto.setAvailability(availability);
        dto.setVerifiedSource(true);
        dto.setPublished(true);
        return dto;
    }
}
