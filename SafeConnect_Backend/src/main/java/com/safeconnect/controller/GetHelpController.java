package com.safeconnect.controller;

import com.safeconnect.dto.HelpProblemDto;
import com.safeconnect.dto.OfficialPortalDto;
import com.safeconnect.service.GetHelpService;
import io.swagger.v3.oas.annotations.tags.Tag;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/public")
@Tag(
    name = "Public Get Help Directory",
    description = "Public endpoints for verified official government portals and problem guidance"
)
public class GetHelpController {

    private final GetHelpService getHelpService;

    public GetHelpController(GetHelpService getHelpService) {
        this.getHelpService = getHelpService;
    }

    @GetMapping("/portals")
    public ResponseEntity<List<OfficialPortalDto>> listOfficialPortals() {
        return ResponseEntity.ok(getHelpService.listPublishedPortals());
    }

    @GetMapping("/problems")
    public ResponseEntity<List<HelpProblemDto>> listHelpProblems() {
        return ResponseEntity.ok(getHelpService.listPublishedProblems());
    }

    @GetMapping("/problems/{slug}")
    public ResponseEntity<HelpProblemDto> getHelpProblem(@PathVariable String slug) {
        return ResponseEntity.ok(getHelpService.getPublishedProblemBySlug(slug));
    }
}
