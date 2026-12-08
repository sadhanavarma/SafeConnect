package com.safeconnect.config;

import com.safeconnect.entity.CommunityComment;
import com.safeconnect.entity.CommunityEntryType;
import com.safeconnect.entity.CommunityLike;
import com.safeconnect.entity.CommunityMessage;
import com.safeconnect.entity.Role;
import com.safeconnect.entity.User;
import com.safeconnect.repository.CommunityCommentRepository;
import com.safeconnect.repository.CommunityLikeRepository;
import com.safeconnect.repository.CommunityMessageRepository;
import com.safeconnect.repository.UserRepository;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.Profile;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

/**
 * LOCAL DEVELOPMENT ONLY.
 * Seeds 10 fictional demo USER accounts, 20 feed posts, 30 comments/replies,
 * likes, 8 Ask Sakhi questions + 16 answers, and 6 Sakhi Stories into MySQL.
 * Strictly gated behind @Profile("local") and app.demo.enabled=true.
 */
@Component
@Profile("local")
@ConditionalOnProperty(name = "app.demo.enabled", havingValue = "true")
public class SakhiCircleDemoDataSeeder implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(SakhiCircleDemoDataSeeder.class);

    private final UserRepository userRepository;
    private final CommunityMessageRepository messageRepository;
    private final CommunityCommentRepository commentRepository;
    private final CommunityLikeRepository likeRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.demo.password:}")
    private String demoPassword;

    public SakhiCircleDemoDataSeeder(
        UserRepository userRepository,
        CommunityMessageRepository messageRepository,
        CommunityCommentRepository commentRepository,
        CommunityLikeRepository likeRepository,
        PasswordEncoder passwordEncoder
    ) {
        this.userRepository = userRepository;
        this.messageRepository = messageRepository;
        this.commentRepository = commentRepository;
        this.likeRepository = likeRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        if (demoPassword == null || demoPassword.isBlank() || demoPassword.length() < 6) {
            log.warn("Skipping SakhiCircle demo data seeding: app.demo.password is not configured.");
            return;
        }

        User aanya = ensureDemoUser("Aanya Sharma", "aanya.demo@safeconnect.local",
            "[Demo Profile] Computer science student interested in campus safety and peer support.", 40);
        User riya = ensureDemoUser("Riya Mehta", "riya.demo@safeconnect.local",
            "[Demo Profile] Undergraduate mentor sharing cyber hygiene and study-balance tips.", 38);
        User priya = ensureDemoUser("Priya Verma", "priya.demo@safeconnect.local",
            "[Demo Profile] Final-year engineering student focused on digital literacy.", 35);
        User neha = ensureDemoUser("Neha Patel", "neha.demo@safeconnect.local",
            "[Demo Profile] College debater learning healthy boundaries and confidence.", 32);
        User ananya = ensureDemoUser("Ananya Singh", "ananya.demo@safeconnect.local",
            "[Demo Profile] Hostel representative advocating safer evening campus commutes.", 30);
        User kavya = ensureDemoUser("Kavya Joshi", "kavya.demo@safeconnect.local",
            "[Demo Profile] Psychology student supporting mindful well-being and peer empathy.", 28);
        User simran = ensureDemoUser("Simran Kapoor", "simran.demo@safeconnect.local",
            "[Demo Profile] Design student helping peers spot fake internship links.", 26);
        User isha = ensureDemoUser("Isha Gupta", "isha.demo@safeconnect.local",
            "[Demo Profile] First-year college student adapting to hostel life.", 24);
        User meera = ensureDemoUser("Meera Shah", "meera.demo@safeconnect.local",
            "[Demo Profile] Law student interested in women's legal rights awareness.", 22);
        User pooja = ensureDemoUser("Pooja Nair", "pooja.demo@safeconnect.local",
            "[Demo Profile] Sports coordinator encouraging confidence and teamwork.", 20);

        // Idempotent guard: if demo community entries already exist, do not duplicate
        if (!messageRepository.findByAuthorIdOrderByCreatedAtDesc(aanya.getId()).isEmpty()) {
            return;
        }

        LocalDateTime now = LocalDateTime.now();

        // --- 20 Varied Community Feed Posts (mix of categories, lengths, dates, identified/anonymous) ---
        CommunityMessage p1 = saveEntry(aanya, CommunityEntryType.POST, "Cyber Safety",
            "Sample Tip: Always verify scholarship & internship links",
            "Two girls in our hostel group received identical 'urgent scholarship verification' DMs asking for OTPs today. Never share OTPs or bank PINs, and report scam links through cybercrime.gov.in.",
            false, now.minusHours(2));

        CommunityMessage p2 = saveEntry(riya, CommunityEntryType.POST, "College Life",
            "First semester seminar nerves—how did you handle them?",
            "Presenting in front of 60 classmates felt scary at first, especially when I was the only girl in my lab team. Writing 3 short bullet cue cards and practicing twice with a friend really helped.",
            false, now.minusHours(5));

        CommunityMessage p3 = saveEntry(priya, CommunityEntryType.POST, "Women's Safety",
            "Evening shuttle schedule near the north campus gate",
            "Heads up for library readers: the campus evening shuttle now waits 10 extra minutes outside the north reading room after 8 PM. Traveling together makes evening walks much calmer.",
            false, now.minusHours(11));

        CommunityMessage p4 = saveEntry(neha, CommunityEntryType.POST, "Personal Experiences",
            null,
            "Asked an anonymous senior for advice last week when I felt overwhelmed adjusting to hostel life. Reading such gentle replies reminded me I am not alone here.",
            true, now.minusDays(1).minusHours(3));

        CommunityMessage p5 = saveEntry(ananya, CommunityEntryType.POST, "Women's Safety",
            "Why checking emergency speed-dials regularly matters",
            "Checked my emergency contacts today and realized two family numbers had changed last month. Keeping 112 and trusted contacts updated takes two minutes and brings peace of mind.",
            false, now.minusDays(1).minusHours(9));

        CommunityMessage p6 = saveEntry(kavya, CommunityEntryType.POST, "General Discussion",
            "Exam stress check-in for everyone this week",
            "Mid-semesters can feel intense. Drink water, take short screen breaks every 50 minutes, and be kind to yourself if a topic takes an extra day to click.",
            false, now.minusDays(2).minusHours(4));

        CommunityMessage p7 = saveEntry(simran, CommunityEntryType.POST, "Cyber Safety",
            "Quick weekend privacy checklist",
            "Turned on two-factor authentication on my college email and tightened Instagram story privacy today. Small digital hygiene habits prevent huge headaches later.",
            false, now.minusDays(2).minusHours(12));

        CommunityMessage p8 = saveEntry(isha, CommunityEntryType.POST, "Personal Experiences",
            "Finally spoke up in class today!",
            "For three months I stayed quiet during group projects out of fear of sounding wrong. Today I shared my idea cleanly and our whole team built on it. Feeling proud of taking a small step.",
            false, now.minusDays(3).minusHours(2));

        CommunityMessage p9 = saveEntry(meera, CommunityEntryType.POST, "Women's Safety",
            "Save screenshots before blocking suspicious accounts",
            "Friendly reminder from our legal awareness workshop: if someone sends harassing messages, always capture uncropped screenshots showing username/handle, timestamp, and profile URL before blocking them.",
            false, now.minusDays(3).minusHours(10));

        CommunityMessage p10 = saveEntry(pooja, CommunityEntryType.POST, "College Life",
            "Positive moment with hostel teammates",
            "Our seniors stayed back after evening practice just to make sure every first-year girl reached her hostel gate safely in the rain. Community care makes campus feel like home.",
            false, now.minusDays(4).minusHours(5));

        CommunityMessage p11 = saveEntry(aanya, CommunityEntryType.POST, "Cyber Safety",
            null,
            "Reminder not to reuse your college portal password across shopping or social media apps. A unique password manager entry takes seconds.",
            true, now.minusDays(5).minusHours(1));

        CommunityMessage p12 = saveEntry(riya, CommunityEntryType.POST, "General Discussion",
            "Looking for advice on handling unwanted late-night calls",
            "Someone outside my department keeps calling around midnight claiming it's about notes, even after I asked them to text during daytime only. How do you enforce firm boundaries cleanly without awkwardness?",
            true, now.minusDays(5).minusHours(8));

        CommunityMessage p13 = saveEntry(priya, CommunityEntryType.POST, "Personal Experiences",
            "Won first prize in our college hackathon!",
            "Six months ago I almost quit coding because of imposter syndrome. My friends kept encouraging me to practice step by step, and today our all-girls team placed first!",
            false, now.minusDays(6).minusHours(3));

        CommunityMessage p14 = saveEntry(neha, CommunityEntryType.POST, "College Life",
            "Managing hostel quiet hours respectfully",
            "Using headphones after 10 PM in shared dorm corridors helps roommates preparing for early morning exams rest peacefully.",
            false, now.minusDays(6).minusHours(14));

        CommunityMessage p15 = saveEntry(ananya, CommunityEntryType.POST, "Women's Safety",
            "Know where your college grievance & ICC contact is",
            "Saved our campus Internal Complaints Committee (ICC) and student counselor email in my notes folder today. Knowing where support exists is empowering.",
            false, now.minusDays(7).minusHours(6));

        CommunityMessage p16 = saveEntry(kavya, CommunityEntryType.POST, "Personal Experiences",
            null,
            "Setting boundaries with friends who tease relentlessly was tough at first, but calmly stating what bothers me genuinely improved our friendship.",
            false, now.minusDays(8).minusHours(4));

        CommunityMessage p17 = saveEntry(simran, CommunityEntryType.POST, "Cyber Safety",
            "Reviewing old tagged photos on social profiles",
            "Reviewed my photo-tagging settings so new tags wait for my approval before appearing publicly. Highly recommend enabling tag review!",
            false, now.minusDays(9).minusHours(7));

        CommunityMessage p18 = saveEntry(isha, CommunityEntryType.POST, "College Life",
            "Tips for balancing part-time classes and hostel chores",
            "Batching laundry on Sunday mornings frees up weekday evenings for revision and proper sleep.",
            false, now.minusDays(10).minusHours(2));

        CommunityMessage p19 = saveEntry(meera, CommunityEntryType.POST, "General Discussion",
            "Appreciation post for calm campus mentors",
            "Grateful for every senior who listens patiently when first-year students ask basic safety or academic questions.",
            false, now.minusDays(11).minusHours(5));

        CommunityMessage p20 = saveEntry(pooja, CommunityEntryType.POST, "Women's Safety",
            "Night travel reflection",
            "Always share live trip updates with a trusted friend and sit near the main entrance or fellow commuters on buses.",
            false, now.minusDays(12).minusHours(9));

        // --- Likes on Feed Posts (mix of 0 likes and multiple unique likes) ---
        addLikes(p1, List.of(riya, priya, neha, ananya, kavya, simran));
        addLikes(p2, List.of(aanya, isha, pooja));
        addLikes(p3, List.of(aanya, ananya, meera, pooja));
        addLikes(p4, List.of(kavya, isha));
        addLikes(p5, List.of(riya, priya, simran));
        addLikes(p6, List.of(aanya, neha, isha, pooja, meera));
        addLikes(p7, List.of(aanya, priya));
        addLikes(p8, List.of(riya, neha, kavya, isha, meera, pooja, aanya));
        addLikes(p9, List.of(aanya, riya, simran, ananya));
        addLikes(p10, List.of(aanya, isha, neha));
        addLikes(p12, List.of(kavya, meera));
        addLikes(p13, List.of(aanya, riya, neha, ananya, kavya, simran, isha));
        addLikes(p15, List.of(meera, riya));
        addLikes(p16, List.of(isha));
        addLikes(p17, List.of(priya, aanya));
        addLikes(p19, List.of(pooja, neha));
        // Note: p11, p14, p18, p20 intentionally have 0 likes for realistic testing

        // --- 30 Comments & Replies across Community Feed Posts ---
        CommunityComment c1 = saveComment(p1, riya, null, "Thank you for flagging this! Two people in my class got that exact phishing DM too.", false, now.minusHours(1).minusMinutes(40));
        saveComment(p1, aanya, c1, "Glad you warned your classmates! Always report fake links right away.", false, now.minusHours(1).minusMinutes(15));
        saveComment(p1, simran, null, "Never share OTPs even if the sender uses a college logo.", false, now.minusMinutes(50));

        CommunityComment c4 = saveComment(p2, isha, null, "Cue cards saved me during my first presentation too! Taking deep breaths before starting really works.", false, now.minusHours(4));
        saveComment(p2, pooja, c4, "Same here, practicing once in front of a roommate takes half the nervousness away.", false, now.minusHours(3).minusMinutes(30));
        saveComment(p2, kavya, null, "Remember everyone in the room is rooting for you to finish smoothly.", false, now.minusHours(3));

        saveComment(p3, ananya, null, "Confirmed this with the security guard yesterday—very helpful update.", false, now.minusHours(9));
        saveComment(p3, meera, null, "Sharing this with our evening study group!", false, now.minusHours(8));

        saveComment(p4, kavya, null, "So happy SakhiCircle helped you feel supported. You've got this!", false, now.minusDays(1).minusHours(2));
        saveComment(p4, riya, null, "Always feel welcome to ask anything here.", false, now.minusDays(1).minusHours(1));

        saveComment(p5, priya, null, "Updated mine just now—one number was definitely outdated!", false, now.minusDays(1).minusHours(7));
        saveComment(p5, aanya, null, "Super practical reminder.", false, now.minusDays(1).minusHours(6));

        CommunityComment c13 = saveComment(p6, isha, null, "Thank you, needed this gentle check-in today.", false, now.minusDays(2).minusHours(3));
        saveComment(p6, kavya, c13, "Wishing you calm focus for all your papers!", false, now.minusDays(2).minusHours(2));

        saveComment(p7, aanya, null, "2FA via authenticator app is much safer than SMS OTPs whenever available.", false, now.minusDays(2).minusHours(10));

        CommunityComment c16 = saveComment(p8, riya, null, "Huge milestone! Once you speak up once, the next time gets noticeably easier.", false, now.minusDays(2).minusHours(20));
        saveComment(p8, neha, null, "Proud of you! Every idea deserves to be heard.", false, now.minusDays(2).minusHours(18));
        saveComment(p8, pooja, c16, "Completely agree—small brave steps build real confidence.", false, now.minusDays(2).minusHours(16));

        saveComment(p9, aanya, null, "Uncropped screenshots showing the URL and date saved my friend's complaint report.", false, now.minusDays(3).minusHours(7));
        saveComment(p9, simran, null, "Also avoid deleting the chat before backing up screenshots.", false, now.minusDays(3).minusHours(6));

        saveComment(p10, isha, null, "Seniors like that set such a warm culture on campus.", false, now.minusDays(4).minusHours(3));

        CommunityComment c22 = saveComment(p12, meera, null, "Send one clear text: 'Please only message during daytime hours about coursework.' If it continues, mute/block and save screenshots.", true, now.minusDays(5).minusHours(6));
        saveComment(p12, kavya, c22, "Agreed—clear written boundaries remove any ambiguity, and you never owe late-night replies.", false, now.minusDays(5).minusHours(5));
        saveComment(p12, ananya, null, "Please also don't hesitate to loop in your hostel warden or faculty advisor if calls keep coming.", false, now.minusDays(5).minusHours(4));

        saveComment(p13, aanya, null, "Congratulations!! So inspiring to read!", false, now.minusDays(6).minusHours(2));
        saveComment(p13, riya, null, "Well deserved—happy your team kept pushing forward!", false, now.minusDays(6).minusHours(1));
        saveComment(p13, neha, null, "Celebrating this win with you!", false, now.minusDays(5).minusHours(23));

        saveComment(p15, riya, null, "Having official grievance contacts saved ahead of time avoids panic.", false, now.minusDays(7).minusHours(4));
        saveComment(p17, meera, null, "Tag approval should honestly be default for everyone.", false, now.minusDays(9).minusHours(4));
        saveComment(p19, isha, null, "Thank you to every mentor who takes time to guide juniors.", false, now.minusDays(11).minusHours(3));

        // --- 8 Ask Sakhi Questions + Sample Answers ---
        CommunityMessage q1 = saveEntry(neha, CommunityEntryType.QUESTION, "Cyber Safety",
            "How can I deal with unwanted messages online?",
            "Someone I don't know well keeps sending persistent DMs across two social apps even after I ignored them. What is the safest way to stop it?",
            true, now.minusHours(7));
        saveComment(q1, riya, null, "First take uncropped screenshots of the profile URL and messages, restrict/block the account on both apps, and turn off message requests from non-followers.", false, now.minusHours(6));
        saveComment(q1, meera, null, "If they create new accounts or make threats, report both on the platform and file a cyber complaint at cybercrime.gov.in using your saved screenshots.", false, now.minusHours(5));

        CommunityMessage q2 = saveEntry(simran, CommunityEntryType.QUESTION, "Cyber Safety",
            "What should I do if someone creates a fake profile using my photo?",
            "A friend noticed a fake account pretending to be me with photos from my old profile. Should I message the fake account first?",
            true, now.minusDays(1).minusHours(6));
        saveComment(q2, aanya, null, "Do not engage or argue with the impersonator directly. Copy the exact fake profile URL, take clear screenshots, and report it for impersonation immediately.", false, now.minusDays(1).minusHours(4));
        saveComment(q2, meera, null, "Also report under Women/Cyber Crime on cybercrime.gov.in and alert close friends so nobody falls for scam requests from that fake account.", false, now.minusDays(1).minusHours(3));

        CommunityMessage q3 = saveEntry(isha, CommunityEntryType.QUESTION, "College Life",
            "How can I improve my confidence in college?",
            "I moved to a new city for college and feel shy speaking up in seminars and club meetings. What practical habits helped others?",
            false, now.minusDays(2).minusHours(9));
        saveComment(q3, pooja, null, "Start with small low-pressure groups like a hobby club or lab partner discussions before aiming for big auditoriums.", false, now.minusDays(2).minusHours(7));
        saveComment(q3, kavya, null, "Prepare one question or point before every class—speaking even once per lecture quickly builds comfort.", false, now.minusDays(2).minusHours(5));

        CommunityMessage q4 = saveEntry(ananya, CommunityEntryType.QUESTION, "Personal Safety",
            "What precautions should I take while travelling alone?",
            "I will be taking an intercity bus home for the semester break in the evening. What practical precautions do you recommend?",
            false, now.minusDays(3).minusHours(8));
        saveComment(q4, priya, null, "Share your live location and bus number with family, choose seats closer to the driver or fellow women passengers, and keep 112 on speed dial.", false, now.minusDays(3).minusHours(6));
        saveComment(q4, aanya, null, "Keep a charged power bank handy and ask someone trusted to meet you at the arrival stop if it's late.", false, now.minusDays(3).minusHours(5));

        CommunityMessage q5 = saveEntry(riya, CommunityEntryType.QUESTION, "Cyber Safety",
            "How can I protect my social media privacy?",
            "What privacy settings should every student check right away on Instagram, WhatsApp, and Google accounts?",
            false, now.minusDays(4).minusHours(11));
        saveComment(q5, simran, null, "Switch social accounts to private, enable 2FA with an authenticator app, hide WhatsApp profile photo/status from unknown numbers, and check connected third-party apps.", false, now.minusDays(4).minusHours(9));
        saveComment(q5, priya, null, "Also disable location tags on campus photos before posting so your daily schedule isn't public.", false, now.minusDays(4).minusHours(7));

        CommunityMessage q6 = saveEntry(kavya, CommunityEntryType.QUESTION, "Mental Well-being",
            "How should I handle online bullying?",
            "A classmate has been leaving mocking comments under group posts, making me anxious to open my phone. How do I cope calmly?",
            true, now.minusDays(5).minusHours(12));
        saveComment(q6, riya, null, "Mute or restrict notifications immediately so you protect your peace first, save uncropped screenshots as proof, and talk to a trusted mentor or campus counselor.", false, now.minusDays(5).minusHours(10));
        saveComment(q6, aanya, null, "You don't have to respond publicly to bullies—documenting evidence and reporting to your student grievance cell is the safest path.", false, now.minusDays(5).minusHours(8));

        CommunityMessage q7 = saveEntry(meera, CommunityEntryType.QUESTION, "Personal Safety",
            "How can I preserve evidence of online harassment?",
            "If someone deletes threatening messages later, what should be captured right away so complaints hold up?",
            false, now.minusDays(6).minusHours(9));
        saveComment(q7, aanya, null, "Capture full-screen screenshots showing username/handle, timestamp, and full context, copy the exact https:// profile link, and write a dated timeline right away.", false, now.minusDays(6).minusHours(7));
        saveComment(q7, priya, null, "Export chat logs or email headers where possible and back everything up safely to an encrypted folder—SafeConnect's Get Help Evidence Guide walks through all 6 steps.", false, now.minusDays(6).minusHours(6));

        CommunityMessage q8 = saveEntry(pooja, CommunityEntryType.QUESTION, "Relationships and Boundaries",
            "How can I set healthy personal boundaries?",
            "I find it hard to say no when peers pressure me into sharing passwords, personal plans, or staying out later than I'm comfortable with.",
            true, now.minusDays(7).minusHours(10));
        saveComment(q8, kavya, null, "Keep statements short, calm, and clear without over-apologizing—e.g., 'I don't share passwords with anyone' or 'I prefer heading back before 8 PM.'", false, now.minusDays(7).minusHours(8));
        saveComment(q8, neha, null, "True friends respect your comfort without pressuring you or making you feel guilty.", true, now.minusDays(7).minusHours(7));

        // --- 6 Sakhi Stories ---
        CommunityMessage s1 = saveEntry(isha, CommunityEntryType.STORY, "My College Experience",
            "My First Day at College",
            "Walking into the hostel courtyard alone with two heavy bags felt overwhelming at first. By evening, two seniors noticed me looking lost near the notice board, invited me to dinner with their table, and walked me through campus shuttle routes and library timings. That small act of kindness taught me how welcoming college life becomes when we look out for each other.",
            false, now.minusDays(1).minusHours(7));
        addLikes(s1, List.of(aanya, riya, pooja, neha));

        CommunityMessage s2 = saveEntry(neha, CommunityEntryType.STORY, "Personal Growth",
            "Learning to Speak with Confidence",
            "Throughout school I stayed silent whenever discussions got loud. In my second semester, I joined a supportive study group where everyone practiced explaining one concept aloud each Friday without interruptions. Within weeks my voice stopped shaking during tutorials, and last month I hosted our department seminar cleanly.",
            true, now.minusDays(2).minusHours(15));
        addLikes(s2, List.of(kavya, isha, simran));

        CommunityMessage s3 = saveEntry(simran, CommunityEntryType.STORY, "Overcoming Challenges",
            "Overcoming My Fear",
            "After encountering an uncomfortable commute incident last year, I felt anxious boarding evening buses alone. With guidance from a counselor and practical safety planning—sharing live routes with my sister, choosing well-lit stops, and keeping helpline 112 accessible—I gradually rebuilt my calm independence and stopped letting fear shrink my routine.",
            true, now.minusDays(4).minusHours(14));
        addLikes(s3, List.of(ananya, meera, riya, aanya));

        CommunityMessage s4 = saveEntry(priya, CommunityEntryType.STORY, "Women's Safety Awareness",
            "A Lesson About Online Safety",
            "When an unknown account messaged me offering a paid campus ambassador role via an unverified link, something felt off because it demanded instant bank details. Instead of rushing, I saved screenshots, verified with our placement office, and blocked the sender. Pausing for five minutes and checking official sources protects us every time.",
            false, now.minusDays(6).minusHours(11));
        addLikes(s4, List.of(aanya, simran, meera));

        CommunityMessage s5 = saveEntry(kavya, CommunityEntryType.STORY, "Inspirational Stories",
            "Supporting a Friend",
            "When my roommate became unusually quiet and worried about rude anonymous messages, she thought she had done something wrong. Sitting with her, reassuring her it wasn't her fault, helping save screenshots carefully, and reaching out to our college counselor lifted a huge weight off her shoulders. Listening without judgment changes everything.",
            false, now.minusDays(8).minusHours(12));
        addLikes(s5, List.of(isha, pooja, neha, riya));

        CommunityMessage s6 = saveEntry(pooja, CommunityEntryType.STORY, "Personal Growth",
            "My Journey Towards Self-Confidence",
            "For a long time I compared my pace to everyone around me and doubted every choice. Focusing on consistent daily habits—organizing my study schedule, joining morning athletics, and surrounding myself with respectful peers—helped me trust my own voice and set clear personal boundaries.",
            false, now.minusDays(10).minusHours(9));
        addLikes(s6, List.of(aanya, priya, kavya));

        log.info("Seeded local SakhiCircle demo dataset: 10 demo users, 20 feed posts, 8 questions, 6 stories.");
    }

    private User ensureDemoUser(String fullName, String email, String bio, int daysAgo) {
        Optional<User> existing = userRepository.findByEmailIgnoreCase(email);
        if (existing.isPresent()) {
            return existing.get();
        }
        User u = new User();
        u.setFullName(fullName);
        u.setUsername(resolveDemoUsername(fullName));
        u.setEmail(email);
        u.setPasswordHash(passwordEncoder.encode(demoPassword));
        u.setRole(Role.USER);
        u.setBlocked(false);
        u.setProfileBio(bio);
        u.setCreatedAt(LocalDateTime.now().minusDays(daysAgo));
        return userRepository.save(u);
    }

    private String resolveDemoUsername(String fullName) {
        String base = fullName == null
            ? "sakhi_member"
            : fullName.trim().toLowerCase().replaceAll("[^a-z0-9]+", "_").replaceAll("^_+|_+$", "");
        if (base.length() < 3) {
            base = "sakhi_member";
        }
        if (base.length() > 24) {
            base = base.substring(0, 24).replaceAll("_+$", "");
        }
        if (!userRepository.existsByUsernameIgnoreCase(base)) {
            return base;
        }
        int suffix = 2;
        while (userRepository.existsByUsernameIgnoreCase(base + "_" + suffix)) {
            suffix++;
        }
        return base + "_" + suffix;
    }

    private CommunityMessage saveEntry(
        User author,
        CommunityEntryType type,
        String category,
        String title,
        String content,
        boolean anonymous,
        LocalDateTime createdAt
    ) {
        CommunityMessage msg = new CommunityMessage();
        msg.setAuthor(author);
        msg.setEntryType(type);
        msg.setCategory(category);
        msg.setTitle(title);
        msg.setContent(content);
        msg.setAnonymous(anonymous);
        msg.setReported(false);
        msg.setCreatedAt(createdAt);
        return messageRepository.save(msg);
    }

    private void addLikes(CommunityMessage msg, List<User> likers) {
        for (User liker : likers) {
            if (!likeRepository.existsByMessageIdAndUserId(msg.getId(), liker.getId())) {
                CommunityLike like = new CommunityLike();
                like.setMessage(msg);
                like.setUser(liker);
                likeRepository.save(like);
            }
        }
    }

    private CommunityComment saveComment(
        CommunityMessage msg,
        User author,
        CommunityComment parent,
        String content,
        boolean anonymous,
        LocalDateTime createdAt
    ) {
        CommunityComment c = new CommunityComment();
        c.setMessage(msg);
        c.setAuthor(author);
        c.setParentComment(parent);
        c.setContent(content);
        c.setAnonymous(anonymous);
        c.setReported(false);
        c.setCreatedAt(createdAt);
        return commentRepository.save(c);
    }
}
