package com.safeconnect.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.safeconnect.dto.LearningModuleDto;
import com.safeconnect.entity.LearningModule;
import com.safeconnect.entity.QuizQuestion;
import com.safeconnect.exception.BadRequestException;
import com.safeconnect.exception.DuplicateSlugException;
import com.safeconnect.exception.ResourceNotFoundException;
import com.safeconnect.repository.LearningModuleRepository;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class LearningModuleService {

    private final LearningModuleRepository moduleRepository;
    private final JsonHelper jsonHelper;

    public LearningModuleService(LearningModuleRepository moduleRepository, JsonHelper jsonHelper) {
        this.moduleRepository = moduleRepository;
        this.jsonHelper = jsonHelper;
    }

    @Transactional(readOnly = true)
    public List<LearningModuleDto> listAllAdmin() {
        return moduleRepository.findAllByOrderByIdAsc()
            .stream()
            .map(this::toDto)
            .toList();
    }

    @Transactional(readOnly = true)
    public List<LearningModuleDto> listPublished() {
        return moduleRepository.findByPublishedTrueOrderByIdAsc()
            .stream()
            .map(this::toDto)
            .toList();
    }

    @Transactional(readOnly = true)
    public LearningModuleDto getPublishedBySlug(String slug) {
        LearningModule module = moduleRepository.findBySlugAndPublishedTrue(slug)
            .orElseThrow(() -> new ResourceNotFoundException("Learning module not found."));
        return toDto(module);
    }

    @Transactional
    public LearningModuleDto create(LearningModuleDto dto) {
        String normalizedSlug = normalizeSlug(dto.getSlug());
        if (moduleRepository.existsBySlugIgnoreCase(normalizedSlug)) {
            throw new DuplicateSlugException("A learning module with slug '" + normalizedSlug + "' already exists.");
        }

        LearningModule module = new LearningModule();
        applyDto(module, dto, normalizedSlug);
        return toDto(moduleRepository.save(module));
    }

    @Transactional
    public LearningModuleDto update(Long id, LearningModuleDto dto) {
        LearningModule module = moduleRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Learning module not found."));

        String normalizedSlug = normalizeSlug(dto.getSlug());
        if (moduleRepository.existsBySlugIgnoreCaseAndIdNot(normalizedSlug, id)) {
            throw new DuplicateSlugException("Another learning module already uses slug '" + normalizedSlug + "'.");
        }

        applyDto(module, dto, normalizedSlug);
        return toDto(moduleRepository.save(module));
    }

    @Transactional
    public LearningModuleDto togglePublish(Long id, boolean published) {
        LearningModule module = moduleRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Learning module not found."));
        module.setPublished(published);
        return toDto(moduleRepository.save(module));
    }

    @Transactional
    public void delete(Long id) {
        LearningModule module = moduleRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Learning module not found."));
        moduleRepository.delete(module);
    }

    private void applyDto(LearningModule module, LearningModuleDto dto, String normalizedSlug) {
        module.setTitle(dto.getTitle().trim());
        module.setSlug(normalizedSlug);
        module.setBadge(
            dto.getBadge() != null && !dto.getBadge().isBlank()
                ? dto.getBadge().trim()
                : "Interactive Module"
        );
        module.setDuration(dto.getDuration().trim());
        module.setShortIntro(dto.getShortIntro().trim());
        module.setLearningSectionsJson(jsonHelper.toJson(dto.getLearningSections()));
        module.setScenariosJson(jsonHelper.toJson(dto.getScenarios()));
        module.setTakeawaysJson(jsonHelper.toJson(dto.getTakeaways()));
        module.setPublished(dto.isPublished());

        List<QuizQuestion> questions = new ArrayList<>();
        if (dto.getQuiz() != null) {
            int order = 0;
            for (LearningModuleDto.QuizQuestionItem item : dto.getQuiz()) {
                if (item.getQuestion() == null || item.getQuestion().isBlank()) {
                    continue;
                }
                List<String> options = item.getOptions() != null
                    ? item.getOptions().stream().filter(o -> o != null && !o.isBlank()).map(String::trim).toList()
                    : List.of();
                if (options.size() < 2) {
                    throw new BadRequestException("Each quiz question must have at least two options.");
                }
                if (item.getCorrectIndex() < 0 || item.getCorrectIndex() >= options.size()) {
                    throw new BadRequestException("Quiz correct answer index is out of range.");
                }

                QuizQuestion q = new QuizQuestion();
                q.setQuestion(item.getQuestion().trim());
                q.setOptionsJson(jsonHelper.toJson(options));
                q.setCorrectIndex(item.getCorrectIndex());
                q.setExplanation(item.getExplanation() != null ? item.getExplanation().trim() : "");
                q.setDisplayOrder(order++);
                questions.add(q);
            }
        }
        module.setQuizQuestions(questions);
    }

    private LearningModuleDto toDto(LearningModule module) {
        LearningModuleDto dto = new LearningModuleDto();
        dto.setId(module.getId());
        dto.setTitle(module.getTitle());
        dto.setSlug(module.getSlug());
        dto.setBadge(module.getBadge());
        dto.setDuration(module.getDuration());
        dto.setShortIntro(module.getShortIntro());
        dto.setLearningSections(jsonHelper.fromJsonList(module.getLearningSectionsJson(), new TypeReference<>() {}));
        dto.setScenarios(jsonHelper.fromJsonList(module.getScenariosJson(), new TypeReference<>() {}));
        dto.setTakeaways(jsonHelper.fromJsonList(module.getTakeawaysJson(), new TypeReference<>() {}));
        dto.setPublished(module.isPublished());
        dto.setUpdatedAt(module.getUpdatedAt());

        List<LearningModuleDto.QuizQuestionItem> quizItems = module.getQuizQuestions()
            .stream()
            .map(q -> new LearningModuleDto.QuizQuestionItem(
                q.getId(),
                q.getQuestion(),
                jsonHelper.fromJsonList(q.getOptionsJson(), new TypeReference<>() {}),
                q.getCorrectIndex(),
                q.getExplanation()
            ))
            .toList();
        dto.setQuiz(quizItems);
        return dto;
    }

    private String normalizeSlug(String raw) {
        return raw.trim()
            .toLowerCase(Locale.ROOT)
            .replaceAll("[^a-z0-9-]+", "-")
            .replaceAll("^-+|-+$", "");
    }
}
