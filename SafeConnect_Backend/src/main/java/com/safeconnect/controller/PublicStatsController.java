package com.safeconnect.controller;

import com.safeconnect.dto.PlatformStatsResponse;
import com.safeconnect.entity.Role;
import com.safeconnect.repository.CommunityMessageRepository;
import com.safeconnect.repository.NgoOrganizationRepository;
import com.safeconnect.repository.UserRepository;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/public")
@Tag(name = "Public Platform Stats", description = "Public SafeConnect platform summary metrics")
public class PublicStatsController {

    private final UserRepository userRepository;
    private final NgoOrganizationRepository ngoRepository;
    private final CommunityMessageRepository communityRepository;

    public PublicStatsController(
        UserRepository userRepository,
        NgoOrganizationRepository ngoRepository,
        CommunityMessageRepository communityRepository
    ) {
        this.userRepository = userRepository;
        this.ngoRepository = ngoRepository;
        this.communityRepository = communityRepository;
    }

    @GetMapping("/stats")
    public ResponseEntity<PlatformStatsResponse> getPlatformStats() {
        long registeredUsers = userRepository.countByRole(Role.USER);
        long partnerNgos = ngoRepository.countByPublishedTrue();
        long issuesReported = communityRepository.countByReportedTrue();
        return ResponseEntity.ok(new PlatformStatsResponse(registeredUsers, partnerNgos, issuesReported, 0L));
    }
}
