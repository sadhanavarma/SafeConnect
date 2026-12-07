package com.safeconnect.repository;

import com.safeconnect.entity.NgoOrganization;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface NgoOrganizationRepository extends JpaRepository<NgoOrganization, Long> {

    List<NgoOrganization> findAllByOrderByIdDesc();

    List<NgoOrganization> findByPublishedTrueOrderByIdDesc();

    long countByPublishedTrue();
}
