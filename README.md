# 🚀 AI中转站 - 一站式AI模型API中转服务

支持 **OpenAI · Claude · Gemini · DeepSeek · Grok · Llama · Midjourney** 等 20+ 主流AI模型，统一API格式，按量计费，即充即用。

## ✨ 功能特性

- 🤖 **模型广场** — 展示所有主流AI模型，按供应商分类筛选，含价格和类型标签
- 🔑 **API密钥管理** — 一键生成/删除API Key，兼容 OpenAI SDK 格式
- 💰 **在线充值** — 支持支付宝/微信扫码付款，管理员确认后自动到账
- 📊 **用量追踪** — 实时查看剩余额度，使用记录一目了然
- 📚 **API文档** — 内置完整API调用文档，含 Python/cURL 示例
- 🛡️ **安全管理** — 密钥哈希存储，密码加盐，HTTPS加密
- 🍒 **一键导入 Cherry Studio** — 生成密钥后可一键复制配置，导入桌面客户端
- 👑 **管理后台** — 用户管理、订单确认、模型定价、站点设置

## 🚀 快速开始

```bash
# 1. 启动服务器
node server.js

# 2. 浏览器打开
open http://localhost:3000
```

## 🔧 环境变量

| 变量 | 说明 | 默认值 |
|------|------|--------|
| `PORT` | 服务端口 | `3000` |
| `HOST` | 监听地址 | `0.0.0.0` |
| `ADMIN_EMAIL` | 管理员邮箱 | `3305816540@qq.com` |
| `ADMIN_PASSWORD` | 管理员密码（首次初始化） | `Qaz147369` |

## 🏗️ 部署到服务器

### 方式一：直接运行

```bash
cd /opt/ai-relay
export ADMIN_EMAIL="your@email.com"
export ADMIN_PASSWORD="your-strong-password"
export PORT=3000
node server.js
```

推荐使用 `pm2` 保持进程常驻：

```bash
pm2 start server.js --name ai-relay
pm2 save
```

### 🚂 Railway 部署（推荐，免费）

Railway 是最简单的部署方式，自动从 GitHub 拉取并运行。

**首次部署：**

1. 把代码推送到 GitHub 仓库
2. 打开 [railway.app](https://railway.app) → 用 GitHub 登录
3. 点击 **「New Project」→「Deploy from GitHub repo」**
4. 选择你的仓库，Railway 自动检测 Node.js 并部署
5. 在项目 Settings → Variables 添加环境变量：
   ```
   ADMIN_EMAIL=你的邮箱
   ADMIN_PASSWORD=你的密码
   ```
6. 部署完成后获得网址：`xxx.up.railway.app`

**🔁 更新已部署的网站（重要！）：**

Railway 会 **自动监控你的 GitHub 仓库**，你只需要：

```bash
# 在本地修改代码后，执行三步：
git add .
git commit -m "描述你改了什么"
git push
```

推送后 Railway 会在 **1-2 分钟内自动重新部署**，无需任何手动操作！

> 💡 去 Railway 项目页 → Settings → 可以看到部署日志，确认更新是否成功。

### 方式三：Docker

```bash
docker build -t ai-relay .
docker run -d \
  --name ai-relay \
  -p 3000:3000 \
  -e ADMIN_EMAIL="your@email.com" \
  -e ADMIN_PASSWORD="your-strong-password" \
  -v ai-relay-data:/app/data \
  ai-relay
```

### Nginx 反向代理 + HTTPS

```nginx
server {
    listen 443 ssl http2;
    server_name your-domain.com;

    ssl_certificate /etc/ssl/certs/your-cert.pem;
    ssl_certificate_key /etc/ssl/private/your-key.pem;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

## 💳 支付收款配置

### 支付宝收款码（推荐个人用户）

1. 打开支付宝APP → 首页点击「收付款」
2. 点击「二维码收款」→ 截图保存收款码
3. 将收款码图片上传到图床（如 imgur、腾讯云COS、阿里云OSS）或放到 `public/uploads/` 目录
4. 登录管理后台 → 设置中填入收款码图片URL

### 微信收款码

1. 打开微信 → 我 → 服务 → 收付款 → 二维码收款
2. 截图保存收款码
3. 同上上传后填入后台

### ⚠️ 注意事项

- 收款码是静态码，适合小额收款（单笔通常限制500-2000元）
- 管理员需手动确认每笔订单
- 如需自动到账，需要申请支付宝/微信商户号对接支付API（需企业资质）

## 📁 数据存储

所有数据存储在 `data/db.json`，包含：
- 用户账户和密码哈希
- API密钥哈希
- 充值订单记录
- 模型定价配置
- 站点设置

**重要**：请定期备份 `data/db.json`，不要泄露此文件！

## 🎯 支持的AI模型

| 供应商 | 模型 |
|--------|------|
| OpenAI | GPT-4o, GPT-4o Mini, GPT-4.1, o3, o4-mini, DALL·E 3, Sora |
| Anthropic | Claude Opus 4, Claude Sonnet 4, Claude Haiku 4 |
| Google | Gemini 2.5 Pro, Gemini 2.5 Flash, Gemini 2.0 Flash |
| DeepSeek | DeepSeek V3, DeepSeek R1 |
| xAI | Grok 3 |
| Meta | Llama 4 Maverick |
| Mistral | Mistral Large |
| Midjourney | Midjourney V7 |
| Stability AI | Stable Diffusion 3 |
| GitHub | GitHub Copilot |
| Cursor | Cursor AI |

管理员可在后台自由添加/删除/修改模型和定价。

## 🍒 一键导入 Cherry Studio

Cherry Studio 是一款免费的 AI 桌面客户端（[cherry-ai.com](https://cherry-ai.com)），支持 Windows/Mac/Linux。

**导入步骤：**

1. 在本站生成 API 密钥后，弹窗中点击「🍒 复制 Cherry 配置」
2. 打开 Cherry Studio → 左下角 ⚙️ 设置 → 模型服务
3. 点击「添加提供商」→ 粘贴 JSON 配置
4. 保存后即可在 Cherry Studio 中使用所有模型

## 🔁 修改网站 → 更新线上

本项目的部署流程：

```
本地修改代码 → git commit → git push → Railway 自动重新部署
```

**详细步骤：**

```bash
# 1. 在本地修改代码后
git add .
git commit -m "改了什么"
git push

# 2. Railway 会自动检测到推送，1-2分钟内自动部署
# 3. 去 Railway 项目页查看部署日志确认
```

> ⚠️ `data/db.json` 不会上传到 Git（在 .gitignore 里），用户的账号数据不会被覆盖。
