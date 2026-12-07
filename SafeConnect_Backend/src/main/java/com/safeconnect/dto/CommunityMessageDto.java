package com.safeconnect.dto;

import com.safeconnect.entity.CommunityEntryType;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

public class CommunityMessageDto {

    private Long id;
    private CommunityEntryType entryType = CommunityEntryType.POST;
    private String category;
    private Long authorId;
    private String authorName;
    private String authorEmail;
    private boolean authorBlocked;
    private boolean anonymous;
    private boolean mine;
    private String title;
    private String content;
    private long likeCount;
    private boolean likedByCurrentUser;
    private boolean savedByCurrentUser;
    private long commentCount;
    private List<CommunityCommentDto> comments = new ArrayList<>();
    private boolean reported;
    private String reportReason;
    private LocalDateTime createdAt;

    public CommunityMessageDto() {
    }

    public CommunityMessageDto(
        Long id,
        Long authorId,
        String authorName,
        String authorEmail,
        boolean authorBlocked,
        String title,
        String content,
        boolean reported,
        String reportReason,
        LocalDateTime createdAt
    ) {
        this.id = id;
        this.authorId = authorId;
        this.authorName = authorName;
        this.authorEmail = authorEmail;
        this.authorBlocked = authorBlocked;
        this.title = title;
        this.content = content;
        this.reported = reported;
        this.reportReason = reportReason;
        this.createdAt = createdAt;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public CommunityEntryType getEntryType() {
        return entryType;
    }

    public void setEntryType(CommunityEntryType entryType) {
        this.entryType = entryType;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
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

    public long getLikeCount() {
        return likeCount;
    }

    public void setLikeCount(long likeCount) {
        this.likeCount = likeCount;
    }

    public boolean isLikedByCurrentUser() {
        return likedByCurrentUser;
    }

    public void setLikedByCurrentUser(boolean likedByCurrentUser) {
        this.likedByCurrentUser = likedByCurrentUser;
    }

    public boolean isSavedByCurrentUser() {
        return savedByCurrentUser;
    }

    public void setSavedByCurrentUser(boolean savedByCurrentUser) {
        this.savedByCurrentUser = savedByCurrentUser;
    }

    public long getCommentCount() {
        return commentCount;
    }

    public void setCommentCount(long commentCount) {
        this.commentCount = commentCount;
    }

    public List<CommunityCommentDto> getComments() {
        return comments;
    }

    public void setComments(List<CommunityCommentDto> comments) {
        this.comments = comments;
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
}
