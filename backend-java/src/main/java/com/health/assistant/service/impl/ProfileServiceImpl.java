package com.health.assistant.service.impl;

import com.health.assistant.entity.Profile;
import com.health.assistant.mapper.ProfileMapper;
import com.health.assistant.service.ProfileService;
import com.health.assistant.dto.ProfileRequest;
import org.springframework.stereotype.Service;

@Service
public class ProfileServiceImpl implements ProfileService {

    private final ProfileMapper profileMapper;

    public ProfileServiceImpl(ProfileMapper profileMapper) {
        this.profileMapper = profileMapper;
    }

    @Override
    public Profile findByUserId(Long userId) {
        return profileMapper.findByUserId(userId);
    }

    @Override
    public void createOrUpdate(Long userId, ProfileRequest request) {
        Profile existing = profileMapper.findByUserId(userId);
        if (existing != null) {
            existing.setAge(request.getAge());
            existing.setGender(request.getGender());
            existing.setHeight(request.getHeight());
            existing.setWeight(request.getWeight());
            existing.setActivityLevel(request.getActivityLevel());
            existing.setDietPreference(request.getDietPreference());
            existing.setHealthGoal(request.getHealthGoal());
            profileMapper.update(existing);
        } else {
            Profile profile = new Profile();
            profile.setUserId(userId);
            profile.setAge(request.getAge());
            profile.setGender(request.getGender());
            profile.setHeight(request.getHeight());
            profile.setWeight(request.getWeight());
            profile.setActivityLevel(request.getActivityLevel());
            profile.setDietPreference(request.getDietPreference());
            profile.setHealthGoal(request.getHealthGoal());
            profileMapper.insert(profile);
        }
    }
}
