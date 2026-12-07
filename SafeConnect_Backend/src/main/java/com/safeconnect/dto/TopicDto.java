package com.safeconnect.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.time.LocalDateTime;
import java.util.List;

public class TopicDto {

    private Long id;

    @NotBlank(message = "Topic title is required.")
    @Size(max = 150)
    private String title;

    @NotBlank(message = "Slug is required.")
    @Size(max = 150)
    private String slug;

    @NotBlank(message = "Short description is required.")
    @Size(max = 400)
    private String shortDescription;

    @NotBlank(message = "Detailed introduction is required.")
    private String introduction;

    @Size(max = 80)
    private String category = "General Safety";

    @Size(max = 80)
    private String targetAudience = "All Ages";

    @Size(max = 60)
    private String iconName = "Shield";

    private List<RiskItem> riskTypes;
    private List<String> warningSigns;
    private List<ExampleItem> realLifeExamples;
    private List<String> practicalSteps;
    private List<String> dos;
    private List<String> donts;
    private List<String> evidencePreservation;
    private List<String> reportingOptions;
    private List<ResourceItem> relevantResources;
    private boolean published = true;
    private int displayOrder = 0;
    private LocalDateTime updatedAt;

    public static class RiskItem {
        private String title;
        private String detail;

        public RiskItem() {}

        public RiskItem(String title, String detail) {
            this.title = title;
            this.detail = detail;
        }

        public String getTitle() {
            return title;
        }

        public void setTitle(String title) {
            this.title = title;
        }

        public String getDetail() {
            return detail;
        }

        public void setDetail(String detail) {
            this.detail = detail;
        }
    }

    public static class ExampleItem {
        private String title;
        private String scenario;
        private String action;

        public ExampleItem() {}

        public ExampleItem(String title, String scenario, String action) {
            this.title = title;
            this.scenario = scenario;
            this.action = action;
        }

        public String getTitle() {
            return title;
        }

        public void setTitle(String title) {
            this.title = title;
        }

        public String getScenario() {
            return scenario;
        }

        public void setScenario(String scenario) {
            this.scenario = scenario;
        }

        public String getAction() {
            return action;
        }

        public void setAction(String action) {
            this.action = action;
        }
    }

    public static class ResourceItem {
        private String label;
        private String detail;
        private String tel;
        private String url;
        private String to;

        public ResourceItem() {}

        public ResourceItem(String label, String detail, String tel, String url, String to) {
            this.label = label;
            this.detail = detail;
            this.tel = tel;
            this.url = url;
            this.to = to;
        }

        public String getLabel() {
            return label;
        }

        public void setLabel(String label) {
            this.label = label;
        }

        public String getDetail() {
            return detail;
        }

        public void setDetail(String detail) {
            this.detail = detail;
        }

        public String getTel() {
            return tel;
        }

        public void setTel(String tel) {
            this.tel = tel;
        }

        public String getUrl() {
            return url;
        }

        public void setUrl(String url) {
            this.url = url;
        }

        public String getTo() {
            return to;
        }

        public void setTo(String to) {
            this.to = to;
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

    public List<RiskItem> getRiskTypes() {
        return riskTypes;
    }

    public void setRiskTypes(List<RiskItem> riskTypes) {
        this.riskTypes = riskTypes;
    }

    public List<String> getWarningSigns() {
        return warningSigns;
    }

    public void setWarningSigns(List<String> warningSigns) {
        this.warningSigns = warningSigns;
    }

    public List<ExampleItem> getRealLifeExamples() {
        return realLifeExamples;
    }

    public void setRealLifeExamples(List<ExampleItem> realLifeExamples) {
        this.realLifeExamples = realLifeExamples;
    }

    public List<String> getPracticalSteps() {
        return practicalSteps;
    }

    public void setPracticalSteps(List<String> practicalSteps) {
        this.practicalSteps = practicalSteps;
    }

    public List<String> getDos() {
        return dos;
    }

    public void setDos(List<String> dos) {
        this.dos = dos;
    }

    public List<String> getDonts() {
        return donts;
    }

    public void setDonts(List<String> donts) {
        this.donts = donts;
    }

    public List<String> getEvidencePreservation() {
        return evidencePreservation;
    }

    public void setEvidencePreservation(List<String> evidencePreservation) {
        this.evidencePreservation = evidencePreservation;
    }

    public List<String> getReportingOptions() {
        return reportingOptions;
    }

    public void setReportingOptions(List<String> reportingOptions) {
        this.reportingOptions = reportingOptions;
    }

    public List<ResourceItem> getRelevantResources() {
        return relevantResources;
    }

    public void setRelevantResources(List<ResourceItem> relevantResources) {
        this.relevantResources = relevantResources;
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

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}
