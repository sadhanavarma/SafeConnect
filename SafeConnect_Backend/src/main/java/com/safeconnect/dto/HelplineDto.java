package com.safeconnect.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.time.LocalDateTime;

public class HelplineDto {

    private Long id;

    @NotBlank(message = "Helpline name is required.")
    @Size(max = 160)
    private String name;

    @NotBlank(message = "Contact number is required.")
    @Size(max = 40)
    private String contactNumber;

    @NotBlank(message = "Description is required.")
    private String description;

    @Size(max = 255)
    private String officialWebsite;

    @Size(max = 120)
    private String authority = "Government of India";

    @Size(max = 80)
    private String category = "Emergency";

    @Size(max = 80)
    private String availability = "24x7 Toll-Free";

    private boolean verifiedSource = true;
    private boolean published = true;
    private LocalDateTime updatedAt;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getContactNumber() {
        return contactNumber;
    }

    public void setContactNumber(String contactNumber) {
        this.contactNumber = contactNumber;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getOfficialWebsite() {
        return officialWebsite;
    }

    public void setOfficialWebsite(String officialWebsite) {
        this.officialWebsite = officialWebsite;
    }

    public String getAuthority() {
        return authority;
    }

    public void setAuthority(String authority) {
        this.authority = authority;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getAvailability() {
        return availability;
    }

    public void setAvailability(String availability) {
        this.availability = availability;
    }

    public boolean isVerifiedSource() {
        return verifiedSource;
    }

    public void setVerifiedSource(boolean verifiedSource) {
        this.verifiedSource = verifiedSource;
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
