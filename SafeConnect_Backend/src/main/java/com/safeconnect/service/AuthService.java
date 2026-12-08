package com.safeconnect.service;

import com.safeconnect.config.JwtService;
import com.safeconnect.dto.AuthResponse;
import com.safeconnect.dto.LoginRequest;
import com.safeconnect.dto.MessageResponse;
import com.safeconnect.dto.RegisterRequest;
import com.safeconnect.dto.UsernameAvailabilityResponse;
import com.safeconnect.entity.Role;
import com.safeconnect.entity.User;
import com.safeconnect.exception.DuplicateEmailException;
import com.safeconnect.exception.DuplicateUsernameException;
import com.safeconnect.exception.InvalidCredentialsException;
import com.safeconnect.repository.UserRepository;
import java.util.Locale;
import java.util.regex.Pattern;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private static final Pattern USERNAME_PATTERN = Pattern.compile("^[a-z0-9][a-z0-9._]{1,28}[a-z0-9]$");

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(
        UserRepository userRepository,
        PasswordEncoder passwordEncoder,
        JwtService jwtService
    ) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @Transactional
    public MessageResponse register(RegisterRequest request) {
        String normalizedUsername = normalizeUsername(request.getUsername());
        String normalizedEmail = request.getEmail().trim().toLowerCase(Locale.ROOT);

        if (userRepository.existsByUsernameIgnoreCase(normalizedUsername)) {
            throw new DuplicateUsernameException(
                "This username is already taken. Please choose another."
            );
        }

        if (userRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new DuplicateEmailException(
                "An account with this email address is already registered."
            );
        }

        User user = new User();
        user.setFullName(request.getFullName().trim());
        user.setUsername(normalizedUsername);
        user.setEmail(normalizedEmail);
        user.setPasswordHash(passwordEncoder.encode(request.getPassword()));
        // Public registration is strictly restricted to normal USER accounts.
        user.setRole(Role.USER);

        userRepository.save(user);
        return new MessageResponse("Account created successfully! Redirecting to Login...");
    }

    @Transactional(readOnly = true)
    public UsernameAvailabilityResponse checkUsernameAvailability(String rawUsername) {
        String normalized = normalizeUsername(rawUsername);
        if (normalized.isEmpty()) {
            return new UsernameAvailabilityResponse(normalized, false, "Username is required.");
        }
        if (!USERNAME_PATTERN.matcher(normalized).matches()) {
            return new UsernameAvailabilityResponse(
                normalized,
                false,
                "Username must be 3-30 characters using letters, numbers, dots, or underscores, and start and end with a letter or number."
            );
        }

        boolean available = !userRepository.existsByUsernameIgnoreCase(normalized);
        String message = available
            ? "Username is available."
            : "This username is already taken. Please choose another.";
        return new UsernameAvailabilityResponse(normalized, available, message);
    }

    @Transactional(readOnly = true)
    public AuthResponse login(LoginRequest request) {
        String normalizedUsername = normalizeUsername(request.getUsername());

        User user = userRepository.findByUsernameIgnoreCase(normalizedUsername)
            .orElseThrow(() -> new InvalidCredentialsException(
                "Invalid username or password. Please check your credentials."
            ));

        if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
            throw new InvalidCredentialsException(
                "Invalid username or password. Please check your credentials."
            );
        }

        if (user.isBlocked()) {
            throw new InvalidCredentialsException(
                "This account has been blocked by an administrator. Please contact support."
            );
        }

        String token = jwtService.generateToken(user);
        AuthResponse.UserSummary summary = new AuthResponse.UserSummary(
            user.getId(),
            user.getFullName(),
            user.getUsername(),
            user.getEmail(),
            user.getRole().name()
        );

        return new AuthResponse(token, user.getRole().name(), summary, "Login successful.");
    }

    private String normalizeUsername(String rawUsername) {
        return rawUsername == null ? "" : rawUsername.trim().toLowerCase(Locale.ROOT);
    }
}
