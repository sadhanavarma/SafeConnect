package com.safeconnect.service;

import com.safeconnect.dto.CommunityCommentDto;
import com.safeconnect.dto.CommunityCommentRequest;
import com.safeconnect.dto.CommunityGuidelineDto;
import com.safeconnect.dto.CommunityLikeResponse;
import com.safeconnect.dto.CommunityMessageDto;
import com.safeconnect.dto.CommunityNotificationDto;
import com.safeconnect.dto.CommunityPostRequest;
import com.safeconnect.dto.CommunityProfileDto;
import com.safeconnect.dto.CommunityProfileUpdateRequest;
import com.safeconnect.dto.CommunityReportDto;
import com.safeconnect.entity.CommunityComment;
import com.safeconnect.entity.CommunityEntryType;
import com.safeconnect.entity.CommunityGuideline;
import com.safeconnect.entity.CommunityLike;
import com.safeconnect.entity.CommunityMessage;
import com.safeconnect.entity.CommunityReport;
import com.safeconnect.entity.CommunitySavedPost;
import com.safeconnect.entity.ReportTargetType;
import com.safeconnect.entity.User;
import com.safeconnect.exception.BadRequestException;
import com.safeconnect.exception.ResourceNotFoundException;
import com.safeconnect.repository.CommunityCommentRepository;
import com.safeconnect.repository.CommunityGuidelineRepository;
import com.safeconnect.repository.CommunityLikeRepository;
import com.safeconnect.repository.CommunityMessageRepository;
import com.safeconnect.repository.CommunityReportRepository;
import com.safeconnect.repository.CommunitySavedPostRepository;
import com.safeconnect.repository.UserRepository;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;
import java.util.regex.Pattern;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CommunityModerationService {

    public static final Set<String> POST_CATEGORIES = Set.of(
        "College Life",
        "Women's Safety",
        "Cyber Safety",
        "Personal Experiences",
        "General Discussion"
    );

    public static final Set<String> QUESTION_CATEGORIES = Set.of(
        "Personal Safety",
        "Cyber Safety",
        "College Life",
        "Relationships and Boundaries",
        "Mental Well-being",
        "General Guidance"
    );

    public static final Set<String> STORY_CATEGORIES = Set.of(
        "My College Experience",
        "Overcoming Challenges",
        "Personal Growth",
        "Women's Safety Awareness",
        "Inspirational Stories"
    );

    private static final Pattern REPEATED_CHAR_SPAM = Pattern.compile("(.)\\1{24,}");
    private static final Pattern ABUSIVE_LANGUAGE_PATTERN = Pattern.compile(
        "\\b(fuck|shit|bitch|asshole|slut|whore|bastard|dick|cunt|motherfucker)\\b",
        Pattern.CASE_INSENSITIVE
    );

    private final CommunityMessageRepository messageRepository;
    private final CommunityCommentRepository commentRepository;
    private final CommunityLikeRepository likeRepository;
    private final CommunityReportRepository reportRepository;
    private final CommunityGuidelineRepository guidelineRepository;
    private final CommunitySavedPostRepository savedPostRepository;
    private final UserRepository userRepository;

    public CommunityModerationService(
        CommunityMessageRepository messageRepository,
        CommunityCommentRepository commentRepository,
        CommunityLikeRepository likeRepository,
        CommunityReportRepository reportRepository,
        CommunityGuidelineRepository guidelineRepository,
        CommunitySavedPostRepository savedPostRepository,
        UserRepository userRepository
    ) {
        this.messageRepository = messageRepository;
        this.commentRepository = commentRepository;
        this.likeRepository = likeRepository;
        this.reportRepository = reportRepository;
        this.guidelineRepository = guidelineRepository;
        this.savedPostRepository = savedPostRepository;
        this.userRepository = userRepository;
    }

    // --- Admin / Legacy Listing ---

    @Transactional(readOnly = true)
    public List<CommunityMessageDto> listMessages(boolean reportedOnly) {
        return listMessagesForAdmin(reportedOnly, null);
    }

    @Transactional(readOnly = true)
    public List<CommunityMessageDto> listMessagesForAdmin(
        boolean reportedOnly,
        CommunityEntryType entryType
    ) {
        List<CommunityMessage> list = reportedOnly
            ? messageRepository.findByReportedTrueOrderByCreatedAtDesc()
            : messageRepository.findAllByOrderByCreatedAtDesc();

        return list.stream()
            .filter(msg -> entryType == null || msg.getEntryType() == entryType)
            .map(msg -> toDto(msg, null, true, true))
            .toList();
    }

    // --- Member Listing & Detail ---

    @Transactional(readOnly = true)
    public List<CommunityMessageDto> listEntriesForMember(
        String viewerEmail,
        CommunityEntryType entryType,
        String category,
        String search
    ) {
        User viewer = getActiveUser(viewerEmail);
        List<CommunityMessage> list = entryType != null
            ? messageRepository.findByEntryTypeOrderByCreatedAtDesc(entryType)
            : messageRepository.findAllByOrderByCreatedAtDesc();

        String normalizedCategory = category != null ? category.trim() : "";
        String normalizedSearch = search != null ? search.trim().toLowerCase() : "";

        return list.stream()
            .filter(msg -> normalizedCategory.isEmpty()
                || "All".equalsIgnoreCase(normalizedCategory)
                || (msg.getCategory() != null && msg.getCategory().equalsIgnoreCase(normalizedCategory)))
            .filter(msg -> {
                if (normalizedSearch.isEmpty()) {
                    return true;
                }
                boolean titleMatch = msg.getTitle() != null && msg.getTitle().toLowerCase().contains(normalizedSearch);
                boolean contentMatch = msg.getContent() != null && msg.getContent().toLowerCase().contains(normalizedSearch);
                boolean catMatch = msg.getCategory() != null && msg.getCategory().toLowerCase().contains(normalizedSearch);
                return titleMatch || contentMatch || catMatch;
            })
            .map(msg -> toDto(msg, viewer, true, false))
            .toList();
    }

    @Transactional(readOnly = true)
    public CommunityMessageDto getEntryDetail(String viewerEmail, Long messageId, boolean forAdmin) {
        User viewer = getActiveUser(viewerEmail);
        CommunityMessage msg = messageRepository.findById(messageId)
            .orElseThrow(() -> new ResourceNotFoundException("Community item not found."));
        return toDto(msg, viewer, true, forAdmin);
    }

    // --- Create Post / Question / Story ---

    @Transactional
    public CommunityMessageDto createMessage(String authorEmail, CommunityPostRequest request) {
        User author = getActiveUser(authorEmail);

        CommunityEntryType entryType = request.getEntryType() != null
            ? request.getEntryType()
            : CommunityEntryType.POST;

        String cleanTitle = request.getTitle() != null ? request.getTitle().trim() : null;
        if (cleanTitle != null && cleanTitle.isEmpty()) {
            cleanTitle = null;
        }
        String cleanContent = request.getContent() != null ? request.getContent().trim() : "";

        validateSafeText(cleanTitle);
        validateSafeText(cleanContent);
        preventDuplicateFlood(author.getId(), cleanContent);

        String resolvedCategory = resolveCategory(entryType, request.getCategory());

        CommunityMessage msg = new CommunityMessage();
        msg.setAuthor(author);
        msg.setEntryType(entryType);
        msg.setCategory(resolvedCategory);
        msg.setTitle(cleanTitle);
        msg.setContent(cleanContent);
        msg.setAnonymous(request.isAnonymous());
        msg.setReported(false);

        return toDto(messageRepository.save(msg), author, false, false);
    }

    @Transactional
    public CommunityMessageDto updateOwnMessage(
        Long id,
        String userEmail,
        CommunityPostRequest request
    ) {
        User user = getActiveUser(userEmail);
        CommunityMessage msg = messageRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Community item not found."));
        if (!msg.getAuthor().getId().equals(user.getId())) {
            throw new BadRequestException("You can only edit your own posts.");
        }

        CommunityEntryType entryType = msg.getEntryType() != null
            ? msg.getEntryType()
            : CommunityEntryType.POST;

        String cleanTitle = request.getTitle() != null ? request.getTitle().trim() : null;
        if (cleanTitle != null && cleanTitle.isEmpty()) {
            cleanTitle = null;
        }
        String cleanContent = request.getContent() != null ? request.getContent().trim() : "";

        validateSafeText(cleanTitle);
        validateSafeText(cleanContent);

        msg.setCategory(resolveCategory(entryType, request.getCategory()));
        msg.setTitle(cleanTitle);
        msg.setContent(cleanContent);
        msg.setAnonymous(request.isAnonymous());

        return toDto(messageRepository.save(msg), user, true, false);
    }

    // --- Likes ---

    @Transactional
    public CommunityLikeResponse toggleLike(Long messageId, String userEmail) {
        User user = getActiveUser(userEmail);
        CommunityMessage msg = messageRepository.findById(messageId)
            .orElseThrow(() -> new ResourceNotFoundException("Community item not found."));

        Optional<CommunityLike> existing = likeRepository.findByMessageIdAndUserId(messageId, user.getId());
        boolean likedNow;
        if (existing.isPresent()) {
            likeRepository.delete(existing.get());
            likedNow = false;
        } else {
            CommunityLike like = new CommunityLike();
            like.setMessage(msg);
            like.setUser(user);
            likeRepository.save(like);
            likedNow = true;
        }

        long count = likeRepository.countByMessageId(messageId);
        return new CommunityLikeResponse(messageId, count, likedNow);
    }

    // --- Comments, Replies & Question Answers ---

    @Transactional
    public CommunityCommentDto addComment(Long messageId, String authorEmail, CommunityCommentRequest request) {
        User author = getActiveUser(authorEmail);
        CommunityMessage msg = messageRepository.findById(messageId)
            .orElseThrow(() -> new ResourceNotFoundException("Community item not found."));

        String cleanContent = request.getContent() != null ? request.getContent().trim() : "";
        validateSafeText(cleanContent);

        CommunityComment parent = null;
        if (request.getParentCommentId() != null) {
            parent = commentRepository.findById(request.getParentCommentId())
                .orElseThrow(() -> new ResourceNotFoundException("Parent comment not found."));
            if (!parent.getMessage().getId().equals(msg.getId())) {
                throw new BadRequestException("Reply must belong to the same post or question.");
            }
            if (parent.getParentComment() != null) {
                parent = parent.getParentComment();
            }
        }

        CommunityComment comment = new CommunityComment();
        comment.setMessage(msg);
        comment.setAuthor(author);
        comment.setParentComment(parent);
        comment.setContent(cleanContent);
        comment.setAnonymous(request.isAnonymous());
        comment.setReported(false);

        return toCommentDto(commentRepository.save(comment), author, false);
    }

    // --- Reporting (Posts, Questions, Stories, Comments, Answers) ---

    @Transactional
    public CommunityMessageDto reportMessage(Long id, String reason) {
        return reportMessage(id, null, reason);
    }

    @Transactional
    public CommunityMessageDto reportMessage(Long id, String reporterEmail, String reason) {
        User reporter = reporterEmail != null ? getActiveUser(reporterEmail) : null;
        CommunityMessage msg = messageRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Community message not found."));

        String finalReason = reason != null && !reason.isBlank()
            ? reason.trim()
            : "Reported for moderator review";
        validateSafeText(finalReason);

        msg.setReported(true);
        msg.setReportReason(finalReason);
        CommunityMessage saved = messageRepository.save(msg);

        if (reporter != null) {
            CommunityReport report = new CommunityReport();
            report.setTargetType(toReportTargetType(msg.getEntryType()));
            report.setTargetId(saved.getId());
            report.setMessage(saved);
            report.setReporter(reporter);
            report.setTargetAuthor(saved.getAuthor());
            report.setTargetExcerpt(buildExcerpt(saved.getTitle(), saved.getContent()));
            report.setReason(finalReason);
            report.setStatus("OPEN");
            reportRepository.save(report);
        }

        return toDto(saved, reporter, false, false);
    }

    @Transactional
    public CommunityCommentDto reportComment(Long commentId, String reporterEmail, String reason) {
        User reporter = getActiveUser(reporterEmail);
        CommunityComment comment = commentRepository.findById(commentId)
            .orElseThrow(() -> new ResourceNotFoundException("Comment or answer not found."));

        String finalReason = reason != null && !reason.isBlank()
            ? reason.trim()
            : "Reported for moderator review";
        validateSafeText(finalReason);

        comment.setReported(true);
        comment.setReportReason(finalReason);
        CommunityComment saved = commentRepository.save(comment);

        CommunityReport report = new CommunityReport();
        ReportTargetType targetType = comment.getMessage().getEntryType() == CommunityEntryType.QUESTION
            && comment.getParentComment() == null
            ? ReportTargetType.ANSWER
            : ReportTargetType.COMMENT;
        report.setTargetType(targetType);
        report.setTargetId(saved.getId());
        report.setMessage(comment.getMessage());
        report.setComment(saved);
        report.setReporter(reporter);
        report.setTargetAuthor(saved.getAuthor());
        report.setTargetExcerpt(buildExcerpt(null, saved.getContent()));
        report.setReason(finalReason);
        report.setStatus("OPEN");
        reportRepository.save(report);

        return toCommentDto(saved, reporter, false);
    }

    // --- Admin Moderation Actions ---

    @Transactional
    public CommunityMessageDto dismissReport(Long id) {
        CommunityMessage msg = messageRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Community message not found."));
        msg.setReported(false);
        msg.setReportReason(null);

        List<CommunityReport> reports = reportRepository.findByMessageId(id);
        for (CommunityReport r : reports) {
            if (r.getComment() == null && "OPEN".equalsIgnoreCase(r.getStatus())) {
                r.setStatus("DISMISSED");
            }
        }
        reportRepository.saveAll(reports);

        return toDto(messageRepository.save(msg), null, true, true);
    }

    @Transactional
    public void deleteMessage(Long id) {
        CommunityMessage msg = messageRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Community message not found."));

        List<CommunityReport> linkedReports = reportRepository.findByMessageId(id);
        for (CommunityReport r : linkedReports) {
            r.setMessage(null);
            r.setComment(null);
            if ("OPEN".equalsIgnoreCase(r.getStatus())) {
                r.setStatus("REMOVED");
            }
        }
        reportRepository.saveAll(linkedReports);

        List<CommunityComment> comments = commentRepository.findByMessageIdOrderByCreatedAtAsc(id);
        List<CommunityComment> children = comments.stream().filter(c -> c.getParentComment() != null).toList();
        List<CommunityComment> parents = comments.stream().filter(c -> c.getParentComment() == null).toList();
        commentRepository.deleteAll(children);
        commentRepository.deleteAll(parents);

        savedPostRepository.deleteByMessageId(id);
        likeRepository.deleteByMessageId(id);
        messageRepository.delete(msg);
    }

    @Transactional
    public void deleteOwnMessage(Long id, String userEmail) {
        User user = getActiveUser(userEmail);
        CommunityMessage msg = messageRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Community entry not found."));
        if (!msg.getAuthor().getId().equals(user.getId())) {
            throw new BadRequestException("You can only delete your own posts.");
        }
        deleteMessage(id);
    }

    @Transactional
    public Map<String, Object> toggleSave(Long messageId, String userEmail) {
        User user = getActiveUser(userEmail);
        CommunityMessage msg = messageRepository.findById(messageId)
            .orElseThrow(() -> new ResourceNotFoundException("Community item not found."));

        Optional<CommunitySavedPost> existing =
            savedPostRepository.findByMessageIdAndUserId(messageId, user.getId());
        boolean savedNow;
        if (existing.isPresent()) {
            savedPostRepository.delete(existing.get());
            savedNow = false;
        } else {
            CommunitySavedPost saved = new CommunitySavedPost();
            saved.setMessage(msg);
            saved.setUser(user);
            savedPostRepository.save(saved);
            savedNow = true;
        }
        return Map.of("messageId", messageId, "savedByCurrentUser", savedNow);
    }

    @Transactional(readOnly = true)
    public List<CommunityMessageDto> listSavedForMember(String userEmail) {
        User user = getActiveUser(userEmail);
        return savedPostRepository.findByUserIdOrderByCreatedAtDesc(user.getId()).stream()
            .map(saved -> toDto(saved.getMessage(), user, true, false))
            .toList();
    }

    @Transactional(readOnly = true)
    public List<CommunityNotificationDto> listNotifications(String userEmail) {
        User user = getActiveUser(userEmail);
        List<CommunityNotificationDto> items = new ArrayList<>();

        List<CommunityComment> recentComments =
            commentRepository.findTop30ByMessageAuthorIdAndAuthorIdNotOrderByCreatedAtDesc(
                user.getId(),
                user.getId()
            );
        for (CommunityComment c : recentComments) {
            CommunityMessage parentMsg = c.getMessage();
            CommunityNotificationDto n = new CommunityNotificationDto();
            n.setId("comment-" + c.getId());
            if (parentMsg.getEntryType() == CommunityEntryType.QUESTION && c.getParentComment() == null) {
                n.setType("ANSWER");
            } else if (c.getParentComment() != null) {
                n.setType("REPLY");
            } else {
                n.setType("COMMENT");
            }
            n.setActorName(c.isAnonymous() ? "Anonymous Sakhi" : c.getAuthor().getFullName());
            n.setMessageId(parentMsg.getId());
            n.setEntryType(parentMsg.getEntryType());
            n.setTargetTitle(
                parentMsg.getTitle() != null && !parentMsg.getTitle().isBlank()
                    ? parentMsg.getTitle()
                    : buildExcerpt(null, parentMsg.getContent())
            );
            n.setExcerpt(buildExcerpt(null, c.getContent()));
            n.setCreatedAt(c.getCreatedAt());
            items.add(n);
        }

        List<CommunityLike> recentLikes =
            likeRepository.findTop30ByMessageAuthorIdAndUserIdNotOrderByCreatedAtDesc(
                user.getId(),
                user.getId()
            );
        for (CommunityLike like : recentLikes) {
            CommunityMessage parentMsg = like.getMessage();
            CommunityNotificationDto n = new CommunityNotificationDto();
            n.setId("like-" + like.getId());
            n.setType("LIKE");
            n.setActorName(like.getUser().getFullName());
            n.setMessageId(parentMsg.getId());
            n.setEntryType(parentMsg.getEntryType());
            n.setTargetTitle(
                parentMsg.getTitle() != null && !parentMsg.getTitle().isBlank()
                    ? parentMsg.getTitle()
                    : buildExcerpt(null, parentMsg.getContent())
            );
            n.setCreatedAt(like.getCreatedAt());
            items.add(n);
        }

        items.sort(Comparator.comparing(
            CommunityNotificationDto::getCreatedAt,
            Comparator.nullsLast(Comparator.reverseOrder())
        ));
        return items.size() > 30 ? items.subList(0, 30) : items;
    }

    @Transactional(readOnly = true)
    public List<CommunityCommentDto> listCommentsForAdmin(boolean reportedOnly) {
        List<CommunityComment> list = reportedOnly
            ? commentRepository.findByReportedTrueOrderByCreatedAtDesc()
            : commentRepository.findAllByOrderByCreatedAtDesc();

        return list.stream().map(c -> toCommentDto(c, null, true)).toList();
    }

    @Transactional
    public CommunityCommentDto dismissCommentReport(Long commentId) {
        CommunityComment comment = commentRepository.findById(commentId)
            .orElseThrow(() -> new ResourceNotFoundException("Comment or answer not found."));
        comment.setReported(false);
        comment.setReportReason(null);

        List<CommunityReport> reports = reportRepository.findByCommentId(commentId);
        for (CommunityReport r : reports) {
            if ("OPEN".equalsIgnoreCase(r.getStatus())) {
                r.setStatus("DISMISSED");
            }
        }
        reportRepository.saveAll(reports);

        return toCommentDto(commentRepository.save(comment), null, true);
    }

    @Transactional
    public void deleteComment(Long commentId) {
        CommunityComment comment = commentRepository.findById(commentId)
            .orElseThrow(() -> new ResourceNotFoundException("Comment or answer not found."));

        List<CommunityComment> childReplies = commentRepository.findByParentCommentIdOrderByCreatedAtAsc(commentId);
        for (CommunityComment child : childReplies) {
            archiveReportsForComment(child.getId());
        }
        archiveReportsForComment(commentId);

        commentRepository.deleteAll(childReplies);
        commentRepository.delete(comment);
    }

    @Transactional(readOnly = true)
    public List<CommunityReportDto> listReports(String status) {
        List<CommunityReport> reports = (status != null && !status.isBlank() && !"ALL".equalsIgnoreCase(status))
            ? reportRepository.findByStatusOrderByCreatedAtDesc(status.trim().toUpperCase())
            : reportRepository.findAllByOrderByCreatedAtDesc();

        return reports.stream().map(this::toReportDto).toList();
    }

    // --- User Profile ---

    @Transactional(readOnly = true)
    public CommunityProfileDto getProfile(String userEmail) {
        User user = getActiveUser(userEmail);
        List<CommunityMessage> mine = messageRepository.findByAuthorIdOrderByCreatedAtDesc(user.getId());

        CommunityProfileDto dto = new CommunityProfileDto();
        dto.setId(user.getId());
        dto.setFullName(user.getFullName());
        dto.setEmail(user.getEmail());
        dto.setProfileBio(user.getProfileBio());
        dto.setCreatedAt(user.getCreatedAt());
        dto.setPosts(mine.stream()
            .filter(m -> m.getEntryType() == null || m.getEntryType() == CommunityEntryType.POST)
            .map(m -> toDto(m, user, false, false))
            .toList());
        dto.setQuestions(mine.stream()
            .filter(m -> m.getEntryType() == CommunityEntryType.QUESTION)
            .map(m -> toDto(m, user, false, false))
            .toList());
        dto.setStories(mine.stream()
            .filter(m -> m.getEntryType() == CommunityEntryType.STORY)
            .map(m -> toDto(m, user, false, false))
            .toList());
        return dto;
    }

    @Transactional
    public CommunityProfileDto updateProfile(String userEmail, CommunityProfileUpdateRequest request) {
        User user = getActiveUser(userEmail);
        String cleanName = request.getFullName().trim();
        String cleanBio = request.getProfileBio() != null ? request.getProfileBio().trim() : null;
        validateSafeText(cleanName);
        validateSafeText(cleanBio);

        user.setFullName(cleanName);
        user.setProfileBio(cleanBio != null && !cleanBio.isEmpty() ? cleanBio : null);
        userRepository.save(user);
        return getProfile(userEmail);
    }

    // --- Community Guidelines ---

    @Transactional(readOnly = true)
    public List<CommunityGuidelineDto> listGuidelines(boolean activeOnly) {
        List<CommunityGuideline> list = activeOnly
            ? guidelineRepository.findByActiveTrueOrderByDisplayOrderAscIdAsc()
            : guidelineRepository.findAllByOrderByDisplayOrderAscIdAsc();
        return list.stream().map(this::toGuidelineDto).toList();
    }

    @Transactional
    public CommunityGuidelineDto createGuideline(CommunityGuidelineDto dto) {
        CommunityGuideline entity = new CommunityGuideline();
        entity.setTitle(dto.getTitle().trim());
        entity.setDescription(dto.getDescription().trim());
        entity.setDisplayOrder(dto.getDisplayOrder() > 0 ? dto.getDisplayOrder() : 1);
        entity.setActive(dto.isActive());
        return toGuidelineDto(guidelineRepository.save(entity));
    }

    @Transactional
    public CommunityGuidelineDto updateGuideline(Long id, CommunityGuidelineDto dto) {
        CommunityGuideline entity = guidelineRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Community guideline not found."));
        entity.setTitle(dto.getTitle().trim());
        entity.setDescription(dto.getDescription().trim());
        entity.setDisplayOrder(dto.getDisplayOrder() > 0 ? dto.getDisplayOrder() : entity.getDisplayOrder());
        entity.setActive(dto.isActive());
        return toGuidelineDto(guidelineRepository.save(entity));
    }

    @Transactional
    public void deleteGuideline(Long id) {
        CommunityGuideline entity = guidelineRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Community guideline not found."));
        guidelineRepository.delete(entity);
    }

    // --- Helpers ---

    private User getActiveUser(String email) {
        User user = userRepository.findByEmailIgnoreCase(email)
            .orElseThrow(() -> new ResourceNotFoundException("User account not found."));
        if (user.isBlocked()) {
            throw new BadRequestException("Your account is currently suspended from participating in SakhiCircle.");
        }
        return user;
    }

    private String resolveCategory(CommunityEntryType entryType, String requestedCategory) {
        String candidate = requestedCategory != null ? requestedCategory.trim() : "";
        if (candidate.isEmpty()) {
            return null;
        }

        for (Set<String> group : List.of(POST_CATEGORIES, QUESTION_CATEGORIES, STORY_CATEGORIES)) {
            for (String valid : group) {
                if (valid.equalsIgnoreCase(candidate)) {
                    return valid;
                }
            }
        }
        throw new BadRequestException("Please choose a valid category for this section.");
    }

    private void validateSafeText(String text) {
        if (text == null || text.isBlank()) {
            return;
        }
        if (REPEATED_CHAR_SPAM.matcher(text).find()) {
            throw new BadRequestException("Message looks like repetitive spam. Please enter genuine content.");
        }
        if (ABUSIVE_LANGUAGE_PATTERN.matcher(text).find()) {
            throw new BadRequestException(
                "Your text contains language that violates SakhiCircle's respectful community guidelines."
            );
        }
    }

    private void preventDuplicateFlood(Long authorId, String content) {
        List<CommunityMessage> recent = messageRepository.findByAuthorIdOrderByCreatedAtDesc(authorId);
        if (!recent.isEmpty()) {
            CommunityMessage latest = recent.get(0);
            if (latest.getCreatedAt() != null
                && latest.getCreatedAt().isAfter(LocalDateTime.now().minusSeconds(15))
                && latest.getContent() != null
                && latest.getContent().trim().equalsIgnoreCase(content)) {
                throw new BadRequestException("Duplicate post detected. Please wait a moment before posting again.");
            }
        }
    }

    private void archiveReportsForComment(Long commentId) {
        List<CommunityReport> linkedReports = reportRepository.findByCommentId(commentId);
        for (CommunityReport r : linkedReports) {
            r.setComment(null);
            r.setMessage(null);
            if ("OPEN".equalsIgnoreCase(r.getStatus())) {
                r.setStatus("REMOVED");
            }
        }
        reportRepository.saveAll(linkedReports);
    }

    private ReportTargetType toReportTargetType(CommunityEntryType entryType) {
        if (entryType == null) {
            return ReportTargetType.POST;
        }
        return switch (entryType) {
            case POST -> ReportTargetType.POST;
            case QUESTION -> ReportTargetType.QUESTION;
            case STORY -> ReportTargetType.STORY;
        };
    }

    private String buildExcerpt(String title, String content) {
        String combined = (title != null && !title.isBlank())
            ? title.trim() + " — " + (content != null ? content.trim() : "")
            : (content != null ? content.trim() : "");
        return combined.length() > 260 ? combined.substring(0, 257) + "..." : combined;
    }

    private CommunityMessageDto toDto(
        CommunityMessage msg,
        User currentUser,
        boolean includeComments,
        boolean forAdmin
    ) {
        User author = msg.getAuthor();
        boolean isMine = currentUser != null && author.getId().equals(currentUser.getId());
        boolean hideIdentity = msg.isAnonymous() && !forAdmin;

        CommunityMessageDto dto = new CommunityMessageDto();
        dto.setId(msg.getId());
        dto.setEntryType(msg.getEntryType() != null ? msg.getEntryType() : CommunityEntryType.POST);
        dto.setCategory(msg.getCategory());
        dto.setAuthorId(hideIdentity ? null : author.getId());
        dto.setAuthorName(hideIdentity ? "Anonymous Sakhi" : author.getFullName());
        dto.setAuthorEmail(forAdmin ? author.getEmail() : null);
        dto.setAuthorBlocked(author.isBlocked());
        dto.setAnonymous(msg.isAnonymous());
        dto.setMine(isMine);
        dto.setTitle(msg.getTitle());
        dto.setContent(msg.getContent());
        dto.setLikeCount(likeRepository.countByMessageId(msg.getId()));
        dto.setLikedByCurrentUser(
            currentUser != null && likeRepository.existsByMessageIdAndUserId(msg.getId(), currentUser.getId())
        );
        dto.setSavedByCurrentUser(
            currentUser != null && savedPostRepository.existsByMessageIdAndUserId(msg.getId(), currentUser.getId())
        );

        List<CommunityComment> rawComments = commentRepository.findByMessageIdOrderByCreatedAtAsc(msg.getId());
        dto.setCommentCount(rawComments.size());
        if (includeComments) {
            dto.setComments(buildCommentTree(rawComments, currentUser, forAdmin));
        }

        dto.setReported(msg.isReported());
        dto.setReportReason(msg.getReportReason());
        dto.setCreatedAt(msg.getCreatedAt());
        return dto;
    }

    private List<CommunityCommentDto> buildCommentTree(
        List<CommunityComment> flatComments,
        User currentUser,
        boolean forAdmin
    ) {
        Map<Long, CommunityCommentDto> topLevel = new LinkedHashMap<>();
        List<CommunityComment> replies = new ArrayList<>();

        for (CommunityComment c : flatComments) {
            if (c.getParentComment() == null) {
                topLevel.put(c.getId(), toCommentDto(c, currentUser, forAdmin));
            } else {
                replies.add(c);
            }
        }

        for (CommunityComment reply : replies) {
            CommunityCommentDto parentDto = topLevel.get(reply.getParentComment().getId());
            if (parentDto != null) {
                parentDto.getReplies().add(toCommentDto(reply, currentUser, forAdmin));
            }
        }

        return new ArrayList<>(topLevel.values());
    }

    private CommunityCommentDto toCommentDto(CommunityComment comment, User currentUser, boolean forAdmin) {
        User author = comment.getAuthor();
        boolean isMine = currentUser != null && author.getId().equals(currentUser.getId());
        boolean hideIdentity = comment.isAnonymous() && !forAdmin;

        CommunityCommentDto dto = new CommunityCommentDto();
        dto.setId(comment.getId());
        dto.setMessageId(comment.getMessage().getId());
        dto.setParentCommentId(comment.getParentComment() != null ? comment.getParentComment().getId() : null);
        dto.setAuthorId(hideIdentity ? null : author.getId());
        dto.setAuthorName(hideIdentity ? "Anonymous Sakhi" : author.getFullName());
        dto.setAuthorEmail(forAdmin ? author.getEmail() : null);
        dto.setAuthorBlocked(author.isBlocked());
        dto.setAnonymous(comment.isAnonymous());
        dto.setMine(isMine);
        dto.setContent(comment.getContent());
        dto.setReported(comment.isReported());
        dto.setReportReason(comment.getReportReason());
        dto.setCreatedAt(comment.getCreatedAt());
        return dto;
    }

    private CommunityReportDto toReportDto(CommunityReport report) {
        CommunityReportDto dto = new CommunityReportDto();
        dto.setId(report.getId());
        dto.setTargetType(report.getTargetType());
        dto.setTargetId(report.getTargetId());
        dto.setMessageId(report.getMessage() != null ? report.getMessage().getId() : null);
        dto.setCommentId(report.getComment() != null ? report.getComment().getId() : null);
        dto.setTargetExcerpt(report.getTargetExcerpt());
        dto.setReporterId(report.getReporter().getId());
        dto.setReporterName(report.getReporter().getFullName());
        dto.setReporterEmail(report.getReporter().getEmail());
        if (report.getTargetAuthor() != null) {
            dto.setTargetAuthorId(report.getTargetAuthor().getId());
            dto.setTargetAuthorName(report.getTargetAuthor().getFullName());
            dto.setTargetAuthorEmail(report.getTargetAuthor().getEmail());
            dto.setTargetAuthorBlocked(report.getTargetAuthor().isBlocked());
        }
        dto.setReason(report.getReason());
        dto.setStatus(report.getStatus());
        dto.setCreatedAt(report.getCreatedAt());
        return dto;
    }

    private CommunityGuidelineDto toGuidelineDto(CommunityGuideline g) {
        CommunityGuidelineDto dto = new CommunityGuidelineDto();
        dto.setId(g.getId());
        dto.setTitle(g.getTitle());
        dto.setDescription(g.getDescription());
        dto.setDisplayOrder(g.getDisplayOrder());
        dto.setActive(g.isActive());
        dto.setCreatedAt(g.getCreatedAt());
        return dto;
    }
}
