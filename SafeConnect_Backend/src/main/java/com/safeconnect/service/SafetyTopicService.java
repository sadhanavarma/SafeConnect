package com.safeconnect.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.safeconnect.dto.TopicDto;
import com.safeconnect.entity.SafetyTopic;
import com.safeconnect.exception.DuplicateSlugException;
import com.safeconnect.exception.ResourceNotFoundException;
import com.safeconnect.repository.SafetyTopicRepository;
import java.util.List;
import java.util.Locale;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class SafetyTopicService {

    private final SafetyTopicRepository topicRepository;
    private final JsonHelper jsonHelper;

    public SafetyTopicService(SafetyTopicRepository topicRepository, JsonHelper jsonHelper) {
        this.topicRepository = topicRepository;
        this.jsonHelper = jsonHelper;
    }

    @Transactional(readOnly = true)
    public List<TopicDto> listAllAdmin() {
        return topicRepository.findAllByOrderByDisplayOrderAscIdAsc()
            .stream()
            .map(this::toDto)
            .toList();
    }

    @Transactional(readOnly = true)
    public List<TopicDto> listPublished() {
        return topicRepository.findByPublishedTrueOrderByDisplayOrderAscIdAsc()
            .stream()
            .map(this::toDto)
            .toList();
    }

    @Transactional(readOnly = true)
    public TopicDto getPublishedBySlug(String slug) {
        SafetyTopic topic = topicRepository.findBySlugAndPublishedTrue(slug)
            .orElseThrow(() -> new ResourceNotFoundException("Safety topic not found."));
        return toDto(topic);
    }

    @Transactional
    public TopicDto create(TopicDto dto) {
        String normalizedSlug = normalizeSlug(dto.getSlug());
        if (topicRepository.existsBySlugIgnoreCase(normalizedSlug)) {
            throw new DuplicateSlugException("A safety topic with slug '" + normalizedSlug + "' already exists.");
        }

        SafetyTopic topic = new SafetyTopic();
        applyDto(topic, dto, normalizedSlug);
        return toDto(topicRepository.save(topic));
    }

    @Transactional
    public TopicDto update(Long id, TopicDto dto) {
        SafetyTopic topic = topicRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Safety topic not found."));

        String normalizedSlug = normalizeSlug(dto.getSlug());
        if (topicRepository.existsBySlugIgnoreCaseAndIdNot(normalizedSlug, id)) {
            throw new DuplicateSlugException("Another safety topic already uses slug '" + normalizedSlug + "'.");
        }

        applyDto(topic, dto, normalizedSlug);
        return toDto(topicRepository.save(topic));
    }

    @Transactional
    public TopicDto togglePublish(Long id, boolean published) {
        SafetyTopic topic = topicRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Safety topic not found."));
        topic.setPublished(published);
        return toDto(topicRepository.save(topic));
    }

    @Transactional
    public void delete(Long id) {
        SafetyTopic topic = topicRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Safety topic not found."));
        topicRepository.delete(topic);
    }

    private void applyDto(SafetyTopic topic, TopicDto dto, String normalizedSlug) {
        topic.setTitle(dto.getTitle().trim());
        topic.setSlug(normalizedSlug);
        topic.setShortDescription(dto.getShortDescription().trim());
        topic.setIntroduction(dto.getIntroduction().trim());
        topic.setCategory(
            dto.getCategory() != null && !dto.getCategory().isBlank()
                ? dto.getCategory().trim()
                : "General Safety"
        );
        topic.setTargetAudience(
            dto.getTargetAudience() != null && !dto.getTargetAudience().isBlank()
                ? dto.getTargetAudience().trim()
                : "All Ages"
        );
        topic.setIconName(
            dto.getIconName() != null && !dto.getIconName().isBlank()
                ? dto.getIconName().trim()
                : "Shield"
        );
        topic.setRiskTypesJson(jsonHelper.toJson(dto.getRiskTypes()));
        topic.setWarningSignsJson(jsonHelper.toJson(dto.getWarningSigns()));
        topic.setRealLifeExamplesJson(jsonHelper.toJson(dto.getRealLifeExamples()));
        topic.setPracticalStepsJson(jsonHelper.toJson(dto.getPracticalSteps()));
        topic.setDosJson(jsonHelper.toJson(dto.getDos()));
        topic.setDontsJson(jsonHelper.toJson(dto.getDonts()));
        topic.setEvidencePreservationJson(jsonHelper.toJson(dto.getEvidencePreservation()));
        topic.setReportingOptionsJson(jsonHelper.toJson(dto.getReportingOptions()));
        topic.setRelevantResourcesJson(jsonHelper.toJson(dto.getRelevantResources()));
        topic.setPublished(dto.isPublished());
        topic.setDisplayOrder(dto.getDisplayOrder());
    }

    private TopicDto toDto(SafetyTopic topic) {
        TopicDto dto = new TopicDto();
        dto.setId(topic.getId());
        dto.setTitle(topic.getTitle());
        dto.setSlug(topic.getSlug());
        dto.setShortDescription(topic.getShortDescription());
        dto.setIntroduction(topic.getIntroduction());
        dto.setCategory(topic.getCategory());
        dto.setTargetAudience(topic.getTargetAudience());
        dto.setIconName(topic.getIconName());
        dto.setRiskTypes(jsonHelper.fromJsonList(topic.getRiskTypesJson(), new TypeReference<>() {}));
        dto.setWarningSigns(jsonHelper.fromJsonList(topic.getWarningSignsJson(), new TypeReference<>() {}));
        dto.setRealLifeExamples(jsonHelper.fromJsonList(topic.getRealLifeExamplesJson(), new TypeReference<>() {}));
        dto.setPracticalSteps(jsonHelper.fromJsonList(topic.getPracticalStepsJson(), new TypeReference<>() {}));
        dto.setDos(jsonHelper.fromJsonList(topic.getDosJson(), new TypeReference<>() {}));
        dto.setDonts(jsonHelper.fromJsonList(topic.getDontsJson(), new TypeReference<>() {}));
        dto.setEvidencePreservation(jsonHelper.fromJsonList(topic.getEvidencePreservationJson(), new TypeReference<>() {}));
        dto.setReportingOptions(jsonHelper.fromJsonList(topic.getReportingOptionsJson(), new TypeReference<>() {}));
        dto.setRelevantResources(jsonHelper.fromJsonList(topic.getRelevantResourcesJson(), new TypeReference<>() {}));
        dto.setPublished(topic.isPublished());
        dto.setDisplayOrder(topic.getDisplayOrder());
        dto.setUpdatedAt(topic.getUpdatedAt());
        return dto;
    }

    private String normalizeSlug(String raw) {
        return raw.trim()
            .toLowerCase(Locale.ROOT)
            .replaceAll("[^a-z0-9-]+", "-")
            .replaceAll("^-+|-+$", "");
    }
}
