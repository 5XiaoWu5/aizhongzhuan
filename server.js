const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path");
const crypto = require("node:crypto");

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || "0.0.0.0";
const DATA_DIR = path.join(__dirname, "data");
const DB_PATH = path.join(DATA_DIR, "db.json");
const PUBLIC_DIR = path.join(__dirname, "public");
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "3305816540@qq.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "Qaz147369";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7;

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml; charset=utf-8",
  ".webp": "image/webp",
  ".ico": "image/x-icon"
};

// ── 主流AI模型库 ──────────────────────────────────────────
const DEFAULT_MODELS = [
  // OpenAI
  { id: "gpt-4o", provider: "OpenAI", category: "chat", name: "GPT-4o", desc: "OpenAI 最新多模态旗舰模型，支持文本、图像、音频", pricePer1k: 0.015, currency: "USD", popular: true, status: "active" },
  { id: "gpt-4o-mini", provider: "OpenAI", category: "chat", name: "GPT-4o Mini", desc: "轻量版 GPT-4o，性价比极高的日常对话模型", pricePer1k: 0.0006, currency: "USD", popular: true, status: "active" },
  { id: "gpt-4.1", provider: "OpenAI", category: "chat", name: "GPT-4.1", desc: "GPT-4 升级版，更强推理能力，适合复杂任务", pricePer1k: 0.012, currency: "USD", popular: false, status: "active" },
  { id: "o3", provider: "OpenAI", category: "reasoning", name: "o3", desc: "OpenAI 最强推理模型，深度思考解决难题", pricePer1k: 0.03, currency: "USD", popular: true, status: "active" },
  { id: "o4-mini", provider: "OpenAI", category: "reasoning", name: "o4-mini", desc: "轻量推理模型，快速逻辑推理", pricePer1k: 0.006, currency: "USD", popular: true, status: "active" },
  { id: "gpt-4-turbo", provider: "OpenAI", category: "chat", name: "GPT-4 Turbo", desc: "GPT-4 Turbo，经典高性能模型", pricePer1k: 0.03, currency: "USD", popular: false, status: "active" },
  { id: "dall-e-3", provider: "OpenAI", category: "image", name: "DALL·E 3", desc: "OpenAI 最新文生图模型，高质量图像生成", pricePer1k: 0.04, currency: "USD", popular: true, status: "active" },

  // Anthropic
  { id: "claude-opus-4", provider: "Anthropic", category: "chat", name: "Claude Opus 4", desc: "Anthropic 最强模型，卓越的复杂推理和创造力", pricePer1k: 0.018, currency: "USD", popular: true, status: "active" },
  { id: "claude-sonnet-4", provider: "Anthropic", category: "chat", name: "Claude Sonnet 4", desc: "平衡性能和速度，适合大多数任务的最佳选择", pricePer1k: 0.006, currency: "USD", popular: true, status: "active" },
  { id: "claude-haiku-4", provider: "Anthropic", category: "chat", name: "Claude Haiku 4", desc: "最快最轻量的 Claude，适合高并发简单任务", pricePer1k: 0.0018, currency: "USD", popular: false, status: "active" },
  { id: "claude-3.5-sonnet", provider: "Anthropic", category: "chat", name: "Claude 3.5 Sonnet", desc: "经典稳定版本，广泛兼容", pricePer1k: 0.006, currency: "USD", popular: false, status: "active" },

  // Google
  { id: "gemini-2.5-pro", provider: "Google", category: "chat", name: "Gemini 2.5 Pro", desc: "Google 最强模型，超大上下文窗口", pricePer1k: 0.007, currency: "USD", popular: true, status: "active" },
  { id: "gemini-2.5-flash", provider: "Google", category: "chat", name: "Gemini 2.5 Flash", desc: "轻量高速版，适合实时交互场景", pricePer1k: 0.0015, currency: "USD", popular: false, status: "active" },
  { id: "gemini-2.0-flash", provider: "Google", category: "chat", name: "Gemini 2.0 Flash", desc: "经济高效的多模态模型", pricePer1k: 0.0005, currency: "USD", popular: false, status: "active" },

  // DeepSeek
  { id: "deepseek-v3", provider: "DeepSeek", category: "chat", name: "DeepSeek V3", desc: "国产最强开源模型，性能媲美 GPT-4o", pricePer1k: 0.002, currency: "USD", popular: true, status: "active" },
  { id: "deepseek-r1", provider: "DeepSeek", category: "reasoning", name: "DeepSeek R1", desc: "DeepSeek 深度推理模型，CoT 思维链", pricePer1k: 0.004, currency: "USD", popular: true, status: "active" },

  // xAI
  { id: "grok-3", provider: "xAI", category: "chat", name: "Grok 3", desc: "Elon Musk 旗下 xAI 最新大模型，实时信息获取", pricePer1k: 0.006, currency: "USD", popular: true, status: "active" },

  // Meta
  { id: "llama-4-maverick", provider: "Meta", category: "chat", name: "Llama 4 Maverick", desc: "Meta 开源旗舰模型，多模态理解", pricePer1k: 0.002, currency: "USD", popular: false, status: "active" },

  // Mistral
  { id: "mistral-large", provider: "Mistral", category: "chat", name: "Mistral Large", desc: "欧洲领先模型，多语言能力突出", pricePer1k: 0.004, currency: "USD", popular: false, status: "active" },

  // Image generation
  { id: "midjourney", provider: "Midjourney", category: "image", name: "Midjourney V7", desc: "最受欢迎的专业AI绘画工具", pricePer1k: 0.05, currency: "USD", popular: true, status: "active" },
  { id: "stable-diffusion-3", provider: "Stability AI", category: "image", name: "Stable Diffusion 3", desc: "开源文生图模型，可本地部署", pricePer1k: 0.005, currency: "USD", popular: false, status: "active" },

  // Video
  { id: "sora", provider: "OpenAI", category: "video", name: "Sora", desc: "OpenAI 视频生成模型，文本生成视频", pricePer1k: 0.1, currency: "USD", popular: true, status: "active" },

  // Code
  { id: "github-copilot", provider: "GitHub", category: "code", name: "GitHub Copilot", desc: "AI 编程助手，实时代码补全和生成", pricePer1k: 0.003, currency: "USD", popular: true, status: "active" },
  { id: "cursor", provider: "Cursor", category: "code", name: "Cursor AI", desc: "AI-first IDE 底层模型调用", pricePer1k: 0.006, currency: "USD", popular: false, status: "active" }
];

let writeQueue = Promise.resolve();

function uid(prefix = "id") {
  return `${prefix}_${crypto.randomBytes(10).toString("hex")}`;
}

function hashPassword(password, salt = crypto.randomBytes(16).toString("hex")) {
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

function verifyPassword(password, stored) {
  const [salt, hash] = String(stored || "").split(":");
  if (!salt || !hash) return false;
  const candidate = crypto.scryptSync(password, salt, 64);
  return crypto.timingSafeEqual(Buffer.from(hash, "hex"), candidate);
}

async function readDb() {
  try {
    const text = await fs.readFile(DB_PATH, "utf8");
    return JSON.parse(text);
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    return null;
  }
}

async function writeDb(db) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  writeQueue = writeQueue.then(() =>
    fs.writeFile(DB_PATH, `${JSON.stringify(db, null, 2)}\n`, "utf8")
  );
  return writeQueue;
}

async function ensureDb() {
  const existing = await readDb();
  if (existing) {
    // 补充缺失的 models 字段
    let changed = false;
    if (!existing.models || existing.models.length === 0) {
      existing.models = JSON.parse(JSON.stringify(DEFAULT_MODELS));
      changed = true;
    }
    // 补充缺失的 usages 字段
    if (!existing.usages) {
      existing.usages = [];
      changed = true;
    }
    if (changed) await writeDb(existing);
    return existing;
  }
  const now = new Date().toISOString();
  const db = {
    users: [
      {
        id: uid("usr"),
        email: ADMIN_EMAIL.toLowerCase(),
        passwordHash: hashPassword(ADMIN_PASSWORD),
        role: "admin",
        quota: 1000000,
        used: 0,
        status: "active",
        createdAt: now
      }
    ],
    sessions: [],
    tokens: [],
    orders: [],
    models: JSON.parse(JSON.stringify(DEFAULT_MODELS)),
    usages: [],
    settings: {
      siteName: "AI中转站",
      siteDesc: "一站式AI模型API中转服务",
      lowestPriceCny: 1,
      quotaPerCny: 10000,
      alipayQr: "",
      wechatQr: "",
      paymentNote: "付款后提交订单号，管理员确认后自动增加额度。"
    }
  };
  await writeDb(db);
  return db;
}

function json(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body)
  });
  res.end(body);
}

function sendError(res, status, message) {
  json(res, status, { error: message });
}

async function parseBody(req) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > 1024 * 1024) throw new Error("请求体过大");
    chunks.push(chunk);
  }
  const text = Buffer.concat(chunks).toString("utf8");
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    throw new Error("JSON 格式错误");
  }
}

function getCookie(req, name) {
  const cookie = req.headers.cookie || "";
  const parts = cookie.split(";").map((part) => part.trim());
  const item = parts.find((part) => part.startsWith(`${name}=`));
  return item ? decodeURIComponent(item.slice(name.length + 1)) : "";
}

function publicUser(user) {
  return {
    id: user.id,
    email: user.email,
    role: user.role,
    quota: user.quota,
    used: user.used,
    remaining: Math.max(0, user.quota - user.used),
    status: user.status,
    createdAt: user.createdAt
  };
}

async function getContext(req) {
  const db = await ensureDb();
  const sessionId = getCookie(req, "tc_session");
  const now = Date.now();
  db.sessions = db.sessions.filter((session) => new Date(session.expiresAt).getTime() > now);
  const session = db.sessions.find((item) => item.id === sessionId);
  const user = session ? db.users.find((item) => item.id === session.userId) : null;
  return { db, user, session };
}

function requireUser(res, user) {
  if (!user) {
    sendError(res, 401, "请先登录");
    return false;
  }
  if (user.status !== "active") {
    sendError(res, 403, "账号已停用");
    return false;
  }
  return true;
}

function requireAdmin(res, user) {
  if (!requireUser(res, user)) return false;
  if (user.role !== "admin") {
    sendError(res, 403, "需要管理员权限");
    return false;
  }
  return true;
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || ""));
}

async function handleApi(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const { db, user } = await getContext(req);

  // ── 公开接口 ────────────────────────────────────
  if (req.method === "GET" && url.pathname === "/api/me") {
    return json(res, 200, {
      user: user ? publicUser(user) : null,
      settings: db.settings
    });
  }

  // 模型列表（公开）
  if (req.method === "GET" && url.pathname === "/api/models") {
    const models = db.models.map(m => ({ ...m, pricePer1k: Number(m.pricePer1k) }));
    return json(res, 200, { models });
  }

  // ── 认证接口 ────────────────────────────────────
  if (req.method === "POST" && url.pathname === "/api/register") {
    const body = await parseBody(req);
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    if (!validateEmail(email)) return sendError(res, 400, "请输入正确邮箱");
    if (password.length < 8) return sendError(res, 400, "密码至少 8 位");
    if (db.users.some((item) => item.email === email)) return sendError(res, 409, "邮箱已注册");

    const newUser = {
      id: uid("usr"),
      email,
      passwordHash: hashPassword(password),
      role: "user",
      quota: 0,
      used: 0,
      status: "active",
      createdAt: new Date().toISOString()
    };
    db.users.push(newUser);
    await writeDb(db);
    return json(res, 201, { user: publicUser(newUser) });
  }

  if (req.method === "POST" && url.pathname === "/api/login") {
    const body = await parseBody(req);
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    const account = db.users.find((item) => item.email === email);
    if (!account || !verifyPassword(password, account.passwordHash)) {
      return sendError(res, 401, "邮箱或密码错误");
    }
    if (account.status !== "active") return sendError(res, 403, "账号已停用");
    const session = {
      id: uid("ses"),
      userId: account.id,
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + SESSION_TTL_MS).toISOString()
    };
    db.sessions.push(session);
    await writeDb(db);
    res.setHeader("Set-Cookie", `tc_session=${encodeURIComponent(session.id)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${SESSION_TTL_MS / 1000}`);
    return json(res, 200, { user: publicUser(account) });
  }

  if (req.method === "POST" && url.pathname === "/api/logout") {
    const sessionId = getCookie(req, "tc_session");
    db.sessions = db.sessions.filter((session) => session.id !== sessionId);
    await writeDb(db);
    res.setHeader("Set-Cookie", "tc_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0");
    return json(res, 200, { ok: true });
  }

  // ── 密钥管理 ────────────────────────────────────
  if (req.method === "GET" && url.pathname === "/api/tokens") {
    if (!requireUser(res, user)) return;
    const tokens = db.tokens
      .filter((token) => token.userId === user.id)
      .map(({ id, name, prefix, status, createdAt, lastUsedAt }) => ({ id, name, prefix, status, createdAt, lastUsedAt }));
    return json(res, 200, { tokens });
  }

  if (req.method === "POST" && url.pathname === "/api/tokens") {
    if (!requireUser(res, user)) return;
    const body = await parseBody(req);
    const raw = `sk-${crypto.randomBytes(24).toString("base64url")}`;
    const token = {
      id: uid("tok"),
      userId: user.id,
      name: String(body.name || "默认密钥").slice(0, 40),
      tokenHash: crypto.createHash("sha256").update(raw).digest("hex"),
      prefix: `${raw.slice(0, 16)}...`,
      status: "active",
      createdAt: new Date().toISOString(),
      lastUsedAt: null
    };
    db.tokens.push(token);
    await writeDb(db);
    return json(res, 201, {
      token: { id: token.id, name: token.name, prefix: token.prefix, status: token.status, createdAt: token.createdAt },
      secret: raw
    });
  }

  if (req.method === "DELETE" && url.pathname.startsWith("/api/tokens/")) {
    if (!requireUser(res, user)) return;
    const id = decodeURIComponent(url.pathname.split("/").pop());
    const before = db.tokens.length;
    db.tokens = db.tokens.filter((token) => !(token.id === id && token.userId === user.id));
    if (db.tokens.length === before) return sendError(res, 404, "密钥不存在");
    await writeDb(db);
    return json(res, 200, { ok: true });
  }

  // ── 使用记录 ────────────────────────────────────
  if (req.method === "GET" && url.pathname === "/api/usages") {
    if (!requireUser(res, user)) return;
    const usages = db.usages
      .filter(u => u.userId === user.id)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, 100);
    return json(res, 200, { usages });
  }

  // ── 充值订单 ────────────────────────────────────
  if (req.method === "POST" && url.pathname === "/api/orders") {
    if (!requireUser(res, user)) return;
    const body = await parseBody(req);
    const amount = Number(body.amount);
    const channel = String(body.channel || "");
    if (!["alipay", "wechat"].includes(channel)) return sendError(res, 400, "请选择支付方式");
    if (!Number.isFinite(amount) || amount < Number(db.settings.lowestPriceCny)) {
      return sendError(res, 400, `最低充值 ${db.settings.lowestPriceCny} 元`);
    }
    const quota = Math.floor(amount * Number(db.settings.quotaPerCny));
    const order = {
      id: uid("ord"),
      userId: user.id,
      amount,
      quota,
      channel,
      note: String(body.note || "").slice(0, 120),
      status: "pending",
      createdAt: new Date().toISOString(),
      confirmedAt: null
    };
    db.orders.push(order);
    await writeDb(db);
    return json(res, 201, { order });
  }

  if (req.method === "GET" && url.pathname === "/api/orders") {
    if (!requireUser(res, user)) return;
    const orders = db.orders.filter((order) => order.userId === user.id).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    return json(res, 200, { orders });
  }

  // ── 管理后台 ────────────────────────────────────
  if (req.method === "GET" && url.pathname === "/api/admin/users") {
    if (!requireAdmin(res, user)) return;
    return json(res, 200, { users: db.users.map(publicUser) });
  }

  if (req.method === "PATCH" && url.pathname.startsWith("/api/admin/users/")) {
    if (!requireAdmin(res, user)) return;
    const id = decodeURIComponent(url.pathname.split("/").pop());
    const target = db.users.find((item) => item.id === id);
    if (!target) return sendError(res, 404, "用户不存在");
    const body = await parseBody(req);
    if (body.quota !== undefined) {
      const quota = Number(body.quota);
      if (!Number.isFinite(quota) || quota < 0) return sendError(res, 400, "额度必须为非负数字");
      target.quota = Math.floor(quota);
    }
    if (body.status !== undefined && ["active", "disabled"].includes(body.status)) {
      target.status = body.status;
    }
    await writeDb(db);
    return json(res, 200, { user: publicUser(target) });
  }

  if (req.method === "GET" && url.pathname === "/api/admin/orders") {
    if (!requireAdmin(res, user)) return;
    const usersById = Object.fromEntries(db.users.map((item) => [item.id, item.email]));
    const orders = db.orders
      .map((order) => ({ ...order, email: usersById[order.userId] || "未知用户" }))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    return json(res, 200, { orders });
  }

  if (req.method === "POST" && url.pathname.startsWith("/api/admin/orders/") && url.pathname.endsWith("/confirm")) {
    if (!requireAdmin(res, user)) return;
    const id = decodeURIComponent(url.pathname.split("/").at(-2));
    const order = db.orders.find((item) => item.id === id);
    if (!order) return sendError(res, 404, "订单不存在");
    if (order.status === "paid") return sendError(res, 409, "订单已确认");
    const buyer = db.users.find((item) => item.id === order.userId);
    if (!buyer) return sendError(res, 404, "用户不存在");
    order.status = "paid";
    order.confirmedAt = new Date().toISOString();
    buyer.quota += order.quota;
    await writeDb(db);
    return json(res, 200, { order, user: publicUser(buyer) });
  }

  // 模型管理（管理员）
  if (req.method === "PATCH" && url.pathname.startsWith("/api/admin/models/")) {
    if (!requireAdmin(res, user)) return;
    const id = decodeURIComponent(url.pathname.split("/").pop());
    const model = db.models.find(m => m.id === id);
    if (!model) return sendError(res, 404, "模型不存在");
    const body = await parseBody(req);
    if (body.pricePer1k !== undefined) {
      model.pricePer1k = Number(body.pricePer1k);
    }
    if (body.status !== undefined && ["active", "disabled"].includes(body.status)) {
      model.status = body.status;
    }
    if (body.popular !== undefined) {
      model.popular = !!body.popular;
    }
    await writeDb(db);
    return json(res, 200, { model });
  }

  if (req.method === "POST" && url.pathname === "/api/admin/models") {
    if (!requireAdmin(res, user)) return;
    const body = await parseBody(req);
    if (!body.id || !body.name || !body.provider) return sendError(res, 400, "缺少必填字段");
    const newModel = {
      id: String(body.id).toLowerCase().replace(/\s+/g, "-"),
      provider: String(body.provider),
      category: String(body.category || "chat"),
      name: String(body.name),
      desc: String(body.desc || ""),
      pricePer1k: Number(body.pricePer1k || 0.001),
      currency: "USD",
      popular: !!body.popular,
      status: "active"
    };
    const existing = db.models.findIndex(m => m.id === newModel.id);
    if (existing >= 0) {
      db.models[existing] = { ...db.models[existing], ...newModel };
    } else {
      db.models.push(newModel);
    }
    await writeDb(db);
    return json(res, 200, { model: newModel });
  }

  if (req.method === "DELETE" && url.pathname.startsWith("/api/admin/models/")) {
    if (!requireAdmin(res, user)) return;
    const id = decodeURIComponent(url.pathname.split("/").pop());
    const before = db.models.length;
    db.models = db.models.filter(m => m.id !== id);
    if (db.models.length === before) return sendError(res, 404, "模型不存在");
    await writeDb(db);
    return json(res, 200, { ok: true });
  }

  // 站点设置
  if (req.method === "PATCH" && url.pathname === "/api/admin/settings") {
    if (!requireAdmin(res, user)) return;
    const body = await parseBody(req);
    const allowed = ["siteName", "siteDesc", "lowestPriceCny", "quotaPerCny", "alipayQr", "wechatQr", "paymentNote"];
    for (const key of allowed) {
      if (body[key] !== undefined) db.settings[key] = body[key];
    }
    db.settings.lowestPriceCny = Math.max(1, Number(db.settings.lowestPriceCny) || 1);
    db.settings.quotaPerCny = Math.max(1, Number(db.settings.quotaPerCny) || 1);
    await writeDb(db);
    return json(res, 200, { settings: db.settings });
  }

  sendError(res, 404, "接口不存在");
}

async function serveStatic(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  let filePath = decodeURIComponent(url.pathname);
  if (filePath === "/") filePath = "/index.html";
  const normalized = path.normalize(filePath).replace(/^(\.\.[/\\])+/, "");
  const absolute = path.join(PUBLIC_DIR, normalized);
  if (!absolute.startsWith(PUBLIC_DIR)) return sendError(res, 403, "Forbidden");
  try {
    const stat = await fs.stat(absolute);
    const finalPath = stat.isDirectory() ? path.join(absolute, "index.html") : absolute;
    const ext = path.extname(finalPath);
    const content = await fs.readFile(finalPath);
    res.writeHead(200, { "Content-Type": mimeTypes[ext] || "application/octet-stream" });
    res.end(content);
  } catch {
    const content = await fs.readFile(path.join(PUBLIC_DIR, "index.html"));
    res.writeHead(200, { "Content-Type": mimeTypes[".html"] });
    res.end(content);
  }
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.url.startsWith("/api/")) {
      await handleApi(req, res);
    } else {
      await serveStatic(req, res);
    }
  } catch (error) {
    sendError(res, 500, error.message || "服务器错误");
  }
});

ensureDb().then(() => {
  server.listen(PORT, HOST, () => {
    console.log(`🔥 AI中转站运行在 http://localhost:${PORT}`);
  });
});
