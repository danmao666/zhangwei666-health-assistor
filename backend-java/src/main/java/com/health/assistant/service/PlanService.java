package com.health.assistant.service;

import com.health.assistant.entity.Plan;
import java.util.List;
import java.util.Map;

public interface PlanService {
    Map<String, Object> generate(Long userId, String customPrompt);
    List<Plan> findByUserId(Long userId);
    Plan findByIdAndUserId(Long id, Long userId);
    void delete(Long id, Long userId);
}
