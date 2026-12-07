package com.safeconnect.controller;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.options;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.safeconnect.config.JwtAuthenticationFilter;
import com.safeconnect.config.JwtService;
import com.safeconnect.config.SecurityConfig;
import com.safeconnect.service.AwarenessArticleService;
import com.safeconnect.service.DownloadResourceService;
import com.safeconnect.service.GetHelpService;
import com.safeconnect.service.HelplineService;
import com.safeconnect.service.LearningModuleService;
import com.safeconnect.service.NgoService;
import com.safeconnect.service.QuickGuideService;
import com.safeconnect.service.SafetyTopicService;
import java.util.List;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.security.servlet.UserDetailsServiceAutoConfiguration;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

@WebMvcTest(
    controllers = { PublicContentController.class, GetHelpController.class },
    excludeAutoConfiguration = UserDetailsServiceAutoConfiguration.class
)
@Import({ SecurityConfig.class, JwtAuthenticationFilter.class, JwtService.class })
@TestPropertySource(properties = {
    "app.cors.allowed-origins=https://safe-connect-psi.vercel.app/, http://localhost:5173/"
})
class CorsConfigurationTest {

    private static final String VERCEL_ORIGIN = "https://safe-connect-psi.vercel.app";

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean private SafetyTopicService topicService;
    @MockitoBean private LearningModuleService moduleService;
    @MockitoBean private QuickGuideService guideService;
    @MockitoBean private AwarenessArticleService articleService;
    @MockitoBean private DownloadResourceService downloadService;
    @MockitoBean private HelplineService helplineService;
    @MockitoBean private NgoService ngoService;
    @MockitoBean private GetHelpService getHelpService;

    @Test
    void allowsConfiguredVercelOriginEvenWhenConfiguredWithTrailingSlash() throws Exception {
        when(ngoService.listPublished(null)).thenReturn(List.of());
        when(getHelpService.listPublishedPortals()).thenReturn(List.of());

        mockMvc.perform(get("/api/public/support-organizations").header("Origin", VERCEL_ORIGIN))
            .andExpect(status().isOk())
            .andExpect(header().string("Access-Control-Allow-Origin", VERCEL_ORIGIN));

        mockMvc.perform(
            options("/api/public/support-organizations")
                .header("Origin", VERCEL_ORIGIN)
                .header("Access-Control-Request-Method", "GET")
                .header("Access-Control-Request-Headers", "Content-Type")
        )
            .andExpect(status().isOk())
            .andExpect(header().string("Access-Control-Allow-Origin", VERCEL_ORIGIN));

        mockMvc.perform(get("/api/public/portals").header("Origin", VERCEL_ORIGIN))
            .andExpect(status().isOk())
            .andExpect(header().string("Access-Control-Allow-Origin", VERCEL_ORIGIN));
    }

    @Test
    void rejectsUntrustedCrossOriginRequest() throws Exception {
        mockMvc.perform(
            get("/api/public/support-organizations").header("Origin", "https://untrusted.example.com")
        )
            .andExpect(status().isForbidden())
            .andExpect(header().doesNotExist("Access-Control-Allow-Origin"));
    }
}
