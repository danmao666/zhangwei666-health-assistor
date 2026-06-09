package com.health.assistant.service;

import com.health.assistant.entity.WeightRecord;
import java.util.List;

public interface WeightService {
    List<WeightRecord> findByUserId(Long userId);
    void record(Long userId, Double weight, String recordDate);
    void delete(Long id, Long userId);
}
