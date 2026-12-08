package com.safeconnect.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.safeconnect.dto.AdminOverviewDto;
import com.safeconnect.dto.AdminUserDto;
import com.safeconnect.dto.HelplineDto;
import com.safeconnect.dto.NgoDto;
import com.safeconnect.entity.Helpline;
import com.safeconnect.entity.NgoOrganization;
import com.safeconnect.entity.Role;
import com.safeconnect.entity.User;
import com.safeconnect.exception.BadRequestException;
import com.safeconnect.exception.ResourceNotFoundException;
import com.safeconnect.repository.AwarenessArticleRepository;
import com.safeconnect.repository.CommunityCommentRepository;
import com.safeconnect.repository.CommunityMessageRepository;
import com.safeconnect.repository.DownloadableResourceRepository;
import com.safeconnect.repository.HelplineRepository;
import com.safeconnect.repository.LearningModuleRepository;
import com.safeconnect.repository.NgoOrganizationRepository;
import com.safeconnect.repository.QuickSafetyGuideRepository;
import com.safeconnect.repository.SafetyTopicRepository;
import com.safeconnect.repository.UserRepository;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class AdminServicesTest {

    @Mock
    private UserRepository userRepository;
    @Mock
    private SafetyTopicRepository topicRepository;
    @Mock
    private LearningModuleRepository moduleRepository;
    @Mock
    private QuickSafetyGuideRepository guideRepository;
    @Mock
    private AwarenessArticleRepository articleRepository;
    @Mock
    private DownloadableResourceRepository downloadRepository;
    @Mock
    private HelplineRepository helplineRepository;
    @Mock
    private NgoOrganizationRepository ngoRepository;
    @Mock
    private CommunityMessageRepository communityRepository;
    @Mock
    private CommunityCommentRepository commentRepository;

    @Test
    void tcAdm19_overviewServiceAggregatesAllPlatformAndModerationCounts() {
        AdminOverviewService overviewService = new AdminOverviewService(
            userRepository,
            topicRepository,
            moduleRepository,
            guideRepository,
            articleRepository,
            downloadRepository,
            helplineRepository,
            ngoRepository,
            communityRepository,
            commentRepository
        );

        when(userRepository.countByRole(Role.USER)).thenReturn(15L);
        when(userRepository.countByBlockedTrue()).thenReturn(2L);
        when(topicRepository.count()).thenReturn(10L);
        when(topicRepository.countByPublishedTrue()).thenReturn(9L);
        when(moduleRepository.count()).thenReturn(3L);
        when(moduleRepository.countByPublishedTrue()).thenReturn(3L);
        when(guideRepository.count()).thenReturn(6L);
        when(guideRepository.countByPublishedTrue()).thenReturn(5L);
        when(articleRepository.count()).thenReturn(4L);
        when(articleRepository.countByPublishedTrue()).thenReturn(4L);
        when(downloadRepository.count()).thenReturn(3L);
        when(downloadRepository.countByPublishedTrue()).thenReturn(3L);
        when(helplineRepository.count()).thenReturn(6L);
        when(helplineRepository.countByPublishedTrue()).thenReturn(6L);
        when(ngoRepository.count()).thenReturn(2L);
        when(ngoRepository.countByPublishedTrue()).thenReturn(1L);
        when(communityRepository.count()).thenReturn(20L);
        when(communityRepository.countByReportedTrue()).thenReturn(2L);
        when(commentRepository.countByReportedTrue()).thenReturn(3L);

        AdminOverviewDto dto = overviewService.getOverview();

        assertThat(dto.getTotalUsers()).isEqualTo(15L);
        assertThat(dto.getBlockedUsers()).isEqualTo(2L);
        assertThat(dto.getPublishedTopics()).isEqualTo(9L);
        assertThat(dto.getPublishedNgos()).isEqualTo(1L);
        assertThat(dto.getTotalCommunityMessages()).isEqualTo(20L);
        assertThat(dto.getReportedMessages()).isEqualTo(5L);
    }

    @Test
    void tcAdm20_userServiceEnforcesAdminAndSelfBlockProtectionAndTogglesBlock() {
        AdminUserService userService = new AdminUserService(userRepository);

        User member = new User();
        member.setId(5L);
        member.setFullName("Riya");
        member.setUsername("member_5");
        member.setEmail("riya@example.com");
        member.setRole(Role.USER);
        member.setBlocked(false);

        User admin = new User();
        admin.setId(1L);
        admin.setFullName("Admin");
        admin.setUsername("admin");
        admin.setEmail("admin@safeconnect.local");
        admin.setRole(Role.ADMIN);

        when(userRepository.findByFullNameContainingIgnoreCaseOrUsernameContainingIgnoreCaseOrEmailContainingIgnoreCaseOrderByCreatedAtDesc("riya", "riya", "riya"))
            .thenReturn(List.of(member));
        List<AdminUserDto> searched = userService.listUsers("  riya ");
        assertThat(searched).hasSize(1);
        assertThat(searched.get(0).getUsername()).isEqualTo("member_5");
        assertThat(searched.get(0).getEmail()).isEqualTo("riya@example.com");

        when(userRepository.findById(5L)).thenReturn(Optional.of(member));
        when(userRepository.save(any(User.class))).thenAnswer(inv -> inv.getArgument(0));
        AdminUserDto blocked = userService.setBlockedStatus(5L, true, "admin@safeconnect.local");
        assertThat(blocked.isBlocked()).isTrue();

        when(userRepository.findById(1L)).thenReturn(Optional.of(admin));
        assertThatThrownBy(() -> userService.setBlockedStatus(1L, true, "other@safeconnect.local"))
            .isInstanceOf(BadRequestException.class)
            .hasMessageContaining("Administrator accounts cannot be blocked");

        when(userRepository.findById(99L)).thenReturn(Optional.empty());
        assertThatThrownBy(() -> userService.setBlockedStatus(99L, true, "admin@safeconnect.local"))
            .isInstanceOf(ResourceNotFoundException.class);
    }

    @Test
    void tcAdm21_helplineServiceRejectsUnverifiedPublishAndPersistsVerifiedCrud() {
        HelplineService helplineService = new HelplineService(helplineRepository);

        HelplineDto unverified = new HelplineDto();
        unverified.setName("Fake");
        unverified.setContactNumber("999");
        unverified.setDescription("Desc");
        unverified.setVerifiedSource(false);
        unverified.setPublished(true);

        assertThatThrownBy(() -> helplineService.create(unverified))
            .isInstanceOf(BadRequestException.class)
            .hasMessageContaining("Unverified emergency numbers cannot be published");

        HelplineDto verified = new HelplineDto();
        verified.setName("Cyber Helpline");
        verified.setContactNumber("1930");
        verified.setDescription("Report financial cyber fraud.");
        verified.setVerifiedSource(true);
        verified.setPublished(true);

        when(helplineRepository.save(any(Helpline.class))).thenAnswer(inv -> inv.getArgument(0));
        HelplineDto saved = helplineService.create(verified);
        assertThat(saved.getAuthority()).isEqualTo("Government of India");
        assertThat(saved.getCategory()).isEqualTo("Emergency");
        assertThat(saved.isPublished()).isTrue();

        Helpline entity = new Helpline();
        entity.setId(8L);
        entity.setVerifiedSource(false);
        when(helplineRepository.findById(8L)).thenReturn(Optional.of(entity));
        assertThatThrownBy(() -> helplineService.togglePublish(8L, true))
            .isInstanceOf(BadRequestException.class);

        helplineService.delete(8L);
        verify(helplineRepository).delete(entity);
    }

    @Test
    void tcAdm22_ngoServiceHandlesCreateUpdateLimitAndDeleteCleanly() {
        NgoService ngoService = new NgoService(ngoRepository);

        NgoDto req = new NgoDto();
        req.setName("Care Sakhi NGO");
        req.setServiceCategory("Counseling");
        req.setDescription("Trauma care and support.");
        req.setPublished(true);

        when(ngoRepository.save(any(NgoOrganization.class))).thenAnswer(inv -> inv.getArgument(0));
        NgoDto created = ngoService.create(req);
        assertThat(created.getAudienceFocus()).isEqualTo("Students & Professionals");

        NgoOrganization n1 = new NgoOrganization();
        n1.setName("NGO 1");
        n1.setServiceCategory("Legal");
        n1.setDescription("D1");
        n1.setPublished(true);
        NgoOrganization n2 = new NgoOrganization();
        n2.setName("NGO 2");
        n2.setServiceCategory("Shelter");
        n2.setDescription("D2");
        n2.setPublished(true);
        when(ngoRepository.findByPublishedTrueOrderByIdDesc()).thenReturn(List.of(n1, n2));

        assertThat(ngoService.listPublished(1)).hasSize(1);

        when(ngoRepository.findById(3L)).thenReturn(Optional.of(n1));
        NgoDto toggled = ngoService.togglePublish(3L, false);
        assertThat(toggled.isPublished()).isFalse();

        ngoService.delete(3L);
        verify(ngoRepository).delete(n1);
    }
}
