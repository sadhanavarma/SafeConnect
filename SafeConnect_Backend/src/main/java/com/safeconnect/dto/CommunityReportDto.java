package com.safeconnect.dto;

import com.safeconnect.entity.ReportTargetType;
import java.time.LocalDateTime;

public class CommunityReportDto {

    private Long id;
    private ReportTargetType targetType;
    private Long targetId;
    private Long messageId;
    private Long commentId;
    private String targetExcerpt;
    private Long reporterId;
    private String reporterName;
    private String reporterEmail;
    private Long targetAuthorId;
    private String targetAuthorName;
    private String targetAuthorEmail;
    private boolean targetAuthorBlocked;
    private String reason;
    private String status;
    private LocalDateTime createdAt;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public ReportTargetType getTargetType() {
        return targetType;
    }

    public void setTargetType(ReportTargetType targetType) {
        this.targetType = targetType;
    }

    public Long getTargetId() {
        return targetId;
    }

    public void setTargetId(Long targetId) {
        this.targetId = targetId;
    }

    public Long getMessageId() {
        return messageId;
    }

    public void setMessageId(Long messageId) {
        this.messageId = messageId;
    }

    public Long getCommentId() {
        return commentId;
    }

    public void setCommentId(Long commentId) {
        this.commentId = commentId;
    }

    public String getTargetExcerpt() {
        return targetExcerpt;
    }

    public void setTargetExcerpt(String targetExcerpt) {
        this.targetExcerpt = targetExcerpt;
    }

    public Long getReporterId() {
        return reporterId;
    }

    public void setReporterId(Long reporterId) {
        this.reporterId = reporterId;
    }

    public String getReporterName() {
        return reporterName;
    }

    public void setReporterName(String reporterName) {
        this.reporterName = reporterName;
    }

    public String getReporterEmail() {
        return reporterEmail;
    }

    public void setReporterEmail(String reporterEmail) {
        this.reporterEmail = reporterEmail;
    }

    public Long getTargetAuthorId() {
        return targetAuthorId;
    }

    public void setTargetAuthorId(Long targetAuthorId) {
        this.targetAuthorId = targetAuthorId;
    }

    public String getTargetAuthorName() {
        return targetAuthorName;
    }

    public void setTargetAuthorName(String targetAuthorName) {
        this.targetAuthorName = targetAuthorName;
    }

    public String getTargetAuthorEmail() {
        return targetAuthorEmail;
    }

    public void setTargetAuthorEmail(String targetAuthorEmail) {
        this.targetAuthorEmail = targetAuthorEmail;
    }

    public boolean isTargetAuthorBlocked() {
        return targetAuthorBlocked;
    }

    public void setTargetAuthorBlocked(boolean targetAuthorBlocked) {
        this.targetAuthorBlocked = targetAuthorBlocked;
    }

    public String getReason() {
        return reason;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
