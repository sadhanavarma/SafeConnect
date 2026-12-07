package com.safeconnect.dto;

public class CommunityLikeResponse {

    private Long messageId;
    private long likeCount;
    private boolean likedByCurrentUser;

    public CommunityLikeResponse(Long messageId, long likeCount, boolean likedByCurrentUser) {
        this.messageId = messageId;
        this.likeCount = likeCount;
        this.likedByCurrentUser = likedByCurrentUser;
    }

    public Long getMessageId() {
        return messageId;
    }

    public long getLikeCount() {
        return likeCount;
    }

    public boolean isLikedByCurrentUser() {
        return likedByCurrentUser;
    }
}
