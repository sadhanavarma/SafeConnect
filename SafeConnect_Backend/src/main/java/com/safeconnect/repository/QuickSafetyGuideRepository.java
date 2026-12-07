package com.safeconnect.repository;

import com.safeconnect.entity.QuickSafetyGuide;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface QuickSafetyGuideRepository extends JpaRepository<QuickSafetyGuide, Long> {

    List<QuickSafetyGuide> findAllByOrderByIdAsc();

    List<QuickSafetyGuide> findByPublishedTrueOrderByIdAsc();

    Optional<QuickSafetyGuide> findBySlugAndPublishedTrue(String slug);

    boolean existsBySlugIgnoreCase(String slug);

    boolean existsBySlugIgnoreCaseAndIdNot(String slug, Long id);

    long countByPublishedTrue();
}
