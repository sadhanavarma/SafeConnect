package com.safeconnect.service;

import com.safeconnect.config.JwtService;
import com.safeconnect.dto.AuthResponse;
import com.safeconnect.dto.LoginRequest;
import com.safeconnect.dto.MessageResponse;
import com.safeconnect.dto.RegisterRequest;
import com.safeconnect.entity.Role;
import com.safeconnect.entity.User;
import com.safeconnect.exception.DuplicateEmailException;
import com.safeconnect.exception.InvalidCredentialsException;
import com.safeconnect.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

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
        String normalizedEmail = request.getEmail().trim().toLowerCase();

        if (userRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new DuplicateEmailException(
                "An account with this email address is already registered."
            );
        }

        User user = new User();
        user.setFullName(request.getFullName().trim());
        user.setEmail(normalizedEmail);
        user.setPasswordHash(passwordEncoder.encode(request.getPassword()));
        // Public registration is strictly restricted to normal USER accounts.
        user.setRole(Role.USER);

        userRepository.save(user);
        return new MessageResponse("Account created successfully! Redirecting to Login...");
    }

    @Transactional(readOnly = true)
    public AuthResponse login(LoginRequest request) {
        String normalizedEmail = request.getEmail().trim().toLowerCase();

        User user = userRepository.findByEmailIgnoreCase(normalizedEmail)
            .orElseThrow(() -> new InvalidCredentialsException(
                "Invalid email address or password. Please check your credentials."
            ));

        if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
            throw new InvalidCredentialsException(
                "Invalid email address or password. Please check your credentials."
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
            user.getEmail(),
            user.getRole().name()
        );

        return new AuthResponse(token, user.getRole().name(), summary, "Login successful.");
    }
}
