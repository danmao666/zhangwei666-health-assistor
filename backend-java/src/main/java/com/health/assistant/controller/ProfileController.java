package com.health.assistant.controller;

import com.health.assistant.dto.ApiResponse;
import com.health.assistant.dto.ProfileRequest;
import com.health.assistant.entity.Profile;
import com.health.assistant.service.ProfileService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/profile")
public class ProfileController {

    private final ProfileService profileService;

    public ProfileController(ProfileService profileService) {
        this.profileService = profileService;
    }

    @PostMapping
    public ResponseEntity<?> createOrUpdate(@RequestBody ProfileRequest request, HttpServletRequest httpRequest) {
        Long userId = (Long) httpRequest.getAttribute("userId");

        if (request.getAge() == null || request.getGender() == null || request.getHeight() == null ||
            request.getWeight() == null || request.getActivityLevel() == null ||
            request.getDietPreference() == null || request.getHealthGoal() == null) {
            return ResponseEntity.badRequest().body(ApiResponse.error("所有字段都是必填的"));
        }

        profileService.createOrUpdate(userId, request);
        return ResponseEntity.ok(ApiResponse.success("档案保存成功", null));
    }

    @GetMapping
    public ResponseEntity<?> get(HttpServletRequest httpRequest) {
        Long userId = (Long) httpRequest.getAttribute("userId");
        Profile profile = profileService.findByUserId(userId);

        if (profile == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ApiResponse.error("未找到档案"));
        }

        return ResponseEntity.ok(profile);
    }
}
