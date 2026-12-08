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
import com.safeconnect.dto.UsernameAvailabilityResponse;
import com.safeconnect.entity.Role;
import com.safeconnect.entity.User;
import com.safeconnect.exception.DuplicateEmailException;
import com.safeconnect.exception.DuplicateUsernameException;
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
        request.setUsername("  Aarav_Sharma  ");
        request.setEmail("Aarav@Example.com");
        request.setPassword("StrongPass123");

        when(userRepository.existsByUsernameIgnoreCase("aarav_sharma")).thenReturn(false);
        when(userRepository.existsByEmailIgnoreCase("aarav@example.com")).thenReturn(false);

        MessageResponse response = authService.register(request);

        ArgumentCaptor<User> userCaptor = ArgumentCaptor.forClass(User.class);
        verify(userRepository).save(userCaptor.capture());

        User saved = userCaptor.getValue();
        assertEquals("aarav_sharma", saved.getUsername());
        assertEquals("aarav@example.com", saved.getEmail());
        assertEquals(Role.USER, saved.getRole());
        assertNotEquals("StrongPass123", saved.getPasswordHash());
        assertTrue(passwordEncoder.matches("StrongPass123", saved.getPasswordHash()));
        assertNotNull(response.getMessage());
    }

    @Test
    void registerRejectsDuplicateUsername() {
        RegisterRequest request = new RegisterRequest();
        request.setFullName("Aarav Sharma");
        request.setUsername("Aarav_Sharma");
        request.setEmail("aarav@example.com");
        request.setPassword("StrongPass123");

        when(userRepository.existsByUsernameIgnoreCase("aarav_sharma")).thenReturn(true);

        assertThrows(DuplicateUsernameException.class, () -> authService.register(request));
    }

    @Test
    void registerRejectsDuplicateEmail() {
        RegisterRequest request = new RegisterRequest();
        request.setFullName("Aarav Sharma");
        request.setUsername("aarav_new");
        request.setEmail("aarav@example.com");
        request.setPassword("StrongPass123");

        when(userRepository.existsByUsernameIgnoreCase("aarav_new")).thenReturn(false);
        when(userRepository.existsByEmailIgnoreCase("aarav@example.com")).thenReturn(true);

        assertThrows(DuplicateEmailException.class, () -> authService.register(request));
    }

    @Test
    void loginReturnsJwtAndRoleWhenUsernameAndPasswordMatchCaseInsensitively() {
        User existing = new User();
        existing.setId(2L);
        existing.setFullName("SafeConnect Admin");
        existing.setUsername("admin");
        existing.setEmail("admin@safeconnect.local");
        existing.setPasswordHash(passwordEncoder.encode("AdminSecret123"));
        existing.setRole(Role.ADMIN);

        LoginRequest request = new LoginRequest();
        request.setUsername("  ADMIN ");
        request.setPassword("AdminSecret123");

        when(userRepository.findByUsernameIgnoreCase("admin"))
            .thenReturn(Optional.of(existing));

        AuthResponse response = authService.login(request);

        assertEquals("ADMIN", response.getRole());
        assertEquals("admin", response.getUser().getUsername());
        assertEquals("admin@safeconnect.local", response.getUser().getEmail());
        assertNotNull(response.getToken());
        assertTrue(jwtService.isTokenValid(response.getToken()));
        assertEquals("admin@safeconnect.local", jwtService.extractEmail(response.getToken()));
        assertEquals("admin", jwtService.extractUsername(response.getToken()));
    }

    @Test
    void loginThrowsInvalidCredentialsWhenPasswordMismatches() {
        User existing = new User();
        existing.setUsername("member_1");
        existing.setEmail("user@example.com");
        existing.setPasswordHash(passwordEncoder.encode("CorrectPass123"));
        existing.setRole(Role.USER);

        LoginRequest request = new LoginRequest();
        request.setUsername("member_1");
        request.setPassword("WrongPassword");

        when(userRepository.findByUsernameIgnoreCase("member_1"))
            .thenReturn(Optional.of(existing));

        assertThrows(InvalidCredentialsException.class, () -> authService.login(request));
    }

    @Test
    void loginThrowsInvalidCredentialsWhenUserIsBlocked() {
        User blocked = new User();
        blocked.setUsername("member_9");
        blocked.setEmail("blocked@example.com");
        blocked.setPasswordHash(passwordEncoder.encode("CorrectPass123"));
        blocked.setRole(Role.USER);
        blocked.setBlocked(true);

        LoginRequest request = new LoginRequest();
        request.setUsername("member_9");
        request.setPassword("CorrectPass123");

        when(userRepository.findByUsernameIgnoreCase("member_9"))
            .thenReturn(Optional.of(blocked));

        InvalidCredentialsException ex = assertThrows(
            InvalidCredentialsException.class,
            () -> authService.login(request)
        );
        assertTrue(ex.getMessage().contains("blocked"));
    }

    @Test
    void checkUsernameAvailabilityValidatesFormatAndUniqueness() {
        UsernameAvailabilityResponse invalid = authService.checkUsernameAvailability("ab");
        assertEquals(false, invalid.isAvailable());

        when(userRepository.existsByUsernameIgnoreCase("sadhana_99")).thenReturn(false);
        UsernameAvailabilityResponse available = authService.checkUsernameAvailability("Sadhana_99");
        assertTrue(available.isAvailable());
        assertEquals("sadhana_99", available.getUsername());

        when(userRepository.existsByUsernameIgnoreCase("admin")).thenReturn(true);
        UsernameAvailabilityResponse taken = authService.checkUsernameAvailability("ADMIN");
        assertEquals(false, taken.isAvailable());
    }
}
