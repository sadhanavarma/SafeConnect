package com.safeconnect.service;

import com.safeconnect.dto.AdminOverviewDto;
import com.safeconnect.entity.Role;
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
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AdminOverviewService {

    private final UserRepository userRepository;
    private final SafetyTopicRepository topicRepository;
    private final LearningModuleRepository moduleRepository;
    private final QuickSafetyGuideRepository guideRepository;
    private final AwarenessArticleRepository articleRepository;
    private final DownloadableResourceRepository downloadRepository;
    private final HelplineRepository helplineRepository;
    private final NgoOrganizationRepository ngoRepository;
    private final CommunityMessageRepository communityRepository;
    private final CommunityCommentRepository commentRepository;

    public AdminOverviewService(
        UserRepository userRepository,
        SafetyTopicRepository topicRepository,
        LearningModuleRepository moduleRepository,
        QuickSafetyGuideRepository guideRepository,
        AwarenessArticleRepository articleRepository,
        DownloadableResourceRepository downloadRepository,
        HelplineRepository helplineRepository,
        NgoOrganizationRepository ngoRepository,
        CommunityMessageRepository communityRepository,
        CommunityCommentRepository commentRepository
    ) {
        this.userRepository = userRepository;
        this.topicRepository = topicRepository;
        this.moduleRepository = moduleRepository;
        this.guideRepository = guideRepository;
        this.articleRepository = articleRepository;
        this.downloadRepository = downloadRepository;
        this.helplineRepository = helplineRepository;
        this.ngoRepository = ngoRepository;
        this.communityRepository = communityRepository;
        this.commentRepository = commentRepository;
    }

    @Transactional(readOnly = true)
    public AdminOverviewDto getOverview() {
        AdminOverviewDto dto = new AdminOverviewDto();
        dto.setTotalUsers(userRepository.countByRole(Role.USER));
        dto.setBlockedUsers(userRepository.countByBlockedTrue());
        dto.setTotalTopics(topicRepository.count());
        dto.setPublishedTopics(topicRepository.countByPublishedTrue());
        dto.setTotalModules(moduleRepository.count());
        dto.setPublishedModules(moduleRepository.countByPublishedTrue());
        dto.setTotalGuides(guideRepository.count());
        dto.setPublishedGuides(guideRepository.countByPublishedTrue());
        dto.setTotalArticles(articleRepository.count());
        dto.setPublishedArticles(articleRepository.countByPublishedTrue());
        dto.setTotalDownloads(downloadRepository.count());
        dto.setPublishedDownloads(downloadRepository.countByPublishedTrue());
        dto.setTotalHelplines(helplineRepository.count());
        dto.setPublishedHelplines(helplineRepository.countByPublishedTrue());
        dto.setTotalNgos(ngoRepository.count());
        dto.setPublishedNgos(ngoRepository.countByPublishedTrue());
        dto.setTotalCommunityMessages(communityRepository.count());
        dto.setReportedMessages(communityRepository.countByReportedTrue() + commentRepository.countByReportedTrue());
        return dto;
    }
}
