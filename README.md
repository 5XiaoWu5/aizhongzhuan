# 🚀 AI中转站 - 一站式AI模型API中转服务

支持 **OpenAI · Claude · Gemini · DeepSeek · Grok · Llama · Midjourney** 等 20+ 主流AI模型，统一API格式，按量计费，即充即用。

## ✨ 功能特性

- 🤖 **模型广场** — 展示所有主流AI模型，按供应商分类筛选，含价格和类型标签
- 🔑 **API密钥管理** — 一键生成/删除API Key，兼容 OpenAI SDK 格式
- 💰 **在线充值** — 支持支付宝/微信扫码付款，管理员确认后自动到账
- 📊 **用量追踪** — 实时查看剩余额度，使用记录一目了然
- 📚 **API文档** — 内置完整API调用文档，含 Python/cURL 示例
- 🛡️ **安全管理** — 密钥哈希存储，密码加盐，HTTPS加密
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

### 方式二：Docker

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
