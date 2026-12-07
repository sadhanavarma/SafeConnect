package com.safeconnect.controller;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.safeconnect.config.JwtAuthenticationFilter;
import com.safeconnect.config.JwtService;
import com.safeconnect.config.SecurityConfig;
import com.safeconnect.dto.HelpProblemDto;
import com.safeconnect.dto.OfficialPortalDto;
import com.safeconnect.exception.ResourceNotFoundException;
import com.safeconnect.service.GetHelpService;
import java.util.List;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.security.servlet.UserDetailsServiceAutoConfiguration;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

@WebMvcTest(
    controllers = { GetHelpController.class },
    excludeAutoConfiguration = UserDetailsServiceAutoConfiguration.class
)
@Import({ SecurityConfig.class, JwtAuthenticationFilter.class, JwtService.class })
class GetHelpControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private GetHelpService getHelpService;

    @Test
    void publicPortalsAndProblemsEndpointsAreAccessibleWithoutLogin() throws Exception {
        OfficialPortalDto portal = new OfficialPortalDto();
        portal.setId(1L);
        portal.setName("National Cyber Crime Reporting Portal");
        portal.setOfficialUrl("https://cybercrime.gov.in");
        portal.setAuthority("Ministry of Home Affairs");
        portal.setCategory("Cybercrime");
        portal.setProblemCategories(List.of("Cyberbullying", "Image Misuse"));
        portal.setDescription("Official reporting portal.");

        when(getHelpService.listPublishedPortals()).thenReturn(List.of(portal));

        HelpProblemDto problem = new HelpProblemDto();
        problem.setId(1L);
        problem.setSlug("cyberbullying");
        problem.setTitle("Cyberbullying");
        problem.setShortSummary("Understand repeated online harassment.");
        problem.setWhatIsIt("Repeated digital harassment.");
        problem.setSignsAndExamples(List.of("Repeated insults"));
        problem.setWhyHarmful("Causes emotional harm.");
        problem.setStepsToTake(List.of("Save screenshots"));
        problem.setWhereToSeekHelp(List.of());

        when(getHelpService.listPublishedProblems()).thenReturn(List.of(problem));
        when(getHelpService.getPublishedProblemBySlug("cyberbullying")).thenReturn(problem);
        when(getHelpService.getPublishedProblemBySlug("missing"))
            .thenThrow(new ResourceNotFoundException("Help problem guide not found."));

        mockMvc.perform(get("/api/public/portals"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].officialUrl").value("https://cybercrime.gov.in"));

        mockMvc.perform(get("/api/public/problems"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].slug").value("cyberbullying"));

        mockMvc.perform(get("/api/public/problems/cyberbullying"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.title").value("Cyberbullying"));

        mockMvc.perform(get("/api/public/problems/missing"))
            .andExpect(status().isNotFound());
    }
}
