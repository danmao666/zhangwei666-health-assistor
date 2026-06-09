package com.health.assistant.service;

import com.health.assistant.entity.User;
import java.util.Map;

public interface UserService {
    Map<String, Object> register(String username, String password);
    Map<String, Object> login(String username, String password);
    User findById(Long id);
}
