package com.safeconnect.repository;

import com.safeconnect.entity.CommunitySavedPost;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CommunitySavedPostRepository extends JpaRepository<CommunitySavedPost, Long> {

    Optional<CommunitySavedPost> findByMessageIdAndUserId(Long messageId, Long userId);

    boolean existsByMessageIdAndUserId(Long messageId, Long userId);

    List<CommunitySavedPost> findByUserIdOrderByCreatedAtDesc(Long userId);

    void deleteByMessageId(Long messageId);
}
