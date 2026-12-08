package com.safeconnect.config;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.safeconnect.entity.Role;
import com.safeconnect.entity.User;
import com.safeconnect.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

@ExtendWith(MockitoExtension.class)
class AdminSeedRunnerTest {

    @Mock
    private UserRepository userRepository;

    private final PasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    @Test
    void seedsAdminAccountWithBcryptHashWhenPropertiesConfigured() {
        AdminProperties props = new AdminProperties();
        props.setUsername("Admin@SafeConnect.local");
        props.setPassword("StrongLocalPass123!");
        props.setName("SafeConnect Admin");

        when(userRepository.existsByEmailIgnoreCase("admin@safeconnect.local")).thenReturn(false);
        when(userRepository.existsByUsernameIgnoreCase("admin")).thenReturn(false);

        AdminSeedRunner runner = new AdminSeedRunner(userRepository, passwordEncoder, props);
        runner.run(null);

        ArgumentCaptor<User> captor = ArgumentCaptor.forClass(User.class);
        verify(userRepository).save(captor.capture());

        User saved = captor.getValue();
        assertEquals("admin", saved.getUsername());
        assertEquals("admin@safeconnect.local", saved.getEmail());
        assertEquals(Role.ADMIN, saved.getRole());
        assertFalse(saved.isBlocked());
        assertNotEquals("StrongLocalPass123!", saved.getPasswordHash());
        assertTrue(passwordEncoder.matches("StrongLocalPass123!", saved.getPasswordHash()));
    }

    @Test
    void skipsSeedingWhenAdminAlreadyExistsOrPropertiesBlank() {
        AdminProperties blankProps = new AdminProperties();
        AdminSeedRunner blankRunner = new AdminSeedRunner(userRepository, passwordEncoder, blankProps);
        blankRunner.run(null);
        verify(userRepository, never()).save(any());

        AdminProperties existingProps = new AdminProperties();
        existingProps.setUsername("admin@safeconnect.local");
        existingProps.setPassword("StrongLocalPass123!");
        when(userRepository.existsByEmailIgnoreCase("admin@safeconnect.local")).thenReturn(true);

        AdminSeedRunner existingRunner = new AdminSeedRunner(userRepository, passwordEncoder, existingProps);
        existingRunner.run(null);
        verify(userRepository, never()).save(any());
    }
}
