package com.safeconnect.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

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
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.util.ReflectionTestUtils;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock
    private UserRepository userRepository;

    private PasswordEncoder passwordEncoder;
    private JwtService jwtService;
    private AuthService authService;

    @BeforeEach
    void setUp() {
        passwordEncoder = new BCryptPasswordEncoder();
        jwtService = new JwtService();
        ReflectionTestUtils.setField(jwtService, "configuredSecret", "");
        ReflectionTestUtils.setField(jwtService, "expirationMs", 86400000L);
        ReflectionTestUtils.invokeMethod(jwtService, "initKey");
        authService = new AuthService(userRepository, passwordEncoder, jwtService);
    }

    @Test
    void registerHashesPasswordWithBcryptAndAssignsUserRole() {
        RegisterRequest request = new RegisterRequest();
        request.setFullName("Aarav Sharma");
        request.setEmail("Aarav@Example.com");
        request.setPassword("StrongPass123");

        when(userRepository.existsByEmailIgnoreCase("aarav@example.com")).thenReturn(false);

        MessageResponse response = authService.register(request);

        ArgumentCaptor<User> userCaptor = ArgumentCaptor.forClass(User.class);
        verify(userRepository).save(userCaptor.capture());

        User saved = userCaptor.getValue();
        assertEquals("aarav@example.com", saved.getEmail());
        assertEquals(Role.USER, saved.getRole());
        assertNotEquals("StrongPass123", saved.getPasswordHash());
        assertTrue(passwordEncoder.matches("StrongPass123", saved.getPasswordHash()));
        assertNotNull(response.getMessage());
    }

    @Test
    void registerRejectsDuplicateEmail() {
        RegisterRequest request = new RegisterRequest();
        request.setFullName("Aarav Sharma");
        request.setEmail("aarav@example.com");
        request.setPassword("StrongPass123");

        when(userRepository.existsByEmailIgnoreCase("aarav@example.com")).thenReturn(true);

        assertThrows(DuplicateEmailException.class, () -> authService.register(request));
    }

    @Test
    void loginReturnsJwtAndRoleWhenCredentialsMatch() {
        User existing = new User();
        existing.setId(1L);
        existing.setFullName("Admin User");
        existing.setEmail("admin@safeconnect.local");
        existing.setPasswordHash(passwordEncoder.encode("AdminSecret123"));
        existing.setRole(Role.ADMIN);

        LoginRequest request = new LoginRequest();
        request.setEmail("admin@safeconnect.local");
        request.setPassword("AdminSecret123");

        when(userRepository.findByEmailIgnoreCase("admin@safeconnect.local"))
            .thenReturn(Optional.of(existing));

        AuthResponse response = authService.login(request);

        assertEquals("ADMIN", response.getRole());
        assertNotNull(response.getToken());
        assertTrue(jwtService.isTokenValid(response.getToken()));
    }

    @Test
    void loginThrowsInvalidCredentialsWhenPasswordMismatches() {
        User existing = new User();
        existing.setEmail("user@example.com");
        existing.setPasswordHash(passwordEncoder.encode("CorrectPass123"));
        existing.setRole(Role.USER);

        LoginRequest request = new LoginRequest();
        request.setEmail("user@example.com");
        request.setPassword("WrongPassword");

        when(userRepository.findByEmailIgnoreCase("user@example.com"))
            .thenReturn(Optional.of(existing));

        assertThrows(InvalidCredentialsException.class, () -> authService.login(request));
    }
}
