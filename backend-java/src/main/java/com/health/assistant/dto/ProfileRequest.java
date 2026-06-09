package com.health.assistant.dto;

import lombok.Data;

@Data
public class ProfileRequest {
    private Integer age;
    private String gender;
    private Double height;
    private Double weight;
    private String activityLevel;
    private String dietPreference;
    private String healthGoal;
}
