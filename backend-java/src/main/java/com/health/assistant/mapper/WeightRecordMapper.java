package com.health.assistant.mapper;

import com.health.assistant.entity.WeightRecord;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import java.util.List;

@Mapper
public interface WeightRecordMapper {
    List<WeightRecord> findByUserId(@Param("userId") Long userId);
    WeightRecord findByUserIdAndDate(@Param("userId") Long userId, @Param("recordDate") String recordDate);
    void insert(WeightRecord record);
    void update(WeightRecord record);
    void deleteByIdAndUserId(@Param("id") Long id, @Param("userId") Long userId);
}
