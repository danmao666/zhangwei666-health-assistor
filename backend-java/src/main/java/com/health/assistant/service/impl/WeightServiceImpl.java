package com.health.assistant.service.impl;

import com.health.assistant.entity.WeightRecord;
import com.health.assistant.mapper.WeightRecordMapper;
import com.health.assistant.service.WeightService;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class WeightServiceImpl implements WeightService {

    private final WeightRecordMapper weightRecordMapper;

    public WeightServiceImpl(WeightRecordMapper weightRecordMapper) {
        this.weightRecordMapper = weightRecordMapper;
    }

    @Override
    public List<WeightRecord> findByUserId(Long userId) {
        return weightRecordMapper.findByUserId(userId);
    }

    @Override
    public void record(Long userId, Double weight, String recordDate) {
        WeightRecord existing = weightRecordMapper.findByUserIdAndDate(userId, recordDate);
        if (existing != null) {
            existing.setWeight(weight);
            weightRecordMapper.update(existing);
        } else {
            WeightRecord record = new WeightRecord();
            record.setUserId(userId);
            record.setWeight(weight);
            record.setRecordDate(LocalDate.parse(recordDate));
            weightRecordMapper.insert(record);
        }
    }

    @Override
    public void delete(Long id, Long userId) {
        weightRecordMapper.deleteByIdAndUserId(id, userId);
    }
}
