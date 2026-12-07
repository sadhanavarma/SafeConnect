package com.safeconnect.config;

import com.safeconnect.entity.CommunityGuideline;
import com.safeconnect.repository.CommunityGuidelineRepository;
import java.util.List;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class CommunityGuidelinesDataSeeder implements CommandLineRunner {

    private final CommunityGuidelineRepository guidelineRepository;

    public CommunityGuidelinesDataSeeder(CommunityGuidelineRepository guidelineRepository) {
        this.guidelineRepository = guidelineRepository;
    }

    @Override
    public void run(String... args) {
        if (guidelineRepository.count() > 0) {
            return;
        }

        List<CommunityGuideline> defaults = List.of(
            guideline("Respect every member",
                "Listen with empathy and respond constructively. Everyone's safety journey and perspective deserve dignity.", 1),
            guideline("No bullying or harassment",
                "Zero tolerance for intimidation, mocking, shaming, dogpiling, or targeting any member.", 2),
            guideline("No abusive language",
                "Do not use slurs, profanity, threats, or degrading remarks anywhere in posts, questions, stories, or replies.", 3),
            guideline("Do not share anyone's private information",
                "Never post phone numbers, addresses, photos, social handles, or identifying details of yourself or others.", 4),
            guideline("Respect anonymous members",
                "Do not attempt to guess, reveal, or pressure the identity of anyone posting anonymously in Ask Sakhi or Stories.", 5)
        );
        guidelineRepository.saveAll(defaults);
    }

    private CommunityGuideline guideline(String title, String description, int order) {
        CommunityGuideline item = new CommunityGuideline();
        item.setTitle(title);
        item.setDescription(description);
        item.setDisplayOrder(order);
        item.setActive(true);
        return item;
    }
}
