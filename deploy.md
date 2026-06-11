# 部署到服务器

## 方式一：直接运行

```bash
cd /opt/token-console
export ADMIN_EMAIL="3305816540@qq.com"
export ADMIN_PASSWORD="换成你的强密码"
export PORT=3000
node server.js
```

建议用 `pm2` 或系统服务保持进程常驻，并用 Nginx/Caddy 配置 HTTPS 反向代理。

## 方式二：Docker

```bash
docker build -t token-console .
docker run -d \
  --name token-console \
  -p 3000:3000 \
  -e ADMIN_EMAIL="3305816540@qq.com" \
  -e ADMIN_PASSWORD="换成你的强密码" \
  -v token-console-data:/app/data \
  token-console
```

## Nginx 示例

```nginx
server {
  listen 80;
  server_name your-domain.com;

  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

## 支付上线说明

后台现在支持配置支付宝/微信收款码，并由管理员手动确认订单加额度。要做自动到账，需要分别申请支付宝/微信商户能力，准备商户号、应用私钥、平台证书、API v3 密钥和公网 HTTPS 回调地址，然后在服务端接入回调验签。
