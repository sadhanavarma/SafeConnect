package com.safeconnect.service;

import com.safeconnect.exception.BadRequestException;
import com.safeconnect.exception.ResourceNotFoundException;
import jakarta.annotation.PostConstruct;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.FileAlreadyExistsException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.Locale;
import java.util.Set;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ClassPathResource;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

@Service
public class FileStorageService {

    private static final long MAX_FILE_SIZE_BYTES = 10L * 1024L * 1024L;
    private static final Set<String> ALLOWED_EXTENSIONS = Set.of(
        "pdf", "txt", "doc", "docx", "png", "jpg", "jpeg"
    );

    private final Path uploadRoot;

    public FileStorageService(@Value("${app.storage.upload-dir:uploads/resources}") String uploadDir) {
        this.uploadRoot = Paths.get(uploadDir).toAbsolutePath().normalize();
    }

    @PostConstruct
    protected void init() {
        try {
            Files.createDirectories(uploadRoot);
        } catch (IOException ex) {
            throw new IllegalStateException("Could not create upload directory: " + uploadRoot, ex);
        }
    }

    public StoredFileMeta storeUploadedFile(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new BadRequestException("Please select a non-empty file to upload.");
        }
        if (file.getSize() > MAX_FILE_SIZE_BYTES) {
            throw new BadRequestException("File size must not exceed 10 MB.");
        }

        String originalName = StringUtils.cleanPath(
            file.getOriginalFilename() != null ? file.getOriginalFilename() : "resource.txt"
        );
        if (originalName.contains("..")) {
            throw new BadRequestException("Invalid file name.");
        }

        String extension = extractExtension(originalName);
        if (!ALLOWED_EXTENSIONS.contains(extension)) {
            throw new BadRequestException(
                "Unsupported file type. Allowed formats: PDF, TXT, DOC, DOCX, PNG, JPG."
            );
        }

        String sanitizedBase = originalName.replaceAll("[^a-zA-Z0-9._-]", "_");
        String storedFileName = UUID.randomUUID() + "_" + sanitizedBase;

        try {
            Path target = uploadRoot.resolve(storedFileName).normalize();
            if (!target.startsWith(uploadRoot)) {
                throw new BadRequestException("Invalid storage path.");
            }
            Files.copy(file.getInputStream(), target, StandardCopyOption.REPLACE_EXISTING);
            String contentType = file.getContentType() != null ? file.getContentType() : "application/octet-stream";
            return new StoredFileMeta(
                originalName,
                storedFileName,
                contentType,
                file.getSize(),
                extension.toUpperCase(Locale.ROOT) + " File"
            );
        } catch (IOException ex) {
            throw new IllegalStateException("Failed to store uploaded file.", ex);
        }
    }

    public StoredFileMeta storeSeedTextFile(String fileName, String content) {
        String sanitizedBase = fileName.replaceAll("[^a-zA-Z0-9._-]", "_");
        String storedFileName = "seed_" + sanitizedBase;
        try {
            Path target = uploadRoot.resolve(storedFileName).normalize();
            byte[] bytes = content.getBytes(StandardCharsets.UTF_8);
            if (!Files.exists(target)) {
                Files.createDirectories(uploadRoot);
                Files.write(target, bytes);
            }
            long sizeBytes = Files.exists(target) ? Files.size(target) : bytes.length;
            return new StoredFileMeta(
                fileName,
                storedFileName,
                "text/plain; charset=utf-8",
                sizeBytes,
                "TXT Guide"
            );
        } catch (IOException ex) {
            throw new IllegalStateException("Failed to create seed resource file: " + fileName, ex);
        }
    }

    /**
     * Restores a bundled seed file from the classpath into the upload directory only if missing on disk.
     * Existing files are left untouched so custom or previously generated files are never overwritten.
     */
    public boolean restoreFromClasspathIfMissing(String storedFileName, String classpathLocation) {
        if (storedFileName == null || storedFileName.isBlank()
            || classpathLocation == null || classpathLocation.isBlank()) {
            return false;
        }
        String cleanName = StringUtils.cleanPath(storedFileName.trim());
        if (cleanName.contains("..") || cleanName.contains("/") || cleanName.contains("\\")) {
            throw new BadRequestException("Invalid file name.");
        }
        Path target = uploadRoot.resolve(cleanName).normalize();
        if (!target.startsWith(uploadRoot)) {
            throw new BadRequestException("Invalid storage path.");
        }
        if (Files.exists(target)) {
            return false;
        }
        ClassPathResource resource = new ClassPathResource(classpathLocation);
        if (!resource.exists()) {
            throw new IllegalStateException("Bundled seed resource not found on classpath: " + classpathLocation);
        }
        try (InputStream in = resource.getInputStream()) {
            Files.createDirectories(uploadRoot);
            Files.copy(in, target);
            return true;
        } catch (FileAlreadyExistsException ignored) {
            return false;
        } catch (IOException ex) {
            throw new IllegalStateException("Failed to restore bundled seed file: " + cleanName, ex);
        }
    }

    public Resource loadAsResource(String storedFileName) {
        try {
            Path filePath = uploadRoot.resolve(storedFileName).normalize();
            if (!filePath.startsWith(uploadRoot) || !Files.exists(filePath)) {
                throw new ResourceNotFoundException("Requested resource file was not found.");
            }
            return new UrlResource(filePath.toUri());
        } catch (IOException ex) {
            throw new ResourceNotFoundException("Requested resource file could not be read.");
        }
    }

    public void deleteStoredFile(String storedFileName) {
        if (storedFileName == null || storedFileName.isBlank()) {
            return;
        }
        try {
            Path target = uploadRoot.resolve(storedFileName).normalize();
            if (target.startsWith(uploadRoot)) {
                Files.deleteIfExists(target);
            }
        } catch (IOException ignored) {
            // Safe best-effort cleanup on file deletion
        }
    }

    private String extractExtension(String filename) {
        int dotIdx = filename.lastIndexOf('.');
        if (dotIdx < 0 || dotIdx == filename.length() - 1) {
            return "";
        }
        return filename.substring(dotIdx + 1).toLowerCase(Locale.ROOT);
    }

    public record StoredFileMeta(
        String originalFileName,
        String storedFileName,
        String contentType,
        long sizeBytes,
        String formatLabel
    ) {}
}
