package com.safeconnect.repository;

import com.safeconnect.entity.DownloadableResource;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DownloadableResourceRepository extends JpaRepository<DownloadableResource, Long> {

    List<DownloadableResource> findAllByOrderByIdAsc();

    List<DownloadableResource> findByPublishedTrueOrderByIdAsc();

    long countByPublishedTrue();
}
