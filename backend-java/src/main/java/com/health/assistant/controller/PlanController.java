package com.health.assistant.controller;

import com.health.assistant.dto.ApiResponse;
import com.health.assistant.dto.PlanRequest;
import com.health.assistant.entity.Plan;
import com.health.assistant.service.PlanService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/plans")
public class PlanController {

    private final PlanService planService;

    public PlanController(PlanService planService) {
        this.planService = planService;
    }

    @PostMapping("/generate")
    public ResponseEntity<?> generate(@RequestBody(required = false) PlanRequest request, HttpServletRequest httpRequest) {
        Long userId = (Long) httpRequest.getAttribute("userId");
        String customPrompt = (request != null) ? request.getCustomPrompt() : null;

        try {
            Map<String, Object> plan = planService.generate(userId, customPrompt);
            return ResponseEntity.ok(Map.of("message", "计划生成成功", "plan", plan));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("message", "生成计划失败", "error", e.getMessage()));
        }
    }

    @GetMapping
    public ResponseEntity<?> getHistory(HttpServletRequest httpRequest) {
        Long userId = (Long) httpRequest.getAttribute("userId");
        return ResponseEntity.ok(planService.findByUserId(userId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getById(@PathVariable Long id, HttpServletRequest httpRequest) {
        Long userId = (Long) httpRequest.getAttribute("userId");
        Plan plan = planService.findByIdAndUserId(id, userId);

        if (plan == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ApiResponse.error("计划不存在"));
        }

        return ResponseEntity.ok(plan);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id, HttpServletRequest httpRequest) {
        Long userId = (Long) httpRequest.getAttribute("userId");
        planService.delete(id, userId);
        return ResponseEntity.ok(ApiResponse.success("删除成功", null));
    }
}
