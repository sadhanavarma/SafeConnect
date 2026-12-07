package com.safeconnect.controller;

import com.safeconnect.dto.AwarenessArticleDto;
import com.safeconnect.dto.DownloadResourceDto;
import com.safeconnect.dto.HelplineDto;
import com.safeconnect.dto.LearningModuleDto;
import com.safeconnect.dto.NgoDto;
import com.safeconnect.dto.QuickGuideDto;
import com.safeconnect.dto.TopicDto;
import com.safeconnect.service.AwarenessArticleService;
import com.safeconnect.service.DownloadResourceService;
import com.safeconnect.service.HelplineService;
import com.safeconnect.service.LearningModuleService;
import com.safeconnect.service.NgoService;
import com.safeconnect.service.QuickGuideService;
import com.safeconnect.service.SafetyTopicService;
import io.swagger.v3.oas.annotations.tags.Tag;
import java.util.List;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/public")
@Tag(
    name = "Public Safety Resources",
    description = "Public endpoints for safety topics, learning modules, quick guides, articles, downloads, helplines, and NGOs"
)
public class PublicContentController {

    private final SafetyTopicService topicService;
    private final LearningModuleService moduleService;
    private final QuickGuideService guideService;
    private final AwarenessArticleService articleService;
    private final DownloadResourceService downloadService;
    private final HelplineService helplineService;
    private final NgoService ngoService;

    public PublicContentController(
        SafetyTopicService topicService,
        LearningModuleService moduleService,
        QuickGuideService guideService,
        AwarenessArticleService articleService,
        DownloadResourceService downloadService,
        HelplineService helplineService,
        NgoService ngoService
    ) {
        this.topicService = topicService;
        this.moduleService = moduleService;
        this.guideService = guideService;
        this.articleService = articleService;
        this.downloadService = downloadService;
        this.helplineService = helplineService;
        this.ngoService = ngoService;
    }

    @GetMapping("/topics")
    public ResponseEntity<List<TopicDto>> listTopics() {
        return ResponseEntity.ok(topicService.listPublished());
    }

    @GetMapping("/topics/{slug}")
    public ResponseEntity<TopicDto> getTopic(@PathVariable String slug) {
        return ResponseEntity.ok(topicService.getPublishedBySlug(slug));
    }

    @GetMapping("/modules")
    public ResponseEntity<List<LearningModuleDto>> listModules() {
        return ResponseEntity.ok(moduleService.listPublished());
    }

    @GetMapping("/modules/{slug}")
    public ResponseEntity<LearningModuleDto> getModule(@PathVariable String slug) {
        return ResponseEntity.ok(moduleService.getPublishedBySlug(slug));
    }

    @GetMapping("/guides")
    public ResponseEntity<List<QuickGuideDto>> listGuides() {
        return ResponseEntity.ok(guideService.listPublished());
    }

    @GetMapping("/guides/{slug}")
    public ResponseEntity<QuickGuideDto> getGuide(@PathVariable String slug) {
        return ResponseEntity.ok(guideService.getPublishedBySlug(slug));
    }

    @GetMapping("/articles")
    public ResponseEntity<List<AwarenessArticleDto>> listArticles() {
        return ResponseEntity.ok(articleService.listPublished());
    }

    @GetMapping("/articles/{slug}")
    public ResponseEntity<AwarenessArticleDto> getArticle(@PathVariable String slug) {
        return ResponseEntity.ok(articleService.getPublishedBySlug(slug));
    }

    @GetMapping("/downloads")
    public ResponseEntity<List<DownloadResourceDto>> listDownloads() {
        return ResponseEntity.ok(downloadService.listPublished());
    }

    @GetMapping("/downloads/{id}/file")
    public ResponseEntity<Resource> downloadFile(@PathVariable Long id) {
        DownloadResourceService.FileDownloadPayload payload = downloadService.loadFile(id, true);
        MediaType mediaType;
        try {
            mediaType = MediaType.parseMediaType(payload.contentType());
        } catch (Exception ex) {
            mediaType = MediaType.APPLICATION_OCTET_STREAM;
        }
        return ResponseEntity.ok()
            .contentType(mediaType)
            .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + payload.fileName() + "\"")
            .body(payload.resource());
    }

    @GetMapping("/helplines")
    public ResponseEntity<List<HelplineDto>> listHelplines() {
        return ResponseEntity.ok(helplineService.listPublished());
    }

    @GetMapping("/support-organizations")
    public ResponseEntity<List<NgoDto>> listSupportOrganizations(
        @RequestParam(required = false) Integer limit
    ) {
        return ResponseEntity.ok(ngoService.listPublished(limit));
    }
}
