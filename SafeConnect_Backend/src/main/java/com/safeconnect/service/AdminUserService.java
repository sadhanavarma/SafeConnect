package com.safeconnect.service;

import com.safeconnect.dto.AdminUserDto;
import com.safeconnect.entity.Role;
import com.safeconnect.entity.User;
import com.safeconnect.exception.BadRequestException;
import com.safeconnect.exception.ResourceNotFoundException;
import com.safeconnect.repository.UserRepository;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AdminUserService {

    private final UserRepository userRepository;

    public AdminUserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public List<AdminUserDto> listUsers(String search) {
        List<User> users = (search == null || search.isBlank())
            ? userRepository.findAllByOrderByCreatedAtDesc()
            : userRepository.findByFullNameContainingIgnoreCaseOrEmailContainingIgnoreCaseOrderByCreatedAtDesc(
                search.trim(),
                search.trim()
            );

        return users.stream()
            .map(this::toDto)
            .toList();
    }

    @Transactional
    public AdminUserDto setBlockedStatus(Long userId, boolean blocked, String currentAdminEmail) {
        User target = userRepository.findById(userId)
            .orElseThrow(() -> new ResourceNotFoundException("User account not found."));

        if (target.getRole() == Role.ADMIN) {
            throw new BadRequestException("Administrator accounts cannot be blocked here.");
        }
        if (currentAdminEmail != null && target.getEmail().equalsIgnoreCase(currentAdminEmail)) {
            throw new BadRequestException("You cannot block your own active account.");
        }

        target.setBlocked(blocked);
        return toDto(userRepository.save(target));
    }

    private AdminUserDto toDto(User user) {
        return new AdminUserDto(
            user.getId(),
            user.getFullName(),
            user.getEmail(),
            user.getRole().name(),
            user.isBlocked(),
            user.getCreatedAt()
        );
    }
}
