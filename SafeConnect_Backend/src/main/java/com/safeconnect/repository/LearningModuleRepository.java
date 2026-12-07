package com.safeconnect.repository;

import com.safeconnect.entity.LearningModule;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LearningModuleRepository extends JpaRepository<LearningModule, Long> {

    List<LearningModule> findAllByOrderByIdAsc();

    List<LearningModule> findByPublishedTrueOrderByIdAsc();

    Optional<LearningModule> findBySlugAndPublishedTrue(String slug);

    boolean existsBySlugIgnoreCase(String slug);

    boolean existsBySlugIgnoreCaseAndIdNot(String slug, Long id);

    long countByPublishedTrue();
}
