package com.health.assistant.entity;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class Profile {
    private Long id;
    private Long userId;
    private Integer age;
    private String gender;
    private Double height;
    private Double weight;
    private String activityLevel;
    private String dietPreference;
    private String healthGoal;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
