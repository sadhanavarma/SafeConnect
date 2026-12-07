package com.safeconnect.service;

import com.safeconnect.dto.HelplineDto;
import com.safeconnect.entity.Helpline;
import com.safeconnect.exception.BadRequestException;
import com.safeconnect.exception.ResourceNotFoundException;
import com.safeconnect.repository.HelplineRepository;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class HelplineService {

    private final HelplineRepository helplineRepository;

    public HelplineService(HelplineRepository helplineRepository) {
        this.helplineRepository = helplineRepository;
    }

    @Transactional(readOnly = true)
    public List<HelplineDto> listAllAdmin() {
        return helplineRepository.findAllByOrderByIdAsc()
            .stream()
            .map(this::toDto)
            .toList();
    }

    @Transactional(readOnly = true)
    public List<HelplineDto> listPublished() {
        return helplineRepository.findByPublishedTrueOrderByIdAsc()
            .stream()
            .map(this::toDto)
            .toList();
    }

    @Transactional
    public HelplineDto create(HelplineDto dto) {
        validatePublishVerification(dto.isVerifiedSource(), dto.isPublished());
        Helpline entity = new Helpline();
        applyDto(entity, dto);
        return toDto(helplineRepository.save(entity));
    }

    @Transactional
    public HelplineDto update(Long id, HelplineDto dto) {
        validatePublishVerification(dto.isVerifiedSource(), dto.isPublished());
        Helpline entity = helplineRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Helpline not found."));
        applyDto(entity, dto);
        return toDto(helplineRepository.save(entity));
    }

    @Transactional
    public HelplineDto togglePublish(Long id, boolean published) {
        Helpline entity = helplineRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Helpline not found."));
        validatePublishVerification(entity.isVerifiedSource(), published);
        entity.setPublished(published);
        return toDto(helplineRepository.save(entity));
    }

    @Transactional
    public void delete(Long id) {
        Helpline entity = helplineRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Helpline not found."));
        helplineRepository.delete(entity);
    }

    private void validatePublishVerification(boolean verifiedSource, boolean published) {
        if (published && !verifiedSource) {
            throw new BadRequestException(
                "Unverified emergency numbers cannot be published. Mark as verified from an official source first."
            );
        }
    }

    private void applyDto(Helpline entity, HelplineDto dto) {
        entity.setName(dto.getName().trim());
        entity.setContactNumber(dto.getContactNumber().trim());
        entity.setDescription(dto.getDescription().trim());
        entity.setOfficialWebsite(
            dto.getOfficialWebsite() != null ? dto.getOfficialWebsite().trim() : null
        );
        entity.setAuthority(
            dto.getAuthority() != null && !dto.getAuthority().isBlank()
                ? dto.getAuthority().trim()
                : "Official Authority"
        );
        entity.setCategory(
            dto.getCategory() != null && !dto.getCategory().isBlank()
                ? dto.getCategory().trim()
                : "Emergency"
        );
        entity.setAvailability(
            dto.getAvailability() != null && !dto.getAvailability().isBlank()
                ? dto.getAvailability().trim()
                : "24x7"
        );
        entity.setVerifiedSource(dto.isVerifiedSource());
        entity.setPublished(dto.isPublished());
    }

    private HelplineDto toDto(Helpline entity) {
        HelplineDto dto = new HelplineDto();
        dto.setId(entity.getId());
        dto.setName(entity.getName());
        dto.setContactNumber(entity.getContactNumber());
        dto.setDescription(entity.getDescription());
        dto.setOfficialWebsite(entity.getOfficialWebsite());
        dto.setAuthority(entity.getAuthority());
        dto.setCategory(entity.getCategory());
        dto.setAvailability(entity.getAvailability());
        dto.setVerifiedSource(entity.isVerifiedSource());
        dto.setPublished(entity.isPublished());
        dto.setUpdatedAt(entity.getUpdatedAt());
        return dto;
    }
}
