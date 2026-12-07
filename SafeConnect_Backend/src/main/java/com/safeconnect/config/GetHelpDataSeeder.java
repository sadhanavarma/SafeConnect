package com.safeconnect.config;

import com.safeconnect.dto.HelpProblemDto;
import com.safeconnect.entity.HelpProblem;
import com.safeconnect.entity.OfficialPortal;
import com.safeconnect.repository.HelpProblemRepository;
import com.safeconnect.repository.OfficialPortalRepository;
import com.safeconnect.service.JsonHelper;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

/**
 * Seeds and backfills verified official Indian government portals and structured problem guides
 * for the Get Help module without altering Safety Resources topics.
 */
@Component
public class GetHelpDataSeeder implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(GetHelpDataSeeder.class);

    private final OfficialPortalRepository portalRepository;
    private final HelpProblemRepository problemRepository;
    private final JsonHelper jsonHelper;

    public GetHelpDataSeeder(
        OfficialPortalRepository portalRepository,
        HelpProblemRepository problemRepository,
        JsonHelper jsonHelper
    ) {
        this.portalRepository = portalRepository;
        this.problemRepository = problemRepository;
        this.jsonHelper = jsonHelper;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        seedOrBackfillPortals();
        seedOrBackfillProblems();
    }

    private void seedOrBackfillPortals() {
        List<OfficialPortal> defaults = buildDefaultPortals();
        if (portalRepository.count() == 0) {
            portalRepository.saveAll(defaults);
            log.info("Seeded 7 verified official government portals.");
            return;
        }

        Map<String, OfficialPortal> byUrl = portalRepository.findAll()
            .stream()
            .collect(Collectors.toMap(OfficialPortal::getOfficialUrl, Function.identity(), (a, b) -> a));

        boolean updated = false;
        for (OfficialPortal template : defaults) {
            OfficialPortal existing = byUrl.get(template.getOfficialUrl());
            if (existing != null && (existing.getWhenToUse() == null || existing.getWhenToUse().isBlank())) {
                existing.setWhenToUse(template.getWhenToUse());
                portalRepository.save(existing);
                updated = true;
            }
        }
        if (updated) {
            log.info("Backfilled whenToUse guidance on official government portals.");
        }
    }

    private void seedOrBackfillProblems() {
        List<HelpProblem> defaults = buildDefaultProblems();
        if (problemRepository.count() == 0) {
            problemRepository.saveAll(defaults);
            log.info("Seeded 8 Learn About Your Problem guides.");
            return;
        }

        Map<String, HelpProblem> bySlug = problemRepository.findAll()
            .stream()
            .collect(Collectors.toMap(HelpProblem::getSlug, Function.identity(), (a, b) -> a));

        boolean updated = false;
        for (HelpProblem template : defaults) {
            HelpProblem existing = bySlug.get(template.getSlug());
            if (existing != null) {
                if (existing.getSafetyDomain() == null || existing.getSafetyDomain().isBlank()) {
                    existing.setSafetyDomain(template.getSafetyDomain());
                    updated = true;
                }
                if (existing.getRealLifeExamplesJson() == null || existing.getRealLifeExamplesJson().isBlank()) {
                    existing.setRealLifeExamplesJson(template.getRealLifeExamplesJson());
                    updated = true;
                }
                if (updated) {
                    problemRepository.save(existing);
                }
            }
        }
        if (updated) {
            log.info("Backfilled safety domains and real-life examples on Get Help problem guides.");
        }
    }

    private List<OfficialPortal> buildDefaultPortals() {
        return List.of(
            portal(
                1,
                "National Cyber Crime Reporting Portal",
                "https://cybercrime.gov.in",
                "Ministry of Home Affairs (I4C)",
                "Cybercrime & Online Harassment",
                "Cyberbullying|Cyber Harassment|Image Misuse|Online Blackmail|Financial Fraud|Cyberstalking",
                "Official Indian Government portal to report cybercrimes online—including dedicated reporting channels for offences targeting women and children, non-consensual image sharing, online harassment, and financial scams.",
                "Use immediately when you face online blackmail, fake impersonation profiles, non-consensual photo/video sharing, cyberstalking, or UPI/bank fraud (also dial 1930 for financial scams)."
            ),
            portal(
                2,
                "Emergency Response Support System (ERSS – 112)",
                "https://112.gov.in",
                "Ministry of Home Affairs",
                "Police & Immediate Emergency",
                "Immediate Danger|Physical Threats|Domestic Violence|Stalking|Child Safety",
                "Unified pan-India emergency response portal and 112 service connecting citizens rapidly with Police, Fire, and Medical/Ambulance assistance in urgent danger.",
                "Use in any urgent physical safety threat, ongoing stalking, domestic assault, or medical emergency requiring rapid police or ambulance dispatch."
            ),
            portal(
                3,
                "National Commission for Women (NCW)",
                "https://ncw.gov.in",
                "National Commission for Women",
                "Women's Safety & Grievance Redressal",
                "Domestic Violence|Sexual Harassment|Online Harassment|Image Misuse|Stalking",
                "Official statutory commission portal offering online complaint registration (CPRMS) and access to the 24x7 NCW helpline (7827170170) for women facing abuse or harassment.",
                "Use when a woman experiences domestic violence, persistent online/offline harassment, workplace discrimination, or needs statutory intervention."
            ),
            portal(
                4,
                "SHe-Box (Sexual Harassment Electronic Box)",
                "https://shebox.wcd.gov.in",
                "Ministry of Women & Child Development",
                "Workplace Sexual Harassment",
                "Sexual Harassment|Workplace Harassment|POSH Complaints",
                "Official single-window government portal enabling employees across public and private workplaces to register and track workplace sexual harassment complaints under the POSH Act.",
                "Use when facing unwelcome sexual conduct, remarks, or coercion at a workplace, internship, or government/private organization covered by POSH."
            ),
            portal(
                5,
                "National Commission for Protection of Child Rights (NCPCR)",
                "https://ncpcr.gov.in",
                "Ministry of Women & Child Development",
                "Child Protection & Legal Aid",
                "Child Sexual Abuse|Online Child Exploitation|School Safety|Cyberbullying",
                "Statutory child rights watchdog supporting protection under the POCSO Act and child welfare laws alongside India's 24x7 Childline 1098 helpline.",
                "Use to escalate child rights violations, school safety failures, or POCSO-related abuse concerns alongside calling 1098."
            ),
            portal(
                6,
                "National Legal Services Authority (NALSA)",
                "https://nalsa.gov.in",
                "Ministry of Law & Justice",
                "Child Protection & Legal Aid",
                "Legal Aid|Domestic Violence|Sexual Harassment|Cybercrime Victims",
                "Official Indian Government authority providing free legal representation and advice (Helpline 15100) to women, children, and eligible citizens seeking formal redress.",
                "Use when you need free legal advice, assistance drafting court applications, or representation through a State/District Legal Services Authority."
            ),
            portal(
                7,
                "Sanchar Saathi (Chakshu & CEIR)",
                "https://sancharsaathi.gov.in",
                "Department of Telecommunications",
                "Cybercrime & Online Harassment",
                "Phone Scam|Impersonation Calls|Lost or Stolen Mobile|Phishing",
                "Official Department of Telecommunications portal to report suspected fraudulent calls/SMS/WhatsApp messages via Chakshu and block lost or stolen mobile handsets via CEIR.",
                "Use when you receive impersonation/fraud calls or SMS (Chakshu) or need to block a lost/stolen smartphone or check unknown SIM cards issued on your ID."
            )
        );
    }

    private List<HelpProblem> buildDefaultProblems() {
        return List.of(
            problem(
                1,
                "cyberbullying",
                "Cyberbullying",
                "Understand repeated online mocking, rumours, exclusion, and abusive messages—and how to respond calmly.",
                "MessageSquareWarning",
                "Digital Safety",
                "Online Safety",
                "Cyberbullying is repeated, intentional harassment, humiliation, or intimidation carried out through social media, messaging apps, gaming chats, or campus/class groups.",
                List.of(
                    "Repeated insulting comments, cruel memes, or mocking edits targeting a person in WhatsApp/Telegram/Instagram groups.",
                    "Spreading false rumours or leaking private chat screenshots to embarrass someone publicly.",
                    "Coordinated blocking, impersonation profiles, or threats meant to isolate a student from classmates."
                ),
                List.of(
                    new HelpProblemDto.ExampleCase(
                        "Class Group Meme Harassment",
                        "Peers circulate edited embarrassing photos and mocking captions about a student inside an unofficial college group chat.",
                        "The student saves uncropped screenshots showing sender numbers and timestamps, leaves the group, alerts the college counselor/anti-ragging cell, and requests moderation."
                    ),
                    new HelpProblemDto.ExampleCase(
                        "Coordinated Social Media Pile-On",
                        "Multiple anonymous accounts spam hateful comments across a user's posts after a disagreement.",
                        "They restrict comments, save evidence of the accounts and profile URLs, report coordinated abuse on the platform, and seek support from trusted family or friends."
                    )
                ),
                "Because online content spreads quickly and follows victims home on their phones, cyberbullying can cause severe stress, sleep loss, fear of attending school or college, and emotional exhaustion.",
                List.of(
                    "Do not argue or retaliate inside public comment threads—step away from the screen calmly.",
                    "Capture uncropped screenshots showing usernames, sender phone numbers/handles, dates, and URLs before blocking.",
                    "Mute, restrict, and block abusive accounts after saving proof.",
                    "Share what is happening with a trusted parent, teacher, college counselor, or friend so you are not alone."
                ),
                List.of(
                    refTo("Prepare a Complaint Draft", "Document dates, accounts, and evidence privately", "/complaint-draft"),
                    refTel("Childline India (1098)", "24x7 support for school students & minors", "1098"),
                    refUrl("National Cyber Crime Portal", "Report severe online harassment officially", "https://cybercrime.gov.in")
                )
            ),
            problem(
                2,
                "cyber-harassment",
                "Cyber Harassment",
                "Recognize persistent unwanted messages, threats, doxxing, and impersonation online.",
                "Laptop",
                "Digital Safety",
                "Online Safety",
                "Cyber harassment involves persistent unwanted digital contact, threatening or sexually explicit messages, leaking private personal data (doxxing), or impersonating someone to cause distress or harm.",
                List.of(
                    "Strangers or known individuals repeatedly creating new accounts after being blocked to send threatening DMs.",
                    "Posting your private phone number, home address, or college details online without permission.",
                    "Clone profiles using your photos and name to send inappropriate messages to your contacts."
                ),
                List.of(
                    new HelpProblemDto.ExampleCase(
                        "Fake Impersonation Account",
                        "A stranger creates a clone Instagram profile with your name and photos to send inappropriate DMs to classmates.",
                        "Save the exact https:// profile URL, capture uncropped screenshots, alert friends not to engage, and report both to Instagram and cybercrime.gov.in."
                    ),
                    new HelpProblemDto.ExampleCase(
                        "Doxxing Threat in Group Chat",
                        "Someone threatens to publish a user's home address and phone number after being turned down.",
                        "Do not delete the messages—screenshot the sender's account details, enable 2FA across accounts, and file a formal report on cybercrime.gov.in."
                    )
                ),
                "Unchecked cyber harassment disrupts personal privacy, damages reputation through fake accounts, and can escalate into physical intimidation or blackmail if boundaries and reporting are delayed.",
                List.of(
                    "Lock down privacy settings on social media and turn on Two-Factor Authentication (2FA) via an authenticator app.",
                    "Save uncropped screenshots along with the exact profile URLs (https://...) because display names change.",
                    "Submit in-app impersonation/harassment reports and file a formal complaint on https://cybercrime.gov.in.",
                    "Review active login sessions across email and social apps and remove unfamiliar devices."
                ),
                List.of(
                    refUrl("National Cyber Crime Portal", "Official MHA online reporting: cybercrime.gov.in", "https://cybercrime.gov.in"),
                    refTel("NCW Women Helpline (7827170170)", "24x7 support for women facing online harassment", "7827170170"),
                    refTo("Evidence Preservation Guide", "Check step-by-step digital evidence rules", "/get-help/evidence-guide")
                )
            ),
            problem(
                3,
                "image-misuse",
                "Image Misuse",
                "Take immediate steps if private or edited/morphed photos or videos are shared without consent.",
                "ImageOff",
                "Privacy & Dignity",
                "Online Safety",
                "Image misuse occurs when someone captures, edits (morphs/deepfakes), shares, or threatens to share your private or personal photos or videos without your explicit consent.",
                List.of(
                    "Private photos shared from an old device, chat, or hacked cloud account without consent.",
                    "Morphed or AI-edited photos/videos circulated on fake pages or forwarded in group chats.",
                    "Demands for money or silence under threat of posting personal images publicly."
                ),
                List.of(
                    new HelpProblemDto.ExampleCase(
                        "Morphed Profile Pictures Circulated",
                        "A user discovers edited photos created from public college pictures posted by an anonymous handle.",
                        "They save the offending post URLs and account handle immediately, submit non-consensual media takedown requests, and report on cybercrime.gov.in."
                    ),
                    new HelpProblemDto.ExampleCase(
                        "Post-Breakup Private Photo Threat",
                        "An ex-acquaintance threatens to forward private images to family members unless communication continues.",
                        "They cease negotiating, preserve threatening chat screenshots with dates, and reach out to cybercrime.gov.in or Women Helpline 181."
                    )
                ),
                "Non-consensual image sharing is a serious violation of privacy and Indian law. It causes acute anxiety and stigma, though the fault lies strictly with the person creating or sharing the media.",
                List.of(
                    "Do NOT pay money or send additional media if someone threatens to share images.",
                    "Capture uncropped screenshots showing the profile URL, post link, date, and sender details right away.",
                    "Report the content immediately on the platform for non-consensual intimate/private media removal.",
                    "File an urgent complaint under the Women & Children or Cyber Crime section on https://cybercrime.gov.in."
                ),
                List.of(
                    refUrl("National Cyber Crime Portal", "Report non-consensual media sharing immediately", "https://cybercrime.gov.in"),
                    refTel("Women Helpline (181)", "24x7 emergency guidance & referral", "181"),
                    refTo("Draft a Structured Complaint", "Prepare timeline & URLs before reporting", "/complaint-draft")
                )
            ),
            problem(
                4,
                "online-blackmail",
                "Online Blackmail",
                "Stop extortion and sextortion scams safely without paying money or panicking.",
                "ShieldAlert",
                "Cyber Extortion",
                "Online Safety",
                "Online blackmail (including sextortion or financial extortion) happens when someone threatens to leak private information, screenshots, or edited media unless you pay money, share OTPs, or comply with demands.",
                List.of(
                    "A sudden message after a video call showing edited screenshots paired with UPI payment demands.",
                    "Threats to message your college, family, or followers within 15 minutes unless money is sent.",
                    "Coercive pressure forcing secrecy and urgent transfers."
                ),
                List.of(
                    new HelpProblemDto.ExampleCase(
                        "Video Call Sextortion Scam",
                        "An unknown account initiates a brief video call and immediately sends an edited clip demanding ₹10,000 via UPI.",
                        "The target refuses to pay, screenshots the chat, UPI ID, and caller number, blocks contact after saving proof, and files a report at cybercrime.gov.in / 1930."
                    ),
                    new HelpProblemDto.ExampleCase(
                        "Fake Loan / App Extortion",
                        "An unverified loan app threatens to message a user's contact list unless inflated fees are paid.",
                        "They save app package details, payment IDs, and threatening texts, stop paying, and report on cybercrime.gov.in & Sanchar Saathi Chakshu."
                    )
                ),
                "Scammers rely on panic and urgency. Paying once almost never ends blackmail—instead, it marks the victim as reachable for repeated demands and worsens financial and emotional harm.",
                List.of(
                    "Stop all replies and NEVER send money, gift cards, or more images.",
                    "Save full screenshots of threats, caller IDs, profile links, and any UPI ID / QR code / transaction UTR.",
                    "Tighten account privacy (hide friend lists, turn off messages from strangers) after saving proof.",
                    "If money was already sent, dial 1930 immediately and report on https://cybercrime.gov.in."
                ),
                List.of(
                    refTel("Cyber Crime Helpline (1930)", "Immediate action if money was transferred", "1930"),
                    refUrl("National Cyber Crime Portal", "File a formal extortion report online", "https://cybercrime.gov.in"),
                    refTel("Tele-MANAS (14416)", "24x7 free confidential emotional support", "14416")
                )
            ),
            problem(
                5,
                "sexual-harassment",
                "Sexual Harassment",
                "Recognize unwelcome physical, verbal, or digital sexual conduct and know POSH & legal channels.",
                "Scale",
                "Rights & Safety",
                "Personal Safety",
                "Sexual harassment includes any unwelcome physical contact, sexually coloured remarks, showing explicit content, demanding sexual favours, or persistent unwelcome sexual messages—in public spaces, campuses, or workplaces.",
                List.of(
                    "Repeated unwelcome remarks about appearance, inappropriate jokes, or unsolicited late-night personal messages from a colleague, senior, or peer.",
                    "Unwanted touching in crowded transit, offices, or classrooms framed as \"accidental\".",
                    "Quid pro quo pressure linking grades, internships, appraisals, or promotions to personal favours."
                ),
                List.of(
                    new HelpProblemDto.ExampleCase(
                        "Late-Night Work Chat Messages",
                        "A senior colleague repeatedly sends personal compliments and pressures an intern to meet privately after hours.",
                        "The intern keeps all communication strictly on official email, saves timestamped screenshots, and submits a written complaint to the Internal Complaints Committee (ICC) or SHe-Box."
                    ),
                    new HelpProblemDto.ExampleCase(
                        "Harassment in Public Transit",
                        "Someone repeatedly crowds a commuter inappropriately despite clear available space.",
                        "They speak loudly ('Please step back'), move immediately toward transit staff or women's coach, and alert station security or dial 112."
                    )
                ),
                "Sexual harassment undermines bodily dignity, safety at school/work, and career or academic opportunities. Under Indian law (including the POSH Act at workplaces and criminal law), victims have clear rights to safe redress.",
                List.of(
                    "Move to a safe space or seek a trusted companion immediately if an incident is happening right now.",
                    "Say NO clearly when safe to do so, and keep interactions strictly on verifiable written channels if workplace-related.",
                    "Maintain a dated incident log plus screenshots, emails, or witness names.",
                    "Report in writing to your Workplace Internal Complaints Committee (ICC), SHe-Box (for workplaces), campus Grievance Cell, or police (112 / Zero FIR)."
                ),
                List.of(
                    refUrl("SHe-Box Official Portal", "MoWCD workplace sexual harassment portal", "https://shebox.wcd.gov.in"),
                    refUrl("National Commission for Women", "File grievances or seek guidance: ncw.gov.in", "https://ncw.gov.in"),
                    refTel("Women Helpline (181)", "24x7 support and police/counseling referral", "181")
                )
            ),
            problem(
                6,
                "domestic-violence",
                "Domestic Violence",
                "Identify physical, emotional, verbal, and economic abuse at home and reach safe support.",
                "Home",
                "Home & Family Safety",
                "Personal Safety",
                "Domestic violence covers any pattern of physical harm, intimidation, verbal humiliation, threats, stalking, isolation from family/friends, or control over money and documents by an intimate partner or family member.",
                List.of(
                    "Physical pushing, hitting, locking someone inside/outside rooms, or damaging belongings.",
                    "Constant verbal threats, monitoring phone messages/locations, or cutting off contact with parents and friends.",
                    "Withholding access to personal ID cards, bank accounts, or basic household support."
                ),
                List.of(
                    new HelpProblemDto.ExampleCase(
                        "Controlling Isolation & Financial Abuse",
                        "A spouse takes away a partner's phone, refuses access to bank accounts, and threatens harm if they visit family.",
                        "When safe, they reach a trusted neighbour or relative, contact Women Helpline 181 for One Stop Centre / shelter referral, and seek free legal aid via NALSA (15100)."
                    ),
                    new HelpProblemDto.ExampleCase(
                        "Acute Physical Threat at Home",
                        "An argument escalates into physical violence and locked doors.",
                        "Prioritize moving to a safe room or exit immediately and dial 112 for police intervention and medical documentation."
                    )
                ),
                "Ongoing abuse inside the home threatens physical safety, mental health, and children's well-being. Every citizen is entitled to safe shelter, protection orders, and legal assistance under Indian law.",
                List.of(
                    "If in immediate physical danger, prioritize reaching a safe neighbour's home or public space and dial 112.",
                    "Keep a small emergency kit ready if safe (copies of ID, essential medicines, phone charger, emergency cash, trusted contacts).",
                    "Save medical records, injury photos with dates, and threatening call logs/messages in a secure backup.",
                    "Contact Women Helpline 181, NCW (7827170170), NALSA free legal aid (15100), or verified local NGOs."
                ),
                List.of(
                    refTel("Emergency Dispatch (112)", "Immediate police & medical help in danger", "112"),
                    refTel("Women Helpline (181)", "24x7 shelter, counseling & One Stop Centre referral", "181"),
                    refTo("Find Verified NGO Support", "Browse published organizations in Support Directory", "/support")
                )
            ),
            problem(
                7,
                "stalking",
                "Stalking",
                "Recognize physical following and digital tracking—and build a documented safety plan.",
                "Eye",
                "Personal & Digital Safety",
                "Personal Safety",
                "Stalking is repeated, unwanted watching, following, contacting, or monitoring someone—in person outside home/college/work or online through constant tracking and fake accounts—causing fear or distress.",
                List.of(
                    "Seeing the same person repeatedly waiting outside your bus stop, coaching class, hostel, or office.",
                    "Receiving constant messages across platforms, missed calls from unknown numbers, or comments referencing your live movements.",
                    "Someone turning up unexpectedly at places you only mentioned privately or posted on social stories."
                ),
                List.of(
                    new HelpProblemDto.ExampleCase(
                        "Repeated Following After Tuition/Work",
                        "A commuter notices the same vehicle and person following them home on three separate evenings.",
                        "They step inside a bright shop or metro security post, call family, note the vehicle plate number and timestamps, and alert 112 / local police."
                    ),
                    new HelpProblemDto.ExampleCase(
                        "Persistent Multi-Platform Tracking",
                        "After blocking one number, a rejected acquaintance messages via five new emails and tags public college events.",
                        "They avoid engaging, keep a dated timeline with screenshots of every handle/email, and prepare a Complaint Draft for police & cybercrime reporting."
                    )
                ),
                "Stalking violates freedom of movement and safety, creates constant hyper-vigilance, and is a recognized criminal offence in India both offline and online.",
                List.of(
                    "Turn off public location tags and delay posting social stories until after leaving any venue.",
                    "Vary daily commute timings slightly if safe, inform campus/office security, and travel with companions when possible.",
                    "Do not engage in repeated debates—keep a clear written log of dates, times, locations, vehicle plates, and screenshots.",
                    "Dial 112 in immediate danger or file a formal police / cyber complaint."
                ),
                List.of(
                    refTel("ERSS Emergency (112)", "Immediate police dispatch if being followed now", "112"),
                    refTo("Draft Your Incident Timeline", "Generate a structured timeline PDF", "/complaint-draft"),
                    refUrl("National Cyber Crime Portal", "Report online cyberstalking officially", "https://cybercrime.gov.in")
                )
            ),
            problem(
                8,
                "child-sexual-abuse",
                "Child Sexual Abuse",
                "Understand warning signs, how to protect minors immediately, and mandatory safe reporting channels.",
                "HeartHandshake",
                "Child Protection (POCSO)",
                "Personal Safety",
                "Child sexual abuse is any involvement of a person under 18 in sexual touching, inappropriate exposure, online grooming, or sexual exploitation—which is never the child's fault and is strictly punishable under the POCSO Act.",
                List.of(
                    "An adult or older peer asking a child to keep physical touch, games, or online chats \"a secret\" from parents.",
                    "Unexplained fear of a specific person, sudden withdrawal, nightmares, or avoiding school/tuition.",
                    "Anyone pressuring a minor online to turn on webcams, send private images, or meet alone."
                ),
                List.of(
                    new HelpProblemDto.ExampleCase(
                        "Unsafe Secretive Touch Reported by Student",
                        "A school student tells a parent or teacher that a tutor asked them to keep a physical touch 'our special secret'.",
                        "The adult believes the child calmly, reassures them it is not their fault, removes access immediately, and contacts Childline 1098 and police under POCSO."
                    ),
                    new HelpProblemDto.ExampleCase(
                        "Online Grooming on Gaming/Chat App",
                        "An adult stranger offers game credits while asking a teenager to switch on webcam privately.",
                        "A parent secures the device untouched as evidence, blocks further contact after capturing account IDs, and reports via Childline 1098 & cybercrime.gov.in."
                    )
                ),
                "Child sexual abuse causes deep trauma and violates fundamental safety rights. Early calm intervention by trusted adults protects the child immediately and ensures specialized medical, psychological, and legal care.",
                List.of(
                    "Listen calmly without blaming, scolding, or questioning the child harshly—reassure them: \"I believe you, and you are safe.\"",
                    "Keep the child physically away from the suspected person immediately.",
                    "Do NOT confront the perpetrator before securing safety or preserving digital messages/devices untouched if online.",
                    "Call Childline 1098 (24x7 toll-free) or dial 112 immediately for child protection and POCSO support."
                ),
                List.of(
                    refTel("Childline India (1098)", "24x7 dedicated child protection helpline", "1098"),
                    refTel("ERSS Emergency (112)", "Immediate police & emergency dispatch", "112"),
                    refUrl("NCPCR Portal", "National Commission for Protection of Child Rights", "https://ncpcr.gov.in")
                )
            )
        );
    }

    private OfficialPortal portal(
        int order,
        String name,
        String officialUrl,
        String authority,
        String category,
        String problemCategories,
        String description,
        String whenToUse
    ) {
        OfficialPortal entity = new OfficialPortal();
        entity.setDisplayOrder(order);
        entity.setName(name);
        entity.setOfficialUrl(officialUrl);
        entity.setAuthority(authority);
        entity.setCategory(category);
        entity.setProblemCategories(problemCategories);
        entity.setDescription(description);
        entity.setWhenToUse(whenToUse);
        entity.setPublished(true);
        return entity;
    }

    private HelpProblem problem(
        int order,
        String slug,
        String title,
        String shortSummary,
        String iconName,
        String categoryTag,
        String safetyDomain,
        String whatIsIt,
        List<String> signsAndExamples,
        List<HelpProblemDto.ExampleCase> realLifeExamples,
        String whyHarmful,
        List<String> stepsToTake,
        List<HelpProblemDto.HelpChannel> whereToSeekHelp
    ) {
        HelpProblem entity = new HelpProblem();
        entity.setDisplayOrder(order);
        entity.setSlug(slug);
        entity.setTitle(title);
        entity.setShortSummary(shortSummary);
        entity.setIconName(iconName);
        entity.setCategoryTag(categoryTag);
        entity.setSafetyDomain(safetyDomain);
        entity.setWhatIsIt(whatIsIt);
        entity.setSignsAndExamplesJson(jsonHelper.toJson(signsAndExamples));
        entity.setRealLifeExamplesJson(jsonHelper.toJson(realLifeExamples));
        entity.setWhyHarmful(whyHarmful);
        entity.setStepsToTakeJson(jsonHelper.toJson(stepsToTake));
        entity.setWhereToSeekHelpJson(jsonHelper.toJson(whereToSeekHelp));
        entity.setPublished(true);
        return entity;
    }

    private HelpProblemDto.HelpChannel refTel(String label, String detail, String tel) {
        return new HelpProblemDto.HelpChannel(label, detail, tel, null, null);
    }

    private HelpProblemDto.HelpChannel refUrl(String label, String detail, String url) {
        return new HelpProblemDto.HelpChannel(label, detail, null, url, null);
    }

    private HelpProblemDto.HelpChannel refTo(String label, String detail, String to) {
        return new HelpProblemDto.HelpChannel(label, detail, null, null, to);
    }
}
