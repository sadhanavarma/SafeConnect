package com.safeconnect.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.when;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.safeconnect.dto.HelpProblemDto;
import com.safeconnect.dto.OfficialPortalDto;
import com.safeconnect.entity.HelpProblem;
import com.safeconnect.entity.OfficialPortal;
import com.safeconnect.exception.ResourceNotFoundException;
import com.safeconnect.repository.HelpProblemRepository;
import com.safeconnect.repository.OfficialPortalRepository;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class GetHelpServiceTest {

    @Mock
    private OfficialPortalRepository portalRepository;

    @Mock
    private HelpProblemRepository problemRepository;

    private GetHelpService getHelpService;

    @BeforeEach
    void setUp() {
        getHelpService = new GetHelpService(
            portalRepository,
            problemRepository,
            new JsonHelper(new ObjectMapper())
        );
    }

    @Test
    void tcGh15_listPublishedPortalsMapsFieldsAndSplitsProblemCategoriesCleanly() {
        OfficialPortal portal = new OfficialPortal();
        portal.setId(1L);
        portal.setName("National Cyber Crime Reporting Portal");
        portal.setOfficialUrl("https://cybercrime.gov.in");
        portal.setAuthority("Ministry of Home Affairs");
        portal.setCategory("Cybercrime");
        portal.setProblemCategories("Cyberbullying | | Financial Fraud | Image Misuse");
        portal.setDescription("Report cyber offenses.");
        portal.setWhenToUse("Use immediately after saving proof.");

        when(portalRepository.findByPublishedTrueOrderByDisplayOrderAscIdAsc())
            .thenReturn(List.of(portal));

        List<OfficialPortalDto> result = getHelpService.listPublishedPortals();

        assertThat(result).hasSize(1);
        assertThat(result.get(0).getOfficialUrl()).isEqualTo("https://cybercrime.gov.in");
        assertThat(result.get(0).getProblemCategories())
            .containsExactly("Cyberbullying", "Financial Fraud", "Image Misuse");
    }

    @Test
    void tcGh16_listPublishedProblemsDeserializesJsonCollectionsCorrectly() {
        HelpProblem problem = new HelpProblem();
        problem.setId(2L);
        problem.setSlug("online-blackmail");
        problem.setTitle("Online Blackmail");
        problem.setShortSummary("Understand extortion tactics.");
        problem.setIconName("AlertTriangle");
        problem.setCategoryTag("Online Safety");
        problem.setSafetyDomain("Online Safety");
        problem.setWhatIsIt("Coercion using private media.");
        problem.setSignsAndExamplesJson("[\"Demands for money\",\"Threats to leak photos\"]");
        problem.setRealLifeExamplesJson(
            "[{\"title\":\"Chat Extortion\",\"scenario\":\"Threat on messenger\",\"response\":\"Preserve proof and report\"}]"
        );
        problem.setWhyHarmful("Causes severe distress.");
        problem.setStepsToTakeJson("[\"Stop replying\",\"Save screenshots\"]");
        problem.setWhereToSeekHelpJson(
            "[{\"label\":\"Cyber Helpline\",\"detail\":\"24x7\",\"tel\":\"1930\"}]"
        );

        when(problemRepository.findByPublishedTrueOrderByDisplayOrderAscIdAsc())
            .thenReturn(List.of(problem));

        List<HelpProblemDto> result = getHelpService.listPublishedProblems();

        assertThat(result).hasSize(1);
        HelpProblemDto dto = result.get(0);
        assertThat(dto.getSignsAndExamples()).containsExactly("Demands for money", "Threats to leak photos");
        assertThat(dto.getRealLifeExamples()).hasSize(1);
        assertThat(dto.getRealLifeExamples().get(0).getTitle()).isEqualTo("Chat Extortion");
        assertThat(dto.getStepsToTake()).containsExactly("Stop replying", "Save screenshots");
        assertThat(dto.getWhereToSeekHelp()).hasSize(1);
        assertThat(dto.getWhereToSeekHelp().get(0).getTel()).isEqualTo("1930");
    }

    @Test
    void tcGh17_getPublishedProblemBySlugReturnsMatchAndThrowsWhenMissing() {
        HelpProblem problem = new HelpProblem();
        problem.setId(3L);
        problem.setSlug("cyberbullying");
        problem.setTitle("Cyberbullying");

        when(problemRepository.findBySlugAndPublishedTrue("cyberbullying"))
            .thenReturn(Optional.of(problem));
        when(problemRepository.findBySlugAndPublishedTrue("missing"))
            .thenReturn(Optional.empty());

        HelpProblemDto found = getHelpService.getPublishedProblemBySlug("cyberbullying");
        assertThat(found.getSlug()).isEqualTo("cyberbullying");
        assertThat(found.getTitle()).isEqualTo("Cyberbullying");

        assertThatThrownBy(() -> getHelpService.getPublishedProblemBySlug("missing"))
            .isInstanceOf(ResourceNotFoundException.class)
            .hasMessage("Help problem guide not found.");
    }
}
