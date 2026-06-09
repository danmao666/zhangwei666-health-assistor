package com.health.assistant.mapper;

import com.health.assistant.entity.Profile;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface ProfileMapper {
    Profile findByUserId(@Param("userId") Long userId);
    void insert(Profile profile);
    void update(Profile profile);
}
