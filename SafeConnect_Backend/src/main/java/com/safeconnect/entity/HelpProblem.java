package com.safeconnect.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

@Entity
@Table(name = "help_problems")
public class HelpProblem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Size(max = 120)
    @Column(nullable = false, unique = true, length = 120)
    private String slug;

    @NotBlank
    @Size(max = 150)
    @Column(nullable = false, length = 150)
    private String title;

    @NotBlank
    @Size(max = 350)
    @Column(name = "short_summary", nullable = false, length = 350)
    private String shortSummary;

    @Size(max = 60)
    @Column(name = "icon_name", nullable = false, length = 60)
    private String iconName = "ShieldAlert";

    @Size(max = 80)
    @Column(name = "category_tag", nullable = false, length = 80)
    private String categoryTag = "Personal & Digital Safety";

    @Size(max = 40)
    @Column(name = "safety_domain", length = 40)
    private String safetyDomain = "Online Safety";

    @NotBlank
    @Column(name = "what_is_it", nullable = false, columnDefinition = "TEXT")
    private String whatIsIt;

    @NotBlank
    @Column(name = "signs_and_examples_json", nullable = false, columnDefinition = "LONGTEXT")
    private String signsAndExamplesJson;

    @Column(name = "real_life_examples_json", columnDefinition = "LONGTEXT")
    private String realLifeExamplesJson;

    @NotBlank
    @Column(name = "why_harmful", nullable = false, columnDefinition = "TEXT")
    private String whyHarmful;

    @NotBlank
    @Column(name = "steps_to_take_json", nullable = false, columnDefinition = "LONGTEXT")
    private String stepsToTakeJson;

    @NotBlank
    @Column(name = "where_to_seek_help_json", nullable = false, columnDefinition = "LONGTEXT")
    private String whereToSeekHelpJson;

    @Column(name = "display_order", nullable = false)
    private int displayOrder = 0;

    @Column(nullable = false, columnDefinition = "BOOLEAN NOT NULL DEFAULT TRUE")
    private boolean published = true;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getSlug() {
        return slug;
    }

    public void setSlug(String slug) {
        this.slug = slug;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getShortSummary() {
        return shortSummary;
    }

    public void setShortSummary(String shortSummary) {
        this.shortSummary = shortSummary;
    }

    public String getIconName() {
        return iconName;
    }

    public void setIconName(String iconName) {
        this.iconName = iconName;
    }

    public String getCategoryTag() {
        return categoryTag;
    }

    public void setCategoryTag(String categoryTag) {
        this.categoryTag = categoryTag;
    }

    public String getSafetyDomain() {
        return safetyDomain;
    }

    public void setSafetyDomain(String safetyDomain) {
        this.safetyDomain = safetyDomain;
    }

    public String getWhatIsIt() {
        return whatIsIt;
    }

    public void setWhatIsIt(String whatIsIt) {
        this.whatIsIt = whatIsIt;
    }

    public String getSignsAndExamplesJson() {
        return signsAndExamplesJson;
    }

    public void setSignsAndExamplesJson(String signsAndExamplesJson) {
        this.signsAndExamplesJson = signsAndExamplesJson;
    }

    public String getRealLifeExamplesJson() {
        return realLifeExamplesJson;
    }

    public void setRealLifeExamplesJson(String realLifeExamplesJson) {
        this.realLifeExamplesJson = realLifeExamplesJson;
    }

    public String getWhyHarmful() {
        return whyHarmful;
    }

    public void setWhyHarmful(String whyHarmful) {
        this.whyHarmful = whyHarmful;
    }

    public String getStepsToTakeJson() {
        return stepsToTakeJson;
    }

    public void setStepsToTakeJson(String stepsToTakeJson) {
        this.stepsToTakeJson = stepsToTakeJson;
    }

    public String getWhereToSeekHelpJson() {
        return whereToSeekHelpJson;
    }

    public void setWhereToSeekHelpJson(String whereToSeekHelpJson) {
        this.whereToSeekHelpJson = whereToSeekHelpJson;
    }

    public int getDisplayOrder() {
        return displayOrder;
    }

    public void setDisplayOrder(int displayOrder) {
        this.displayOrder = displayOrder;
    }

    public boolean isPublished() {
        return published;
    }

    public void setPublished(boolean published) {
        this.published = published;
    }
}
