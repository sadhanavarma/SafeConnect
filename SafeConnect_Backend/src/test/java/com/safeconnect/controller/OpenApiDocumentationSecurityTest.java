package com.safeconnect.controller;

import static org.hamcrest.Matchers.not;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.safeconnect.config.JwtAuthenticationFilter;
import com.safeconnect.config.JwtService;
import com.safeconnect.config.OpenApiConfig;
import com.safeconnect.config.SecurityConfig;
import com.safeconnect.entity.Role;
import com.safeconnect.entity.User;
import com.safeconnect.service.AdminOverviewService;
import com.safeconnect.service.AuthService;
import com.safeconnect.service.AwarenessArticleService;
import com.safeconnect.service.CommunityModerationService;
import com.safeconnect.service.DownloadResourceService;
import com.safeconnect.service.HelplineService;
import com.safeconnect.service.LearningModuleService;
import com.safeconnect.service.NgoService;
import com.safeconnect.service.QuickGuideService;
import com.safeconnect.service.SafetyTopicService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.security.SecurityScheme;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.security.servlet.UserDetailsServiceAutoConfiguration;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

@WebMvcTest(
    controllers = { HealthController.class, AuthController.class, CommunityController.class, AdminContentController.class },
    excludeAutoConfiguration = UserDetailsServiceAutoConfiguration.class
)
@Import({ SecurityConfig.class, JwtAuthenticationFilter.class, JwtService.class, OpenApiConfig.class })
class OpenApiDocumentationSecurityTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private JwtService jwtService;

    @Autowired
    private OpenAPI openAPI;

    @MockitoBean private AuthService authService;
    @MockitoBean private CommunityModerationService communityService;
    @MockitoBean private AdminOverviewService overviewService;
    @MockitoBean private SafetyTopicService topicService;
    @MockitoBean private LearningModuleService moduleService;
    @MockitoBean private QuickGuideService guideService;
    @MockitoBean private AwarenessArticleService articleService;
    @MockitoBean private DownloadResourceService downloadService;
    @MockitoBean private HelplineService helplineService;
    @MockitoBean private NgoService ngoService;

    @Test
    void openApiConfiguresJwtBearerAuthWithoutGlobalSecurityRequirement() {
        assertNotNull(openAPI.getInfo());
        assertEquals("SafeConnect Women Safety Platform API", openAPI.getInfo().getTitle());
        SecurityScheme scheme = openAPI.getComponents().getSecuritySchemes().get(OpenApiConfig.BEARER_SCHEME_NAME);
        assertNotNull(scheme);
        assertEquals(SecurityScheme.Type.HTTP, scheme.getType());
        assertEquals("bearer", scheme.getScheme());
        assertEquals("JWT", scheme.getBearerFormat());
        assertNull(openAPI.getSecurity(), "Public routes must not inherit a global security requirement");
    }

    @Test
    void protectedControllersDeclareBearerAuthWhilePublicControllersDoNot() {
        assertNotNull(CommunityController.class.getAnnotation(SecurityRequirement.class));
        assertNotNull(AdminContentController.class.getAnnotation(SecurityRequirement.class));
        assertNotNull(AdminManagementController.class.getAnnotation(SecurityRequirement.class));
        assertNull(HealthController.class.getAnnotation(SecurityRequirement.class));
        assertNull(AuthController.class.getAnnotation(SecurityRequirement.class));
        assertNull(PublicContentController.class.getAnnotation(SecurityRequirement.class));
        assertNull(PublicStatsController.class.getAnnotation(SecurityRequirement.class));
        assertNull(GetHelpController.class.getAnnotation(SecurityRequirement.class));
    }

    @Test
    void swaggerRoutesArePermittedWhileAdminAndCommunityRemainSecured() throws Exception {
        mockMvc.perform(get("/v3/api-docs")).andExpect(status().is(not(401))).andExpect(status().is(not(403)));
        mockMvc.perform(get("/swagger-ui/index.html")).andExpect(status().is(not(401))).andExpect(status().is(not(403)));
        mockMvc.perform(get("/swagger-ui.html")).andExpect(status().is(not(401))).andExpect(status().is(not(403)));

        mockMvc.perform(get("/api/admin/overview")).andExpect(status().isUnauthorized());
        mockMvc.perform(get("/api/community/messages")).andExpect(status().isUnauthorized());

        User regularUser = new User();
        regularUser.setId(10L);
        regularUser.setEmail("member@safeconnect.local");
        regularUser.setRole(Role.USER);
        String userToken = jwtService.generateToken(regularUser);

        mockMvc.perform(get("/api/admin/overview").header("Authorization", "Bearer " + userToken))
            .andExpect(status().isForbidden());
    }
}
