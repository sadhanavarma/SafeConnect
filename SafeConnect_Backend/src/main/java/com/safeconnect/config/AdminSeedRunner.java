package com.safeconnect.config;

import com.safeconnect.entity.Role;
import com.safeconnect.entity.User;
import com.safeconnect.repository.UserRepository;
import java.util.Locale;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/**
 * Seeds an initial ADMIN account using externalized Spring Boot properties
 * (app.admin.username / app.admin.password via application-local.properties or env vars).
 * Never stores plain-text passwords or embeds credentials in Java code.
 */
@Component
public class AdminSeedRunner implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(AdminSeedRunner.class);

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AdminProperties adminProperties;

    public AdminSeedRunner(
        UserRepository userRepository,
        PasswordEncoder passwordEncoder,
        AdminProperties adminProperties
    ) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.adminProperties = adminProperties;
    }

    @Override
    public void run(ApplicationArguments args) {
        String configuredUsername = firstNonBlank(
            adminProperties.getUsername(),
            adminProperties.getSeed().getEmail()
        );
        String configuredPassword = firstNonBlank(
            adminProperties.getPassword(),
            adminProperties.getSeed().getPassword()
        );
        String configuredName = firstNonBlank(
            adminProperties.getName(),
            adminProperties.getSeed().getName(),
            "SafeConnect Admin"
        );

        if (configuredUsername == null || configuredPassword == null) {
            return;
        }

        String normalizedEmail = configuredUsername.trim().toLowerCase(Locale.ROOT);
        if (!normalizedEmail.contains("@")) {
            log.warn("Skipping ADMIN seed: app.admin.username must be a valid email address for login.");
            return;
        }
        if (configuredPassword.length() < 6) {
            log.warn("Skipping ADMIN seed: app.admin.password must be at least 6 characters.");
            return;
        }

        if (userRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            return;
        }

        User admin = new User();
        admin.setFullName(configuredName.trim());
        admin.setUsername(resolveSeedAdminUsername());
        admin.setEmail(normalizedEmail);
        admin.setPasswordHash(passwordEncoder.encode(configuredPassword));
        admin.setRole(Role.ADMIN);
        admin.setBlocked(false);
        userRepository.save(admin);
        log.info("Seeded configured ADMIN account for {}", normalizedEmail);
    }

    private String resolveSeedAdminUsername() {
        if (!userRepository.existsByUsernameIgnoreCase("admin")) {
            return "admin";
        }
        int suffix = 2;
        while (userRepository.existsByUsernameIgnoreCase("admin_" + suffix)) {
            suffix++;
        }
        return "admin_" + suffix;
    }

    private String firstNonBlank(String... values) {
        for (String value : values) {
            if (value != null && !value.isBlank()) {
                return value;
            }
        }
        return null;
    }
}
