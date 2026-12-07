package com.safeconnect.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.safeconnect.dto.QuickGuideDto;
import com.safeconnect.entity.QuickSafetyGuide;
import com.safeconnect.exception.DuplicateSlugException;
import com.safeconnect.exception.ResourceNotFoundException;
import com.safeconnect.repository.QuickSafetyGuideRepository;
import java.util.List;
import java.util.Locale;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class QuickGuideService {

    private final QuickSafetyGuideRepository guideRepository;
    private final JsonHelper jsonHelper;

    public QuickGuideService(QuickSafetyGuideRepository guideRepository, JsonHelper jsonHelper) {
        this.guideRepository = guideRepository;
        this.jsonHelper = jsonHelper;
    }

    @Transactional(readOnly = true)
    public List<QuickGuideDto> listAllAdmin() {
        return guideRepository.findAllByOrderByIdAsc()
            .stream()
            .map(this::toDto)
            .toList();
    }

    @Transactional(readOnly = true)
    public List<QuickGuideDto> listPublished() {
        return guideRepository.findByPublishedTrueOrderByIdAsc()
            .stream()
            .map(this::toDto)
            .toList();
    }

    @Transactional(readOnly = true)
    public QuickGuideDto getPublishedBySlug(String slug) {
        QuickSafetyGuide guide = guideRepository.findBySlugAndPublishedTrue(slug)
            .orElseThrow(() -> new ResourceNotFoundException("Quick safety guide not found."));
        return toDto(guide);
    }

    @Transactional
    public QuickGuideDto create(QuickGuideDto dto) {
        String normalizedSlug = normalizeSlug(dto.getSlug());
        if (guideRepository.existsBySlugIgnoreCase(normalizedSlug)) {
            throw new DuplicateSlugException("A guide with slug '" + normalizedSlug + "' already exists.");
        }

        QuickSafetyGuide guide = new QuickSafetyGuide();
        applyDto(guide, dto, normalizedSlug);
        return toDto(guideRepository.save(guide));
    }

    @Transactional
    public QuickGuideDto update(Long id, QuickGuideDto dto) {
        QuickSafetyGuide guide = guideRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Quick safety guide not found."));

        String normalizedSlug = normalizeSlug(dto.getSlug());
        if (guideRepository.existsBySlugIgnoreCaseAndIdNot(normalizedSlug, id)) {
            throw new DuplicateSlugException("Another guide already uses slug '" + normalizedSlug + "'.");
        }

        applyDto(guide, dto, normalizedSlug);
        return toDto(guideRepository.save(guide));
    }

    @Transactional
    public QuickGuideDto togglePublish(Long id, boolean published) {
        QuickSafetyGuide guide = guideRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Quick safety guide not found."));
        guide.setPublished(published);
        return toDto(guideRepository.save(guide));
    }

    @Transactional
    public void delete(Long id) {
        QuickSafetyGuide guide = guideRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Quick safety guide not found."));
        guideRepository.delete(guide);
    }

    private void applyDto(QuickSafetyGuide guide, QuickGuideDto dto, String normalizedSlug) {
        guide.setTitle(dto.getTitle().trim());
        guide.setSlug(normalizedSlug);
        guide.setSummary(dto.getSummary().trim());
        guide.setIconName(
            dto.getIconName() != null && !dto.getIconName().isBlank()
                ? dto.getIconName().trim()
                : "Siren"
        );
        guide.setStepsJson(jsonHelper.toJson(dto.getSteps()));
        guide.setChecklistJson(jsonHelper.toJson(dto.getChecklist()));
        guide.setPublished(dto.isPublished());
    }

    private QuickGuideDto toDto(QuickSafetyGuide guide) {
        QuickGuideDto dto = new QuickGuideDto();
        dto.setId(guide.getId());
        dto.setTitle(guide.getTitle());
        dto.setSlug(guide.getSlug());
        dto.setSummary(guide.getSummary());
        dto.setIconName(guide.getIconName());
        dto.setSteps(jsonHelper.fromJsonList(guide.getStepsJson(), new TypeReference<>() {}));
        dto.setChecklist(jsonHelper.fromJsonList(guide.getChecklistJson(), new TypeReference<>() {}));
        dto.setPublished(guide.isPublished());
        dto.setUpdatedAt(guide.getUpdatedAt());
        return dto;
    }

    private String normalizeSlug(String raw) {
        return raw.trim()
            .toLowerCase(Locale.ROOT)
            .replaceAll("[^a-z0-9-]+", "-")
            .replaceAll("^-+|-+$", "");
    }
}
