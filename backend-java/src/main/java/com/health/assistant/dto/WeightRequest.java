package com.health.assistant.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class WeightRequest {
    private Double weight;
    private LocalDate recordDate;
}
