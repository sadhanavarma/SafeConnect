package com.safeconnect.repository;

import com.safeconnect.entity.AwarenessArticle;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AwarenessArticleRepository extends JpaRepository<AwarenessArticle, Long> {

    List<AwarenessArticle> findAllByOrderByIdAsc();

    List<AwarenessArticle> findByPublishedTrueOrderByIdAsc();

    Optional<AwarenessArticle> findBySlugAndPublishedTrue(String slug);

    boolean existsBySlugIgnoreCase(String slug);

    boolean existsBySlugIgnoreCaseAndIdNot(String slug, Long id);

    long countByPublishedTrue();
}
