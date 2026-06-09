package com.health.assistant.entity;

import lombok.Data;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
public class Plan {
    private Long id;
    private Long userId;
    private LocalDate weekStartDate;
    private String dietPlan;
    private String exercisePlan;
    private String weightContext;
    private LocalDateTime createdAt;
}
