package com.safeconnect.repository;

import com.safeconnect.entity.OfficialPortal;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OfficialPortalRepository extends JpaRepository<OfficialPortal, Long> {

    List<OfficialPortal> findByPublishedTrueOrderByDisplayOrderAscIdAsc();
}
