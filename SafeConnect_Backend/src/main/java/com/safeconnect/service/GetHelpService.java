package com.safeconnect.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.safeconnect.dto.HelpProblemDto;
import com.safeconnect.dto.OfficialPortalDto;
import com.safeconnect.entity.HelpProblem;
import com.safeconnect.entity.OfficialPortal;
import com.safeconnect.exception.ResourceNotFoundException;
import com.safeconnect.repository.HelpProblemRepository;
import com.safeconnect.repository.OfficialPortalRepository;
import java.util.Arrays;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class GetHelpService {

    private final OfficialPortalRepository portalRepository;
    private final HelpProblemRepository problemRepository;
    private final JsonHelper jsonHelper;

    public GetHelpService(
        OfficialPortalRepository portalRepository,
        HelpProblemRepository problemRepository,
        JsonHelper jsonHelper
    ) {
        this.portalRepository = portalRepository;
        this.problemRepository = problemRepository;
        this.jsonHelper = jsonHelper;
    }

    @Transactional(readOnly = true)
    public List<OfficialPortalDto> listPublishedPortals() {
        return portalRepository.findByPublishedTrueOrderByDisplayOrderAscIdAsc()
            .stream()
            .map(this::toPortalDto)
            .toList();
    }

    @Transactional(readOnly = true)
    public List<HelpProblemDto> listPublishedProblems() {
        return problemRepository.findByPublishedTrueOrderByDisplayOrderAscIdAsc()
            .stream()
            .map(this::toProblemDto)
            .toList();
    }

    @Transactional(readOnly = true)
    public HelpProblemDto getPublishedProblemBySlug(String slug) {
        HelpProblem problem = problemRepository.findBySlugAndPublishedTrue(slug)
            .orElseThrow(() -> new ResourceNotFoundException("Help problem guide not found."));
        return toProblemDto(problem);
    }

    private OfficialPortalDto toPortalDto(OfficialPortal entity) {
        OfficialPortalDto dto = new OfficialPortalDto();
        dto.setId(entity.getId());
        dto.setName(entity.getName());
        dto.setOfficialUrl(entity.getOfficialUrl());
        dto.setAuthority(entity.getAuthority());
        dto.setCategory(entity.getCategory());
        dto.setProblemCategories(
            Arrays.stream(entity.getProblemCategories().split("\\|"))
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .toList()
        );
        dto.setDescription(entity.getDescription());
        dto.setWhenToUse(entity.getWhenToUse());
        return dto;
    }

    private HelpProblemDto toProblemDto(HelpProblem entity) {
        HelpProblemDto dto = new HelpProblemDto();
        dto.setId(entity.getId());
        dto.setSlug(entity.getSlug());
        dto.setTitle(entity.getTitle());
        dto.setShortSummary(entity.getShortSummary());
        dto.setIconName(entity.getIconName());
        dto.setCategoryTag(entity.getCategoryTag());
        dto.setSafetyDomain(entity.getSafetyDomain());
        dto.setWhatIsIt(entity.getWhatIsIt());
        dto.setSignsAndExamples(
            jsonHelper.fromJsonList(entity.getSignsAndExamplesJson(), new TypeReference<List<String>>() {})
        );
        dto.setRealLifeExamples(
            jsonHelper.fromJsonList(
                entity.getRealLifeExamplesJson(),
                new TypeReference<List<HelpProblemDto.ExampleCase>>() {}
            )
        );
        dto.setWhyHarmful(entity.getWhyHarmful());
        dto.setStepsToTake(
            jsonHelper.fromJsonList(entity.getStepsToTakeJson(), new TypeReference<List<String>>() {})
        );
        dto.setWhereToSeekHelp(
            jsonHelper.fromJsonList(
                entity.getWhereToSeekHelpJson(),
                new TypeReference<List<HelpProblemDto.HelpChannel>>() {}
            )
        );
        return dto;
    }
}
