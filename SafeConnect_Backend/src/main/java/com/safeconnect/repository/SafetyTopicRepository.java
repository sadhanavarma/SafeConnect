package com.safeconnect.repository;

import com.safeconnect.entity.SafetyTopic;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SafetyTopicRepository extends JpaRepository<SafetyTopic, Long> {

    List<SafetyTopic> findAllByOrderByDisplayOrderAscIdAsc();

    List<SafetyTopic> findByPublishedTrueOrderByDisplayOrderAscIdAsc();

    Optional<SafetyTopic> findBySlugAndPublishedTrue(String slug);

    Optional<SafetyTopic> findBySlug(String slug);

    boolean existsBySlugIgnoreCase(String slug);

    boolean existsBySlugIgnoreCaseAndIdNot(String slug, Long id);

    long countByPublishedTrue();
}
