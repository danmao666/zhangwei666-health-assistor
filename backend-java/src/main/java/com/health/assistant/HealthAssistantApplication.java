package com.health.assistant;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class HealthAssistantApplication {
    public static void main(String[] args) {
        SpringApplication.run(HealthAssistantApplication.class, args);
        System.out.println("🚀 智能健康助手后端启动成功！ http://localhost:3001");
    }
}
