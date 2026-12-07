package com.safeconnect.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class CommunityCommentRequest {

    private Long parentCommentId;

    @NotBlank(message = "Comment or answer text is required.")
    @Size(max = 2000, message = "Comment cannot exceed 2000 characters.")
    private String content;

    private boolean anonymous = false;

    public Long getParentCommentId() {
        return parentCommentId;
    }

    public void setParentCommentId(Long parentCommentId) {
        this.parentCommentId = parentCommentId;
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
