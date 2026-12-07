package com.safeconnect.controller;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.safeconnect.config.JwtAuthenticationFilter;
import com.safeconnect.config.JwtService;
import com.safeconnect.config.SecurityConfig;
import com.safeconnect.dto.AwarenessArticleDto;
import com.safeconnect.dto.DownloadResourceDto;
import com.safeconnect.dto.HelplineDto;
import com.safeconnect.dto.LearningModuleDto;
import com.safeconnect.dto.QuickGuideDto;
import com.safeconnect.dto.TopicDto;
import com.safeconnect.exception.ResourceNotFoundException;
import com.safeconnect.service.AwarenessArticleService;
import com.safeconnect.service.DownloadResourceService;
import com.safeconnect.service.HelplineService;
import com.safeconnect.service.LearningModuleService;
import com.safeconnect.service.NgoService;
import com.safeconnect.service.QuickGuideService;
import com.safeconnect.service.SafetyTopicService;
import java.nio.charset.StandardCharsets;
import java.util.List;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.security.servlet.UserDetailsServiceAutoConfiguration;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

@WebMvcTest(
    controllers = { PublicContentController.class },
    excludeAutoConfiguration = UserDetailsServiceAutoConfiguration.class
)
@Import({ SecurityConfig.class, JwtAuthenticationFilter.class, JwtService.class })
class PublicContentControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private SafetyTopicService topicService;

    @MockitoBean
    private LearningModuleService moduleService;

    @MockitoBean
    private QuickGuideService guideService;

    @MockitoBean
    private AwarenessArticleService articleService;

    @MockitoBean
    private DownloadResourceService downloadService;

    @MockitoBean
    private HelplineService helplineService;

    @MockitoBean
    private NgoService ngoService;

    @Test
    void tcSr15PublicSafetyResourceCollectionEndpointsReturn200WithoutLogin() throws Exception {
        TopicDto topic = new TopicDto();
        topic.setSlug("personal-safety");
        topic.setTitle("Personal Safety");
        when(topicService.listPublished()).thenReturn(List.of(topic));

        LearningModuleDto module = new LearningModuleDto();
        module.setSlug("cyber-hygiene");
        module.setTitle("Cyber Hygiene");
        when(moduleService.listPublished()).thenReturn(List.of(module));

        QuickGuideDto guide = new QuickGuideDto();
        guide.setSlug("immediate-steps");
        guide.setTitle("Immediate Steps");
        when(guideService.listPublished()).thenReturn(List.of(guide));

        AwarenessArticleDto article = new AwarenessArticleDto();
        article.setSlug("privacy-basics");
        article.setTitle("Privacy Basics");
        when(articleService.listPublished()).thenReturn(List.of(article));

        DownloadResourceDto download = new DownloadResourceDto();
        download.setId(1L);
        download.setTitle("Safety Checklist");
        download.setFileName("safety-checklist.txt");
        when(downloadService.listPublished()).thenReturn(List.of(download));

        HelplineDto helpline = new HelplineDto();
        helpline.setId(1L);
        helpline.setContactNumber("112");
        helpline.setName("ERSS");
        when(helplineService.listPublished()).thenReturn(List.of(helpline));

        mockMvc.perform(get("/api/public/topics"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].slug").value("personal-safety"));
        mockMvc.perform(get("/api/public/modules"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].slug").value("cyber-hygiene"));
        mockMvc.perform(get("/api/public/guides"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].slug").value("immediate-steps"));
        mockMvc.perform(get("/api/public/articles"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].slug").value("privacy-basics"));
        mockMvc.perform(get("/api/public/downloads"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].fileName").value("safety-checklist.txt"));
        mockMvc.perform(get("/api/public/helplines"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].contactNumber").value("112"));
    }

    @Test
    void tcSr16PublicDetailSlugEndpointsReturn200WhenFoundAnd404WhenMissing() throws Exception {
        TopicDto topic = new TopicDto();
        topic.setSlug("legal-rights");
        topic.setTitle("Legal Rights");
        when(topicService.getPublishedBySlug("legal-rights")).thenReturn(topic);
        when(topicService.getPublishedBySlug("missing"))
            .thenThrow(new ResourceNotFoundException("Topic not found"));

        when(moduleService.getPublishedBySlug("missing"))
            .thenThrow(new ResourceNotFoundException("Module not found"));
        when(guideService.getPublishedBySlug("missing"))
            .thenThrow(new ResourceNotFoundException("Guide not found"));
        when(articleService.getPublishedBySlug("missing"))
            .thenThrow(new ResourceNotFoundException("Article not found"));

        mockMvc.perform(get("/api/public/topics/legal-rights"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.title").value("Legal Rights"));
        mockMvc.perform(get("/api/public/topics/missing")).andExpect(status().isNotFound());
        mockMvc.perform(get("/api/public/modules/missing")).andExpect(status().isNotFound());
        mockMvc.perform(get("/api/public/guides/missing")).andExpect(status().isNotFound());
        mockMvc.perform(get("/api/public/articles/missing")).andExpect(status().isNotFound());
    }

    @Test
    void tcSr17DownloadFileEndpointStreamsAttachmentPublicly() throws Exception {
        byte[] content = "Checklist step 1".getBytes(StandardCharsets.UTF_8);
        when(downloadService.loadFile(1L, true)).thenReturn(
            new DownloadResourceService.FileDownloadPayload(
                "safety-checklist.txt",
                "text/plain",
                new ByteArrayResource(content)
            )
        );

        mockMvc.perform(get("/api/public/downloads/1/file"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.TEXT_PLAIN))
            .andExpect(header().string(
                HttpHeaders.CONTENT_DISPOSITION,
                "attachment; filename=\"safety-checklist.txt\""
            ))
            .andExpect(content().string("Checklist step 1"));
    }

    @Test
    void tcSr18DownloadFileFallsBackToOctetStreamOnInvalidMimeAndReturns404WhenMissing() throws Exception {
        byte[] bytes = new byte[] { 1, 2, 3 };
        when(downloadService.loadFile(2L, true)).thenReturn(
            new DownloadResourceService.FileDownloadPayload(
                "guide.bin",
                "invalid-mime-type",
                new ByteArrayResource(bytes)
            )
        );
        when(downloadService.loadFile(999L, true))
            .thenThrow(new ResourceNotFoundException("Downloadable resource not found."));

        mockMvc.perform(get("/api/public/downloads/2/file"))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_OCTET_STREAM));

        mockMvc.perform(get("/api/public/downloads/999/file"))
            .andExpect(status().isNotFound());
    }
}
