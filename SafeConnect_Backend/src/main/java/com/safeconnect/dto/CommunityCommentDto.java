package com.safeconnect.dto;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

public class CommunityCommentDto {

    private Long id;
    private Long messageId;
    private Long parentCommentId;
    private Long authorId;
    private String authorName;
    private String authorEmail;
    private boolean authorBlocked;
    private boolean anonymous;
    private boolean mine;
    private String content;
    private boolean reported;
    private String reportReason;
    private LocalDateTime createdAt;
    private List<CommunityCommentDto> replies = new ArrayList<>();

    public CommunityCommentDto() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getMessageId() {
        return messageId;
    }

    public void setMessageId(Long messageId) {
        this.messageId = messageId;
    }

    public Long getParentCommentId() {
        return parentCommentId;
    }

    public void setParentCommentId(Long parentCommentId) {
        this.parentCommentId = parentCommentId;
    }

    public Long getAuthorId() {
        return authorId;
    }

    public void setAuthorId(Long authorId) {
        this.authorId = authorId;
    }

    public String getAuthorName() {
        return authorName;
    }

    public void setAuthorName(String authorName) {
        this.authorName = authorName;
    }

    public String getAuthorEmail() {
        return authorEmail;
    }

    public void setAuthorEmail(String authorEmail) {
        this.authorEmail = authorEmail;
    }

    public boolean isAuthorBlocked() {
        return authorBlocked;
    }

    public void setAuthorBlocked(boolean authorBlocked) {
        this.authorBlocked = authorBlocked;
    }

    public boolean isAnonymous() {
        return anonymous;
    }

    public void setAnonymous(boolean anonymous) {
        this.anonymous = anonymous;
    }

    public boolean isMine() {
        return mine;
    }

    public void setMine(boolean mine) {
        this.mine = mine;
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public boolean isReported() {
        return reported;
    }

    public void setReported(boolean reported) {
        this.reported = reported;
    }

    public String getReportReason() {
        return reportReason;
    }

    public void setReportReason(String reportReason) {
        this.reportReason = reportReason;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public List<CommunityCommentDto> getReplies() {
        return replies;
    }

    public void setReplies(List<CommunityCommentDto> replies) {
        this.replies = replies;
    }
}
