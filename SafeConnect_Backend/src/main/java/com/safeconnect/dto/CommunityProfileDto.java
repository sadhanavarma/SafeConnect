package com.safeconnect.dto;

import java.time.LocalDateTime;
import java.util.List;

public class CommunityProfileDto {

    private Long id;
    private String fullName;
    private String email;
    private String profileBio;
    private LocalDateTime createdAt;
    private List<CommunityMessageDto> posts;
    private List<CommunityMessageDto> questions;
    private List<CommunityMessageDto> stories;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getProfileBio() {
        return profileBio;
    }

    public void setProfileBio(String profileBio) {
        this.profileBio = profileBio;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public List<CommunityMessageDto> getPosts() {
        return posts;
    }

    public void setPosts(List<CommunityMessageDto> posts) {
        this.posts = posts;
    }

    public List<CommunityMessageDto> getQuestions() {
        return questions;
    }

    public void setQuestions(List<CommunityMessageDto> questions) {
        this.questions = questions;
    }

    public List<CommunityMessageDto> getStories() {
        return stories;
    }

    public void setStories(List<CommunityMessageDto> stories) {
        this.stories = stories;
    }
}
