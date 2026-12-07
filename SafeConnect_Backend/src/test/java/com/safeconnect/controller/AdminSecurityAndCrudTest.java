package com.safeconnect.controller;

import static org.hamcrest.Matchers.containsString;
import static org.hamcrest.Matchers.not;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyBoolean;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.safeconnect.config.JwtAuthenticationFilter;
import com.safeconnect.config.JwtService;
import com.safeconnect.config.SecurityConfig;
import com.safeconnect.dto.AdminOverviewDto;
import com.safeconnect.dto.AdminUserDto;
import com.safeconnect.dto.DownloadResourceDto;
import com.safeconnect.dto.HelplineDto;
import com.safeconnect.dto.TopicDto;
import com.safeconnect.entity.Role;
import com.safeconnect.entity.User;
import com.safeconnect.exception.BadRequestException;
import com.safeconnect.service.AdminOverviewService;
import com.safeconnect.service.AdminUserService;
import com.safeconnect.service.AwarenessArticleService;
import com.safeconnect.service.CommunityModerationService;
import com.safeconnect.service.DownloadResourceService;
import com.safeconnect.service.HelplineService;
import com.safeconnect.service.LearningModuleService;
import com.safeconnect.service.NgoService;
import com.safeconnect.service.QuickGuideService;
import com.safeconnect.service.SafetyTopicService;
import java.time.LocalDateTime;
import java.util.List;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.security.servlet.UserDetailsServiceAutoConfiguration;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

@WebMvcTest(
    controllers = { AdminContentController.class, AdminManagementController.class },
    excludeAutoConfiguration = UserDetailsServiceAutoConfiguration.class
)
@Import({ SecurityConfig.class, JwtAuthenticationFilter.class, JwtService.class })
class AdminSecurityAndCrudTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private JwtService jwtService;

    @MockitoBean
    private AdminOverviewService overviewService;

    @MockitoBean
    private SafetyTopicService topicService;

    @MockitoBean
    private LearningModuleService moduleService;

    @MockitoBean
    private QuickGuideService guideService;

    @MockitoBean
    private AwarenessArticleService articleService;

    @MockitoBean
    private DownloadResourceService downloadService;

    @MockitoBean
    private HelplineService helplineService;

    @MockitoBean
    private NgoService ngoService;

    @MockitoBean
    private AdminUserService adminUserService;

    @MockitoBean
    private CommunityModerationService communityService;

    private String tokenFor(Role role, String email) {
        User user = new User();
        user.setId(role == Role.ADMIN ? 99L : 10L);
        user.setEmail(email);
        user.setFullName(role.name() + " Tester");
        user.setRole(role);
        return jwtService.generateToken(user);
    }

    @Test
    void unauthenticatedRequestsToAdminEndpointsReturn401() throws Exception {
        mockMvc.perform(get("/api/admin/overview"))
            .andExpect(status().isUnauthorized());

        mockMvc.perform(get("/api/admin/topics"))
            .andExpect(status().isUnauthorized());
    }

    @Test
    void standardUserRoleCannotAccessAdminEndpoints() throws Exception {
        String userToken = tokenFor(Role.USER, "student@example.com");

        mockMvc.perform(get("/api/admin/overview").header("Authorization", "Bearer " + userToken))
            .andExpect(status().isForbidden());

        mockMvc.perform(get("/api/admin/users").header("Authorization", "Bearer " + userToken))
            .andExpect(status().isForbidden());

        mockMvc.perform(delete("/api/admin/topics/1").header("Authorization", "Bearer " + userToken))
            .andExpect(status().isForbidden());
    }

    @Test
    void adminCanReadOverviewAndListUsersWithoutPasswordExposure() throws Exception {
        String adminToken = tokenFor(Role.ADMIN, "admin@safeconnect.local");

        AdminOverviewDto overview = new AdminOverviewDto();
        overview.setTotalUsers(5);
        overview.setBlockedUsers(1);
        overview.setTotalTopics(10);
        overview.setPublishedTopics(10);
        when(overviewService.getOverview()).thenReturn(overview);

        mockMvc.perform(get("/api/admin/overview").header("Authorization", "Bearer " + adminToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.totalUsers").value(5))
            .andExpect(jsonPath("$.totalTopics").value(10));

        AdminUserDto safeUser = new AdminUserDto(
            2L,
            "Sadhana Varma",
            "sadhana@example.com",
            "USER",
            false,
            LocalDateTime.now()
        );
        when(adminUserService.listUsers(null)).thenReturn(List.of(safeUser));

        mockMvc.perform(get("/api/admin/users").header("Authorization", "Bearer " + adminToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].email").value("sadhana@example.com"))
            .andExpect(content().string(not(containsString("passwordHash"))));
    }

    @Test
    void adminCanCreateAndPublishTopic() throws Exception {
        String adminToken = tokenFor(Role.ADMIN, "admin@safeconnect.local");

        TopicDto saved = new TopicDto();
        saved.setId(11L);
        saved.setTitle("Campus Digital Safety");
        saved.setSlug("campus-digital-safety");
        saved.setShortDescription("Campus awareness guide.");
        saved.setIntroduction("Detailed intro.");
        saved.setPublished(true);

        when(topicService.create(any(TopicDto.class))).thenReturn(saved);
        when(topicService.togglePublish(11L, false)).thenReturn(saved);

        String payload = """
            {
              "title": "Campus Digital Safety",
              "slug": "campus-digital-safety",
              "shortDescription": "Campus awareness guide.",
              "introduction": "Detailed intro.",
              "published": true
            }
            """;

        mockMvc.perform(
            post("/api/admin/topics")
                .header("Authorization", "Bearer " + adminToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(payload)
        )
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.slug").value("campus-digital-safety"));

        mockMvc.perform(
            patch("/api/admin/topics/11/publish")
                .header("Authorization", "Bearer " + adminToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"published\": false}")
        )
            .andExpect(status().isOk());
    }

    @Test
    void adminCanUploadDownloadableResourceAndUnverifiedHelplineIsRejected() throws Exception {
        String adminToken = tokenFor(Role.ADMIN, "admin@safeconnect.local");

        MockMultipartFile file = new MockMultipartFile(
            "file",
            "guide.pdf",
            "application/pdf",
            "SafeConnect guide bytes".getBytes()
        );

        DownloadResourceDto dto = new DownloadResourceDto();
        dto.setId(1L);
        dto.setTitle("Campus Checklist");
        dto.setDescription("Printable safety guide");
        dto.setFileName("guide.pdf");
        dto.setContentType("application/pdf");
        dto.setFileSizeBytes(22L);
        dto.setFormatLabel("PDF File");
        dto.setDownloadUrl("/api/public/downloads/1/file");
        dto.setPublished(true);
        dto.setCreatedAt(LocalDateTime.now());
        when(downloadService.create(eq("Campus Checklist"), eq("Printable safety guide"), eq(true), any()))
            .thenReturn(dto);

        mockMvc.perform(
            multipart("/api/admin/downloads")
                .file(file)
                .param("title", "Campus Checklist")
                .param("description", "Printable safety guide")
                .param("published", "true")
                .header("Authorization", "Bearer " + adminToken)
        )
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.fileName").value("guide.pdf"));

        when(helplineService.create(any(HelplineDto.class)))
            .thenThrow(new BadRequestException("Unverified emergency numbers cannot be published."));

        String unverifiedHelpline = """
            {
              "name": "Fake Helpline",
              "contactNumber": "999999",
              "description": "Unverified test number",
              "verifiedSource": false,
              "published": true
            }
            """;

        mockMvc.perform(
            post("/api/admin/helplines")
                .header("Authorization", "Bearer " + adminToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(unverifiedHelpline)
        )
            .andExpect(status().isBadRequest());
    }

    @Test
    void adminCanBlockUserAndDeleteCommunityMessage() throws Exception {
        String adminToken = tokenFor(Role.ADMIN, "admin@safeconnect.local");

        AdminUserDto blockedUser = new AdminUserDto(
            3L,
            "Test User",
            "test@example.com",
            "USER",
            true,
            LocalDateTime.now()
        );
        when(adminUserService.setBlockedStatus(eq(3L), eq(true), eq("admin@safeconnect.local")))
            .thenReturn(blockedUser);

        mockMvc.perform(
            patch("/api/admin/users/3/block")
                .header("Authorization", "Bearer " + adminToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"blocked\": true}")
        )
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.blocked").value(true));

        mockMvc.perform(
            delete("/api/admin/community/messages/44")
                .header("Authorization", "Bearer " + adminToken)
        )
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.message").value("Community message deleted successfully."));
    }
}
