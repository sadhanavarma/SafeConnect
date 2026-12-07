package com.safeconnect.controller;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.safeconnect.config.JwtAuthenticationFilter;
import com.safeconnect.config.JwtService;
import com.safeconnect.config.SecurityConfig;
import com.safeconnect.dto.CommunityCommentDto;
import com.safeconnect.dto.CommunityLikeResponse;
import com.safeconnect.dto.CommunityMessageDto;
import com.safeconnect.dto.CommunityProfileDto;
import com.safeconnect.dto.CommunityProfileUpdateRequest;
import com.safeconnect.entity.CommunityEntryType;
import com.safeconnect.entity.Role;
import com.safeconnect.entity.User;
import com.safeconnect.service.AdminUserService;
import com.safeconnect.service.CommunityModerationService;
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
class SakhiCircleModuleSecurityTest {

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
        user.setFullName(role.name() + " Tester");
        user.setRole(role);
        return jwtService.generateToken(user);
    }

    @Test
    void tcSc19_beanValidationRejectsBlankPostCommentAndProfileUpdatesWith400() throws Exception {
        String userToken = tokenFor(Role.USER, "member@example.com");

        mockMvc.perform(post("/api/community/messages")
            .header("Authorization", "Bearer " + userToken)
            .contentType(MediaType.APPLICATION_JSON)
            .content("{\"entryType\":\"STORY\",\"content\":\"   \"}"))
            .andExpect(status().isBadRequest());

        mockMvc.perform(post("/api/community/messages/1/comments")
            .header("Authorization", "Bearer " + userToken)
            .contentType(MediaType.APPLICATION_JSON)
            .content("{\"content\":\"\"}"))
            .andExpect(status().isBadRequest());

        mockMvc.perform(put("/api/community/profile")
            .header("Authorization", "Bearer " + userToken)
            .contentType(MediaType.APPLICATION_JSON)
            .content("{\"fullName\":\"A\",\"profileBio\":\"Too short name\"}"))
            .andExpect(status().isBadRequest());
    }

    @Test
    void tcSc20_userAndAdminEndpointsEnforceStrictRoleIsolationAndUnauthorized401() throws Exception {
        String userToken = tokenFor(Role.USER, "member@example.com");
        String adminToken = tokenFor(Role.ADMIN, "admin@safeconnect.local");

        // Unauthenticated requests to SakhiCircle & Admin moderation -> 401
        mockMvc.perform(get("/api/community/saved")).andExpect(status().isUnauthorized());
        mockMvc.perform(get("/api/community/notifications")).andExpect(status().isUnauthorized());
        mockMvc.perform(get("/api/admin/community/messages")).andExpect(status().isUnauthorized());

        // USER cannot invoke Admin moderation endpoints -> 403
        mockMvc.perform(get("/api/admin/community/messages")
            .header("Authorization", "Bearer " + userToken))
            .andExpect(status().isForbidden());
        mockMvc.perform(patch("/api/admin/community/messages/1/dismiss-report")
            .header("Authorization", "Bearer " + userToken))
            .andExpect(status().isForbidden());
        mockMvc.perform(delete("/api/admin/community/comments/5")
            .header("Authorization", "Bearer " + userToken))
            .andExpect(status().isForbidden());
        mockMvc.perform(post("/api/admin/community/guidelines")
            .header("Authorization", "Bearer " + userToken)
            .contentType(MediaType.APPLICATION_JSON)
            .content("{\"title\":\"Rule\",\"description\":\"Desc\"}"))
            .andExpect(status().isForbidden());

        // ADMIN cannot update USER-only profile -> 403
        mockMvc.perform(put("/api/community/profile")
            .header("Authorization", "Bearer " + adminToken)
            .contentType(MediaType.APPLICATION_JSON)
            .content("{\"fullName\":\"Admin Name\",\"profileBio\":\"Bio\"}"))
            .andExpect(status().isForbidden());

        // ADMIN can moderate reported queue and comments -> 200
        CommunityMessageDto adminDto = new CommunityMessageDto();
        adminDto.setId(5L);
        adminDto.setReported(false);
        when(communityService.dismissReport(5L)).thenReturn(adminDto);

        CommunityCommentDto commentDto = new CommunityCommentDto();
        commentDto.setId(9L);
        commentDto.setReported(false);
        when(communityService.dismissCommentReport(9L)).thenReturn(commentDto);

        mockMvc.perform(patch("/api/admin/community/messages/5/dismiss-report")
            .header("Authorization", "Bearer " + adminToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.reported").value(false));

        mockMvc.perform(patch("/api/admin/community/comments/9/dismiss-report")
            .header("Authorization", "Bearer " + adminToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.reported").value(false));

        mockMvc.perform(delete("/api/admin/community/comments/9")
            .header("Authorization", "Bearer " + adminToken))
            .andExpect(status().isOk());
        verify(communityService).deleteComment(9L);
    }

    @Test
    void tcSc21_authenticatedUserStoryQuestionUnlikeUnsaveDeleteAndProfileUpdateWork() throws Exception {
        String userToken = tokenFor(Role.USER, "member@example.com");

        when(communityService.listEntriesForMember("member@example.com", CommunityEntryType.STORY, "Personal Growth", "hope"))
            .thenReturn(List.of());
        when(communityService.toggleLike(2L, "member@example.com"))
            .thenReturn(new CommunityLikeResponse(2L, 0L, false));
        when(communityService.toggleSave(2L, "member@example.com"))
            .thenReturn(Map.of("messageId", 2L, "savedByCurrentUser", false));

        CommunityProfileDto updatedProfile = new CommunityProfileDto();
        updatedProfile.setId(10L);
        updatedProfile.setFullName("Kavya Updated");
        updatedProfile.setProfileBio("Supporting peers safely.");
        when(communityService.updateProfile(eq("member@example.com"), any(CommunityProfileUpdateRequest.class)))
            .thenReturn(updatedProfile);

        mockMvc.perform(get("/api/community/messages?type=STORY&category=Personal%20Growth&search=hope")
            .header("Authorization", "Bearer " + userToken))
            .andExpect(status().isOk());

        mockMvc.perform(post("/api/community/messages/2/like")
            .header("Authorization", "Bearer " + userToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.likedByCurrentUser").value(false))
            .andExpect(jsonPath("$.likeCount").value(0));

        mockMvc.perform(post("/api/community/messages/2/save")
            .header("Authorization", "Bearer " + userToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.savedByCurrentUser").value(false));

        mockMvc.perform(put("/api/community/profile")
            .header("Authorization", "Bearer " + userToken)
            .contentType(MediaType.APPLICATION_JSON)
            .content("{\"fullName\":\"Kavya Updated\",\"profileBio\":\"Supporting peers safely.\"}"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.fullName").value("Kavya Updated"));

        mockMvc.perform(delete("/api/community/messages/2")
            .header("Authorization", "Bearer " + userToken))
            .andExpect(status().isOk());
        verify(communityService).deleteOwnMessage(2L, "member@example.com");
    }
}
