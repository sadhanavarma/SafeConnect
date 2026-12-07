package com.safeconnect.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.safeconnect.dto.CommunityCommentDto;
import com.safeconnect.dto.CommunityCommentRequest;
import com.safeconnect.dto.CommunityLikeResponse;
import com.safeconnect.dto.CommunityMessageDto;
import com.safeconnect.dto.CommunityNotificationDto;
import com.safeconnect.dto.CommunityPostRequest;
import com.safeconnect.entity.CommunityComment;
import com.safeconnect.entity.CommunityEntryType;
import com.safeconnect.entity.CommunityLike;
import com.safeconnect.entity.CommunityMessage;
import com.safeconnect.entity.CommunityReport;
import com.safeconnect.entity.CommunitySavedPost;
import com.safeconnect.entity.Role;
import com.safeconnect.entity.User;
import com.safeconnect.exception.BadRequestException;
import java.util.Map;
import com.safeconnect.repository.CommunityCommentRepository;
import com.safeconnect.repository.CommunityGuidelineRepository;
import com.safeconnect.repository.CommunityLikeRepository;
import com.safeconnect.repository.CommunityMessageRepository;
import com.safeconnect.repository.CommunityReportRepository;
import com.safeconnect.repository.CommunitySavedPostRepository;
import com.safeconnect.repository.UserRepository;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class CommunityModerationServiceTest {

    @Mock
    private CommunityMessageRepository messageRepository;

    @Mock
    private CommunityCommentRepository commentRepository;

    @Mock
    private CommunityLikeRepository likeRepository;

    @Mock
    private CommunityReportRepository reportRepository;

    @Mock
    private CommunityGuidelineRepository guidelineRepository;

    @Mock
    private CommunitySavedPostRepository savedPostRepository;

    @Mock
    private UserRepository userRepository;

    private CommunityModerationService service;
    private User author;
    private User otherMember;

    @BeforeEach
    void setUp() {
        service = new CommunityModerationService(
            messageRepository,
            commentRepository,
            likeRepository,
            reportRepository,
            guidelineRepository,
            savedPostRepository,
            userRepository
        );

        author = new User();
        author.setId(10L);
        author.setFullName("Riya Sharma");
        author.setEmail("riya@example.com");
        author.setRole(Role.USER);

        otherMember = new User();
        otherMember.setId(20L);
        otherMember.setFullName("Meera Nair");
        otherMember.setEmail("meera@example.com");
        otherMember.setRole(Role.USER);
    }

    @Test
    void anonymousQuestionAndStoryHideIdentityFromMembersButPreserveAuthorForModeration() {
        CommunityMessage question = new CommunityMessage();
        question.setId(50L);
        question.setAuthor(author);
        question.setEntryType(CommunityEntryType.QUESTION);
        question.setCategory("Personal Safety");
        question.setTitle("How do I handle late evening hostel commutes safely?");
        question.setContent("Looking for practical tips on campus transit.");
        question.setAnonymous(true);

        CommunityMessage story = new CommunityMessage();
        story.setId(51L);
        story.setAuthor(author);
        story.setEntryType(CommunityEntryType.STORY);
        story.setCategory("Overcoming Challenges");
        story.setTitle("Finding my confidence after speaking up");
        story.setContent("Sharing how college counselors helped me.");
        story.setAnonymous(true);

        when(userRepository.findByEmailIgnoreCase("meera@example.com")).thenReturn(Optional.of(otherMember));
        when(messageRepository.findByEntryTypeOrderByCreatedAtDesc(CommunityEntryType.QUESTION))
            .thenReturn(List.of(question));
        when(messageRepository.findAllByOrderByCreatedAtDesc()).thenReturn(List.of(question, story));
        when(commentRepository.findByMessageIdOrderByCreatedAtAsc(any())).thenReturn(List.of());
        when(likeRepository.countByMessageId(any())).thenReturn(0L);

        List<CommunityMessageDto> memberView = service.listEntriesForMember(
            "meera@example.com",
            CommunityEntryType.QUESTION,
            null,
            null
        );
        assertEquals(1, memberView.size());
        assertEquals("Anonymous Sakhi", memberView.get(0).getAuthorName());
        assertNull(memberView.get(0).getAuthorId());
        assertNull(memberView.get(0).getAuthorEmail());
        assertFalse(memberView.get(0).isMine());

        List<CommunityMessageDto> adminView = service.listMessagesForAdmin(false, null);
        assertEquals(2, adminView.size());
        assertEquals(10L, adminView.get(0).getAuthorId());
        assertEquals("Riya Sharma", adminView.get(0).getAuthorName());
        assertEquals("riya@example.com", adminView.get(0).getAuthorEmail());
        assertTrue(adminView.get(1).isAnonymous());
    }

    @Test
    void likeToggleCommentsAnswersAndReportingWorkCorrectly() {
        CommunityMessage post = new CommunityMessage();
        post.setId(77L);
        post.setAuthor(author);
        post.setEntryType(CommunityEntryType.POST);
        post.setCategory("Cyber Safety");
        post.setContent("Always verify scholarship URLs before entering details.");

        when(userRepository.findByEmailIgnoreCase("meera@example.com")).thenReturn(Optional.of(otherMember));
        when(messageRepository.findById(77L)).thenReturn(Optional.of(post));
        when(likeRepository.findByMessageIdAndUserId(77L, 20L)).thenReturn(Optional.empty());
        when(likeRepository.countByMessageId(77L)).thenReturn(1L);

        CommunityLikeResponse likeRes = service.toggleLike(77L, "meera@example.com");
        assertTrue(likeRes.isLikedByCurrentUser());
        assertEquals(1L, likeRes.getLikeCount());
        verify(likeRepository).save(any(CommunityLike.class));

        CommunityCommentRequest commentReq = new CommunityCommentRequest();
        commentReq.setContent("Great reminder, thank you!");
        commentReq.setAnonymous(false);
        when(commentRepository.save(any(CommunityComment.class))).thenAnswer(inv -> {
            CommunityComment saved = inv.getArgument(0);
            saved.setId(300L);
            return saved;
        });

        CommunityCommentDto savedComment = service.addComment(77L, "meera@example.com", commentReq);
        assertEquals("Meera Nair", savedComment.getAuthorName());
        assertEquals("Great reminder, thank you!", savedComment.getContent());

        when(messageRepository.save(any(CommunityMessage.class))).thenAnswer(inv -> inv.getArgument(0));
        CommunityMessageDto reported = service.reportMessage(77L, "meera@example.com", "Suspicious link");
        assertTrue(reported.isReported());
        verify(reportRepository).save(any(CommunityReport.class));
    }

    @Test
    void blockedUserAndInvalidCategoryOrSpamAreRejected() {
        author.setBlocked(true);
        when(userRepository.findByEmailIgnoreCase("riya@example.com")).thenReturn(Optional.of(author));

        CommunityPostRequest req = new CommunityPostRequest();
        req.setEntryType(CommunityEntryType.POST);
        req.setCategory("College Life");
        req.setContent("Trying to post while blocked");

        assertThrows(BadRequestException.class, () -> service.createMessage("riya@example.com", req));

        author.setBlocked(false);
        CommunityPostRequest badCategory = new CommunityPostRequest();
        badCategory.setEntryType(CommunityEntryType.QUESTION);
        badCategory.setCategory("Invalid Category");
        badCategory.setTitle("Test question");
        badCategory.setContent("Question body");

        assertThrows(BadRequestException.class, () -> service.createMessage("riya@example.com", badCategory));

        CommunityPostRequest safeSafetyPost = new CommunityPostRequest();
        safeSafetyPost.setEntryType(CommunityEntryType.POST);
        safeSafetyPost.setCategory("Cyber Safety");
        safeSafetyPost.setContent("How to report online harassment and cyberbullying safely.");
        when(messageRepository.findByAuthorIdOrderByCreatedAtDesc(10L)).thenReturn(List.of());
        when(messageRepository.save(any(CommunityMessage.class))).thenAnswer(inv -> {
            CommunityMessage saved = inv.getArgument(0);
            saved.setId(88L);
            return saved;
        });
        when(commentRepository.findByMessageIdOrderByCreatedAtAsc(88L)).thenReturn(List.of());

        CommunityMessageDto created = service.createMessage("riya@example.com", safeSafetyPost);
        assertNotNull(created.getId());
        assertEquals("Cyber Safety", created.getCategory());
    }

    @Test
    void savePostOwnDeleteAndNotificationsWorkSafely() {
        CommunityMessage post = new CommunityMessage();
        post.setId(91L);
        post.setAuthor(author);
        post.setEntryType(CommunityEntryType.POST);
        post.setCategory("College Life");
        post.setContent("Campus helpline poster near library.");

        when(userRepository.findByEmailIgnoreCase("meera@example.com")).thenReturn(Optional.of(otherMember));
        when(userRepository.findByEmailIgnoreCase("riya@example.com")).thenReturn(Optional.of(author));
        when(messageRepository.findById(91L)).thenReturn(Optional.of(post));
        when(savedPostRepository.findByMessageIdAndUserId(91L, 20L)).thenReturn(Optional.empty());

        Map<String, Object> savedRes = service.toggleSave(91L, "meera@example.com");
        assertEquals(true, savedRes.get("savedByCurrentUser"));
        verify(savedPostRepository).save(any(CommunitySavedPost.class));

        CommunityComment anonReply = new CommunityComment();
        anonReply.setId(401L);
        anonReply.setMessage(post);
        anonReply.setAuthor(otherMember);
        anonReply.setAnonymous(true);
        anonReply.setContent("Thank you!");

        when(commentRepository.findTop30ByMessageAuthorIdAndAuthorIdNotOrderByCreatedAtDesc(10L, 10L))
            .thenReturn(List.of(anonReply));
        when(likeRepository.findTop30ByMessageAuthorIdAndUserIdNotOrderByCreatedAtDesc(10L, 10L))
            .thenReturn(List.of());

        List<CommunityNotificationDto> notifications = service.listNotifications("riya@example.com");
        assertEquals(1, notifications.size());
        assertEquals("Anonymous Sakhi", notifications.get(0).getActorName());

        assertThrows(BadRequestException.class, () -> service.deleteOwnMessage(91L, "meera@example.com"));

        CommunityPostRequest editReq = new CommunityPostRequest();
        editReq.setCategory("Cyber Safety");
        editReq.setTitle("Updated Title");
        editReq.setContent("Updated post body.");
        editReq.setAnonymous(true);
        assertThrows(BadRequestException.class, () -> service.updateOwnMessage(91L, "meera@example.com", editReq));

        when(messageRepository.save(any(CommunityMessage.class))).thenAnswer(inv -> inv.getArgument(0));
        when(commentRepository.findByMessageIdOrderByCreatedAtAsc(91L)).thenReturn(List.of());
        CommunityMessageDto edited = service.updateOwnMessage(91L, "riya@example.com", editReq);
        assertEquals("Updated Title", edited.getTitle());
        assertEquals("Cyber Safety", edited.getCategory());
        assertTrue(edited.isAnonymous());
    }
}
