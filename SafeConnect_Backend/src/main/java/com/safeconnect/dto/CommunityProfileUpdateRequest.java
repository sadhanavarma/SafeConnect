package com.safeconnect.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class CommunityProfileUpdateRequest {

    @NotBlank(message = "Name is required.")
    @Size(min = 2, max = 120)
    private String fullName;

    @Size(max = 400, message = "Profile bio cannot exceed 400 characters.")
    private String profileBio;

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getProfileBio() {
        return profileBio;
    }

    public void setProfileBio(String profileBio) {
        this.profileBio = profileBio;
    }
}
