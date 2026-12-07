package com.safeconnect.controller;

import com.safeconnect.config.OpenApiConfig;
import com.safeconnect.dto.AdminUserDto;
import com.safeconnect.dto.CommunityCommentDto;
import com.safeconnect.dto.CommunityGuidelineDto;
import com.safeconnect.dto.CommunityMessageDto;
import com.safeconnect.dto.CommunityReportDto;
import com.safeconnect.dto.MessageResponse;
import com.safeconnect.entity.CommunityEntryType;
import com.safeconnect.service.AdminUserService;
import com.safeconnect.service.CommunityModerationService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
@Tag(
    name = "Admin User & Community Moderation",
    description = "Protected admin-only endpoints for user blocking, SakhiCircle moderation, reports, and guidelines (ADMIN Bearer JWT)"
)
@SecurityRequirement(name = OpenApiConfig.BEARER_SCHEME_NAME)
public class AdminManagementController {

    private final AdminUserService adminUserService;
    private final CommunityModerationService communityService;

    public AdminManagementController(
        AdminUserService adminUserService,
        CommunityModerationService communityService
    ) {
        this.adminUserService = adminUserService;
        this.communityService = communityService;
    }

    @GetMapping("/users")
    public ResponseEntity<List<AdminUserDto>> listUsers(
        @RequestParam(required = false) String search
    ) {
        return ResponseEntity.ok(adminUserService.listUsers(search));
    }

    @PatchMapping("/users/{id}/block")
    public ResponseEntity<AdminUserDto> setUserBlocked(
        @PathVariable Long id,
        @RequestBody Map<String, Boolean> body,
        Authentication authentication
    ) {
        boolean blocked = Boolean.TRUE.equals(body.get("blocked"));
        return ResponseEntity.ok(
            adminUserService.setBlockedStatus(id, blocked, authentication.getName())
        );
    }

    @GetMapping("/community/messages")
    public ResponseEntity<List<CommunityMessageDto>> listCommunityMessages(
        @RequestParam(defaultValue = "false") boolean reportedOnly,
        @RequestParam(required = false) CommunityEntryType type
    ) {
        return ResponseEntity.ok(
            type != null
                ? communityService.listMessagesForAdmin(reportedOnly, type)
                : communityService.listMessages(reportedOnly)
        );
    }

    @PatchMapping("/community/messages/{id}/dismiss-report")
    public ResponseEntity<CommunityMessageDto> dismissReport(@PathVariable Long id) {
        return ResponseEntity.ok(communityService.dismissReport(id));
    }

    @DeleteMapping("/community/messages/{id}")
    public ResponseEntity<MessageResponse> deleteCommunityMessage(@PathVariable Long id) {
        communityService.deleteMessage(id);
        return ResponseEntity.ok(new MessageResponse("Community message deleted successfully."));
    }

    @GetMapping("/community/comments")
    public ResponseEntity<List<CommunityCommentDto>> listCommunityComments(
        @RequestParam(defaultValue = "false") boolean reportedOnly
    ) {
        return ResponseEntity.ok(communityService.listCommentsForAdmin(reportedOnly));
    }

    @PatchMapping("/community/comments/{id}/dismiss-report")
    public ResponseEntity<CommunityCommentDto> dismissCommentReport(@PathVariable Long id) {
        return ResponseEntity.ok(communityService.dismissCommentReport(id));
    }

    @DeleteMapping("/community/comments/{id}")
    public ResponseEntity<MessageResponse> deleteCommunityComment(@PathVariable Long id) {
        communityService.deleteComment(id);
        return ResponseEntity.ok(new MessageResponse("Community comment deleted successfully."));
    }

    @GetMapping("/community/reports")
    public ResponseEntity<List<CommunityReportDto>> listCommunityReports(
        @RequestParam(required = false) String status
    ) {
        return ResponseEntity.ok(communityService.listReports(status));
    }

    @GetMapping("/community/guidelines")
    public ResponseEntity<List<CommunityGuidelineDto>> listCommunityGuidelines() {
        return ResponseEntity.ok(communityService.listGuidelines(false));
    }

    @PostMapping("/community/guidelines")
    public ResponseEntity<CommunityGuidelineDto> createCommunityGuideline(
        @Valid @RequestBody CommunityGuidelineDto request
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
            .body(communityService.createGuideline(request));
    }

    @PutMapping("/community/guidelines/{id}")
    public ResponseEntity<CommunityGuidelineDto> updateCommunityGuideline(
        @PathVariable Long id,
        @Valid @RequestBody CommunityGuidelineDto request
    ) {
        return ResponseEntity.ok(communityService.updateGuideline(id, request));
    }

    @DeleteMapping("/community/guidelines/{id}")
    public ResponseEntity<MessageResponse> deleteCommunityGuideline(@PathVariable Long id) {
        communityService.deleteGuideline(id);
        return ResponseEntity.ok(new MessageResponse("Community guideline deleted successfully."));
    }
}
