package com.health.assistant.service.impl;

import com.health.assistant.entity.Plan;
import com.health.assistant.entity.Profile;
import com.health.assistant.entity.WeightRecord;
import com.health.assistant.mapper.PlanMapper;
import com.health.assistant.mapper.ProfileMapper;
import com.health.assistant.mapper.WeightRecordMapper;
import com.health.assistant.service.PlanService;
import com.health.assistant.util.LlmUtil;
import org.springframework.stereotype.Service;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.temporal.TemporalAdjusters;
import java.util.*;

@Service
public class PlanServiceImpl implements PlanService {

    private final PlanMapper planMapper;
    private final ProfileMapper profileMapper;
    private final WeightRecordMapper weightRecordMapper;
    private final LlmUtil llmUtil;

    public PlanServiceImpl(PlanMapper planMapper, ProfileMapper profileMapper,
                           WeightRecordMapper weightRecordMapper, LlmUtil llmUtil) {
        this.planMapper = planMapper;
        this.profileMapper = profileMapper;
        this.weightRecordMapper = weightRecordMapper;
        this.llmUtil = llmUtil;
    }

    @Override
    public Map<String, Object> generate(Long userId, String customPrompt) {
        Profile profile = profileMapper.findByUserId(userId);
        if (profile == null) {
            throw new RuntimeException("请先创建健康档案");
        }

        List<WeightRecord> weightRecords = weightRecordMapper.findByUserId(userId);
        List<Map<String, Object>> weightHistory = new ArrayList<>();
        for (WeightRecord wr : weightRecords) {
            Map<String, Object> item = new HashMap<>();
            item.put("recordDate", wr.getRecordDate().toString());
            item.put("weight", wr.getWeight());
            weightHistory.add(item);
        }

        Map<String, Object> profileMap = new HashMap<>();
        profileMap.put("age", profile.getAge());
        profileMap.put("gender", profile.getGender());
        profileMap.put("height", profile.getHeight());
        profileMap.put("weight", profile.getWeight());
        profileMap.put("activityLevel", profile.getActivityLevel());
        profileMap.put("dietPreference", profile.getDietPreference());
        profileMap.put("healthGoal", profile.getHealthGoal());

        Map<String, String> planContent = llmUtil.generatePlan(profileMap, weightHistory, customPrompt);

        LocalDate weekStart = LocalDate.now().with(TemporalAdjusters.previousOrSame(DayOfWeek.MONDAY));

        Plan plan = new Plan();
        plan.setUserId(userId);
        plan.setWeekStartDate(weekStart);
        plan.setDietPlan(planContent.get("dietPlan"));
        plan.setExercisePlan(planContent.get("exercisePlan"));
        plan.setWeightContext(weightHistory.isEmpty() ? null : weightHistory.toString());
        planMapper.insert(plan);

        Map<String, Object> result = new HashMap<>();
        result.put("id", plan.getId());
        result.put("weekStartDate", weekStart.toString());
        result.put("dietPlan", plan.getDietPlan());
        result.put("exercisePlan", plan.getExercisePlan());
        return result;
    }

    @Override
    public List<Plan> findByUserId(Long userId) {
        return planMapper.findByUserId(userId);
    }

    @Override
    public Plan findByIdAndUserId(Long id, Long userId) {
        return planMapper.findByIdAndUserId(id, userId);
    }

    @Override
    public void delete(Long id, Long userId) {
        planMapper.deleteByIdAndUserId(id, userId);
    }
}
