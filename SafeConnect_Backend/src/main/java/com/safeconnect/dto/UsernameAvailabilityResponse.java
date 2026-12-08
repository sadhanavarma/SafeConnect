package com.safeconnect.dto;

public class UsernameAvailabilityResponse {

    private String username;
    private boolean available;
    private String message;

    public UsernameAvailabilityResponse(String username, boolean available, String message) {
        this.username = username;
        this.available = available;
        this.message = message;
    }

    public String getUsername() {
        return username;
    }

    public boolean isAvailable() {
        return available;
    }

    public String getMessage() {
        return message;
    }
}
