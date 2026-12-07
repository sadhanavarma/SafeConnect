package com.safeconnect.repository;

import com.safeconnect.entity.HelpProblem;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface HelpProblemRepository extends JpaRepository<HelpProblem, Long> {

    List<HelpProblem> findByPublishedTrueOrderByDisplayOrderAscIdAsc();

    Optional<HelpProblem> findBySlugAndPublishedTrue(String slug);
}
