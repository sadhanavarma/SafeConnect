package com.safeconnect.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.time.LocalDateTime;

public class NgoDto {

    private Long id;

    @NotBlank(message = "NGO name is required.")
    @Size(max = 160)
    private String name;

    @NotBlank(message = "Service category is required.")
    @Size(max = 100)
    private String serviceCategory;

    @Size(max = 120)
    private String audienceFocus = "Students & Professionals";

    @NotBlank(message = "Description is required.")
    private String description;

    @Size(max = 160)
    private String location;

    @Size(max = 50)
    private String contactPhone;

    @Size(max = 160)
    private String contactEmail;

    @Size(max = 255)
    private String officialWebsite;

    @Size(max = 80)
    private String availability;

    private boolean published = false;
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

    public String getServiceCategory() {
        return serviceCategory;
    }

    public void setServiceCategory(String serviceCategory) {
        this.serviceCategory = serviceCategory;
    }

    public String getAudienceFocus() {
        return audienceFocus;
    }

    public void setAudienceFocus(String audienceFocus) {
        this.audienceFocus = audienceFocus;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getContactPhone() {
        return contactPhone;
    }

    public void setContactPhone(String contactPhone) {
        this.contactPhone = contactPhone;
    }

    public String getContactEmail() {
        return contactEmail;
    }

    public void setContactEmail(String contactEmail) {
        this.contactEmail = contactEmail;
    }

    public String getOfficialWebsite() {
        return officialWebsite;
    }

    public void setOfficialWebsite(String officialWebsite) {
        this.officialWebsite = officialWebsite;
    }

    public String getAvailability() {
        return availability;
    }

    public void setAvailability(String availability) {
        this.availability = availability;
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
