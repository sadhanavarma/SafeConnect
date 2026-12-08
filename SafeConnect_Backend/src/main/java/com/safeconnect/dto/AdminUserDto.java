package com.safeconnect.dto;

import java.time.LocalDateTime;

public class AdminUserDto {

    private Long id;
    private String fullName;
    private String username;
    private String email;
    private String role;
    private boolean blocked;
    private LocalDateTime createdAt;

    public AdminUserDto(
        Long id,
        String fullName,
        String email,
        String role,
        boolean blocked,
        LocalDateTime createdAt
    ) {
        this(id, fullName, null, email, role, blocked, createdAt);
    }

    public AdminUserDto(
        Long id,
        String fullName,
        String username,
        String email,
        String role,
        boolean blocked,
        LocalDateTime createdAt
    ) {
        this.id = id;
        this.fullName = fullName;
        this.username = username;
        this.email = email;
        this.role = role;
        this.blocked = blocked;
        this.createdAt = createdAt;
    }

    public Long getId() {
        return id;
    }

    public String getFullName() {
        return fullName;
    }

    public String getUsername() {
        return username;
    }

    public String getEmail() {
        return email;
    }

    public String getRole() {
        return role;
    }

    public boolean isBlocked() {
        return blocked;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}
