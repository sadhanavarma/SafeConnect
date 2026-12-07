package com.safeconnect.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.safeconnect.dto.CommunityCommentDto;
import com.safeconnect.dto.CommunityCommentRequest;
import com.safeconnect.dto.CommunityGuidelineDto;
import com.safeconnect.dto.CommunityLikeResponse;
import com.safeconnect.dto.CommunityMessageDto;
import com.safeconnect.dto.CommunityPostRequest;
import com.safeconnect.dto.CommunityProfileDto;
import com.safeconnect.dto.CommunityProfileUpdateRequest;
import com.safeconnect.entity.CommunityComment;
import com.safeconnect.entity.CommunityEntryType;
import com.safeconnect.entity.CommunityGuideline;
import com.safeconnect.entity.CommunityLike;
import com.safeconnect.entity.CommunityMessage;
import com.safeconnect.entity.CommunityReport;
import com.safeconnect.entity.CommunitySavedPost;
import com.safeconnect.entity.ReportTargetType;
import com.safeconnect.entity.Role;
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
import jakarta.persistence.Table;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class CommunityModerationServiceExtendedTest {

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
    private User memberOne;
    private User memberTwo;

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

        memberOne = new User();
        memberOne.setId(10L);
        memberOne.setFullName("Kavya Nair");
        memberOne.setEmail("kavya@example.com");
        memberOne.setRole(Role.USER);

        memberTwo = new User();
        memberTwo.setId(20L);
        memberTwo.setFullName("Ananya Verma");
        memberTwo.setEmail("ananya@example.com");
        memberTwo.setRole(Role.USER);
    }

    @Test
    void tcSc22_unlikeAndUnsaveDeleteExistingRelationshipRecordsAndListSavedWorks() {
        CommunityMessage msg = new CommunityMessage();
        msg.setId(44L);
        msg.setAuthor(memberOne);
        msg.setEntryType(CommunityEntryType.STORY);
        msg.setContent("Campus courage story.");

        CommunityLike existingLike = new CommunityLike();
        existingLike.setMessage(msg);
        existingLike.setUser(memberTwo);

        CommunitySavedPost existingSave = new CommunitySavedPost();
        existingSave.setMessage(msg);
        existingSave.setUser(memberTwo);

        when(userRepository.findByEmailIgnoreCase("ananya@example.com")).thenReturn(Optional.of(memberTwo));
        when(messageRepository.findById(44L)).thenReturn(Optional.of(msg));
        when(likeRepository.findByMessageIdAndUserId(44L, 20L)).thenReturn(Optional.of(existingLike));
        when(likeRepository.countByMessageId(44L)).thenReturn(0L);

        CommunityLikeResponse likeRes = service.toggleLike(44L, "ananya@example.com");
        assertThat(likeRes.isLikedByCurrentUser()).isFalse();
        assertThat(likeRes.getLikeCount()).isZero();
        verify(likeRepository).delete(existingLike);

        when(savedPostRepository.findByMessageIdAndUserId(44L, 20L)).thenReturn(Optional.of(existingSave));
        Map<String, Object> unsaveRes = service.toggleSave(44L, "ananya@example.com");
        assertThat(unsaveRes.get("savedByCurrentUser")).isEqualTo(false);
        verify(savedPostRepository).delete(existingSave);

        when(savedPostRepository.findByUserIdOrderByCreatedAtDesc(20L)).thenReturn(List.of(existingSave));
        when(savedPostRepository.existsByMessageIdAndUserId(44L, 20L)).thenReturn(true);
        when(commentRepository.findByMessageIdOrderByCreatedAtAsc(44L)).thenReturn(List.of());
        List<CommunityMessageDto> savedList = service.listSavedForMember("ananya@example.com");
        assertThat(savedList).hasSize(1);
        assertThat(savedList.get(0).isSavedByCurrentUser()).isTrue();
    }

    @Test
    void tcSc23_crossPostReplyIsRejectedAndQuestionAnswerReportUsesAnswerTargetType() {
        CommunityMessage question = new CommunityMessage();
        question.setId(55L);
        question.setAuthor(memberOne);
        question.setEntryType(CommunityEntryType.QUESTION);
        question.setContent("Where should I preserve chat screenshots?");

        CommunityMessage otherPost = new CommunityMessage();
        otherPost.setId(56L);
        otherPost.setAuthor(memberOne);
        otherPost.setEntryType(CommunityEntryType.POST);

        CommunityComment unrelatedComment = new CommunityComment();
        unrelatedComment.setId(90L);
        unrelatedComment.setMessage(otherPost);

        when(userRepository.findByEmailIgnoreCase("ananya@example.com")).thenReturn(Optional.of(memberTwo));
        when(messageRepository.findById(55L)).thenReturn(Optional.of(question));
        when(commentRepository.findById(90L)).thenReturn(Optional.of(unrelatedComment));

        CommunityCommentRequest badReply = new CommunityCommentRequest();
        badReply.setContent("Cross post reply attempt");
        badReply.setParentCommentId(90L);

        assertThatThrownBy(() -> service.addComment(55L, "ananya@example.com", badReply))
            .isInstanceOf(BadRequestException.class)
            .hasMessage("Reply must belong to the same post or question.");

        CommunityComment answer = new CommunityComment();
        answer.setId(91L);
        answer.setMessage(question);
        answer.setAuthor(memberOne);
        answer.setParentComment(null);
        answer.setContent("Save original uncropped screenshots in cloud drive.");

        when(commentRepository.findById(91L)).thenReturn(Optional.of(answer));
        when(commentRepository.save(any(CommunityComment.class))).thenAnswer(inv -> inv.getArgument(0));

        CommunityCommentDto reportedAnswer = service.reportComment(91L, "ananya@example.com", "Off topic");
        assertThat(reportedAnswer.isReported()).isTrue();

        ArgumentCaptor<CommunityReport> reportCaptor = ArgumentCaptor.forClass(CommunityReport.class);
        verify(reportRepository).save(reportCaptor.capture());
        assertThat(reportCaptor.getValue().getTargetType()).isEqualTo(ReportTargetType.ANSWER);
        assertThat(reportCaptor.getValue().getMessage()).isSameAs(question);
        assertThat(reportCaptor.getValue().getComment()).isSameAs(answer);
        assertThat(reportCaptor.getValue().getTargetAuthor()).isSameAs(memberOne);
    }

    @Test
    void tcSc24_deleteMessageArchivesReportsAndDeletesChildrenLikesAndSavedPostsCleanly() {
        CommunityMessage msg = new CommunityMessage();
        msg.setId(70L);
        msg.setAuthor(memberOne);
        msg.setContent("Post slated for removal.");

        CommunityReport openReport = new CommunityReport();
        openReport.setStatus("OPEN");
        openReport.setMessage(msg);

        CommunityComment parent = new CommunityComment();
        parent.setId(201L);
        parent.setMessage(msg);

        CommunityComment child = new CommunityComment();
        child.setId(202L);
        child.setMessage(msg);
        child.setParentComment(parent);

        when(messageRepository.findById(70L)).thenReturn(Optional.of(msg));
        when(reportRepository.findByMessageId(70L)).thenReturn(List.of(openReport));
        when(commentRepository.findByMessageIdOrderByCreatedAtAsc(70L)).thenReturn(List.of(parent, child));

        service.deleteMessage(70L);

        assertThat(openReport.getStatus()).isEqualTo("REMOVED");
        assertThat(openReport.getMessage()).isNull();
        assertThat(openReport.getComment()).isNull();
        verify(reportRepository).saveAll(List.of(openReport));
        verify(commentRepository).deleteAll(List.of(child));
        verify(commentRepository).deleteAll(List.of(parent));
        verify(savedPostRepository).deleteByMessageId(70L);
        verify(likeRepository).deleteByMessageId(70L);
        verify(messageRepository).delete(msg);
    }

    @Test
    void tcSc25_dismissReportAndDeleteCommentArchiveReportsSafely() {
        CommunityMessage msg = new CommunityMessage();
        msg.setId(80L);
        msg.setAuthor(memberOne);
        msg.setReported(true);
        msg.setReportReason("Needs review");

        CommunityReport openMsgReport = new CommunityReport();
        openMsgReport.setStatus("OPEN");
        openMsgReport.setComment(null);

        when(messageRepository.findById(80L)).thenReturn(Optional.of(msg));
        when(reportRepository.findByMessageId(80L)).thenReturn(List.of(openMsgReport));
        when(messageRepository.save(any(CommunityMessage.class))).thenAnswer(inv -> inv.getArgument(0));
        when(commentRepository.findByMessageIdOrderByCreatedAtAsc(80L)).thenReturn(List.of());

        CommunityMessageDto cleared = service.dismissReport(80L);
        assertThat(cleared.isReported()).isFalse();
        assertThat(openMsgReport.getStatus()).isEqualTo("DISMISSED");

        CommunityComment comment = new CommunityComment();
        comment.setId(301L);
        comment.setMessage(msg);
        comment.setAuthor(memberTwo);

        CommunityComment reply = new CommunityComment();
        reply.setId(302L);
        reply.setMessage(msg);
        reply.setAuthor(memberOne);
        reply.setParentComment(comment);

        CommunityReport replyReport = new CommunityReport();
        replyReport.setStatus("OPEN");
        replyReport.setComment(reply);

        when(commentRepository.findById(301L)).thenReturn(Optional.of(comment));
        when(commentRepository.findByParentCommentIdOrderByCreatedAtAsc(301L)).thenReturn(List.of(reply));
        when(reportRepository.findByCommentId(302L)).thenReturn(List.of(replyReport));
        when(reportRepository.findByCommentId(301L)).thenReturn(List.of());

        service.deleteComment(301L);

        assertThat(replyReport.getStatus()).isEqualTo("REMOVED");
        verify(commentRepository).deleteAll(List.of(reply));
        verify(commentRepository).delete(comment);
    }

    @Test
    void tcSc26_spamAbuseFloodGuardsProfilePartitionAndGuidelineCrudWork() {
        when(userRepository.findByEmailIgnoreCase("kavya@example.com")).thenReturn(Optional.of(memberOne));

        // Repeated character spam guard
        CommunityPostRequest spamReq = new CommunityPostRequest();
        spamReq.setEntryType(CommunityEntryType.POST);
        spamReq.setContent("aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa");
        assertThatThrownBy(() -> service.createMessage("kavya@example.com", spamReq))
            .isInstanceOf(BadRequestException.class)
            .hasMessageContaining("repetitive spam");

        // Duplicate 15s flood detection
        CommunityMessage recentMsg = new CommunityMessage();
        recentMsg.setContent("Campus safety check-in.");
        recentMsg.setCreatedAt(LocalDateTime.now().minusSeconds(3));
        when(messageRepository.findByAuthorIdOrderByCreatedAtDesc(10L)).thenReturn(List.of(recentMsg));

        CommunityPostRequest floodReq = new CommunityPostRequest();
        floodReq.setEntryType(CommunityEntryType.POST);
        floodReq.setContent("Campus safety check-in.");
        assertThatThrownBy(() -> service.createMessage("kavya@example.com", floodReq))
            .isInstanceOf(BadRequestException.class)
            .hasMessageContaining("Duplicate post detected");

        // Profile partitions posts, questions, stories cleanly and updateProfile saves changes
        CommunityMessage story = new CommunityMessage();
        story.setId(1L);
        story.setAuthor(memberOne);
        story.setEntryType(CommunityEntryType.STORY);
        story.setContent("My story");
        when(messageRepository.findByAuthorIdOrderByCreatedAtDesc(10L)).thenReturn(List.of(story));
        when(commentRepository.findByMessageIdOrderByCreatedAtAsc(1L)).thenReturn(List.of());

        CommunityProfileUpdateRequest updateReq = new CommunityProfileUpdateRequest();
        updateReq.setFullName("  Kavya Updated  ");
        updateReq.setProfileBio("  Peer buddy  ");
        CommunityProfileDto updated = service.updateProfile("kavya@example.com", updateReq);
        assertThat(updated.getFullName()).isEqualTo("Kavya Updated");
        assertThat(updated.getProfileBio()).isEqualTo("Peer buddy");
        assertThat(updated.getStories()).hasSize(1);
        assertThat(updated.getPosts()).isEmpty();

        // Guidelines CRUD & missing lookup
        CommunityGuidelineDto gDto = new CommunityGuidelineDto();
        gDto.setTitle("Respect Privacy");
        gDto.setDescription("Never expose identities.");
        gDto.setDisplayOrder(1);
        gDto.setActive(true);
        when(guidelineRepository.save(any(CommunityGuideline.class))).thenAnswer(inv -> inv.getArgument(0));
        CommunityGuidelineDto savedG = service.createGuideline(gDto);
        assertThat(savedG.getTitle()).isEqualTo("Respect Privacy");

        when(guidelineRepository.findById(999L)).thenReturn(Optional.empty());
        assertThatThrownBy(() -> service.deleteGuideline(999L))
            .isInstanceOf(ResourceNotFoundException.class);
    }

    @Test
    void tcSc27_communityEntityTableAndUniqueConstraintAnnotationsAreConfiguredProperly() {
        Table likeTable = CommunityLike.class.getAnnotation(Table.class);
        assertThat(likeTable).isNotNull();
        assertThat(likeTable.name()).isEqualTo("community_likes");
        assertThat(likeTable.uniqueConstraints()[0].columnNames()).containsExactly("message_id", "user_id");

        Table savedTable = CommunitySavedPost.class.getAnnotation(Table.class);
        assertThat(savedTable).isNotNull();
        assertThat(savedTable.name()).isEqualTo("community_saved_posts");
        assertThat(savedTable.uniqueConstraints()[0].columnNames()).containsExactly("message_id", "user_id");
    }
}
