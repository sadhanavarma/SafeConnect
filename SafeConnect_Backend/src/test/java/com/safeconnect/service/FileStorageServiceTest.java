package com.safeconnect.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.safeconnect.exception.BadRequestException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.springframework.core.io.Resource;

class FileStorageServiceTest {

    @TempDir
    Path tempUploadDir;

    @Test
    void restoresMissingBundledSeedFileFromClasspath() throws Exception {
        FileStorageService storage = new FileStorageService(tempUploadDir.toString());
        storage.init();

        boolean restored = storage.restoreFromClasspathIfMissing(
            "seed_cyber-safety-checklist.txt",
            "seed-downloads/seed_cyber-safety-checklist.txt"
        );

        assertTrue(restored);
        Path target = tempUploadDir.resolve("seed_cyber-safety-checklist.txt");
        assertTrue(Files.exists(target));
        String content = Files.readString(target, StandardCharsets.UTF_8);
        assertTrue(content.contains("SAFECONNECT - CYBER SAFETY CHECKLIST"));

        Resource loaded = storage.loadAsResource("seed_cyber-safety-checklist.txt");
        assertTrue(loaded.exists());
        assertTrue(loaded.isReadable());
    }

    @Test
    void doesNotOverwriteExistingFileWhenAlreadyPresent() throws Exception {
        FileStorageService storage = new FileStorageService(tempUploadDir.toString());
        storage.init();

        Path existing = tempUploadDir.resolve("seed_personal-safety-guide.txt");
        Files.writeString(existing, "EXISTING_CUSTOM_CONTENT", StandardCharsets.UTF_8);

        boolean restored = storage.restoreFromClasspathIfMissing(
            "seed_personal-safety-guide.txt",
            "seed-downloads/seed_personal-safety-guide.txt"
        );

        assertFalse(restored);
        assertEquals("EXISTING_CUSTOM_CONTENT", Files.readString(existing, StandardCharsets.UTF_8));
    }

    @Test
    void storeSeedTextFileDoesNotOverwriteExistingFile() throws Exception {
        FileStorageService storage = new FileStorageService(tempUploadDir.toString());
        storage.init();

        Path existing = tempUploadDir.resolve("seed_online-privacy-checklist.txt");
        Files.writeString(existing, "KEEP_ORIGINAL_BYTES", StandardCharsets.UTF_8);

        FileStorageService.StoredFileMeta meta = storage.storeSeedTextFile(
            "online-privacy-checklist.txt",
            "NEW_GENERATED_CONTENT"
        );

        assertEquals("KEEP_ORIGINAL_BYTES", Files.readString(existing, StandardCharsets.UTF_8));
        assertEquals("KEEP_ORIGINAL_BYTES".getBytes(StandardCharsets.UTF_8).length, meta.sizeBytes());
    }

    @Test
    void rejectsTraversalAndMissingClasspathSeedResource() {
        FileStorageService storage = new FileStorageService(tempUploadDir.toString());
        storage.init();

        assertThrows(
            BadRequestException.class,
            () -> storage.restoreFromClasspathIfMissing("../evil.txt", "seed-downloads/seed_cyber-safety-checklist.txt")
        );
        assertThrows(
            IllegalStateException.class,
            () -> storage.restoreFromClasspathIfMissing("seed_missing.txt", "seed-downloads/does-not-exist.txt")
        );
    }
}
