package com.safeconnect.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.time.LocalDateTime;

@Entity
@Table(
    name = "safety_topics",
    uniqueConstraints = {
        @UniqueConstraint(name = "uk_safety_topics_slug", columnNames = "slug")
    }
)
public class SafetyTopic {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Size(max = 150)
    @Column(nullable = false, length = 150)
    private String title;

    @NotBlank
    @Size(max = 150)
    @Column(nullable = false, unique = true, length = 150)
    private String slug;

    @NotBlank
    @Size(max = 400)
    @Column(name = "short_description", nullable = false, length = 400)
    private String shortDescription;

    @NotBlank
    @Column(name = "introduction", nullable = false, columnDefinition = "TEXT")
    private String introduction;

    @Size(max = 80)
    @Column(nullable = false, length = 80)
    private String category = "General Safety";

    @Size(max = 80)
    @Column(name = "target_audience", nullable = false, length = 80)
    private String targetAudience = "All Ages";

    @Size(max = 60)
    @Column(name = "icon_name", nullable = false, length = 60)
    private String iconName = "Shield";

    @Column(name = "risk_types_json", columnDefinition = "LONGTEXT")
    private String riskTypesJson;

    @Column(name = "warning_signs_json", columnDefinition = "LONGTEXT")
    private String warningSignsJson;

    @Column(name = "real_life_examples_json", columnDefinition = "LONGTEXT")
    private String realLifeExamplesJson;

    @Column(name = "practical_steps_json", columnDefinition = "LONGTEXT")
    private String practicalStepsJson;

    @Column(name = "dos_json", columnDefinition = "LONGTEXT")
    private String dosJson;

    @Column(name = "donts_json", columnDefinition = "LONGTEXT")
    private String dontsJson;

    @Column(name = "evidence_preservation_json", columnDefinition = "LONGTEXT")
    private String evidencePreservationJson;

    @Column(name = "reporting_options_json", columnDefinition = "LONGTEXT")
    private String reportingOptionsJson;

    @Column(name = "relevant_resources_json", columnDefinition = "LONGTEXT")
    private String relevantResourcesJson;

    @Column(name = "published", nullable = false, columnDefinition = "BOOLEAN NOT NULL DEFAULT TRUE")
    private boolean published = true;

    @Column(name = "display_order", nullable = false)
    private int displayOrder = 0;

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

    public String getShortDescription() {
        return shortDescription;
    }

    public void setShortDescription(String shortDescription) {
        this.shortDescription = shortDescription;
    }

    public String getIntroduction() {
        return introduction;
    }

    public void setIntroduction(String introduction) {
        this.introduction = introduction;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getTargetAudience() {
        return targetAudience;
    }

    public void setTargetAudience(String targetAudience) {
        this.targetAudience = targetAudience;
    }

    public String getIconName() {
        return iconName;
    }

    public void setIconName(String iconName) {
        this.iconName = iconName;
    }

    public String getRiskTypesJson() {
        return riskTypesJson;
    }

    public void setRiskTypesJson(String riskTypesJson) {
        this.riskTypesJson = riskTypesJson;
    }

    public String getWarningSignsJson() {
        return warningSignsJson;
    }

    public void setWarningSignsJson(String warningSignsJson) {
        this.warningSignsJson = warningSignsJson;
    }

    public String getRealLifeExamplesJson() {
        return realLifeExamplesJson;
    }

    public void setRealLifeExamplesJson(String realLifeExamplesJson) {
        this.realLifeExamplesJson = realLifeExamplesJson;
    }

    public String getPracticalStepsJson() {
        return practicalStepsJson;
    }

    public void setPracticalStepsJson(String practicalStepsJson) {
        this.practicalStepsJson = practicalStepsJson;
    }

    public String getDosJson() {
        return dosJson;
    }

    public void setDosJson(String dosJson) {
        this.dosJson = dosJson;
    }

    public String getDontsJson() {
        return dontsJson;
    }

    public void setDontsJson(String dontsJson) {
        this.dontsJson = dontsJson;
    }

    public String getEvidencePreservationJson() {
        return evidencePreservationJson;
    }

    public void setEvidencePreservationJson(String evidencePreservationJson) {
        this.evidencePreservationJson = evidencePreservationJson;
    }

    public String getReportingOptionsJson() {
        return reportingOptionsJson;
    }

    public void setReportingOptionsJson(String reportingOptionsJson) {
        this.reportingOptionsJson = reportingOptionsJson;
    }

    public String getRelevantResourcesJson() {
        return relevantResourcesJson;
    }

    public void setRelevantResourcesJson(String relevantResourcesJson) {
        this.relevantResourcesJson = relevantResourcesJson;
    }

    public boolean isPublished() {
        return published;
    }

    public void setPublished(boolean published) {
        this.published = published;
    }

    public int getDisplayOrder() {
        return displayOrder;
    }

    public void setDisplayOrder(int displayOrder) {
        this.displayOrder = displayOrder;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
}
