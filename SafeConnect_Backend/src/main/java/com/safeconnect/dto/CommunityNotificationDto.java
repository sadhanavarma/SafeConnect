package com.safeconnect.dto;

import com.safeconnect.entity.CommunityEntryType;
import java.time.LocalDateTime;

public class CommunityNotificationDto {

    private String id;
    private String type;
    private String actorName;
    private Long messageId;
    private CommunityEntryType entryType;
    private String targetTitle;
    private String excerpt;
    private LocalDateTime createdAt;

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getActorName() {
        return actorName;
    }

    public void setActorName(String actorName) {
        this.actorName = actorName;
    }

    public Long getMessageId() {
        return messageId;
    }

    public void setMessageId(Long messageId) {
        this.messageId = messageId;
    }

    public CommunityEntryType getEntryType() {
        return entryType;
    }

    public void setEntryType(CommunityEntryType entryType) {
        this.entryType = entryType;
    }

    public String getTargetTitle() {
        return targetTitle;
    }

    public void setTargetTitle(String targetTitle) {
        this.targetTitle = targetTitle;
    }

    public String getExcerpt() {
        return excerpt;
    }

    public void setExcerpt(String excerpt) {
        this.excerpt = excerpt;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
