package com.health.assistant.controller;

import com.health.assistant.dto.ApiResponse;
import com.health.assistant.dto.LoginRequest;
import com.health.assistant.dto.RegisterRequest;
import com.health.assistant.service.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        if (request.getUsername() == null || request.getPassword() == null) {
            return ResponseEntity.badRequest().body(ApiResponse.error("用户名和密码不能为空"));
        }
        if (request.getUsername().length() < 3 || request.getPassword().length() < 6) {
            return ResponseEntity.badRequest().body(ApiResponse.error("用户名至少3个字符，密码至少6个字符"));
        }

        try {
            Map<String, Object> result = userService.register(request.getUsername(), request.getPassword());
            return ResponseEntity.status(HttpStatus.CREATED).body(
                    Map.of("message", "注册成功", "token", result.get("token"), "user", result.get("user")));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(ApiResponse.error(e.getMessage()));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        if (request.getUsername() == null || request.getPassword() == null) {
            return ResponseEntity.badRequest().body(ApiResponse.error("用户名和密码不能为空"));
        }

        try {
            Map<String, Object> result = userService.login(request.getUsername(), request.getPassword());
            return ResponseEntity.ok(
                    Map.of("message", "登录成功", "token", result.get("token"), "user", result.get("user")));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ApiResponse.error(e.getMessage()));
        }
    }
}
