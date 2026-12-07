package com.safeconnect.controller;

import com.safeconnect.config.OpenApiConfig;
import com.safeconnect.dto.CommunityCommentDto;
import com.safeconnect.dto.CommunityCommentRequest;
import com.safeconnect.dto.CommunityGuidelineDto;
import com.safeconnect.dto.CommunityLikeResponse;
import com.safeconnect.dto.CommunityMessageDto;
import com.safeconnect.dto.CommunityNotificationDto;
import com.safeconnect.dto.CommunityPostRequest;
import com.safeconnect.dto.CommunityProfileDto;
import com.safeconnect.dto.CommunityProfileUpdateRequest;
import com.safeconnect.dto.MessageResponse;
import com.safeconnect.entity.CommunityEntryType;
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
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/community")
@Tag(
    name = "SakhiCircle Community",
    description = "Protected community endpoints requiring USER or ADMIN Bearer JWT"
)
@SecurityRequirement(name = OpenApiConfig.BEARER_SCHEME_NAME)
public class CommunityController {

    private final CommunityModerationService communityService;

    public CommunityController(CommunityModerationService communityService) {
        this.communityService = communityService;
    }

    @GetMapping("/messages")
    public ResponseEntity<List<CommunityMessageDto>> listMessages(
        Authentication authentication,
        @RequestParam(required = false) CommunityEntryType type,
        @RequestParam(required = false) String category,
        @RequestParam(required = false) String search
    ) {
        return ResponseEntity.ok(
            communityService.listEntriesForMember(authentication.getName(), type, category, search)
        );
    }

    @GetMapping("/messages/{id}")
    public ResponseEntity<CommunityMessageDto> getMessageDetail(
        Authentication authentication,
        @PathVariable Long id
    ) {
        return ResponseEntity.ok(communityService.getEntryDetail(authentication.getName(), id, false));
    }

    @PostMapping("/messages")
    public ResponseEntity<CommunityMessageDto> createMessage(
        Authentication authentication,
        @Valid @RequestBody CommunityPostRequest request
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
            .body(communityService.createMessage(authentication.getName(), request));
    }

    @PutMapping("/messages/{id}")
    public ResponseEntity<CommunityMessageDto> updateOwnMessage(
        Authentication authentication,
        @PathVariable Long id,
        @Valid @RequestBody CommunityPostRequest request
    ) {
        return ResponseEntity.ok(
            communityService.updateOwnMessage(id, authentication.getName(), request)
        );
    }

    @PostMapping("/messages/{id}/like")
    public ResponseEntity<CommunityLikeResponse> toggleLike(
        Authentication authentication,
        @PathVariable Long id
    ) {
        return ResponseEntity.ok(communityService.toggleLike(id, authentication.getName()));
    }

    @PostMapping("/messages/{id}/save")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<Map<String, Object>> toggleSave(
        Authentication authentication,
        @PathVariable Long id
    ) {
        return ResponseEntity.ok(communityService.toggleSave(id, authentication.getName()));
    }

    @GetMapping("/saved")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<List<CommunityMessageDto>> listSaved(Authentication authentication) {
        return ResponseEntity.ok(communityService.listSavedForMember(authentication.getName()));
    }

    @DeleteMapping("/messages/{id}")
    public ResponseEntity<MessageResponse> deleteOwnMessage(
        Authentication authentication,
        @PathVariable Long id
    ) {
        communityService.deleteOwnMessage(id, authentication.getName());
        return ResponseEntity.ok(new MessageResponse("Deleted successfully."));
    }

    @GetMapping("/notifications")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<List<CommunityNotificationDto>> listNotifications(Authentication authentication) {
        return ResponseEntity.ok(communityService.listNotifications(authentication.getName()));
    }

    @PostMapping("/messages/{id}/comments")
    public ResponseEntity<CommunityCommentDto> addComment(
        Authentication authentication,
        @PathVariable Long id,
        @Valid @RequestBody CommunityCommentRequest request
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
            .body(communityService.addComment(id, authentication.getName(), request));
    }

    @PostMapping("/messages/{id}/report")
    public ResponseEntity<CommunityMessageDto> reportMessage(
        Authentication authentication,
        @PathVariable Long id,
        @RequestBody(required = false) Map<String, String> body
    ) {
        String reason = body != null ? body.get("reason") : null;
        return ResponseEntity.ok(communityService.reportMessage(id, authentication.getName(), reason));
    }

    @PostMapping("/comments/{commentId}/report")
    public ResponseEntity<CommunityCommentDto> reportComment(
        Authentication authentication,
        @PathVariable Long commentId,
        @RequestBody(required = false) Map<String, String> body
    ) {
        String reason = body != null ? body.get("reason") : null;
        return ResponseEntity.ok(
            communityService.reportComment(commentId, authentication.getName(), reason)
        );
    }

    @GetMapping("/guidelines")
    public ResponseEntity<List<CommunityGuidelineDto>> listGuidelines() {
        return ResponseEntity.ok(communityService.listGuidelines(true));
    }

    @GetMapping("/profile")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<CommunityProfileDto> getProfile(Authentication authentication) {
        return ResponseEntity.ok(communityService.getProfile(authentication.getName()));
    }

    @PutMapping("/profile")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<CommunityProfileDto> updateProfile(
        Authentication authentication,
        @Valid @RequestBody CommunityProfileUpdateRequest request
    ) {
        return ResponseEntity.ok(communityService.updateProfile(authentication.getName(), request));
    }
}
