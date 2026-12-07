package com.safeconnect.controller;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.safeconnect.config.JwtAuthenticationFilter;
import com.safeconnect.config.JwtService;
import com.safeconnect.config.SecurityConfig;
import com.safeconnect.dto.CommunityCommentDto;
import com.safeconnect.dto.CommunityCommentRequest;
import com.safeconnect.dto.CommunityGuidelineDto;
import com.safeconnect.dto.CommunityLikeResponse;
import com.safeconnect.dto.CommunityMessageDto;
import com.safeconnect.dto.CommunityPostRequest;
import com.safeconnect.dto.CommunityProfileDto;
import com.safeconnect.dto.CommunityReportDto;
import com.safeconnect.entity.CommunityEntryType;
import com.safeconnect.entity.ReportTargetType;
import com.safeconnect.entity.Role;
import com.safeconnect.entity.User;
import com.safeconnect.service.AdminUserService;
import com.safeconnect.service.CommunityModerationService;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.security.servlet.UserDetailsServiceAutoConfiguration;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

@WebMvcTest(
    controllers = { CommunityController.class, AdminManagementController.class },
    excludeAutoConfiguration = UserDetailsServiceAutoConfiguration.class
)
@Import({ SecurityConfig.class, JwtAuthenticationFilter.class, JwtService.class })
class SakhiCircleControllerSecurityTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private JwtService jwtService;

    @MockitoBean
    private CommunityModerationService communityService;

    @MockitoBean
    private AdminUserService adminUserService;

    private String tokenFor(Role role, String email) {
        User user = new User();
        user.setId(role == Role.ADMIN ? 99L : 10L);
        user.setEmail(email);
        user.setFullName(role.name() + " Member");
        user.setRole(role);
        return jwtService.generateToken(user);
    }

    @Test
    void unauthorizedRequestsToProtectedCommunityApisReturn401() throws Exception {
        mockMvc.perform(get("/api/community/messages")).andExpect(status().isUnauthorized());
        mockMvc.perform(get("/api/community/guidelines")).andExpect(status().isUnauthorized());
        mockMvc.perform(get("/api/community/profile")).andExpect(status().isUnauthorized());
        mockMvc.perform(post("/api/community/messages")
            .contentType(MediaType.APPLICATION_JSON)
            .content("{\"content\":\"Hello\"}"))
            .andExpect(status().isUnauthorized());
    }

    @Test
    void authenticatedUserCanAccessFeedLikeCommentReportAndStories() throws Exception {
        String userToken = tokenFor(Role.USER, "ananya@example.com");

        CommunityMessageDto postDto = new CommunityMessageDto();
        postDto.setId(1L);
        postDto.setEntryType(CommunityEntryType.POST);
        postDto.setCategory("College Life");
        postDto.setAuthorName("Ananya");
        postDto.setContent("Campus shuttle timing update for students.");
        postDto.setCreatedAt(LocalDateTime.now());

        when(communityService.listEntriesForMember("ananya@example.com", null, null, null))
            .thenReturn(List.of(postDto));
        when(communityService.createMessage(eq("ananya@example.com"), any(CommunityPostRequest.class)))
            .thenReturn(postDto);
        when(communityService.toggleLike(1L, "ananya@example.com"))
            .thenReturn(new CommunityLikeResponse(1L, 1L, true));

        CommunityCommentDto commentDto = new CommunityCommentDto();
        commentDto.setId(11L);
        commentDto.setMessageId(1L);
        commentDto.setAuthorName("Anonymous Sakhi");
        commentDto.setAnonymous(true);
        commentDto.setContent("Thanks for sharing!");
        when(communityService.addComment(eq(1L), eq("ananya@example.com"), any(CommunityCommentRequest.class)))
            .thenReturn(commentDto);

        postDto.setReported(true);
        when(communityService.reportMessage(1L, "ananya@example.com", "Spam"))
            .thenReturn(postDto);

        mockMvc.perform(get("/api/community/messages").header("Authorization", "Bearer " + userToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].category").value("College Life"));

        mockMvc.perform(post("/api/community/messages")
            .header("Authorization", "Bearer " + userToken)
            .contentType(MediaType.APPLICATION_JSON)
            .content("""
                {
                  "entryType": "POST",
                  "category": "College Life",
                  "content": "Campus shuttle timing update for students."
                }
                """))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.id").value(1));

        mockMvc.perform(post("/api/community/messages/1/like")
            .header("Authorization", "Bearer " + userToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.likedByCurrentUser").value(true))
            .andExpect(jsonPath("$.likeCount").value(1));

        mockMvc.perform(post("/api/community/messages/1/comments")
            .header("Authorization", "Bearer " + userToken)
            .contentType(MediaType.APPLICATION_JSON)
            .content("{\"content\":\"Thanks for sharing!\",\"anonymous\":true}"))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.authorName").value("Anonymous Sakhi"));

        mockMvc.perform(post("/api/community/messages/1/report")
            .header("Authorization", "Bearer " + userToken)
            .contentType(MediaType.APPLICATION_JSON)
            .content("{\"reason\":\"Spam\"}"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.reported").value(true));
    }

    @Test
    void moderationApisRequireAdminAndAllowReviewAndGuidelinesManagement() throws Exception {
        String userToken = tokenFor(Role.USER, "ananya@example.com");
        String adminToken = tokenFor(Role.ADMIN, "admin@safeconnect.local");

        mockMvc.perform(get("/api/admin/community/reports")
            .header("Authorization", "Bearer " + userToken))
            .andExpect(status().isForbidden());

        mockMvc.perform(delete("/api/admin/community/messages/1")
            .header("Authorization", "Bearer " + userToken))
            .andExpect(status().isForbidden());

        CommunityReportDto reportDto = new CommunityReportDto();
        reportDto.setId(5L);
        reportDto.setTargetType(ReportTargetType.QUESTION);
        reportDto.setTargetId(2L);
        reportDto.setReason("Abusive content");
        reportDto.setStatus("OPEN");
        when(communityService.listReports("OPEN")).thenReturn(List.of(reportDto));

        mockMvc.perform(get("/api/admin/community/reports?status=OPEN")
            .header("Authorization", "Bearer " + adminToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].targetType").value("QUESTION"))
            .andExpect(jsonPath("$[0].status").value("OPEN"));

        CommunityGuidelineDto guideline = new CommunityGuidelineDto();
        guideline.setId(1L);
        guideline.setTitle("Respect anonymous members");
        guideline.setDescription("Never try to uncover anonymous authors.");
        guideline.setDisplayOrder(1);
        guideline.setActive(true);
        when(communityService.createGuideline(any(CommunityGuidelineDto.class))).thenReturn(guideline);

        mockMvc.perform(post("/api/admin/community/guidelines")
            .header("Authorization", "Bearer " + adminToken)
            .contentType(MediaType.APPLICATION_JSON)
            .content("""
                {
                  "title": "Respect anonymous members",
                  "description": "Never try to uncover anonymous authors.",
                  "displayOrder": 1,
                  "active": true
                }
                """))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.title").value("Respect anonymous members"));
    }

    @Test
    void savedPostsProfileAndNotificationsAllowAuthenticatedUserButForbidAdmin() throws Exception {
        String userToken = tokenFor(Role.USER, "ananya@example.com");
        String adminToken = tokenFor(Role.ADMIN, "admin@safeconnect.local");

        when(communityService.listSavedForMember("ananya@example.com")).thenReturn(List.of());
        when(communityService.toggleSave(1L, "ananya@example.com"))
            .thenReturn(Map.of("messageId", 1L, "savedByCurrentUser", true));
        CommunityProfileDto profileDto = new CommunityProfileDto();
        profileDto.setId(10L);
        profileDto.setFullName("Ananya");
        profileDto.setEmail("ananya@example.com");
        profileDto.setPosts(List.of());
        profileDto.setQuestions(List.of());
        profileDto.setStories(List.of());
        when(communityService.getProfile("ananya@example.com")).thenReturn(profileDto);
        when(communityService.listNotifications("ananya@example.com")).thenReturn(List.of());

        mockMvc.perform(get("/api/community/saved"))
            .andExpect(status().isUnauthorized());

        mockMvc.perform(get("/api/community/saved").header("Authorization", "Bearer " + userToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$").isArray());

        mockMvc.perform(post("/api/community/messages/1/save").header("Authorization", "Bearer " + userToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.savedByCurrentUser").value(true));

        mockMvc.perform(get("/api/community/profile").header("Authorization", "Bearer " + userToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.fullName").value("Ananya"));

        mockMvc.perform(get("/api/community/notifications").header("Authorization", "Bearer " + userToken))
            .andExpect(status().isOk());

        mockMvc.perform(get("/api/community/saved").header("Authorization", "Bearer " + adminToken))
            .andExpect(status().isForbidden());
        mockMvc.perform(post("/api/community/messages/1/save").header("Authorization", "Bearer " + adminToken))
            .andExpect(status().isForbidden());
        mockMvc.perform(get("/api/community/profile").header("Authorization", "Bearer " + adminToken))
            .andExpect(status().isForbidden());
        mockMvc.perform(get("/api/community/notifications").header("Authorization", "Bearer " + adminToken))
            .andExpect(status().isForbidden());
    }
}
