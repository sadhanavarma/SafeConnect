package com.safeconnect.dto;

import java.util.List;

public class HelpProblemDto {

    private Long id;
    private String slug;
    private String title;
    private String shortSummary;
    private String iconName;
    private String categoryTag;
    private String safetyDomain;
    private String whatIsIt;
    private List<String> signsAndExamples;
    private List<ExampleCase> realLifeExamples;
    private String whyHarmful;
    private List<String> stepsToTake;
    private List<HelpChannel> whereToSeekHelp;

    public static class ExampleCase {
        private String title;
        private String scenario;
        private String response;

        public ExampleCase() {}

        public ExampleCase(String title, String scenario, String response) {
            this.title = title;
            this.scenario = scenario;
            this.response = response;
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

        public String getResponse() {
            return response;
        }

        public void setResponse(String response) {
            this.response = response;
        }
    }

    public static class HelpChannel {
        private String label;
        private String detail;
        private String tel;
        private String url;
        private String to;

        public HelpChannel() {}

        public HelpChannel(String label, String detail, String tel, String url, String to) {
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

    public List<String> getSignsAndExamples() {
        return signsAndExamples;
    }

    public void setSignsAndExamples(List<String> signsAndExamples) {
        this.signsAndExamples = signsAndExamples;
    }

    public List<ExampleCase> getRealLifeExamples() {
        return realLifeExamples;
    }

    public void setRealLifeExamples(List<ExampleCase> realLifeExamples) {
        this.realLifeExamples = realLifeExamples;
    }

    public String getWhyHarmful() {
        return whyHarmful;
    }

    public void setWhyHarmful(String whyHarmful) {
        this.whyHarmful = whyHarmful;
    }

    public List<String> getStepsToTake() {
        return stepsToTake;
    }

    public void setStepsToTake(List<String> stepsToTake) {
        this.stepsToTake = stepsToTake;
    }

    public List<HelpChannel> getWhereToSeekHelp() {
        return whereToSeekHelp;
    }

    public void setWhereToSeekHelp(List<HelpChannel> whereToSeekHelp) {
        this.whereToSeekHelp = whereToSeekHelp;
    }
}
