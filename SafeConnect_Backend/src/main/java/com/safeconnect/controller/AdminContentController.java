package com.safeconnect.controller;

import com.safeconnect.config.OpenApiConfig;
import com.safeconnect.dto.AdminOverviewDto;
import com.safeconnect.dto.AwarenessArticleDto;
import com.safeconnect.dto.DownloadResourceDto;
import com.safeconnect.dto.HelplineDto;
import com.safeconnect.dto.LearningModuleDto;
import com.safeconnect.dto.MessageResponse;
import com.safeconnect.dto.NgoDto;
import com.safeconnect.dto.QuickGuideDto;
import com.safeconnect.dto.TopicDto;
import com.safeconnect.service.AdminOverviewService;
import com.safeconnect.service.AwarenessArticleService;
import com.safeconnect.service.DownloadResourceService;
import com.safeconnect.service.HelplineService;
import com.safeconnect.service.LearningModuleService;
import com.safeconnect.service.NgoService;
import com.safeconnect.service.QuickGuideService;
import com.safeconnect.service.SafetyTopicService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import java.util.Map;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
@Tag(
    name = "Admin Safety Content Management",
    description = "Protected admin-only endpoints for overview metrics and CRUD management of safety content, helplines, and NGOs (ADMIN Bearer JWT)"
)
@SecurityRequirement(name = OpenApiConfig.BEARER_SCHEME_NAME)
public class AdminContentController {

    private final AdminOverviewService overviewService;
    private final SafetyTopicService topicService;
    private final LearningModuleService moduleService;
    private final QuickGuideService guideService;
    private final AwarenessArticleService articleService;
    private final DownloadResourceService downloadService;
    private final HelplineService helplineService;
    private final NgoService ngoService;

    public AdminContentController(
        AdminOverviewService overviewService,
        SafetyTopicService topicService,
        LearningModuleService moduleService,
        QuickGuideService guideService,
        AwarenessArticleService articleService,
        DownloadResourceService downloadService,
        HelplineService helplineService,
        NgoService ngoService
    ) {
        this.overviewService = overviewService;
        this.topicService = topicService;
        this.moduleService = moduleService;
        this.guideService = guideService;
        this.articleService = articleService;
        this.downloadService = downloadService;
        this.helplineService = helplineService;
        this.ngoService = ngoService;
    }

    @GetMapping("/overview")
    public ResponseEntity<AdminOverviewDto> getOverview() {
        return ResponseEntity.ok(overviewService.getOverview());
    }

    // --- Safety Topics CRUD ---
    @GetMapping("/topics")
    public ResponseEntity<List<TopicDto>> listTopics() {
        return ResponseEntity.ok(topicService.listAllAdmin());
    }

    @PostMapping("/topics")
    public ResponseEntity<TopicDto> createTopic(@Valid @RequestBody TopicDto dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(topicService.create(dto));
    }

    @PutMapping("/topics/{id}")
    public ResponseEntity<TopicDto> updateTopic(
        @PathVariable Long id,
        @Valid @RequestBody TopicDto dto
    ) {
        return ResponseEntity.ok(topicService.update(id, dto));
    }

    @PatchMapping("/topics/{id}/publish")
    public ResponseEntity<TopicDto> publishTopic(
        @PathVariable Long id,
        @RequestBody Map<String, Boolean> body
    ) {
        boolean published = Boolean.TRUE.equals(body.get("published"));
        return ResponseEntity.ok(topicService.togglePublish(id, published));
    }

    @DeleteMapping("/topics/{id}")
    public ResponseEntity<MessageResponse> deleteTopic(@PathVariable Long id) {
        topicService.delete(id);
        return ResponseEntity.ok(new MessageResponse("Safety topic deleted successfully."));
    }

    // --- Learning Modules & Quiz CRUD ---
    @GetMapping("/modules")
    public ResponseEntity<List<LearningModuleDto>> listModules() {
        return ResponseEntity.ok(moduleService.listAllAdmin());
    }

    @PostMapping("/modules")
    public ResponseEntity<LearningModuleDto> createModule(@Valid @RequestBody LearningModuleDto dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(moduleService.create(dto));
    }

    @PutMapping("/modules/{id}")
    public ResponseEntity<LearningModuleDto> updateModule(
        @PathVariable Long id,
        @Valid @RequestBody LearningModuleDto dto
    ) {
        return ResponseEntity.ok(moduleService.update(id, dto));
    }

    @PatchMapping("/modules/{id}/publish")
    public ResponseEntity<LearningModuleDto> publishModule(
        @PathVariable Long id,
        @RequestBody Map<String, Boolean> body
    ) {
        boolean published = Boolean.TRUE.equals(body.get("published"));
        return ResponseEntity.ok(moduleService.togglePublish(id, published));
    }

    @DeleteMapping("/modules/{id}")
    public ResponseEntity<MessageResponse> deleteModule(@PathVariable Long id) {
        moduleService.delete(id);
        return ResponseEntity.ok(new MessageResponse("Learning module deleted successfully."));
    }

    // --- Quick Safety Guides CRUD ---
    @GetMapping("/guides")
    public ResponseEntity<List<QuickGuideDto>> listGuides() {
        return ResponseEntity.ok(guideService.listAllAdmin());
    }

    @PostMapping("/guides")
    public ResponseEntity<QuickGuideDto> createGuide(@Valid @RequestBody QuickGuideDto dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(guideService.create(dto));
    }

    @PutMapping("/guides/{id}")
    public ResponseEntity<QuickGuideDto> updateGuide(
        @PathVariable Long id,
        @Valid @RequestBody QuickGuideDto dto
    ) {
        return ResponseEntity.ok(guideService.update(id, dto));
    }

    @PatchMapping("/guides/{id}/publish")
    public ResponseEntity<QuickGuideDto> publishGuide(
        @PathVariable Long id,
        @RequestBody Map<String, Boolean> body
    ) {
        boolean published = Boolean.TRUE.equals(body.get("published"));
        return ResponseEntity.ok(guideService.togglePublish(id, published));
    }

    @DeleteMapping("/guides/{id}")
    public ResponseEntity<MessageResponse> deleteGuide(@PathVariable Long id) {
        guideService.delete(id);
        return ResponseEntity.ok(new MessageResponse("Safety guide deleted successfully."));
    }

    // --- Awareness Articles CRUD ---
    @GetMapping("/articles")
    public ResponseEntity<List<AwarenessArticleDto>> listArticles() {
        return ResponseEntity.ok(articleService.listAllAdmin());
    }

    @PostMapping("/articles")
    public ResponseEntity<AwarenessArticleDto> createArticle(@Valid @RequestBody AwarenessArticleDto dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(articleService.create(dto));
    }

    @PutMapping("/articles/{id}")
    public ResponseEntity<AwarenessArticleDto> updateArticle(
        @PathVariable Long id,
        @Valid @RequestBody AwarenessArticleDto dto
    ) {
        return ResponseEntity.ok(articleService.update(id, dto));
    }

    @PatchMapping("/articles/{id}/publish")
    public ResponseEntity<AwarenessArticleDto> publishArticle(
        @PathVariable Long id,
        @RequestBody Map<String, Boolean> body
    ) {
        boolean published = Boolean.TRUE.equals(body.get("published"));
        return ResponseEntity.ok(articleService.togglePublish(id, published));
    }

    @DeleteMapping("/articles/{id}")
    public ResponseEntity<MessageResponse> deleteArticle(@PathVariable Long id) {
        articleService.delete(id);
        return ResponseEntity.ok(new MessageResponse("Awareness article deleted successfully."));
    }

    // --- Downloadable Resources CRUD & Multipart Upload ---
    @GetMapping("/downloads")
    public ResponseEntity<List<DownloadResourceDto>> listDownloads() {
        return ResponseEntity.ok(downloadService.listAllAdmin());
    }

    @PostMapping(value = "/downloads", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<DownloadResourceDto> uploadDownload(
        @RequestParam("title") String title,
        @RequestParam("description") String description,
        @RequestParam(value = "published", defaultValue = "true") boolean published,
        @RequestParam("file") MultipartFile file
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
            .body(downloadService.create(title, description, published, file));
    }

    @PutMapping(value = "/downloads/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<DownloadResourceDto> updateDownload(
        @PathVariable Long id,
        @RequestParam("title") String title,
        @RequestParam("description") String description,
        @RequestParam(value = "published", defaultValue = "true") boolean published,
        @RequestParam(value = "file", required = false) MultipartFile file
    ) {
        return ResponseEntity.ok(downloadService.update(id, title, description, published, file));
    }

    @PatchMapping("/downloads/{id}/publish")
    public ResponseEntity<DownloadResourceDto> publishDownload(
        @PathVariable Long id,
        @RequestBody Map<String, Boolean> body
    ) {
        boolean published = Boolean.TRUE.equals(body.get("published"));
        return ResponseEntity.ok(downloadService.togglePublish(id, published));
    }

    @GetMapping("/downloads/{id}/file")
    public ResponseEntity<Resource> adminDownloadFile(@PathVariable Long id) {
        DownloadResourceService.FileDownloadPayload payload = downloadService.loadFile(id, false);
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

    @DeleteMapping("/downloads/{id}")
    public ResponseEntity<MessageResponse> deleteDownload(@PathVariable Long id) {
        downloadService.delete(id);
        return ResponseEntity.ok(new MessageResponse("Downloadable resource deleted successfully."));
    }

    // --- Helplines CRUD ---
    @GetMapping("/helplines")
    public ResponseEntity<List<HelplineDto>> listHelplines() {
        return ResponseEntity.ok(helplineService.listAllAdmin());
    }

    @PostMapping("/helplines")
    public ResponseEntity<HelplineDto> createHelpline(@Valid @RequestBody HelplineDto dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(helplineService.create(dto));
    }

    @PutMapping("/helplines/{id}")
    public ResponseEntity<HelplineDto> updateHelpline(
        @PathVariable Long id,
        @Valid @RequestBody HelplineDto dto
    ) {
        return ResponseEntity.ok(helplineService.update(id, dto));
    }

    @PatchMapping("/helplines/{id}/publish")
    public ResponseEntity<HelplineDto> publishHelpline(
        @PathVariable Long id,
        @RequestBody Map<String, Boolean> body
    ) {
        boolean published = Boolean.TRUE.equals(body.get("published"));
        return ResponseEntity.ok(helplineService.togglePublish(id, published));
    }

    @DeleteMapping("/helplines/{id}")
    public ResponseEntity<MessageResponse> deleteHelpline(@PathVariable Long id) {
        helplineService.delete(id);
        return ResponseEntity.ok(new MessageResponse("Helpline deleted successfully."));
    }

    // --- NGO Management CRUD ---
    @GetMapping("/ngos")
    public ResponseEntity<List<NgoDto>> listNgos() {
        return ResponseEntity.ok(ngoService.listAllAdmin());
    }

    @PostMapping("/ngos")
    public ResponseEntity<NgoDto> createNgo(@Valid @RequestBody NgoDto dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(ngoService.create(dto));
    }

    @PutMapping("/ngos/{id}")
    public ResponseEntity<NgoDto> updateNgo(
        @PathVariable Long id,
        @Valid @RequestBody NgoDto dto
    ) {
        return ResponseEntity.ok(ngoService.update(id, dto));
    }

    @PatchMapping("/ngos/{id}/publish")
    public ResponseEntity<NgoDto> publishNgo(
        @PathVariable Long id,
        @RequestBody Map<String, Boolean> body
    ) {
        boolean published = Boolean.TRUE.equals(body.get("published"));
        return ResponseEntity.ok(ngoService.togglePublish(id, published));
    }

    @DeleteMapping("/ngos/{id}")
    public ResponseEntity<MessageResponse> deleteNgo(@PathVariable Long id) {
        ngoService.delete(id);
        return ResponseEntity.ok(new MessageResponse("NGO entry deleted successfully."));
    }
}
