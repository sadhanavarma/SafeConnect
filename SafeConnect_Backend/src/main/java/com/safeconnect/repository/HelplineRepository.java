package com.safeconnect.repository;

import com.safeconnect.entity.Helpline;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface HelplineRepository extends JpaRepository<Helpline, Long> {

    List<Helpline> findAllByOrderByIdAsc();

    List<Helpline> findByPublishedTrueOrderByIdAsc();

    long countByPublishedTrue();
}
