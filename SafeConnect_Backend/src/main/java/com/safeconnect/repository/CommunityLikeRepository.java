package com.safeconnect.repository;

import com.safeconnect.entity.CommunityLike;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CommunityLikeRepository extends JpaRepository<CommunityLike, Long> {

    Optional<CommunityLike> findByMessageIdAndUserId(Long messageId, Long userId);

    long countByMessageId(Long messageId);

    boolean existsByMessageIdAndUserId(Long messageId, Long userId);

    List<CommunityLike> findTop30ByMessageAuthorIdAndUserIdNotOrderByCreatedAtDesc(
        Long messageAuthorId,
        Long userId
    );

    void deleteByMessageId(Long messageId);
}
