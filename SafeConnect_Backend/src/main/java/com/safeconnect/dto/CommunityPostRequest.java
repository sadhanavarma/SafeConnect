package com.safeconnect.dto;

import com.safeconnect.entity.CommunityEntryType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class CommunityPostRequest {

    private CommunityEntryType entryType = CommunityEntryType.POST;

    @Size(max = 80)
    private String category;

    @Size(max = 160)
    private String title;

    @NotBlank(message = "Content is required.")
    @Size(max = 5000, message = "Content cannot exceed 5000 characters.")
    private String content;

    private boolean anonymous = false;

    public CommunityEntryType getEntryType() {
        return entryType;
    }

    public void setEntryType(CommunityEntryType entryType) {
        this.entryType = entryType != null ? entryType : CommunityEntryType.POST;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public boolean isAnonymous() {
        return anonymous;
    }

    public void setAnonymous(boolean anonymous) {
        this.anonymous = anonymous;
    }
}
