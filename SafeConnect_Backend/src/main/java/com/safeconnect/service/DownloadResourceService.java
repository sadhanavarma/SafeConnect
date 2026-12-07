package com.safeconnect.service;

import com.safeconnect.dto.DownloadResourceDto;
import com.safeconnect.entity.DownloadableResource;
import com.safeconnect.exception.BadRequestException;
import com.safeconnect.exception.ResourceNotFoundException;
import com.safeconnect.repository.DownloadableResourceRepository;
import java.util.List;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

@Service
public class DownloadResourceService {

    private final DownloadableResourceRepository downloadRepository;
    private final FileStorageService fileStorageService;

    public DownloadResourceService(
        DownloadableResourceRepository downloadRepository,
        FileStorageService fileStorageService
    ) {
        this.downloadRepository = downloadRepository;
        this.fileStorageService = fileStorageService;
    }

    @Transactional(readOnly = true)
    public List<DownloadResourceDto> listAllAdmin() {
        return downloadRepository.findAllByOrderByIdAsc()
            .stream()
            .map(this::toDto)
            .toList();
    }

    @Transactional(readOnly = true)
    public List<DownloadResourceDto> listPublished() {
        return downloadRepository.findByPublishedTrueOrderByIdAsc()
            .stream()
            .map(this::toDto)
            .toList();
    }

    @Transactional
    public DownloadResourceDto create(
        String title,
        String description,
        boolean published,
        MultipartFile file
    ) {
        if (title == null || title.isBlank()) {
            throw new BadRequestException("Resource title is required.");
        }
        if (description == null || description.isBlank()) {
            throw new BadRequestException("Resource description is required.");
        }

        FileStorageService.StoredFileMeta meta = fileStorageService.storeUploadedFile(file);

        DownloadableResource entity = new DownloadableResource();
        entity.setTitle(title.trim());
        entity.setDescription(description.trim());
        entity.setFileName(meta.originalFileName());
        entity.setStoredFileName(meta.storedFileName());
        entity.setContentType(meta.contentType());
        entity.setFileSizeBytes(meta.sizeBytes());
        entity.setFormatLabel(meta.formatLabel());
        entity.setPublished(published);

        return toDto(downloadRepository.save(entity));
    }

    @Transactional
    public DownloadResourceDto update(
        Long id,
        String title,
        String description,
        boolean published,
        MultipartFile replacementFile
    ) {
        DownloadableResource entity = downloadRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Downloadable resource not found."));

        if (title == null || title.isBlank()) {
            throw new BadRequestException("Resource title is required.");
        }
        if (description == null || description.isBlank()) {
            throw new BadRequestException("Resource description is required.");
        }

        entity.setTitle(title.trim());
        entity.setDescription(description.trim());
        entity.setPublished(published);

        if (replacementFile != null && !replacementFile.isEmpty()) {
            String previousStoredName = entity.getStoredFileName();
            FileStorageService.StoredFileMeta meta = fileStorageService.storeUploadedFile(replacementFile);
            entity.setFileName(meta.originalFileName());
            entity.setStoredFileName(meta.storedFileName());
            entity.setContentType(meta.contentType());
            entity.setFileSizeBytes(meta.sizeBytes());
            entity.setFormatLabel(meta.formatLabel());
            fileStorageService.deleteStoredFile(previousStoredName);
        }

        return toDto(downloadRepository.save(entity));
    }

    @Transactional
    public DownloadResourceDto togglePublish(Long id, boolean published) {
        DownloadableResource entity = downloadRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Downloadable resource not found."));
        entity.setPublished(published);
        return toDto(downloadRepository.save(entity));
    }

    @Transactional
    public void delete(Long id) {
        DownloadableResource entity = downloadRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Downloadable resource not found."));
        String storedFileName = entity.getStoredFileName();
        downloadRepository.delete(entity);
        fileStorageService.deleteStoredFile(storedFileName);
    }

    @Transactional(readOnly = true)
    public FileDownloadPayload loadFile(Long id, boolean requirePublished) {
        DownloadableResource entity = downloadRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Downloadable resource not found."));
        if (requirePublished && !entity.isPublished()) {
            throw new ResourceNotFoundException("Downloadable resource is not published.");
        }
        Resource fileResource = fileStorageService.loadAsResource(entity.getStoredFileName());
        return new FileDownloadPayload(entity.getFileName(), entity.getContentType(), fileResource);
    }

    private DownloadResourceDto toDto(DownloadableResource entity) {
        DownloadResourceDto dto = new DownloadResourceDto();
        dto.setId(entity.getId());
        dto.setTitle(entity.getTitle());
        dto.setDescription(entity.getDescription());
        dto.setFileName(entity.getFileName());
        dto.setContentType(entity.getContentType());
        dto.setFileSizeBytes(entity.getFileSizeBytes());
        dto.setFormatLabel(entity.getFormatLabel());
        dto.setDownloadUrl("/api/public/downloads/" + entity.getId() + "/file");
        dto.setPublished(entity.isPublished());
        dto.setCreatedAt(entity.getCreatedAt());
        return dto;
    }

    public record FileDownloadPayload(String fileName, String contentType, Resource resource) {}
}
