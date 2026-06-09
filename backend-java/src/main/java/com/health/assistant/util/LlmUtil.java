package com.health.assistant.util;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import java.util.*;

@Component
public class LlmUtil {

    private final String provider;
    private final String apiKey;
    private final String apiUrl;
    private final String model;

    public LlmUtil(@Value("${llm.provider}") String provider,
                   @Value("${llm.api-key}") String apiKey,
                   @Value("${llm.api-url}") String apiUrl,
                   @Value("${llm.model}") String model) {
        this.provider = provider;
        this.apiKey = apiKey;
        this.apiUrl = apiUrl;
        this.model = model;
    }

    public Map<String, String> generatePlan(Map<String, Object> profile,
                                              List<Map<String, Object>> weightHistory,
                                              String customPrompt) {
        try {
            String prompt = buildPrompt(profile, weightHistory, customPrompt);
            String response = callLlmApi(prompt);
            return parseResponse(response);
        } catch (Exception e) {
            System.err.println("LLM API调用失败: " + e.getMessage());
            return getDefaultPlan(profile);
        }
    }

    private String buildPrompt(Map<String, Object> profile, List<Map<String, Object>> weightHistory, String customPrompt) {
        StringBuilder sb = new StringBuilder();
        sb.append("你是一位专业的健康和营养师。请根据以下用户信息，生成一份个性化的一周饮食计划和一周运动计划。\n\n");
        sb.append("用户信息：\n");
        sb.append("- 年龄：").append(profile.get("age")).append("岁\n");
        sb.append("- 性别：").append(profile.get("gender")).append("\n");
        sb.append("- 身高：").append(profile.get("height")).append("cm\n");
        sb.append("- 当前体重：").append(profile.get("weight")).append("kg\n");
        sb.append("- 活动水平：").append(profile.get("activityLevel")).append("\n");
        sb.append("- 饮食偏好：").append(profile.get("dietPreference")).append("\n");
        sb.append("- 健康目标：").append(profile.get("healthGoal")).append("\n");

        if (weightHistory != null && !weightHistory.isEmpty()) {
            sb.append("\n体重变化历史：\n");
            for (Map<String, Object> record : weightHistory) {
                sb.append("- ").append(record.get("recordDate")).append(": ").append(record.get("weight")).append("kg\n");
            }
        }

        if (customPrompt != null && !customPrompt.isBlank()) {
            sb.append("\n用户的额外要求：\n").append(customPrompt).append("\n");
        }

        sb.append("\n请以JSON格式返回，包含两个字段：\n");
        sb.append("1. dietPlan: 详细的7天饮食计划（包含早餐、午餐、晚餐）\n");
        sb.append("2. exercisePlan: 详细的7天运动计划（包含运动类型、时长、强度）\n");
        sb.append("\n注意：计划要具体可执行，考虑饮食偏好，根据健康目标调整，使用中文回复。");

        return sb.toString();
    }

    private String callLlmApi(String prompt) {
        RestTemplate rest = new RestTemplate();

        Map<String, Object> requestBody = new HashMap<>();
        requestBody.put("model", model);

        List<Map<String, String>> messages = new ArrayList<>();
        Map<String, String> systemMsg = new HashMap<>();
        systemMsg.put("role", "system");
        systemMsg.put("content", "你是一位专业的健康和营养师，请用JSON格式返回饮食和运动计划。");
        messages.add(systemMsg);

        Map<String, String> userMsg = new HashMap<>();
        userMsg.put("role", "user");
        userMsg.put("content", prompt);
        messages.add(userMsg);

        requestBody.put("messages", messages);
        requestBody.put("temperature", 0.7);
        requestBody.put("max_tokens", 4000);

        org.springframework.http.HttpHeaders headers = new org.springframework.http.HttpHeaders();
        headers.set("Authorization", "Bearer " + apiKey);
        headers.set("Content-Type", "application/json");

        org.springframework.http.HttpEntity<Map<String, Object>> entity =
                new org.springframework.http.HttpEntity<>(requestBody, headers);

        Map<String, Object> response = rest.postForObject(apiUrl, entity, Map.class);

        if (response != null && response.containsKey("choices")) {
            List<Map<String, Object>> choices = (List<Map<String, Object>>) response.get("choices");
            if (choices != null && !choices.isEmpty()) {
                Map<String, Object> message = (Map<String, Object>) choices.get(0).get("message");
                return (String) message.get("content");
            }
        }

        throw new RuntimeException("LLM API返回格式异常");
    }

    @SuppressWarnings("unchecked")
    private Map<String, String> parseResponse(String content) {
        Map<String, String> result = new HashMap<>();

        try {
            int jsonStart = content.indexOf('{');
            int jsonEnd = content.lastIndexOf('}');
            if (jsonStart >= 0 && jsonEnd > jsonStart) {
                String jsonStr = content.substring(jsonStart, jsonEnd + 1);
                com.fasterxml.jackson.databind.ObjectMapper mapper =
                        new com.fasterxml.jackson.databind.ObjectMapper();
                Map<String, Object> parsed = mapper.readValue(jsonStr, Map.class);

                Object dietPlan = parsed.getOrDefault("dietPlan", parsed.getOrDefault("diet_plan", ""));
                Object exercisePlan = parsed.getOrDefault("exercisePlan", parsed.getOrDefault("exercise_plan", ""));

                result.put("dietPlan", formatContent(dietPlan));
                result.put("exercisePlan", formatContent(exercisePlan));
                return result;
            }
        } catch (Exception ignored) {}

        result.put("dietPlan", content);
        result.put("exercisePlan", "请查看饮食计划中的运动建议部分。");
        return result;
    }

    @SuppressWarnings("unchecked")
    private String formatContent(Object content) {
        if (content instanceof String) return (String) content;

        if (content instanceof List) {
            List<Object> list = (List<Object>) content;
            StringBuilder sb = new StringBuilder();
            for (Object item : list) {
                if (sb.length() > 0) sb.append("\n\n---\n\n");
                if (item instanceof Map) {
                    Map<String, Object> map = (Map<String, Object>) item;
                    for (Map.Entry<String, Object> entry : map.entrySet()) {
                        sb.append("【").append(entry.getKey()).append("】").append(entry.getValue()).append("\n");
                    }
                } else {
                    sb.append(item);
                }
            }
            return sb.toString();
        }

        if (content instanceof Map) {
            Map<String, Object> map = (Map<String, Object>) content;
            StringBuilder sb = new StringBuilder();
            for (Map.Entry<String, Object> entry : map.entrySet()) {
                if (sb.length() > 0) sb.append("\n\n");
                if ("days".equals(entry.getKey()) && entry.getValue() instanceof List) {
                    List<Object> days = (List<Object>) entry.getValue();
                    for (Object day : days) {
                        if (day instanceof Map) {
                            Map<String, Object> dayMap = (Map<String, Object>) day;
                            for (Map.Entry<String, Object> de : dayMap.entrySet()) {
                                sb.append("【").append(de.getKey()).append("】").append(de.getValue()).append("\n");
                            }
                        }
                        sb.append("\n---\n\n");
                    }
                } else {
                    sb.append("【").append(entry.getKey()).append("】").append(entry.getValue());
                }
            }
            return sb.toString();
        }

        return String.valueOf(content);
    }

    private Map<String, String> getDefaultPlan(Map<String, Object> profile) {
        double height = (double) profile.getOrDefault("height", 170.0);
        double weight = (double) profile.getOrDefault("weight", 70.0);
        double bmi = weight / ((height / 100) * (height / 100));

        Map<String, String> plan = new HashMap<>();
        plan.put("dietPlan", String.format(
                "# 一周饮食计划（默认）\n\n## 用户概况\n- BMI: %.1f\n- 目标: %s\n\n## 每日饮食建议\n\n### 周一\n- 早餐：燕麦粥 + 鸡蛋 + 牛奶\n- 午餐：鸡胸肉沙拉 + 糙米饭\n- 晚餐：清蒸鱼 + 蔬菜 + 少量米饭\n\n### 周二至周日\n（请确保LLM API配置正确以获取完整计划）",
                bmi, profile.get("healthGoal")));
        plan.put("exercisePlan", String.format(
                "# 一周运动计划（默认）\n\n## 建议运动量\n- 每周3-5次有氧运动\n- 每次30-45分钟\n- 根据活动水平%s调整强度\n\n## 具体安排\n（请确保LLM API配置正确以获取完整计划）",
                profile.get("activityLevel")));
        return plan;
    }
}
