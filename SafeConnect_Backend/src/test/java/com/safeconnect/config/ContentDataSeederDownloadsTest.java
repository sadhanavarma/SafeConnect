package com.safeconnect.config;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.safeconnect.entity.DownloadableResource;
import com.safeconnect.repository.AwarenessArticleRepository;
import com.safeconnect.repository.DownloadableResourceRepository;
import com.safeconnect.repository.HelplineRepository;
import com.safeconnect.repository.LearningModuleRepository;
import com.safeconnect.repository.QuickSafetyGuideRepository;
import com.safeconnect.repository.SafetyTopicRepository;
import com.safeconnect.service.AwarenessArticleService;
import com.safeconnect.service.FileStorageService;
import com.safeconnect.service.HelplineService;
import com.safeconnect.service.LearningModuleService;
import com.safeconnect.service.QuickGuideService;
import com.safeconnect.service.SafetyTopicService;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.junit.jupiter.api.io.TempDir;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class ContentDataSeederDownloadsTest {

    @TempDir
    Path tempUploadDir;

    @Mock private SafetyTopicRepository topicRepository;
    @Mock private SafetyTopicService topicService;
    @Mock private LearningModuleRepository moduleRepository;
    @Mock private LearningModuleService moduleService;
    @Mock private QuickSafetyGuideRepository guideRepository;
    @Mock private QuickGuideService guideService;
    @Mock private AwarenessArticleRepository articleRepository;
    @Mock private AwarenessArticleService articleService;
    @Mock private DownloadableResourceRepository downloadRepository;
    @Mock private HelplineRepository helplineRepository;
    @Mock private HelplineService helplineService;

    private FileStorageService fileStorageService;
    private ContentDataSeeder seeder;

    @BeforeEach
    void setUp() {
        fileStorageService = new FileStorageService(tempUploadDir.toString());

        when(topicRepository.count()).thenReturn(10L);
        when(moduleRepository.count()).thenReturn(3L);
        when(guideRepository.count()).thenReturn(6L);
        when(articleRepository.count()).thenReturn(4L);
        when(helplineRepository.count()).thenReturn(6L);

        seeder = new ContentDataSeeder(
            topicRepository,
            topicService,
            moduleRepository,
            moduleService,
            guideRepository,
            guideService,
            articleRepository,
            articleService,
            downloadRepository,
            fileStorageService,
            helplineRepository,
            helplineService
        );
    }

    @Test
    void restoresMissingSeedFilesWhenPopulatedDatabaseAlreadyContainsThreeRecords() {
        when(downloadRepository.count()).thenReturn(3L);
        when(downloadRepository.findAllByOrderByIdAsc()).thenReturn(List.of(
            seededEntity(1L, "Cyber Safety Checklist", "cyber-safety-checklist.txt", "seed_cyber-safety-checklist.txt"),
            seededEntity(2L, "Personal Safety Guide", "personal-safety-guide.txt", "seed_personal-safety-guide.txt"),
            seededEntity(3L, "Online Privacy Checklist", "online-privacy-checklist.txt", "seed_online-privacy-checklist.txt")
        ));

        seeder.run(null);

        assertTrue(Files.exists(tempUploadDir.resolve("seed_cyber-safety-checklist.txt")));
        assertTrue(Files.exists(tempUploadDir.resolve("seed_personal-safety-guide.txt")));
        assertTrue(Files.exists(tempUploadDir.resolve("seed_online-privacy-checklist.txt")));
        verify(downloadRepository, never()).save(any());
    }

    @Test
    void preservesExistingFilesAndRestoresOnlyMissingOnesWhenDatabasePopulated() throws Exception {
        Path existingGuide = tempUploadDir.resolve("seed_personal-safety-guide.txt");
        Files.writeString(existingGuide, "KEEP_EXISTING_CONTENT", StandardCharsets.UTF_8);

        when(downloadRepository.count()).thenReturn(3L);
        when(downloadRepository.findAllByOrderByIdAsc()).thenReturn(List.of(
            seededEntity(1L, "Cyber Safety Checklist", "cyber-safety-checklist.txt", "seed_cyber-safety-checklist.txt"),
            seededEntity(2L, "Personal Safety Guide", "personal-safety-guide.txt", "seed_personal-safety-guide.txt"),
            seededEntity(3L, "Online Privacy Checklist", "online-privacy-checklist.txt", "seed_online-privacy-checklist.txt")
        ));

        seeder.run(null);

        assertEquals("KEEP_EXISTING_CONTENT", Files.readString(existingGuide, StandardCharsets.UTF_8));
        assertTrue(Files.exists(tempUploadDir.resolve("seed_cyber-safety-checklist.txt")));
        assertTrue(Files.exists(tempUploadDir.resolve("seed_online-privacy-checklist.txt")));
        verify(downloadRepository, never()).save(any());
    }

    @Test
    void seedsThreeDownloadableResourcesWhenDatabaseEmpty() {
        when(downloadRepository.count()).thenReturn(0L);

        seeder.run(null);

        ArgumentCaptor<DownloadableResource> captor = ArgumentCaptor.forClass(DownloadableResource.class);
        verify(downloadRepository, times(3)).save(captor.capture());

        List<String> storedNames = captor.getAllValues().stream()
            .map(DownloadableResource::getStoredFileName)
            .toList();
        assertEquals(
            List.of(
                "seed_cyber-safety-checklist.txt",
                "seed_personal-safety-guide.txt",
                "seed_online-privacy-checklist.txt"
            ),
            storedNames
        );
        assertTrue(Files.exists(tempUploadDir.resolve("seed_cyber-safety-checklist.txt")));
        assertTrue(Files.exists(tempUploadDir.resolve("seed_personal-safety-guide.txt")));
        assertTrue(Files.exists(tempUploadDir.resolve("seed_online-privacy-checklist.txt")));
    }

    private DownloadableResource seededEntity(Long id, String title, String fileName, String storedName) {
        DownloadableResource entity = new DownloadableResource();
        entity.setId(id);
        entity.setTitle(title);
        entity.setDescription("Seeded checklist");
        entity.setFileName(fileName);
        entity.setStoredFileName(storedName);
        entity.setContentType("text/plain; charset=utf-8");
        entity.setPublished(true);
        return entity;
    }
}
