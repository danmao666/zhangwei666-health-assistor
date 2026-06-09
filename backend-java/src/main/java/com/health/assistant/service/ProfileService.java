package com.health.assistant.service;

import com.health.assistant.entity.Profile;
import com.health.assistant.dto.ProfileRequest;

public interface ProfileService {
    Profile findByUserId(Long userId);
    void createOrUpdate(Long userId, ProfileRequest request);
}
