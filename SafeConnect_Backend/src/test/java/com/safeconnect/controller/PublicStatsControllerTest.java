package com.safeconnect.controller;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.safeconnect.config.JwtAuthenticationFilter;
import com.safeconnect.config.JwtService;
import com.safeconnect.config.SecurityConfig;
import com.safeconnect.entity.Role;
import com.safeconnect.repository.CommunityMessageRepository;
import com.safeconnect.repository.NgoOrganizationRepository;
import com.safeconnect.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.security.servlet.UserDetailsServiceAutoConfiguration;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

@WebMvcTest(
    controllers = { PublicStatsController.class },
    excludeAutoConfiguration = UserDetailsServiceAutoConfiguration.class
)
@Import({ SecurityConfig.class, JwtAuthenticationFilter.class, JwtService.class })
class PublicStatsControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private UserRepository userRepository;

    @MockitoBean
    private NgoOrganizationRepository ngoRepository;

    @MockitoBean
    private CommunityMessageRepository communityRepository;

    @Test
    void tcHm15PublicStatsEndpointReturnsLiveCountsWithoutAuthentication() throws Exception {
        when(userRepository.countByRole(Role.USER)).thenReturn(15L);
        when(ngoRepository.countByPublishedTrue()).thenReturn(3L);
        when(communityRepository.countByReportedTrue()).thenReturn(2L);

        mockMvc.perform(get("/api/public/stats"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.registeredUsers").value(15))
            .andExpect(jsonPath("$.partnerNgos").value(3))
            .andExpect(jsonPath("$.issuesReported").value(2))
            .andExpect(jsonPath("$.casesResolved").value(0));
    }

    @Test
    void tcHm16PublicStatsEndpointReturnsZeroCountsWhenDatabaseIsEmpty() throws Exception {
        when(userRepository.countByRole(Role.USER)).thenReturn(0L);
        when(ngoRepository.countByPublishedTrue()).thenReturn(0L);
        when(communityRepository.countByReportedTrue()).thenReturn(0L);

        mockMvc.perform(get("/api/public/stats"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.registeredUsers").value(0))
            .andExpect(jsonPath("$.partnerNgos").value(0))
            .andExpect(jsonPath("$.issuesReported").value(0))
            .andExpect(jsonPath("$.casesResolved").value(0));
    }
}
