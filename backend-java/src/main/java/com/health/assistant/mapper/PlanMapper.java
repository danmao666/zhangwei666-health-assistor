package com.health.assistant.mapper;

import com.health.assistant.entity.Plan;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import java.util.List;

@Mapper
public interface PlanMapper {
    List<Plan> findByUserId(@Param("userId") Long userId);
    Plan findByIdAndUserId(@Param("id") Long id, @Param("userId") Long userId);
    void insert(Plan plan);
    void deleteByIdAndUserId(@Param("id") Long id, @Param("userId") Long userId);
}
