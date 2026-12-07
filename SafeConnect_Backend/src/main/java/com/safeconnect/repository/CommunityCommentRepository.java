package com.safeconnect.repository;

import com.safeconnect.entity.CommunityComment;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CommunityCommentRepository extends JpaRepository<CommunityComment, Long> {

    List<CommunityComment> findByMessageIdOrderByCreatedAtAsc(Long messageId);

    List<CommunityComment> findByParentCommentIdOrderByCreatedAtAsc(Long parentCommentId);

    List<CommunityComment> findAllByOrderByCreatedAtDesc();

    List<CommunityComment> findByReportedTrueOrderByCreatedAtDesc();

    long countByMessageId(Long messageId);

    long countByReportedTrue();

    List<CommunityComment> findTop30ByMessageAuthorIdAndAuthorIdNotOrderByCreatedAtDesc(
        Long messageAuthorId,
        Long authorId
    );

    void deleteByMessageId(Long messageId);
}
