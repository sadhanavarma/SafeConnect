package com.safeconnect.repository;

import com.safeconnect.entity.CommunityGuideline;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CommunityGuidelineRepository extends JpaRepository<CommunityGuideline, Long> {

    List<CommunityGuideline> findByActiveTrueOrderByDisplayOrderAscIdAsc();

    List<CommunityGuideline> findAllByOrderByDisplayOrderAscIdAsc();
}
