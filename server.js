const http = require("node:http");
const https = require("node:https");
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
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml; charset=utf-8", ".webp": "image/webp", ".ico": "image/x-icon"
};

// ── 供应商上游配置 ─────────────────────────────────────
const PROVIDER_ROUTES = {
  "OpenAI":       { url: "https://api.openai.com/v1/chat/completions",      format: "openai" },
  "Anthropic":    { url: "https://api.anthropic.com/v1/messages",           format: "anthropic" },
  "Google":       { url: "https://generativelanguage.googleapis.com/v1beta/models/", format: "gemini" },
  "DeepSeek":     { url: "https://api.deepseek.com/v1/chat/completions",    format: "openai" },
  "xAI":          { url: "https://api.x.ai/v1/chat/completions",            format: "openai" },
  "Meta":         { url: "https://openrouter.ai/api/v1/chat/completions",   format: "openai" },
  "Mistral":      { url: "https://api.mistral.ai/v1/chat/completions",      format: "openai" },
  "Midjourney":   { url: "", format: "placeholder" },
  "Stability AI": { url: "", format: "placeholder" },
  "GitHub":       { url: "", format: "placeholder" },
  "Cursor":       { url: "", format: "placeholder" }
};

// ── 模型库 ────────────────────────────────────────────
const DEFAULT_MODELS = [
  { id: "gpt-4o",          provider: "OpenAI",    category: "chat",      name: "GPT-4o",           desc: "OpenAI 最新多模态旗舰模型",          pricePer1k: 0.015, popular: true,  status: "active" },
  { id: "gpt-4o-mini",     provider: "OpenAI",    category: "chat",      name: "GPT-4o Mini",      desc: "轻量高性价比日常对话模型",            pricePer1k: 0.0006, popular: true,  status: "active" },
  { id: "gpt-4.1",         provider: "OpenAI",    category: "chat",      name: "GPT-4.1",          desc: "GPT-4 升级版，更强推理",              pricePer1k: 0.012, popular: false, status: "active" },
  { id: "o3",              provider: "OpenAI",    category: "reasoning", name: "o3",               desc: "OpenAI 最强推理模型",                 pricePer1k: 0.03, popular: true,  status: "active" },
  { id: "o4-mini",         provider: "OpenAI",    category: "reasoning", name: "o4-mini",          desc: "轻量推理模型，快速逻辑推理",          pricePer1k: 0.006, popular: true,  status: "active" },
  { id: "dall-e-3",        provider: "OpenAI",    category: "image",     name: "DALL·E 3",         desc: "OpenAI 文生图模型",                   pricePer1k: 0.04, popular: true,  status: "active" },
  { id: "claude-sonnet-4", provider: "Anthropic", category: "chat",      name: "Claude Sonnet 4",  desc: "平衡性能与速度的最佳选择",            pricePer1k: 0.006, popular: true,  status: "active" },
  { id: "claude-opus-4",   provider: "Anthropic", category: "chat",      name: "Claude Opus 4",    desc: "Anthropic 最强复杂推理模型",          pricePer1k: 0.018, popular: true,  status: "active" },
  { id: "claude-haiku-4",  provider: "Anthropic", category: "chat",      name: "Claude Haiku 4",   desc: "最快最轻量 Claude",                   pricePer1k: 0.0018, popular: false, status: "active" },
  { id: "gemini-2.5-pro",  provider: "Google",    category: "chat",      name: "Gemini 2.5 Pro",   desc: "Google 最强模型，超大上下文",         pricePer1k: 0.007, popular: true,  status: "active" },
  { id: "gemini-2.5-flash",provider: "Google",    category: "chat",      name: "Gemini 2.5 Flash", desc: "Google 轻量高速模型",                 pricePer1k: 0.0015, popular: false, status: "active" },
  { id: "deepseek-v3",     provider: "DeepSeek",  category: "chat",      name: "DeepSeek V3",      desc: "国产最强开源模型",                    pricePer1k: 0.002, popular: true,  status: "active" },
  { id: "deepseek-r1",     provider: "DeepSeek",  category: "reasoning", name: "DeepSeek R1",       desc: "DeepSeek 深度推理 CoT 思维链",        pricePer1k: 0.004, popular: true,  status: "active" },
  { id: "grok-3",          provider: "xAI",       category: "chat",      name: "Grok 3",           desc: "xAI 大模型，实时信息获取",            pricePer1k: 0.006, popular: true,  status: "active" },
  { id: "llama-4-maverick",provider: "Meta",       category: "chat",      name: "Llama 4 Maverick", desc: "Meta 开源旗舰多模态模型",             pricePer1k: 0.002, popular: false, status: "active" },
  { id: "mistral-large",   provider: "Mistral",   category: "chat",      name: "Mistral Large",    desc: "欧洲领先多语言模型",                   pricePer1k: 0.004, popular: false, status: "active" },
  { id: "sora",            provider: "OpenAI",    category: "video",     name: "Sora",             desc: "OpenAI 视频生成模型",                 pricePer1k: 0.1, popular: true,  status: "active" },
  { id: "midjourney",      provider: "Midjourney",category: "image",     name: "Midjourney V7",    desc: "最受欢迎的专业AI绘画工具",            pricePer1k: 0.05,popular: true,  status: "active" },
];

let writeQueue = Promise.resolve();

// ── 工具函数 ──────────────────────────────────────────
function uid(pref = "id") { return `${pref}_${crypto.randomBytes(10).toString("hex")}`; }
function hashPassword(pw, salt = crypto.randomBytes(16).toString("hex")) { return `${salt}:${crypto.scryptSync(pw, salt, 64).toString("hex")}`; }
function verifyPassword(pw, stored) { const [s, h] = String(stored || "").split(":"); if (!s || !h) return false; return crypto.timingSafeEqual(Buffer.from(h, "hex"), crypto.scryptSync(pw, s, 64)); }
function validateEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(e || "")); }
function publicUser(u) { return { id: u.id, email: u.email, role: u.role, quota: u.quota, used: u.used, remaining: Math.max(0, u.quota - u.used), status: u.status, createdAt: u.createdAt }; }
function estimateTokens(text) { return Math.ceil(String(text || "").length / 3.5); }

function getCookie(req, name) {
  const c = req.headers.cookie || "";
  const parts = c.split(";").map(p => p.trim());
  const item = parts.find(p => p.startsWith(`${name}=`));
  return item ? decodeURIComponent(item.slice(name.length + 1)) : "";
}

function json(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Content-Length": Buffer.byteLength(body) });
  res.end(body);
}
function sendError(res, status, msg) { json(res, status, { error: msg }); }

// ── 数据库 ────────────────────────────────────────────
async function readDb() {
  try { return JSON.parse(await fs.readFile(DB_PATH, "utf8")); }
  catch (e) { if (e.code !== "ENOENT") throw e; return null; }
}
async function writeDb(db) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  writeQueue = writeQueue.then(() => fs.writeFile(DB_PATH, `${JSON.stringify(db, null, 2)}\n`, "utf8"));
  return writeQueue;
}
async function ensureDb() {
  let existing = await readDb();
  let changed = false;
  if (!existing) {
    existing = {
      users: [{ id: uid("usr"), email: ADMIN_EMAIL.toLowerCase(), passwordHash: hashPassword(ADMIN_PASSWORD), role: "admin", quota: 1000000, used: 0, status: "active", createdAt: new Date().toISOString() }],
      sessions: [], tokens: [], orders: [], models: JSON.parse(JSON.stringify(DEFAULT_MODELS)), usages: [],
      settings: { siteName: "AI中转站", siteDesc: "一站式AI模型API中转服务", lowestPriceCny: 1, quotaPerCny: 10000, alipayQr: "", wechatQr: "", paymentNote: "付款后提交订单号，管理员确认后自动增加额度。", providerKeys: {} }
    };
    changed = true;
  } else {
    if (!existing.models || !existing.models.length) { existing.models = JSON.parse(JSON.stringify(DEFAULT_MODELS)); changed = true; }
    if (!existing.usages) { existing.usages = []; changed = true; }
    if (!existing.settings.providerKeys) { existing.settings.providerKeys = {}; changed = true; }
  }
  if (changed) await writeDb(existing);
  return existing;
}

async function getContext(req) {
  const db = await ensureDb();
  const sid = getCookie(req, "tc_session");
  const now = Date.now();
  db.sessions = db.sessions.filter(s => new Date(s.expiresAt).getTime() > now);
  const session = db.sessions.find(s => s.id === sid);
  const user = session ? db.users.find(u => u.id === session.userId) : null;
  return { db, user, session };
}

async function parseBody(req) {
  const chunks = []; let total = 0;
  for await (const chunk of req) { total += chunk.length; if (total > 2 * 1024 * 1024) throw new Error("请求体过大"); chunks.push(chunk); }
  const text = Buffer.concat(chunks).toString("utf8");
  if (!text) return {};
  try { return JSON.parse(text); } catch { throw new Error("JSON 格式错误"); }
}

function requireUser(res, user) { if (!user) { sendError(res, 401, "请先登录"); return false; } if (user.status !== "active") { sendError(res, 403, "账号已停用"); return false; } return true; }
function requireAdmin(res, user) { if (!requireUser(res, user)) return false; if (user.role !== "admin") { sendError(res, 403, "需要管理员权限"); return false; } return true; }

// ── 通过 API Key (Bearer token) 认证 ─────────────────
async function authByToken(db, req) {
  const auth = req.headers.authorization || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  if (!token) return null;
  const hash = crypto.createHash("sha256").update(token).digest("hex");
  const tok = db.tokens.find(t => t.tokenHash === hash && t.status === "active");
  if (!tok) return null;
  tok.lastUsedAt = new Date().toISOString();
  return db.users.find(u => u.id === tok.userId && u.status === "active") || null;
}

// ── HTTP 代理请求 (非流式) ────────────────────────────
function proxyRequest(url, options, body) {
  return new Promise((resolve, reject) => {
    const u = new URL(url);
    const mod = u.protocol === "https:" ? https : http;
    const req = mod.request({
      hostname: u.hostname, port: u.port, path: u.pathname + u.search,
      method: options.method || "POST",
      headers: { "Content-Type": "application/json", ...options.headers },
      timeout: 120000
    }, (upRes) => {
      const chunks = [];
      upRes.on("data", c => chunks.push(c));
      upRes.on("end", () => {
        const body = Buffer.concat(chunks).toString("utf8");
        resolve({ status: upRes.statusCode, headers: upRes.headers, body });
      });
    });
    req.on("error", reject);
    req.on("timeout", () => { req.destroy(); reject(new Error("上游请求超时")); });
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

// ── 流式代理请求 ──────────────────────────────────────
function proxyStream(url, options, body, onData, onEnd, onError) {
  const u = new URL(url);
  const mod = u.protocol === "https:" ? https : http;
  const req = mod.request({
    hostname: u.hostname, port: u.port, path: u.pathname + u.search,
    method: options.method || "POST",
    headers: { "Content-Type": "application/json", ...options.headers },
    timeout: 180000
  }, (upRes) => {
    if (upRes.statusCode >= 400) {
      const chunks = [];
      upRes.on("data", c => chunks.push(c));
      upRes.on("end", () => onError({ status: upRes.statusCode, body: Buffer.concat(chunks).toString("utf8") }));
      return;
    }
    upRes.on("data", onData);
    upRes.on("end", onEnd);
    upRes.on("error", onError);
  });
  req.on("error", onError);
  req.on("timeout", () => { req.destroy(); onError(new Error("上游请求超时")); });
  if (body) req.write(JSON.stringify(body));
  req.end();
}

// ── OpenAI → Anthropic 格式转换 ───────────────────────
function openaiToAnthropic(messages, model) {
  let system = "";
  const anthropicMsgs = [];
  for (const msg of messages) {
    if (msg.role === "system") { system += (system ? "\n" : "") + msg.content; continue; }
    const role = msg.role === "assistant" ? "assistant" : "user";
    const content = Array.isArray(msg.content) ? msg.content.map(c => c.type === "text" ? c : null).filter(Boolean).map(c => ({ type: "text", text: c.text })) : [{ type: "text", text: String(msg.content || "") }];
    if (content.length) anthropicMsgs.push({ role, content });
  }
  return { messages: anthropicMsgs, system: system || undefined, model };
}

// ── OpenAI → Gemini 格式转换 ──────────────────────────
function openaiToGemini(messages) {
  const contents = [];
  let systemInstruction = "";
  for (const msg of messages) {
    if (msg.role === "system") { systemInstruction = String(msg.content || ""); continue; }
    const role = msg.role === "assistant" ? "model" : "user";
    const parts = [];
    if (Array.isArray(msg.content)) {
      for (const c of msg.content) { if (c.type === "text") parts.push({ text: c.text }); }
    } else { parts.push({ text: String(msg.content || "") }); }
    if (parts.length) contents.push({ role, parts });
  }
  return { contents, systemInstruction: systemInstruction || undefined };
}

// ── 构建上游请求体 ────────────────────────────────────
function buildUpstreamBody(model, body, format) {
  if (format === "anthropic") {
    const { messages, system } = openaiToAnthropic(body.messages, model);
    const req = { model, messages, max_tokens: body.max_tokens || 4096 };
    if (system) req.system = system;
    if (body.temperature !== undefined) req.temperature = body.temperature;
    if (body.stream) req.stream = true;
    return req;
  }
  if (format === "gemini") {
    const { contents, systemInstruction } = openaiToGemini(body.messages);
    const genConfig = {};
    if (body.temperature !== undefined) genConfig.temperature = body.temperature;
    if (body.max_tokens !== undefined) genConfig.maxOutputTokens = body.max_tokens;
    return { contents, systemInstruction: systemInstruction || undefined, generationConfig: Object.keys(genConfig).length ? genConfig : undefined };
  }
  // openai 格式直接透传
  return { model, messages: body.messages, temperature: body.temperature, max_tokens: body.max_tokens, stream: body.stream, ...(body.top_p !== undefined ? { top_p: body.top_p } : {}) };
}

// ── 解析上游响应中的 token 用量 ────────────────────────
function extractTokens(format, respBody) {
  try {
    const j = JSON.parse(respBody);
    if (format === "anthropic") {
      const inT = j.usage?.input_tokens || 0;
      const outT = j.usage?.output_tokens || 0;
      return inT + outT;
    }
    if (format === "gemini") {
      const inT = j.usageMetadata?.promptTokenCount || 0;
      const outT = j.usageMetadata?.candidatesTokenCount || 0;
      return inT + outT;
    }
    // openai 格式
    const usage = j.usage;
    if (usage) return (usage.prompt_tokens || 0) + (usage.completion_tokens || 0);
    // 估算
    const content = j.choices?.[0]?.message?.content || "";
    return estimateTokens(JSON.stringify(respBody));
  } catch { return estimateTokens(String(respBody)); }
}

// ── 从流式响应中估算 tokens ────────────────────────────
function estimateStreamTokens(chunks) {
  let total = 0;
  for (const chunk of chunks) {
    const text = String(chunk).replace(/^data:\s*/gm, "").trim();
    if (!text || text === "[DONE]") continue;
    try {
      const j = JSON.parse(text);
      const c = j.choices?.[0]?.delta?.content || j.choices?.[0]?.text || "";
      total += estimateTokens(c);
    } catch {}
  }
  return Math.max(1, total);
}

// ── /v1/chat/completions (OpenAI兼容API) ──────────────
async function handleChatCompletions(req, res) {
  const db = await ensureDb();
  const user = await authByToken(db, req);
  if (!user) return sendError(res, 401, { error: { message: "无效的API密钥", type: "invalid_auth" } });

  let body;
  try { body = await parseBody(req); } catch (e) { return sendError(res, 400, { error: { message: e.message } }); }

  const modelId = body.model || "";
  const model = db.models.find(m => m.id === modelId && m.status === "active");
  if (!model) return sendError(res, 404, { error: { message: `模型 "${modelId}" 不存在或已禁用`, type: "model_not_found" } });

  const route = PROVIDER_ROUTES[model.provider];
  if (!route || !route.url || route.format === "placeholder") {
    return sendError(res, 503, { error: { message: `供应商 ${model.provider} 暂未配置上游接口`, type: "provider_unavailable" } });
  }

  const providerKey = db.settings.providerKeys?.[model.provider.toLowerCase()] || "";
  if (!providerKey) return sendError(res, 503, { error: { message: `供应商 ${model.provider} 的API密钥未配置`, type: "provider_no_key" } });

  // 检查余额
  if (user.remaining <= 0) return sendError(res, 429, { error: { message: "额度不足，请充值", type: "insufficient_quota" } });

  let upstreamUrl = route.url;
  let upstreamHeaders = {};
  const upstreamBody = buildUpstreamBody(modelId, body, route.format);

  if (route.format === "openai") {
    upstreamHeaders = { Authorization: `Bearer ${providerKey}` };
    // OpenRouter 特殊处理
    if (model.provider === "Meta") {
      upstreamHeaders = { Authorization: `Bearer ${providerKey}`, "HTTP-Referer": req.headers.origin || "", "X-Title": "AI Relay" };
    }
  } else if (route.format === "anthropic") {
    upstreamHeaders = { "x-api-key": providerKey, "anthropic-version": "2023-06-01" };
  } else if (route.format === "gemini") {
    upstreamUrl = `${route.url}${modelId}:generateContent?key=${providerKey}`;
  }

  if (body.stream) {
    // ── 流式响应 ──
    res.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      "Connection": "keep-alive",
      "Access-Control-Allow-Origin": "*"
    });

    const chunks = [];
    proxyStream(upstreamUrl, { method: "POST", headers: upstreamHeaders }, upstreamBody,
      (chunk) => { chunks.push(chunk.toString()); res.write(chunk); },
      () => {
        res.end();
        const tokens = estimateStreamTokens(chunks);
        deductQuota(db, user, model, tokens);
      },
      (err) => {
        if (!res.writableEnded) res.end(`data: ${JSON.stringify({ error: typeof err === "string" ? err : err.message })}\n\n`);
      }
    );
  } else {
    // ── 非流式响应 ──
    try {
      const result = await proxyRequest(upstreamUrl, { method: "POST", headers: upstreamHeaders }, upstreamBody);
      if (result.status >= 400) {
        return json(res, result.status, JSON.parse(result.body || "{}"));
      }
      const tokens = extractTokens(route.format, result.body);
      deductQuota(db, user, model, tokens);
      res.writeHead(result.status, { "Content-Type": "application/json; charset=utf-8", "Access-Control-Allow-Origin": "*" });
      res.end(result.body);
    } catch (e) {
      sendError(res, 502, { error: { message: `上游请求失败: ${e.message}`, type: "upstream_error" } });
    }
  }
}

// ── 额度扣减 ──────────────────────────────────────────
function deductQuota(db, user, model, tokens) {
  user.used = (user.used || 0) + tokens;
  db.usages.push({
    id: uid("use"),
    userId: user.id,
    model: model.id,
    modelName: model.name,
    provider: model.provider,
    tokens,
    createdAt: new Date().toISOString()
  });
  // 只保留最近 500 条
  if (db.usages.length > 500) db.usages = db.usages.slice(-500);
  writeDb(db).catch(() => {});
}

// ── /api/chat (站内聊天Playground) ────────────────────
async function handlePlaygroundChat(req, res) {
  const { db, user } = await getContext(req);
  if (!requireUser(res, user)) return;

  let body;
  try { body = await parseBody(req); } catch (e) { return sendError(res, 400, e.message); }

  const modelId = body.model || "gpt-4o-mini";
  const model = db.models.find(m => m.id === modelId && m.status === "active");
  if (!model) return sendError(res, 404, "模型不存在或已禁用");

  const route = PROVIDER_ROUTES[model.provider];
  if (!route || !route.url || route.format === "placeholder") return sendError(res, 503, `供应商 ${model.provider} 暂未配置`);

  const providerKey = db.settings.providerKeys?.[model.provider.toLowerCase()] || "";
  if (!providerKey) return sendError(res, 503, `供应商 ${model.provider} 的API密钥未配置，请联系管理员`);

  if (user.remaining <= 0) return sendError(res, 429, "额度不足，请充值");

  const messages = body.messages || [{ role: "user", content: body.prompt || "Hello" }];
  const upstreamBody = buildUpstreamBody(modelId, { messages, stream: true, max_tokens: body.max_tokens || 4096, temperature: body.temperature }, route.format);

  let upstreamUrl = route.url;
  let upstreamHeaders = {};
  if (route.format === "openai") {
    upstreamHeaders = { Authorization: `Bearer ${providerKey}` };
    if (model.provider === "Meta") upstreamHeaders = { ...upstreamHeaders, "HTTP-Referer": req.headers.origin || "", "X-Title": "AI Relay" };
  } else if (route.format === "anthropic") {
    upstreamHeaders = { "x-api-key": providerKey, "anthropic-version": "2023-06-01" };
  } else if (route.format === "gemini") {
    upstreamUrl = `${route.url}${modelId}:streamGenerateContent?alt=sse&key=${providerKey}`;
  }

  res.writeHead(200, { "Content-Type": "text/event-stream", "Cache-Control": "no-cache", "Connection": "keep-alive" });

  let totalText = "";
  const chunks = [];
  proxyStream(upstreamUrl, { method: "POST", headers: upstreamHeaders }, upstreamBody,
    (chunk) => {
      const data = chunk.toString();
      chunks.push(data);
      // 提取文本内容用于估算
      for (const line of data.split("\n")) {
        const trimmed = line.replace(/^data:\s*/, "").trim();
        if (!trimmed || trimmed === "[DONE]") continue;
        try {
          const j = JSON.parse(trimmed);
          if (route.format === "anthropic") {
            const t = j.delta?.text || j.content_block?.text || "";
            if (t) totalText += t;
          } else if (route.format === "gemini") {
            const t = j.candidates?.[0]?.content?.parts?.[0]?.text || "";
            if (t) totalText += t;
          } else {
            const t = j.choices?.[0]?.delta?.content || "";
            if (t) totalText += t;
          }
        } catch {}
      }
      res.write(chunk);
    },
    () => {
      res.end();
      const tokens = estimateTokens(totalText) + estimateTokens(JSON.stringify(body.messages || body.prompt || ""));
      deductQuota(db, user, model, tokens);
    },
    (err) => {
      if (!res.writableEnded) {
        const errMsg = typeof err === "string" ? err : (err.body || err.message || "上游请求失败");
        res.write(`data: ${JSON.stringify({ error: { message: errMsg } })}\n\n`);
        res.end();
      }
    }
  );
}

// ── CORS 预检 ─────────────────────────────────────────
function handleCors(req, res) {
  res.writeHead(204, {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Max-Age": "86400"
  });
  res.end();
}

// ── 管理API ───────────────────────────────────────────
async function handleApi(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const { db, user } = await getContext(req);

  // CORS
  if (req.method === "OPTIONS") return handleCors(req, res);

  // 公开接口
  if (req.method === "GET" && url.pathname === "/api/me") {
    const s = { ...db.settings };
    delete s.providerKeys; // 不暴露供应商密钥
    return json(res, 200, { user: user ? publicUser(user) : null, settings: s });
  }
  if (req.method === "GET" && url.pathname === "/api/models") {
    return json(res, 200, { models: db.models.map(m => ({ ...m, pricePer1k: Number(m.pricePer1k) })) });
  }

  // 认证
  if (req.method === "POST" && url.pathname === "/api/register") {
    const body = await parseBody(req);
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    if (!validateEmail(email)) return sendError(res, 400, "请输入正确邮箱");
    if (password.length < 8) return sendError(res, 400, "密码至少 8 位");
    if (db.users.some(u => u.email === email)) return sendError(res, 409, "邮箱已注册");
    db.users.push({ id: uid("usr"), email, passwordHash: hashPassword(password), role: "user", quota: 0, used: 0, status: "active", createdAt: new Date().toISOString() });
    await writeDb(db);
    return json(res, 201, { ok: true });
  }
  if (req.method === "POST" && url.pathname === "/api/login") {
    const body = await parseBody(req);
    const email = String(body.email || "").trim().toLowerCase();
    const account = db.users.find(u => u.email === email);
    if (!account || !verifyPassword(String(body.password || ""), account.passwordHash)) return sendError(res, 401, "邮箱或密码错误");
    if (account.status !== "active") return sendError(res, 403, "账号已停用");
    const session = { id: uid("ses"), userId: account.id, createdAt: new Date().toISOString(), expiresAt: new Date(Date.now() + SESSION_TTL_MS).toISOString() };
    db.sessions.push(session);
    await writeDb(db);
    res.setHeader("Set-Cookie", `tc_session=${encodeURIComponent(session.id)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${SESSION_TTL_MS / 1000}`);
    return json(res, 200, { user: publicUser(account) });
  }
  if (req.method === "POST" && url.pathname === "/api/logout") {
    const sid = getCookie(req, "tc_session");
    db.sessions = db.sessions.filter(s => s.id !== sid);
    await writeDb(db);
    res.setHeader("Set-Cookie", "tc_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0");
    return json(res, 200, { ok: true });
  }

  // 密钥管理
  if (req.method === "GET" && url.pathname === "/api/tokens") {
    if (!requireUser(res, user)) return;
    const tokens = db.tokens.filter(t => t.userId === user.id).map(({ id, name, prefix, status, createdAt, lastUsedAt }) => ({ id, name, prefix, status, createdAt, lastUsedAt }));
    return json(res, 200, { tokens });
  }
  if (req.method === "POST" && url.pathname === "/api/tokens") {
    if (!requireUser(res, user)) return;
    const body = await parseBody(req);
    const raw = `sk-${crypto.randomBytes(24).toString("base64url")}`;
    db.tokens.push({ id: uid("tok"), userId: user.id, name: String(body.name || "默认密钥").slice(0, 40), tokenHash: crypto.createHash("sha256").update(raw).digest("hex"), prefix: `${raw.slice(0, 16)}...`, status: "active", createdAt: new Date().toISOString(), lastUsedAt: null });
    await writeDb(db);
    return json(res, 201, { token: { id: db.tokens.at(-1).id, name: db.tokens.at(-1).name, prefix: db.tokens.at(-1).prefix, status: "active", createdAt: db.tokens.at(-1).createdAt }, secret: raw });
  }
  if (req.method === "DELETE" && url.pathname.startsWith("/api/tokens/")) {
    if (!requireUser(res, user)) return;
    const id = decodeURIComponent(url.pathname.split("/").pop());
    const before = db.tokens.length;
    db.tokens = db.tokens.filter(t => !(t.id === id && t.userId === user.id));
    if (db.tokens.length === before) return sendError(res, 404, "密钥不存在");
    await writeDb(db);
    return json(res, 200, { ok: true });
  }

  // 使用记录
  if (req.method === "GET" && url.pathname === "/api/usages") {
    if (!requireUser(res, user)) return;
    const usages = db.usages.filter(u => u.userId === user.id).sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 100);
    return json(res, 200, { usages });
  }

  // 充值
  if (req.method === "POST" && url.pathname === "/api/orders") {
    if (!requireUser(res, user)) return;
    const body = await parseBody(req);
    const amount = Number(body.amount);
    const channel = String(body.channel || "");
    if (!["alipay", "wechat"].includes(channel)) return sendError(res, 400, "请选择支付方式");
    if (!Number.isFinite(amount) || amount < Number(db.settings.lowestPriceCny)) return sendError(res, 400, `最低充值 ${db.settings.lowestPriceCny} 元`);
    db.orders.push({ id: uid("ord"), userId: user.id, amount, quota: Math.floor(amount * Number(db.settings.quotaPerCny)), channel, note: String(body.note || "").slice(0, 120), status: "pending", createdAt: new Date().toISOString(), confirmedAt: null });
    await writeDb(db);
    return json(res, 201, { order: db.orders.at(-1) });
  }
  if (req.method === "GET" && url.pathname === "/api/orders") {
    if (!requireUser(res, user)) return;
    return json(res, 200, { orders: db.orders.filter(o => o.userId === user.id).sort((a, b) => b.createdAt.localeCompare(a.createdAt)) });
  }

  // 管理员
  if (req.method === "GET" && url.pathname === "/api/admin/users") {
    if (!requireAdmin(res, user)) return;
    return json(res, 200, { users: db.users.map(publicUser) });
  }
  if (req.method === "PATCH" && url.pathname.startsWith("/api/admin/users/")) {
    if (!requireAdmin(res, user)) return;
    const id = decodeURIComponent(url.pathname.split("/").pop());
    const target = db.users.find(u => u.id === id);
    if (!target) return sendError(res, 404, "用户不存在");
    const body = await parseBody(req);
    if (body.quota !== undefined) { const q = Number(body.quota); if (!Number.isFinite(q) || q < 0) return sendError(res, 400, "额度必须为非负数字"); target.quota = Math.floor(q); }
    if (body.status !== undefined && ["active", "disabled"].includes(body.status)) target.status = body.status;
    await writeDb(db);
    return json(res, 200, { user: publicUser(target) });
  }
  if (req.method === "GET" && url.pathname === "/api/admin/orders") {
    if (!requireAdmin(res, user)) return;
    const usersById = Object.fromEntries(db.users.map(u => [u.id, u.email]));
    return json(res, 200, { orders: db.orders.map(o => ({ ...o, email: usersById[o.userId] || "未知用户" })).sort((a, b) => b.createdAt.localeCompare(a.createdAt)) });
  }
  if (req.method === "POST" && url.pathname.startsWith("/api/admin/orders/") && url.pathname.endsWith("/confirm")) {
    if (!requireAdmin(res, user)) return;
    const id = decodeURIComponent(url.pathname.split("/").at(-2));
    const order = db.orders.find(o => o.id === id);
    if (!order) return sendError(res, 404, "订单不存在");
    if (order.status === "paid") return sendError(res, 409, "订单已确认");
    const buyer = db.users.find(u => u.id === order.userId);
    if (!buyer) return sendError(res, 404, "用户不存在");
    order.status = "paid"; order.confirmedAt = new Date().toISOString();
    buyer.quota += order.quota;
    await writeDb(db);
    return json(res, 200, { order, user: publicUser(buyer) });
  }

  // 模型管理
  if (req.method === "PATCH" && url.pathname.startsWith("/api/admin/models/")) {
    if (!requireAdmin(res, user)) return;
    const id = decodeURIComponent(url.pathname.split("/").pop());
    const model = db.models.find(m => m.id === id);
    if (!model) return sendError(res, 404, "模型不存在");
    const body = await parseBody(req);
    if (body.pricePer1k !== undefined) model.pricePer1k = Number(body.pricePer1k);
    if (body.status !== undefined && ["active", "disabled"].includes(body.status)) model.status = body.status;
    if (body.popular !== undefined) model.popular = !!body.popular;
    await writeDb(db);
    return json(res, 200, { model });
  }
  if (req.method === "POST" && url.pathname === "/api/admin/models") {
    if (!requireAdmin(res, user)) return;
    const body = await parseBody(req);
    if (!body.id || !body.name || !body.provider) return sendError(res, 400, "缺少必填字段");
    const nm = { id: String(body.id).toLowerCase().replace(/\s+/g, "-"), provider: String(body.provider), category: String(body.category || "chat"), name: String(body.name), desc: String(body.desc || ""), pricePer1k: Number(body.pricePer1k || 0.001), currency: "USD", popular: !!body.popular, status: "active" };
    const idx = db.models.findIndex(m => m.id === nm.id);
    if (idx >= 0) db.models[idx] = { ...db.models[idx], ...nm };
    else db.models.push(nm);
    await writeDb(db);
    return json(res, 200, { model: nm });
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
  if (req.method === "GET" && url.pathname === "/api/admin/settings") {
    if (!requireAdmin(res, user)) return;
    return json(res, 200, { settings: db.settings });
  }
  if (req.method === "PATCH" && url.pathname === "/api/admin/settings") {
    if (!requireAdmin(res, user)) return;
    const body = await parseBody(req);
    const allowed = ["siteName", "siteDesc", "lowestPriceCny", "quotaPerCny", "alipayQr", "wechatQr", "paymentNote"];
    for (const key of allowed) { if (body[key] !== undefined) db.settings[key] = body[key]; }
    db.settings.lowestPriceCny = Math.max(1, Number(db.settings.lowestPriceCny) || 1);
    db.settings.quotaPerCny = Math.max(1, Number(db.settings.quotaPerCny) || 1);
    // 供应商密钥
    if (body.providerKeys && typeof body.providerKeys === "object") {
      if (!db.settings.providerKeys) db.settings.providerKeys = {};
      for (const [k, v] of Object.entries(body.providerKeys)) {
        if (v && String(v).trim()) db.settings.providerKeys[k.toLowerCase()] = String(v).trim();
      }
    }
    await writeDb(db);
    return json(res, 200, { settings: db.settings });
  }

  sendError(res, 404, "接口不存在");
}

// ── 静态文件 ──────────────────────────────────────────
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
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(content);
  }
}

// ── 主服务器 ──────────────────────────────────────────
const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host}`);

    // CORS 预检
    if (req.method === "OPTIONS") return handleCors(req, res);

    // OpenAI 兼容 API
    if (url.pathname === "/v1/chat/completions" && req.method === "POST") {
      return handleChatCompletions(req, res);
    }

    // 站内聊天 Playground
    if (url.pathname === "/api/chat" && req.method === "POST") {
      return handlePlaygroundChat(req, res);
    }

    // 其他API
    if (url.pathname.startsWith("/api/")) {
      return handleApi(req, res);
    }

    // 静态文件
    return serveStatic(req, res);
  } catch (error) {
    sendError(res, 500, error.message || "服务器错误");
  }
});

ensureDb().then(() => {
  server.listen(PORT, HOST, () => {
    console.log(`🔥 AI中转站运行在 http://localhost:${PORT}`);
    console.log(`📡 Chat API: http://localhost:${PORT}/v1/chat/completions`);
    console.log(`🎮 Playground: http://localhost:${PORT}`);
    console.log(`👑 管理员: ${ADMIN_EMAIL}`);
  });
});
