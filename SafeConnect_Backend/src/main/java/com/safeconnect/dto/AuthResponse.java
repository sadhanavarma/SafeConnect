package com.safeconnect.dto;

public class AuthResponse {

    private String token;
    private String role;
    private UserSummary user;
    private String message;

    public AuthResponse(String token, String role, UserSummary user, String message) {
        this.token = token;
        this.role = role;
        this.user = user;
        this.message = message;
    }

    public String getToken() {
        return token;
    }

    public String getRole() {
        return role;
    }

    public UserSummary getUser() {
        return user;
    }

    public String getMessage() {
        return message;
    }

    public static class UserSummary {
        private Long id;
        private String name;
        private String username;
        private String email;
        private String role;

        public UserSummary(Long id, String name, String email, String role) {
            this(id, name, null, email, role);
        }

        public UserSummary(Long id, String name, String username, String email, String role) {
            this.id = id;
            this.name = name;
            this.username = username;
            this.email = email;
            this.role = role;
        }

        public Long getId() {
            return id;
        }

        public String getName() {
            return name;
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
    }
}
