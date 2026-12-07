package com.safeconnect.repository;

import com.safeconnect.entity.Role;
import com.safeconnect.entity.User;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmailIgnoreCase(String email);

    boolean existsByEmailIgnoreCase(String email);

    long countByRole(Role role);

    long countByBlockedTrue();

    List<User> findAllByOrderByCreatedAtDesc();

    List<User> findByFullNameContainingIgnoreCaseOrEmailContainingIgnoreCaseOrderByCreatedAtDesc(
        String fullName,
        String email
    );
}
