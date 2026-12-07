package com.safeconnect.repository;

import com.safeconnect.entity.CommunityReport;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CommunityReportRepository extends JpaRepository<CommunityReport, Long> {

    List<CommunityReport> findAllByOrderByCreatedAtDesc();

    List<CommunityReport> findByStatusOrderByCreatedAtDesc(String status);

    List<CommunityReport> findByMessageId(Long messageId);

    List<CommunityReport> findByCommentId(Long commentId);
}
