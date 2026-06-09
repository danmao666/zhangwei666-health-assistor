package com.health.assistant.controller;

import com.health.assistant.dto.ApiResponse;
import com.health.assistant.dto.WeightRequest;
import com.health.assistant.service.WeightService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/weight")
public class WeightController {

    private final WeightService weightService;

    public WeightController(WeightService weightService) {
        this.weightService = weightService;
    }

    @PostMapping
    public ResponseEntity<?> record(@RequestBody WeightRequest request, HttpServletRequest httpRequest) {
        Long userId = (Long) httpRequest.getAttribute("userId");

        if (request.getWeight() == null || request.getRecordDate() == null) {
            return ResponseEntity.badRequest().body(ApiResponse.error("体重和记录日期不能为空"));
        }

        weightService.record(userId, request.getWeight(), request.getRecordDate().toString());
        return ResponseEntity.ok(ApiResponse.success("体重记录成功", null));
    }

    @GetMapping
    public ResponseEntity<?> getHistory(HttpServletRequest httpRequest) {
        Long userId = (Long) httpRequest.getAttribute("userId");
        return ResponseEntity.ok(weightService.findByUserId(userId));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id, HttpServletRequest httpRequest) {
        Long userId = (Long) httpRequest.getAttribute("userId");
        weightService.delete(id, userId);
        return ResponseEntity.ok(ApiResponse.success("删除成功", null));
    }
}
