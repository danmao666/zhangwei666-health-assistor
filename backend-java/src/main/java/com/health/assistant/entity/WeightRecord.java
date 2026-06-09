package com.health.assistant.entity;

import lombok.Data;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
public class WeightRecord {
    private Long id;
    private Long userId;
    private Double weight;
    private LocalDate recordDate;
    private LocalDateTime createdAt;
}
