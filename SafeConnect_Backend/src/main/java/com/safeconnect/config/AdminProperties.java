package com.safeconnect.config;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

/**
 * Binds local administrator seeding configuration from Spring Boot properties
 * (such as gitignored application-local.properties or environment variables).
 */
@Component
@ConfigurationProperties(prefix = "app.admin")
public class AdminProperties {

    private String username = "";
    private String password = "";
    private String name = "SafeConnect Admin";
    private SeedFallback seed = new SeedFallback();

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username != null ? username : "";
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password != null ? password : "";
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name != null ? name : "SafeConnect Admin";
    }

    public SeedFallback getSeed() {
        return seed;
    }

    public void setSeed(SeedFallback seed) {
        this.seed = seed != null ? seed : new SeedFallback();
    }

    public static class SeedFallback {
        private String email = "";
        private String password = "";
        private String name = "";

        public String getEmail() {
            return email;
        }

        public void setEmail(String email) {
            this.email = email != null ? email : "";
        }

        public String getPassword() {
            return password;
        }

        public void setPassword(String password) {
            this.password = password != null ? password : "";
        }

        public String getName() {
            return name;
        }

        public void setName(String name) {
            this.name = name != null ? name : "";
        }
    }
}
