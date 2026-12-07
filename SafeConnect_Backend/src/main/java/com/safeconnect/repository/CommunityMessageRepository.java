package com.safeconnect.repository;

import com.safeconnect.entity.CommunityEntryType;
import com.safeconnect.entity.CommunityMessage;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CommunityMessageRepository extends JpaRepository<CommunityMessage, Long> {

    List<CommunityMessage> findAllByOrderByCreatedAtDesc();

    List<CommunityMessage> findByEntryTypeOrderByCreatedAtDesc(CommunityEntryType entryType);

    List<CommunityMessage> findByReportedTrueOrderByCreatedAtDesc();

    List<CommunityMessage> findByAuthorIdOrderByCreatedAtDesc(Long authorId);

    long countByReportedTrue();
}
