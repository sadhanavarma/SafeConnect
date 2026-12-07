package com.safeconnect.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.time.LocalDateTime;
import java.util.List;

public class LearningModuleDto {

    private Long id;

    @NotBlank(message = "Module title is required.")
    @Size(max = 160)
    private String title;

    @NotBlank(message = "Slug is required.")
    @Size(max = 160)
    private String slug;

    @Size(max = 80)
    private String badge = "Interactive Module";

    @NotBlank(message = "Duration is required.")
    @Size(max = 60)
    private String duration = "5 min read + quiz";

    @NotBlank(message = "Short introduction is required.")
    private String shortIntro;

    private List<SectionItem> learningSections;
    private List<ScenarioItem> scenarios;
    private List<String> takeaways;
    private List<QuizQuestionItem> quiz;
    private boolean published = true;
    private LocalDateTime updatedAt;

    public static class SectionItem {
        private String heading;
        private String body;

        public SectionItem() {}

        public SectionItem(String heading, String body) {
            this.heading = heading;
            this.body = body;
        }

        public String getHeading() {
            return heading;
        }

        public void setHeading(String heading) {
            this.heading = heading;
        }

        public String getBody() {
            return body;
        }

        public void setBody(String body) {
            this.body = body;
        }
    }

    public static class ScenarioItem {
        private String situation;
        private String guidance;

        public ScenarioItem() {}

        public ScenarioItem(String situation, String guidance) {
            this.situation = situation;
            this.guidance = guidance;
        }

        public String getSituation() {
            return situation;
        }

        public void setSituation(String situation) {
            this.situation = situation;
        }

        public String getGuidance() {
            return guidance;
        }

        public void setGuidance(String guidance) {
            this.guidance = guidance;
        }
    }

    public static class QuizQuestionItem {
        private Long id;
        private String question;
        private List<String> options;
        private int correctIndex;
        private String explanation;

        public QuizQuestionItem() {}

        public QuizQuestionItem(
            Long id,
            String question,
            List<String> options,
            int correctIndex,
            String explanation
        ) {
            this.id = id;
            this.question = question;
            this.options = options;
            this.correctIndex = correctIndex;
            this.explanation = explanation;
        }

        public Long getId() {
            return id;
        }

        public void setId(Long id) {
            this.id = id;
        }

        public String getQuestion() {
            return question;
        }

        public void setQuestion(String question) {
            this.question = question;
        }

        public List<String> getOptions() {
            return options;
        }

        public void setOptions(List<String> options) {
            this.options = options;
        }

        public int getCorrectIndex() {
            return correctIndex;
        }

        public void setCorrectIndex(int correctIndex) {
            this.correctIndex = correctIndex;
        }

        public String getExplanation() {
            return explanation;
        }

        public void setExplanation(String explanation) {
            this.explanation = explanation;
        }
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getSlug() {
        return slug;
    }

    public void setSlug(String slug) {
        this.slug = slug;
    }

    public String getBadge() {
        return badge;
    }

    public void setBadge(String badge) {
        this.badge = badge;
    }

    public String getDuration() {
        return duration;
    }

    public void setDuration(String duration) {
        this.duration = duration;
    }

    public String getShortIntro() {
        return shortIntro;
    }

    public void setShortIntro(String shortIntro) {
        this.shortIntro = shortIntro;
    }

    public List<SectionItem> getLearningSections() {
        return learningSections;
    }

    public void setLearningSections(List<SectionItem> learningSections) {
        this.learningSections = learningSections;
    }

    public List<ScenarioItem> getScenarios() {
        return scenarios;
    }

    public void setScenarios(List<ScenarioItem> scenarios) {
        this.scenarios = scenarios;
    }

    public List<String> getTakeaways() {
        return takeaways;
    }

    public void setTakeaways(List<String> takeaways) {
        this.takeaways = takeaways;
    }

    public List<QuizQuestionItem> getQuiz() {
        return quiz;
    }

    public void setQuiz(List<QuizQuestionItem> quiz) {
        this.quiz = quiz;
    }

    public boolean isPublished() {
        return published;
    }

    public void setPublished(boolean published) {
        this.published = published;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}
