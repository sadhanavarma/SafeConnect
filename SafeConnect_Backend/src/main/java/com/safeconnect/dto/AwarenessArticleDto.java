package com.safeconnect.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.time.LocalDateTime;
import java.util.List;

public class AwarenessArticleDto {

    private Long id;

    @NotBlank(message = "Article title is required.")
    @Size(max = 180)
    private String title;

    @NotBlank(message = "Slug is required.")
    @Size(max = 160)
    private String slug;

    @Size(max = 40)
    private String readTime = "4 min read";

    @NotBlank(message = "Summary is required.")
    private String summary;

    private String content;
    private List<ArticleSection> sections;
    private String keyTakeaway;
    private boolean published = true;
    private LocalDateTime updatedAt;

    public static class ArticleSection {
        private String heading;
        private String body;

        public ArticleSection() {}

        public ArticleSection(String heading, String body) {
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

    public String getReadTime() {
        return readTime;
    }

    public void setReadTime(String readTime) {
        this.readTime = readTime;
    }

    public String getSummary() {
        return summary;
    }

    public void setSummary(String summary) {
        this.summary = summary;
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public List<ArticleSection> getSections() {
        return sections;
    }

    public void setSections(List<ArticleSection> sections) {
        this.sections = sections;
    }

    public String getKeyTakeaway() {
        return keyTakeaway;
    }

    public void setKeyTakeaway(String keyTakeaway) {
        this.keyTakeaway = keyTakeaway;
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
