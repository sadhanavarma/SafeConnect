package com.safeconnect.controller;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.safeconnect.config.JwtAuthenticationFilter;
import com.safeconnect.config.JwtService;
import com.safeconnect.config.SecurityConfig;
import com.safeconnect.dto.AuthResponse;
import com.safeconnect.dto.LoginRequest;
import com.safeconnect.dto.MessageResponse;
import com.safeconnect.dto.RegisterRequest;
import com.safeconnect.dto.UsernameAvailabilityResponse;
import com.safeconnect.exception.DuplicateEmailException;
import com.safeconnect.exception.DuplicateUsernameException;
import com.safeconnect.exception.GlobalExceptionHandler;
import com.safeconnect.exception.InvalidCredentialsException;
import com.safeconnect.service.AuthService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.security.servlet.UserDetailsServiceAutoConfiguration;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

@WebMvcTest(
    controllers = AuthController.class,
    excludeAutoConfiguration = UserDetailsServiceAutoConfiguration.class
)
@Import({ SecurityConfig.class, JwtAuthenticationFilter.class, JwtService.class, GlobalExceptionHandler.class })
class AuthControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private AuthService authService;

    @Test
    void checkUsernameReturnsAvailabilityWithoutJwt() throws Exception {
        when(authService.checkUsernameAvailability("sakhi_user"))
            .thenReturn(new UsernameAvailabilityResponse("sakhi_user", true, "Username is available."));

        mockMvc.perform(get("/api/auth/check-username").param("username", "sakhi_user"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.username").value("sakhi_user"))
            .andExpect(jsonPath("$.available").value(true));
    }

    @Test
    void registerValidatesFieldsAndHandlesConflictsCleanly() throws Exception {
        when(authService.register(any(RegisterRequest.class)))
            .thenReturn(new MessageResponse("Account created successfully! Redirecting to Login..."));

        mockMvc.perform(
            post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"fullName\":\"Meera Rao\",\"username\":\"meera_rao\",\"email\":\"meera@example.com\",\"password\":\"StrongPass123\"}")
        )
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.message").value("Account created successfully! Redirecting to Login..."));

        mockMvc.perform(
            post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"fullName\":\"Meera Rao\",\"username\":\"meera@bad\",\"email\":\"meera@example.com\",\"password\":\"StrongPass123\"}")
        )
            .andExpect(status().isBadRequest())
            .andExpect(jsonPath("$.errors.username").exists());

        when(authService.register(any(RegisterRequest.class)))
            .thenThrow(new DuplicateUsernameException("This username is already taken. Please choose another."));

        mockMvc.perform(
            post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"fullName\":\"Meera Rao\",\"username\":\"member_1\",\"email\":\"meera2@example.com\",\"password\":\"StrongPass123\"}")
        )
            .andExpect(status().isConflict())
            .andExpect(jsonPath("$.message").value("This username is already taken. Please choose another."));

        when(authService.register(any(RegisterRequest.class)))
            .thenThrow(new DuplicateEmailException("An account with this email address is already registered."));

        mockMvc.perform(
            post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"fullName\":\"Meera Rao\",\"username\":\"meera_unique\",\"email\":\"dup@example.com\",\"password\":\"StrongPass123\"}")
        )
            .andExpect(status().isConflict())
            .andExpect(jsonPath("$.message").value("An account with this email address is already registered."));
    }

    @Test
    void loginAuthenticatesWithUsernameAndRejectsInvalidCredentials() throws Exception {
        AuthResponse.UserSummary summary = new AuthResponse.UserSummary(
            1L,
            "Sadhana Varma",
            "member_1",
            "sadhana@example.com",
            "USER"
        );
        when(authService.login(any(LoginRequest.class)))
            .thenReturn(new AuthResponse("jwt-token", "USER", summary, "Login successful."));

        mockMvc.perform(
            post("/api/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"username\":\"member_1\",\"password\":\"StrongPass123\"}")
        )
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.token").value("jwt-token"))
            .andExpect(jsonPath("$.user.username").value("member_1"));

        when(authService.login(any(LoginRequest.class)))
            .thenThrow(new InvalidCredentialsException("Invalid username or password. Please check your credentials."));

        mockMvc.perform(
            post("/api/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"username\":\"member_1\",\"password\":\"WrongPass\"}")
        )
            .andExpect(status().isUnauthorized())
            .andExpect(jsonPath("$.message").value("Invalid username or password. Please check your credentials."));
    }
}
