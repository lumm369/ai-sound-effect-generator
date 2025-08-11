# Cloudflare 自动部署配置指南

## 🚀 快速开始

本项目配置了 GitHub Actions 自动部署到 Cloudflare，每次推送代码到 `main` 或 `dev` 分支都会自动部署。

## 📋 前置要求

### 1. Cloudflare 账号设置
- 注册 [Cloudflare](https://cloudflare.com) 账号
- 获取 Account ID：Dashboard > 右侧边栏 > Account ID
- 创建 API Token：My Profile > API Tokens > Create Token > Custom Token

### 2. API Token 权限配置
创建 API Token 时需要以下权限：
```
Account: Cloudflare Workers:Edit
Zone: Zone:Read
Zone: Page Rules:Edit
```

## 🔧 GitHub Secrets 配置

在 GitHub 仓库设置中添加以下 Secrets (`Settings` > `Secrets and variables` > `Actions`)：

### 必需的 Secrets

| 名称 | 说明 | 获取方式 |
|------|------|----------|
| `CLOUDFLARE_API_TOKEN` | Cloudflare API 令牌 | Cloudflare Dashboard > My Profile > API Tokens |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare 账户 ID | Cloudflare Dashboard 右侧边栏 |
| `CLOUDFLARE_PROJECT_NAME` | 项目名称 | 自定义，如 `ai-sound-generator` |

### 应用配置 Secrets

| 名称 | 说明 | 示例值 |
|------|------|--------|
| `NEXT_PUBLIC_APP_URL` | 应用访问地址 | `https://your-app.pages.dev` |
| `DATABASE_URL` | 数据库连接字符串 | `postgresql://user:pass@host:5432/db` |
| `NEXTAUTH_SECRET` | NextAuth 密钥 | 随机生成的 32 位字符串 |
| `NEXTAUTH_URL` | NextAuth 回调地址 | 同 `NEXT_PUBLIC_APP_URL` |

### AI 服务商 API Keys

| 名称 | 说明 | 获取地址 |
|------|------|----------|
| `OPENAI_API_KEY` | OpenAI API 密钥 | https://platform.openai.com/api-keys |
| `OPENROUTER_API_KEY` | OpenRouter API 密钥 | https://openrouter.ai/keys |
| `DEEPSEEK_API_KEY` | DeepSeek API 密钥 | https://platform.deepseek.com/api_keys |
| `SILICONFLOW_API_KEY` | SiliconFlow API 密钥 | https://siliconflow.cn |
| `SILICONFLOW_BASE_URL` | SiliconFlow API 地址 | `https://api.siliconflow.cn` |

### 支付服务配置

| 名称 | 说明 | 获取地址 |
|------|------|----------|
| `STRIPE_SECRET_KEY` | Stripe 密钥 | https://dashboard.stripe.com/apikeys |
| `STRIPE_WEBHOOK_SECRET` | Stripe Webhook 密钥 | Stripe Dashboard > Webhooks |

### 其他服务配置

| 名称 | 说明 | 获取地址 |
|------|------|----------|
| `RESEND_API_KEY` | 邮件服务密钥 | https://resend.com/api-keys |
| `NEXT_PUBLIC_GA_ID` | Google Analytics ID | Google Analytics Dashboard |

## 🔄 部署流程

### 自动部署
1. **推送代码**到 `main` 分支
2. **GitHub Actions** 自动触发
3. **构建项目**并运行测试
4. **部署到 Cloudflare** Pages 和 Workers
5. **部署完成**，访问应用

### 手动触发部署
在 GitHub Actions 页面可以手动触发 `Deploy to Cloudflare` 工作流。

## 📁 Cloudflare 资源配置

### Pages 配置
- **构建命令**: `npm run build`
- **构建输出目录**: `.next`
- **Node.js 版本**: 18

### Workers 配置
- **兼容性日期**: 2024-01-01
- **Node.js 兼容**: 启用

### R2 存储配置（音频文件）
```bash
# 创建 R2 存储桶
wrangler r2 bucket create ai-sound-files
```

### KV 存储配置（缓存）
```bash
# 创建 KV 命名空间
wrangler kv:namespace create "CACHE"
```

## 🐛 常见问题

### 1. 构建失败
- 检查环境变量是否正确设置
- 确认 API Keys 是否有效
- 查看 GitHub Actions 构建日志

### 2. 部署失败
- 验证 Cloudflare API Token 权限
- 确认 Account ID 是否正确
- 检查项目名称是否重复

### 3. 应用访问问题
- 检查 DNS 配置
- 确认域名绑定是否正确
- 验证 HTTPS 证书状态

## 📞 支持

如遇到部署问题，请：
1. 查看 GitHub Actions 日志
2. 检查 Cloudflare Dashboard 状态
3. 参考 [Cloudflare Pages 文档](https://developers.cloudflare.com/pages/)

## 📝 更新日志

- **2024-01-XX**: 初始版本，支持 Cloudflare 自动部署
- **2024-01-XX**: 添加音效生成功能支持
- **2024-01-XX**: 优化构建流程和错误处理