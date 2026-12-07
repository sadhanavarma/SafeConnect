package com.safeconnect.entity;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OrderBy;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(
    name = "learning_modules",
    uniqueConstraints = {
        @UniqueConstraint(name = "uk_learning_modules_slug", columnNames = "slug")
    }
)
public class LearningModule {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Size(max = 160)
    @Column(nullable = false, length = 160)
    private String title;

    @NotBlank
    @Size(max = 160)
    @Column(nullable = false, unique = true, length = 160)
    private String slug;

    @Size(max = 80)
    @Column(nullable = false, length = 80)
    private String badge = "Interactive Module";

    @Size(max = 60)
    @Column(nullable = false, length = 60)
    private String duration = "5 min read + quiz";

    @NotBlank
    @Column(name = "short_intro", nullable = false, columnDefinition = "TEXT")
    private String shortIntro;

    @Column(name = "learning_sections_json", columnDefinition = "LONGTEXT")
    private String learningSectionsJson;

    @Column(name = "scenarios_json", columnDefinition = "LONGTEXT")
    private String scenariosJson;

    @Column(name = "takeaways_json", columnDefinition = "LONGTEXT")
    private String takeawaysJson;

    @Column(name = "published", nullable = false, columnDefinition = "BOOLEAN NOT NULL DEFAULT TRUE")
    private boolean published = true;

    @OneToMany(mappedBy = "module", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("displayOrder ASC, id ASC")
    private List<QuizQuestion> quizQuestions = new ArrayList<>();

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        LocalDateTime now = LocalDateTime.now();
        this.createdAt = now;
        this.updatedAt = now;
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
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

    public String getLearningSectionsJson() {
        return learningSectionsJson;
    }

    public void setLearningSectionsJson(String learningSectionsJson) {
        this.learningSectionsJson = learningSectionsJson;
    }

    public String getScenariosJson() {
        return scenariosJson;
    }

    public void setScenariosJson(String scenariosJson) {
        this.scenariosJson = scenariosJson;
    }

    public String getTakeawaysJson() {
        return takeawaysJson;
    }

    public void setTakeawaysJson(String takeawaysJson) {
        this.takeawaysJson = takeawaysJson;
    }

    public boolean isPublished() {
        return published;
    }

    public void setPublished(boolean published) {
        this.published = published;
    }

    public List<QuizQuestion> getQuizQuestions() {
        return quizQuestions;
    }

    public void setQuizQuestions(List<QuizQuestion> quizQuestions) {
        this.quizQuestions.clear();
        if (quizQuestions != null) {
            for (QuizQuestion q : quizQuestions) {
                q.setModule(this);
                this.quizQuestions.add(q);
            }
        }
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
}
