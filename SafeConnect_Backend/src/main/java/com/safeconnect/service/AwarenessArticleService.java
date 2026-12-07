package com.safeconnect.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.safeconnect.dto.AwarenessArticleDto;
import com.safeconnect.entity.AwarenessArticle;
import com.safeconnect.exception.DuplicateSlugException;
import com.safeconnect.exception.ResourceNotFoundException;
import com.safeconnect.repository.AwarenessArticleRepository;
import java.util.List;
import java.util.Locale;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AwarenessArticleService {

    private final AwarenessArticleRepository articleRepository;
    private final JsonHelper jsonHelper;

    public AwarenessArticleService(
        AwarenessArticleRepository articleRepository,
        JsonHelper jsonHelper
    ) {
        this.articleRepository = articleRepository;
        this.jsonHelper = jsonHelper;
    }

    @Transactional(readOnly = true)
    public List<AwarenessArticleDto> listAllAdmin() {
        return articleRepository.findAllByOrderByIdAsc()
            .stream()
            .map(this::toDto)
            .toList();
    }

    @Transactional(readOnly = true)
    public List<AwarenessArticleDto> listPublished() {
        return articleRepository.findByPublishedTrueOrderByIdAsc()
            .stream()
            .map(this::toDto)
            .toList();
    }

    @Transactional(readOnly = true)
    public AwarenessArticleDto getPublishedBySlug(String slug) {
        AwarenessArticle article = articleRepository.findBySlugAndPublishedTrue(slug)
            .orElseThrow(() -> new ResourceNotFoundException("Awareness article not found."));
        return toDto(article);
    }

    @Transactional
    public AwarenessArticleDto create(AwarenessArticleDto dto) {
        String normalizedSlug = normalizeSlug(dto.getSlug());
        if (articleRepository.existsBySlugIgnoreCase(normalizedSlug)) {
            throw new DuplicateSlugException("An article with slug '" + normalizedSlug + "' already exists.");
        }

        AwarenessArticle article = new AwarenessArticle();
        applyDto(article, dto, normalizedSlug);
        return toDto(articleRepository.save(article));
    }

    @Transactional
    public AwarenessArticleDto update(Long id, AwarenessArticleDto dto) {
        AwarenessArticle article = articleRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Awareness article not found."));

        String normalizedSlug = normalizeSlug(dto.getSlug());
        if (articleRepository.existsBySlugIgnoreCaseAndIdNot(normalizedSlug, id)) {
            throw new DuplicateSlugException("Another article already uses slug '" + normalizedSlug + "'.");
        }

        applyDto(article, dto, normalizedSlug);
        return toDto(articleRepository.save(article));
    }

    @Transactional
    public AwarenessArticleDto togglePublish(Long id, boolean published) {
        AwarenessArticle article = articleRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Awareness article not found."));
        article.setPublished(published);
        return toDto(articleRepository.save(article));
    }

    @Transactional
    public void delete(Long id) {
        AwarenessArticle article = articleRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Awareness article not found."));
        articleRepository.delete(article);
    }

    private void applyDto(AwarenessArticle article, AwarenessArticleDto dto, String normalizedSlug) {
        article.setTitle(dto.getTitle().trim());
        article.setSlug(normalizedSlug);
        article.setReadTime(
            dto.getReadTime() != null && !dto.getReadTime().isBlank()
                ? dto.getReadTime().trim()
                : "4 min read"
        );
        article.setSummary(dto.getSummary().trim());
        article.setContent(dto.getContent() != null ? dto.getContent().trim() : "");
        article.setSectionsJson(jsonHelper.toJson(dto.getSections()));
        article.setKeyTakeaway(dto.getKeyTakeaway() != null ? dto.getKeyTakeaway().trim() : "");
        article.setPublished(dto.isPublished());
    }

    private AwarenessArticleDto toDto(AwarenessArticle article) {
        AwarenessArticleDto dto = new AwarenessArticleDto();
        dto.setId(article.getId());
        dto.setTitle(article.getTitle());
        dto.setSlug(article.getSlug());
        dto.setReadTime(article.getReadTime());
        dto.setSummary(article.getSummary());
        dto.setContent(article.getContent());
        dto.setSections(jsonHelper.fromJsonList(article.getSectionsJson(), new TypeReference<>() {}));
        dto.setKeyTakeaway(article.getKeyTakeaway());
        dto.setPublished(article.isPublished());
        dto.setUpdatedAt(article.getUpdatedAt());
        return dto;
    }

    private String normalizeSlug(String raw) {
        return raw.trim()
            .toLowerCase(Locale.ROOT)
            .replaceAll("[^a-z0-9-]+", "-")
            .replaceAll("^-+|-+$", "");
    }
}
