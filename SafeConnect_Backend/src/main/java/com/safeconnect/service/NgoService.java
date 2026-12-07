package com.safeconnect.service;

import com.safeconnect.dto.NgoDto;
import com.safeconnect.entity.NgoOrganization;
import com.safeconnect.exception.ResourceNotFoundException;
import com.safeconnect.repository.NgoOrganizationRepository;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class NgoService {

    private final NgoOrganizationRepository ngoRepository;

    public NgoService(NgoOrganizationRepository ngoRepository) {
        this.ngoRepository = ngoRepository;
    }

    @Transactional(readOnly = true)
    public List<NgoDto> listAllAdmin() {
        return ngoRepository.findAllByOrderByIdDesc()
            .stream()
            .map(this::toDto)
            .toList();
    }

    @Transactional(readOnly = true)
    public List<NgoDto> listPublished(Integer limit) {
        List<NgoDto> all = ngoRepository.findByPublishedTrueOrderByIdDesc()
            .stream()
            .map(this::toDto)
            .toList();
        if (limit != null && limit > 0 && all.size() > limit) {
            return all.subList(0, limit);
        }
        return all;
    }

    @Transactional
    public NgoDto create(NgoDto dto) {
        NgoOrganization entity = new NgoOrganization();
        applyDto(entity, dto);
        return toDto(ngoRepository.save(entity));
    }

    @Transactional
    public NgoDto update(Long id, NgoDto dto) {
        NgoOrganization entity = ngoRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("NGO entry not found."));
        applyDto(entity, dto);
        return toDto(ngoRepository.save(entity));
    }

    @Transactional
    public NgoDto togglePublish(Long id, boolean published) {
        NgoOrganization entity = ngoRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("NGO entry not found."));
        entity.setPublished(published);
        return toDto(ngoRepository.save(entity));
    }

    @Transactional
    public void delete(Long id) {
        NgoOrganization entity = ngoRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("NGO entry not found."));
        ngoRepository.delete(entity);
    }

    private void applyDto(NgoOrganization entity, NgoDto dto) {
        entity.setName(dto.getName().trim());
        entity.setServiceCategory(dto.getServiceCategory().trim());
        entity.setAudienceFocus(
            dto.getAudienceFocus() != null && !dto.getAudienceFocus().isBlank()
                ? dto.getAudienceFocus().trim()
                : "Students & Professionals"
        );
        entity.setDescription(dto.getDescription().trim());
        entity.setLocation(dto.getLocation() != null ? dto.getLocation().trim() : null);
        entity.setContactPhone(dto.getContactPhone() != null ? dto.getContactPhone().trim() : null);
        entity.setContactEmail(dto.getContactEmail() != null ? dto.getContactEmail().trim() : null);
        entity.setOfficialWebsite(dto.getOfficialWebsite() != null ? dto.getOfficialWebsite().trim() : null);
        entity.setAvailability(dto.getAvailability() != null ? dto.getAvailability().trim() : null);
        entity.setPublished(dto.isPublished());
    }

    private NgoDto toDto(NgoOrganization entity) {
        NgoDto dto = new NgoDto();
        dto.setId(entity.getId());
        dto.setName(entity.getName());
        dto.setServiceCategory(entity.getServiceCategory());
        dto.setAudienceFocus(entity.getAudienceFocus());
        dto.setDescription(entity.getDescription());
        dto.setLocation(entity.getLocation());
        dto.setContactPhone(entity.getContactPhone());
        dto.setContactEmail(entity.getContactEmail());
        dto.setOfficialWebsite(entity.getOfficialWebsite());
        dto.setAvailability(entity.getAvailability());
        dto.setPublished(entity.isPublished());
        dto.setUpdatedAt(entity.getUpdatedAt());
        return dto;
    }
}
