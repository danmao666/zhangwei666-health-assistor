# 智能健康助手 - 个性化饮食与运动规划

## 项目概述

本项目是一个基于AI的Web健康管理系统，用户输入个人基本信息后，系统调用大语言模型（LLM）生成个性化的饮食和运动计划，并通过"记忆"机制跟踪用户的体重变化，动态调整后续推荐。

## 技术栈

### 后端
- **框架**: Spring Boot 3.2.5 + MyBatis
- **数据库**: H2 (开发) / MySQL (生产)
- **认证**: JWT (jjwt 0.12.5)
- **密码加密**: SHA-256
- **AI接口**: OpenAI 兼容格式 (Agnes-2.0-Flash)

### 前端
- **框架**: React 19 + TypeScript
- **构建工具**: Vite
- **样式**: Tailwind CSS
- **路由**: React Router DOM
- **HTTP客户端**: Axios
- **图标**: Lucide React

## 项目结构

```
智能健康助手/
├── backend-java/                 # 后端项目 (Spring Boot)
│   ├── src/main/java/com/health/assistant/
│   │   ├── config/               # 配置类 (CORS, 拦截器)
│   │   ├── controller/           # REST控制器
│   │   ├── dto/                  # 数据传输对象
│   │   ├── entity/               # 实体类 (4个)
│   │   ├── interceptor/          # JWT认证拦截器
│   │   ├── mapper/               # MyBatis Mapper接口 (4个)
│   │   ├── service/              # 业务逻辑层 (接口+实现)
│   │   └── util/                 # 工具类 (JWT, LLM)
│   ├── src/main/resources/
│   │   ├── mapper/               # MyBatis XML映射 (4个)
│   │   ├── application.yml       # 默认配置 (激活dev profile)
│   │   ├── application-dev.yml   # 开发环境 (H2数据库)
│   │   ├── application-prod.yml  # 生产环境 (MySQL)
│   │   └── schema.sql            # 数据库建表脚本
│   └── pom.xml                   # Maven构建文件
├── frontend/                     # 前端项目 (React)
│   ├── src/
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   ├── index.css
│   │   ├── context/
│   │   │   └── AuthContext.tsx
│   │   ├── components/
│   │   │   └── Navbar.tsx
│   │   ├── pages/
│   │   │   ├── Home.tsx
│   │   │   ├── Login.tsx
│   │   │   ├── Register.tsx
│   │   │   ├── Profile.tsx
│   │   │   ├── Plan.tsx
│   │   │   ├── Weight.tsx
│   │   │   └── History.tsx
│   │   └── utils/api.ts
│   └── package.json
├── database/                     # 数据库文件
│   ├── init.sql                  # MySQL初始化脚本
│   └── health.mv.db              # H2数据库文件 (自动生成)
├── docker-compose.yml            # MySQL容器编排
├── start.bat                     # 启动器菜单（推荐）
├── start-all.bat                 # 一键启动 (自动编译+启动前后端)
├── start-backend.bat             # 启动后端
├── start-backend-prod.bat        # 启动后端 (生产模式)
└── start-frontend.bat            # 启动前端
```

## 快速开始

### 环境要求
| 工具 | 版本 | 用途 |
|------|------|------|
| Java | 21+ | 后端运行环境 |
| Maven | 3.9+ | 后端构建 |
| Node.js | 18+ | 前端运行环境 |

### 方式一：启动器菜单（推荐）

双击 `start.bat`，选择启动方式：

```
1. 一键启动（自动编译+启动前后端）
2. 分别启动（手动控制）
3. 仅启动前端
4. 仅启动后端
```

### 方式二：一键启动

双击 `start-all.bat`，自动完成编译、依赖安装、启动前后端服务。

- 前端: http://localhost:5173
- 后端: http://localhost:3001
- H2控制台: http://localhost:3001/h2-console

### 方式三：分别启动

#### 启动后端（开发模式 - H2数据库，无需安装数据库）

双击 `start-backend.bat`

或命令行执行：

```bash
cd backend-java
mvn clean install -DskipTests
mvn spring-boot:run -Dspring-boot.run.profiles=dev
```

#### 启动后端（生产模式 - MySQL）

```bash
# 先启动 MySQL
docker-compose up -d

# 再启动后端
cd backend-java
mvn clean install -DskipTests
mvn spring-boot:run -Dspring-boot.run.profiles=prod
```

或双击 `start-backend-prod.bat`

#### 启动前端

双击 `start-frontend.bat`

或命令行执行：

```bash
cd frontend
npm install
npm run dev
```

### 切换数据库

默认使用 H2 嵌入式数据库（开发模式），无需额外配置即可启动。

切换到 MySQL：

1. 确保 MySQL 已运行
2. 执行 `database/init.sql` 初始化数据库
3. 双击 `start-backend-prod.bat` 或运行带 prod profile 的 Maven 命令

### 配置LLM API

编辑 `application.yml` 或对应 profile 文件：

```yaml
llm:
  api-key: your-api-key
  api-url: https://apihub.agnes-ai.com/v1/chat/completions
  model: agnes-2.0-flash
```

## 数据库

### 表结构

#### users（用户表）
| 字段 | 类型 | 说明 |
|------|------|------|
| id | BIGINT | 主键，自增 |
| username | VARCHAR(50) | 用户名（唯一） |
| password | VARCHAR(255) | 加密后的密码 |
| created_at | TIMESTAMP | 创建时间 |

#### profiles（健康档案表）
| 字段 | 类型 | 说明 |
|------|------|------|
| id | BIGINT | 主键，自增 |
| user_id | BIGINT | 用户ID（外键，唯一） |
| age | INT | 年龄 |
| gender | VARCHAR(10) | 性别 |
| height | DOUBLE | 身高（cm） |
| weight | DOUBLE | 体重（kg） |
| activity_level | VARCHAR(20) | 活动水平（low/medium/high） |
| diet_preference | VARCHAR(20) | 饮食偏好（balanced/vegetarian/high_protein/low_carb） |
| health_goal | VARCHAR(20) | 健康目标（lose_weight/gain_muscle/maintain） |
| created_at | TIMESTAMP | 创建时间 |
| updated_at | TIMESTAMP | 更新时间 |

#### weight_records（体重记录表）
| 字段 | 类型 | 说明 |
|------|------|------|
| id | BIGINT | 主键，自增 |
| user_id | BIGINT | 用户ID（外键） |
| weight | DOUBLE | 体重（kg） |
| record_date | DATE | 记录日期 |
| created_at | TIMESTAMP | 创建时间 |

#### plans（计划表）
| 字段 | 类型 | 说明 |
|------|------|------|
| id | BIGINT | 主键，自增 |
| user_id | BIGINT | 用户ID（外键） |
| week_start_date | DATE | 周开始日期 |
| diet_plan | TEXT | 饮食计划 |
| exercise_plan | TEXT | 运动计划 |
| weight_context | TEXT | 体重上下文（传递给AI的历史数据） |
| created_at | TIMESTAMP | 创建时间 |

### 数据库代码结构

后端数据库访问层采用 MyBatis + XML映射的经典架构：

```
entity/          ← 实体类 (与表一一对应)
  ├── User.java
  ├── Profile.java
  ├── WeightRecord.java
  └── Plan.java

mapper/          ← Mapper接口 (定义数据库操作)
  ├── UserMapper.java
  ├── ProfileMapper.java
  ├── WeightRecordMapper.java
  └── PlanMapper.java

resources/mapper/  ← XML映射文件 (SQL语句)
  ├── UserMapper.xml
  ├── ProfileMapper.xml
  ├── WeightRecordMapper.xml
  └── PlanMapper.xml
```

## API文档

| 方法 | 路径 | 认证 | 说明 |
|------|------|:----:|------|
| GET | /api/health | 否 | 健康检查 |
| POST | /api/auth/register | 否 | 用户注册 |
| POST | /api/auth/login | 否 | 用户登录 |
| POST | /api/profile | 是 | 创建/更新健康档案 |
| GET | /api/profile | 是 | 获取健康档案 |
| POST | /api/weight | 是 | 记录体重 |
| GET | /api/weight | 是 | 获取体重历史 |
| DELETE | /api/weight/{id} | 是 | 删除体重记录 |
| POST | /api/plans/generate | 是 | 生成AI计划 |
| GET | /api/plans | 是 | 获取历史计划 |
| GET | /api/plans/{id} | 是 | 获取单个计划 |
| DELETE | /api/plans/{id} | 是 | 删除计划 |

## 注意事项

1. **数据隐私**：所有健康数据存储在本地 H2/MySQL 数据库中
2. **LLM API**：需要配置有效的 API 密钥才能生成 AI 计划
3. **默认计划**：LLM 不可用时系统返回默认计划模板
4. **安全提示**：生产环境请修改 JWT secret 和数据库密码
