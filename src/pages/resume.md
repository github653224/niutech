---
layout: ../layouts/ResumeLayout.astro
title: 潘雪岩 · 简历
name: 潘雪岩
role: AI Agent 测试工程师 · 测试开发工程师 · 独立应用开发者
description: 13 年测试与测试开发经验，近 3 年聚焦 LLM 应用和 Agent 质量评测，参与建设评测与自动化工具链，并独立开发多款 iOS 应用。
updated: 2026-11-28
tags:
  - AI测试
  - 测试提效
  - AI产品工程化
---

## 职业概述

拥有 13 年测试与测试开发经验，近 3 年参与 LLM 应用与 Agent 质量评测，覆盖 Text2SQL、RAG、多轮对话和工具调用。具备从业务场景梳理、测试方案设计、自动化建设到上线回归的实践经验，也持续独立开发面向个人用户的 iOS 应用。

- **AI 与 Agent 质量**：评测工具调用轨迹、参数准确性、任务结果、上下文记忆、知识依据、风险边界和故障恢复。
- **测试开发与效能**：使用 Python、Pytest、unittest、Node.js 和 MCP 构建评测、自动化及研发协作工具。
- **数据与工程质量**：覆盖 SQL、Text2SQL、数仓链路、接口自动化、性能测试、CI/CD 和多端应用测试。

## 工作经历

### 北京花径教育科技有限公司 · 高级测试工程师 

*2024.10 – 至今 · 教育产品与 AI 应用*

负责教育业务系统和 AI 产品质量保障，参与教务系统从 0 到 1 建设，覆盖课程交易、自动排课、建班、直播教学及多端协同；开展 AI 心理支持与育儿对话产品测试，并自研 Agent 评测平台和 MCP 测试提效工具。

### 用友网络科技股份有限公司 · 测试开发工程师

*2023.06 – 2024.09 · 业财数智分析与 Text2SQL*

参与企业数据分析平台和智能报表测试，建设 1,500+ 条 Text2SQL Query 评测集，验证自然语言生成 SQL、业务指标计算、数仓数据质量和 BI 展示。平台覆盖财务、供应链等场景，日均查询请求 5,000+。

### 京东零售（广告架构部）· 测试开发工程师

*2020.03 – 2023.06 · 零售广告与大数据服务*

负责 DMP 用户画像、广告大数据服务和智能货架项目的功能、数据、接口及性能测试。使用 Postman、Newman 和 CI/CD 建设接口自动化，覆盖 60+ 核心接口、100+ 测试场景；参与日志流和用户更新流 DevOps 流水线建设。

### 浩鲸云计算（北京）· 自动化测试工程师

*2017.10 – 2020.03 · 运营商、电商与云项目*

参与运营商、电商及 Ericsson DOCOMO 云自动化项目，使用 Python、Robot Framework、Selenium 和 Jenkins 建设自动化测试体系，承担功能、自动化、性能与安全测试。

### 上海艾融软件股份有限公司 · 测试工程师

*2013.10 – 2017.09 · 工行融 e 购*

参与 B2C 电商平台服务端、Web、iOS 和 Android 质量保障，使用 Java、Selenium、Appium 和 Jenkins 建设 Web 与 APP 自动化测试体系，并承担测试小组管理工作。

## 代表项目

### AgentTrace / TrajEval · Agent 轨迹评测与回归平台

面向课程商城售后 Agent 场景，自研 Python 评测框架，通过 SDK 或 OTLP 接入执行轨迹，联合核验模型回复、工具调用过程和业务数据写入结果。

- 记录工具名、参数、返回值、调用顺序、耗时、Token 和故障标记，支持保留 Span 父子关系。
- 实现 16 种断言、12 项评测指标和 6 类故障注入，覆盖工具幻觉、参数漂移、调用顺序、步数与 Token 预算、重试和故障恢复。
- 建设 9 条售后 Agent 场景、两个缺陷版本、21 项单元测试及多 Python 版本 CI；基线 Diff 按用例识别新增失败、已修复和持续失败。
- 在本地隔离场景中，正常版本通过 16/16，植入缺陷版本通过 6/16；另在独立 MySQL 实例完成 8 项数据故障验收。

### AI 测试提效 MCP 工具套件

围绕日志排查、数据库查询和缺陷提交流程，自研 4 款 MCP 工具并接入团队 AI 编程助手，使用 Node.js、MCP、Loki API、禅道 API、MySQL 和 macOS Keychain。

- Loki 工具支持 traceId 和关键词检索、多环境路由、调用链展开及缺陷草稿生成；禅道工具支持缺陷查询、创建、更新和评论。
- MySQL 工具将自然语言整理为只读 SQL 查询，限制单条 SELECT、返回行数和执行时长；QA 工作流工具串联日志取证与标准化提单。
- 凭据统一从 macOS Keychain 读取。团队内部流程统计显示，同类缺陷提单效率提升 60%+，只读数据库排查效率提升 80%+。

### AI 心理支持与育儿对话产品质量保障

参与接入国产大模型并结合自有心理学知识库 RAG 的对话产品测试，覆盖 Web、APP 和 H5。

- 设计多轮对话回归，验证信息补充与纠正、上下文延续、记忆更新、话题切换和会话隔离。
- 检查心理支持场景的角色边界和高风险响应，覆盖诊断越界、背景编造、风险漏报或误报及转介提示。
- 验证育儿建议对孩子年龄和家庭情况的适配，并核对知识检索相关性、回答依据和引用一致性。

### 用友业财数智分析与 Text2SQL

参与财务、供应链数据分析及智能报表质量保障，覆盖业务数据源至 DWD、DWS、ADS 的加工链路。

- 使用 SQL 验证数据抽取、转换、汇总及指标计算，参与 1,500+ Query 评测集和 PromptBench 提示词对比。
- 验证自然语言转 SQL 的准确性、查询结果及 BI 图表，并参与数据建模平台和 CFO、CEO 经营分析报表上线。
- 承担 RPA 流程自动化、JMeter 接口性能测试，以及鸿蒙 App 功能和兼容性测试。

### 基于视觉大模型的 Android 自动化测试平台

个人开源项目 [ai-auto-touch](https://github.com/github653224/ai-auto-touch)，使用 Python、FastAPI、React、TypeScript、Docker、GLM-4V、scrcpy 和 WebCodecs。

设计前后端分离架构和独立推理服务，通过自然语言描述测试场景，由视觉模型识别界面并生成操作序列；实现多策略元素定位、Docker 环境 ADB 设备连接、实时视频流及操作轨迹录制回放。GitHub 仓库截至 2026-11-28 获 87 Stars。

## 独立开发应用

### DayFlow AI（日流 AI）

React Native、Expo、TypeScript。将日程、待办、记账和 GPS 跑步整合在一款应用中，支持自然语言录入草稿确认、预算统计和可选 AI。

[App Store](https://apps.apple.com/us/app/dayflow%E2%80%91ai%E2%80%91daily%E2%80%91planner/id6806761834)

### VisionTune AI（视聆 AI）

SwiftUI、AVFoundation、Apple Vision。面向用户导入的本地音乐，支持端侧手势控制播放、暂停、切歌和音量；摄像头画面不显示、不录制、不上传。

[App Store](https://apps.apple.com/us/app/visiontune-ai-gesture-music/id6821847929)

### LumaClear（拾光净相）

React Native、Expo、PhotoKit。对重复、近似重复、模糊照片和大视频等进行本机扫描与分组，用户预览确认后再删除。

[App Store](https://apps.apple.com/us/app/lumaclear-photo-cleaner/id6813512911)

### FuelPark Assistant（油耗停车助手）

SwiftUI、SwiftData、ActivityKit。记录加油和停车费用，支持自定义停车计费、本地提醒、灵动岛倒计时、多车辆管理和数据导出，目前持续迭代。

## 教育与技能

- **教育** · 绍兴文理学院，工商管理与国际经济与贸易，统招本科、双学士学位
- **AI 与 Agent 测试** · Text2SQL、RAG、多轮对话、工具调用评测、LLM-as-Judge、故障注入与回归 Diff
- **测试开发** · Python、Pytest、unittest、Node.js、MCP、Playwright、Selenium、Appium、Robot Framework、Java
- **数据与工程** · SQL、MySQL、PostgreSQL、Redis、Kafka、Flink、Hive、Jenkins、GitHub Actions、GitLab CI/CD、Docker、JMeter、Postman/Newman
- **独立应用开发** · SwiftUI、SwiftData、ActivityKit、React Native、Expo、TypeScript、StoreKit
- **证书与语言** · CET-6；软考证书；HarmonyOS 应用开发者基础认证；阿里云原生容器技术实战营培训证书

## 在线资源

- [GitHub](https://github.com/github653224)
- [技术博客](https://www.cnblogs.com/my-blogs-for-everone)
