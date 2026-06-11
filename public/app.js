const icons = {
  mail: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  lock: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="11" width="16" height="9" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  key: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="7.5" cy="14.5" r="3.5"/><path d="M10 12 21 1"/><path d="m17 5 2 2"/><path d="m14 8 2 2"/></svg>',
  card: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/></svg>',
  users: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  plus: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>',
  trash: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="m19 6-1 14H6L5 6"/></svg>',
  logout: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/></svg>',
  check: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m20 6-11 11-5-5"/></svg>',
  home: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 9.5 12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/></svg>',
  cpu: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>',
  book: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5Z"/></svg>',
  settings: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>',
  spark: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4l1.4-1.4M17 7l1.4-1.4"/><circle cx="12" cy="12" r="5"/></svg>',
  zap: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M13 2 3 14h9l-1 8 10-12h-9z"/></svg>',
  shield: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  clock: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><path d="M12 6v6 6"/></svg>'
};

const app = document.querySelector("#app");
const state = {
  user: null,
  settings: null,
  view: "dashboard",
  authMode: "login",
  tokens: [],
  orders: [],
  adminUsers: [],
  adminOrders: [],
  models: [],
  usages: [],
  payChannel: "alipay",
  modelFilter: "all",
  modal: null
};

// ── API helpers ─────────────────────────────────
async function api(path, options = {}) {
  const res = await fetch(path, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    credentials: "include",
    ...options,
    body: options.body ? JSON.stringify(options.body) : undefined
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "请求失败");
  return data;
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

function money(value) { return Number(value || 0).toFixed(2); }
function date(value) {
  if (!value) return "-";
  return new Date(value).toLocaleString("zh-CN", { hour12: false });
}

function toast(msg, type = "success") {
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2200);
}

function providerClass(provider) {
  const map = {
    "OpenAI": "openai", "Anthropic": "anthropic", "Google": "google",
    "DeepSeek": "deepseek", "Meta": "meta", "xAI": "xai",
    "Mistral": "mistral", "Midjourney": "midjourney", "Stability AI": "stability",
    "GitHub": "github", "Cursor": "cursor"
  };
  return map[provider] || "";
}

function categoryLabel(cat) {
  const map = { chat: "对话", reasoning: "推理", image: "图像", video: "视频", code: "编程", audio: "音频" };
  return map[cat] || cat;
}

function categoryIcon(cat) {
  const map = { chat: "💬", reasoning: "🧠", image: "🎨", video: "🎬", code: "💻", audio: "🎵" };
  return map[cat] || "🤖";
}

// ── Navigation ──────────────────────────────────
function navItem(view, icon, label) {
  return `<button class="${state.view === view ? "active" : ""}" data-action="view" data-view="${view}">${icons[icon]}<span>${label}</span></button>`;
}

// ── Model Card (reused across pages) ────────────
function modelCard(m) {
  const catLabel = categoryLabel(m.category);
  const catEmoji = categoryIcon(m.category);
  return `
    <div class="model-card">
      ${m.popular ? '<div class="badge-pop">🔥 热门</div>' : ""}
      <div class="card-provider ${providerClass(m.provider)}">${m.provider}</div>
      <h3 class="card-name">${escapeHtml(m.name)}</h3>
      <p class="card-desc">${escapeHtml(m.desc)}</p>
      <div class="card-meta">
        <div class="card-price">$${Number(m.pricePer1k).toFixed(4)}<small> /1K tokens</small></div>
        <div class="card-tags">
          <span class="tag">${catEmoji} ${catLabel}</span>
          ${m.category === "reasoning" ? '<span class="tag reasoning">深度推理</span>' : ""}
        </div>
      </div>
    </div>`;
}

// ── Landing Page ────────────────────────────────
function renderLanding() {
  const providers = [...new Set(state.models.map(m => m.provider))];
  const activeModels = state.models.filter(m => m.status === "active");
  const filtered = state.modelFilter === "all"
    ? activeModels
    : activeModels.filter(m => m.provider === state.modelFilter);

  app.innerHTML = `
    <!-- Nav -->
    <nav class="landing-nav">
      <div class="logo-area">
        <div class="logo-icon">AI</div>
        <span class="logo-text">${escapeHtml(state.settings?.siteName || "AI中转站")}</span>
      </div>
      <div class="nav-links">
        <a href="#models">AI模型</a>
        <a href="#features">服务优势</a>
        <a href="#pricing">价格方案</a>
        <button class="btn-nav-primary" data-action="go-login">登录 / 注册</button>
      </div>
    </nav>

    <!-- Hero -->
    <section class="hero">
      <h1>一站式 <span class="grad">AI模型API</span> 中转服务</h1>
      <p>接入 OpenAI、Claude、Gemini、DeepSeek、Grok 等 20+ 主流AI模型，统一API格式，按量计费，即充即用，无需分别注册多个平台。</p>
      <div style="display:flex; gap:12px; justify-content:center; flex-wrap:wrap">
        <button class="primary" style="width:auto; padding:12px 32px; font-size:16px" data-action="go-login">🚀 立即开始使用</button>
        <button class="secondary" style="width:auto; padding:12px 24px" data-action="go-register">免费注册账户</button>
      </div>
      <div class="hero-stats">
        <div class="hero-stat"><strong>${activeModels.length}+</strong><span>AI模型</span></div>
        <div class="hero-stat"><strong>6</strong><span>顶级供应商</span></div>
        <div class="hero-stat"><strong>¥1</strong><span>最低起充</span></div>
        <div class="hero-stat"><strong>24h</strong><span>在线服务</span></div>
      </div>
    </section>

    <!-- 模型广场 -->
    <section class="section" id="models">
      <div class="section-header">
        <h2>🤖 AI模型广场</h2>
        <p>支持市面所有主流AI模型，统一接入，按量计费</p>
      </div>
      <div class="provider-tabs">
        <button class="${state.modelFilter === "all" ? "active" : ""}" data-action="filter-models" data-provider="all">🔥 全部</button>
        ${providers.map(p => `<button class="${state.modelFilter === p ? "active" : ""}" data-action="filter-models" data-provider="${escapeHtml(p)}">${escapeHtml(p)}</button>`).join("")}
      </div>
      <div class="model-grid">
        ${filtered.map(m => modelCard(m)).join("")}
      </div>
    </section>

    <!-- 功能特色 -->
    <section class="section" id="features">
      <div class="section-header">
        <h2>✨ 为什么选择我们</h2>
        <p>简单、稳定、便宜的AI模型API中转</p>
      </div>
      <div class="feature-grid">
        <div class="feature-card">
          <div class="feat-icon" style="background:rgba(99,102,241,0.1);color:var(--primary)">🔑</div>
          <h3>一键生成API密钥</h3>
          <p>注册后即可生成专属API Key，兼容 OpenAI SDK 格式</p>
        </div>
        <div class="feature-card">
          <div class="feat-icon" style="background:rgba(20,184,166,0.1);color:var(--teal)">💰</div>
          <h3>按量计费 灵活充值</h3>
          <p>支持支付宝/微信支付，最低1元起充，用多少充多少</p>
        </div>
        <div class="feature-card">
          <div class="feat-icon" style="background:rgba(245,158,11,0.1);color:var(--amber)">⚡</div>
          <h3>低延迟 高可用</h3>
          <p>全球节点加速，API响应速度快，服务稳定可靠</p>
        </div>
        <div class="feature-card">
          <div class="feat-icon" style="background:rgba(16,185,129,0.1);color:var(--green)">🛡️</div>
          <h3>安全可靠</h3>
          <p>密钥哈希存储，HTTPS加密传输，数据安全有保障</p>
        </div>
        <div class="feature-card">
          <div class="feat-icon" style="background:rgba(239,68,68,0.08);color:var(--red)">🔄</div>
          <h3>兼容 OpenAI 格式</h3>
          <p>与 OpenAI SDK 完全兼容，只需修改 base_url 即可使用</p>
        </div>
        <div class="feature-card">
          <div class="feat-icon" style="background:rgba(168,85,247,0.1);color:#a855f7">📊</div>
          <h3>用量实时可见</h3>
          <p>后台实时查看额度和使用记录，消费一目了然</p>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="landing-footer">
      <p>© 2026 ${escapeHtml(state.settings?.siteName || "AI中转站")} · 一站式AI模型API中转服务</p>
      <p style="margin-top:4px">支持 OpenAI / Anthropic Claude / Google Gemini / DeepSeek / xAI Grok / Meta Llama 等主流模型</p>
    </footer>`;
}

// ── Auth Pages ───────────────────────────────────
function renderAuth() {
  const isLogin = state.authMode === "login";
  app.innerHTML = `
    <main class="auth-shell">
      <section class="auth-wrap">
        <div class="brand-logo">AI</div>
        <h1 class="brand-title">${escapeHtml(state.settings?.siteName || "AI中转站")}</h1>
        <p class="brand-subtitle">一站式AI模型API中转服务</p>
        <form class="auth-card" data-form="${isLogin ? "login" : "register"}">
          <h2>${isLogin ? "👋 欢迎回来" : "🎉 创建账户"}</h2>
          <p>${isLogin ? "登录您的账户以继续使用" : "使用邮箱注册，即刻接入20+主流AI模型"}</p>
          <label class="field">
            <span>邮箱地址</span>
            <div class="input-wrap">${icons.mail}<input name="email" autocomplete="email" placeholder="请输入邮箱" required></div>
          </label>
          <label class="field">
            <span>密码</span>
            <div class="input-wrap">${icons.lock}<input name="password" type="password" autocomplete="${isLogin ? "current-password" : "new-password"}" placeholder="至少8位密码" required></div>
          </label>
          <button class="primary" type="submit">${isLogin ? "登录" : "注册"}</button>
          <div class="message" id="auth-message"></div>
        </form>
        <div class="switch-line">
          ${isLogin ? "还没有账户？" : "已有账户？"}
          <a href="#" data-action="switch-auth">${isLogin ? "立即注册" : "去登录"}</a>
        </div>
        <p style="margin-top:16px;color:var(--muted);font-size:13px">
          <a href="#" data-action="go-home">← 返回首页</a>
        </p>
      </section>
    </main>`;
}

// ── App Shell ────────────────────────────────────
function renderShell(content) {
  const isAdmin = state.user?.role === "admin";
  app.innerHTML = `
    <div class="app-shell">
      <aside class="sidebar">
        <div class="side-brand">
          <div class="brand-logo">AI</div>
          <div><strong>${escapeHtml(state.settings?.siteName || "AI中转站")}</strong><span>AI Relay Station</span></div>
        </div>
        <nav class="nav">
          ${navItem("models", "cpu", "模型广场")}
          ${navItem("dashboard", "key", "我的后台")}
          ${navItem("billing", "card", "充值中心")}
          ${navItem("docs", "book", "API文档")}
          ${isAdmin ? navItem("admin", "settings", "管理后台") : ""}
        </nav>
        <div class="sidebar-footer">
          <button class="secondary" data-action="go-home" style="width:100%;margin-bottom:6px">${icons.home} 首页</button>
          <div class="user-pill" style="margin-bottom:6px">
            <span title="${escapeHtml(state.user.email)}">${escapeHtml(state.user.email)}</span>
            <button class="icon-btn" title="退出登录" data-action="logout">${icons.logout}</button>
          </div>
        </div>
      </aside>
      <main class="main">
        <header class="topbar">
          <div>
            <h1>${viewTitle()}</h1>
            <p>${viewSubtitle()}</p>
          </div>
        </header>
        ${content}
      </main>
    </div>
    ${state.modal ? renderModal() : ""}`;
}

function viewTitle() {
  const titles = { dashboard: "我的后台", billing: "充值中心", admin: "管理后台", docs: "API 文档", models: "模型广场" };
  return titles[state.view] || "AI中转站";
}

function viewSubtitle() {
  const subtitles = {
    dashboard: "管理API密钥，查看额度与使用记录",
    billing: `最低 ${state.settings.lowestPriceCny} 元起充 · ${state.settings.quotaPerCny} 额度/元`,
    admin: "用户管理 · 订单确认 · 模型定价 · 站点设置",
    docs: "学习如何通过API调用各AI模型",
    models: `已接入 ${state.models.filter(m => m.status === "active").length} 个AI模型，覆盖主流供应商`
  };
  return subtitles[state.view] || "";
}

// ── Dashboard ────────────────────────────────────
function renderDashboard() {
  renderShell(`
    <section class="stats">
      <div class="stat"><span>💰 总额度</span><strong>${(state.user.quota || 0).toLocaleString()}</strong></div>
      <div class="stat"><span>📊 已使用</span><strong>${(state.user.used || 0).toLocaleString()}</strong></div>
      <div class="stat"><span>🎯 剩余额度</span><strong>${(state.user.remaining || 0).toLocaleString()}</strong></div>
    </section>
    <section class="grid">
      <div class="panel">
        <div class="panel-head">
          <h2>🔑 API 密钥</h2>
          <button class="secondary" data-action="new-token">${icons.plus}新建密钥</button>
        </div>
        <div class="table-wrap">${renderTokensTable()}</div>
      </div>
      <div class="panel">
        <div class="panel-head"><h2>📋 最近使用</h2></div>
        ${renderUsageList()}
      </div>
    </section>`);
}

function renderTokensTable() {
  if (!state.tokens.length) return `<div class="empty">还没有API密钥，点击"新建密钥"创建一个</div>`;
  return `
    <table>
      <thead><tr><th>名称</th><th>前缀</th><th>状态</th><th>创建时间</th><th>操作</th></tr></thead>
      <tbody>
        ${state.tokens.map(token => `
          <tr>
            <td><strong>${escapeHtml(token.name)}</strong></td>
            <td><code style="font-size:12px">${escapeHtml(token.prefix)}</code></td>
            <td><span class="tag green">${escapeHtml(token.status)}</span></td>
            <td>${date(token.createdAt)}</td>
            <td><button class="danger" data-action="delete-token" data-id="${token.id}">${icons.trash}删除</button></td>
          </tr>
        `).join("")}
      </tbody>
    </table>`;
}

function renderUsageList() {
  if (!state.usages.length) return `<div class="empty">暂无使用记录</div>`;
  return `
    <div style="max-height:300px;overflow-y:auto">
      <table>
        <thead><tr><th>模型</th><th>Tokens</th><th>时间</th></tr></thead>
        <tbody>
          ${state.usages.slice(0, 15).map(u => `
            <tr>
              <td>${escapeHtml(u.modelName || u.model || "-")}</td>
              <td>${(u.tokens || 0).toLocaleString()}</td>
              <td>${date(u.createdAt)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>`;
}

// ── Models Page (logged-in version) ──────────────
function renderModels() {
  const providers = [...new Set(state.models.map(m => m.provider))];
  const activeModels = state.models.filter(m => m.status === "active");
  const filtered = state.modelFilter === "all"
    ? activeModels
    : activeModels.filter(m => m.provider === state.modelFilter);

  renderShell(`
    <div class="provider-tabs" style="justify-content:flex-start; margin-bottom:20px">
      <button class="${state.modelFilter === "all" ? "active" : ""}" data-action="filter-models" data-provider="all">🔥 全部</button>
      ${providers.map(p => `<button class="${state.modelFilter === p ? "active" : ""}" data-action="filter-models" data-provider="${escapeHtml(p)}">${escapeHtml(p)}</button>`).join("")}
    </div>
    <div class="model-grid">
      ${filtered.map(m => modelCard(m)).join("")}
    </div>
    ${!filtered.length ? '<div class="empty">该分类下暂无模型</div>' : ""}`);
}

// ── Billing / Recharge ──────────────────────────
function renderBilling() {
  const qr = state.payChannel === "alipay" ? state.settings.alipayQr : state.settings.wechatQr;
  const presets = [1, 5, 10, 20, 50, 100, 200, 500];
  renderShell(`
    <section class="grid">
      <form class="panel" data-form="order">
        <div class="panel-head"><h2>💳 创建充值订单</h2></div>
        <div class="segmented" style="margin-bottom:16px">
          <button type="button" class="${state.payChannel === "alipay" ? "active" : ""}" data-action="pay-channel" data-channel="alipay">💙 支付宝</button>
          <button type="button" class="${state.payChannel === "wechat" ? "active" : ""}" data-action="pay-channel" data-channel="wechat">💚 微信支付</button>
        </div>
        <label class="field">
          <span>快速选择金额</span>
          <div class="amount-presets">
            ${presets.map(p => `<button type="button" class="amount-preset" data-amount="${p}">¥${p}</button>`).join("")}
          </div>
        </label>
        <label class="field">
          <span>充值金额 (元)</span>
          <div class="input-wrap"><input name="amount" type="number" min="${state.settings.lowestPriceCny}" step="1" value="${state.settings.lowestPriceCny}" required id="amount-input"></div>
        </label>
        <div style="margin:12px 0;padding:12px;border-radius:var(--radius-sm);background:var(--primary-light);color:var(--primary);font-weight:600;font-size:14px">
          💡 到账额度：<span id="quota-preview">${(state.settings.lowestPriceCny * state.settings.quotaPerCny).toLocaleString()}</span> tokens
        </div>
        <label class="field">
          <span>付款备注（交易号/付款单号）</span>
          <div class="input-wrap"><textarea name="note" placeholder="付款后请填写支付宝/微信的交易单号，方便管理员快速确认"></textarea></div>
        </label>
        <button class="primary" type="submit">📝 提交充值订单</button>
        <div class="message" id="order-message"></div>
      </form>
      <div>
        <div class="panel" style="margin-bottom:16px">
          <div class="panel-head"><h2>${state.payChannel === "alipay" ? "💙 支付宝" : "💚 微信"}收款码</h2></div>
          <div class="qr-box">${qr ? `<img src="${escapeHtml(qr)}" alt="收款码">` : "⚠️ 管理员尚未配置收款码，请联系管理员获取"}</div>
          <p style="color:var(--muted);line-height:1.7;font-size:13px;margin-top:8px">${escapeHtml(state.settings.paymentNote || "扫码付款后提交订单，管理员确认后自动到账")}</p>
        </div>
        <div class="panel">
          <div class="panel-head"><h2>📖 充值流程</h2></div>
          <ol style="color:var(--muted);line-height:2;font-size:14px;padding-left:18px;margin:0">
            <li>选择支付方式（支付宝/微信）</li>
            <li>输入充值金额并提交订单</li>
            <li>扫收款码完成付款</li>
            <li>回到页面填写交易号</li>
            <li>等待管理员确认到账</li>
            <li>确认后额度自动增加 ✅</li>
          </ol>
        </div>
      </div>
    </section>
    <section class="panel" style="margin-top:16px">
      <div class="panel-head"><h2>📋 我的充值记录</h2></div>
      <div class="table-wrap">${renderOrdersTable(state.orders)}</div>
    </section>`);
}

function renderOrdersTable(orders, admin = false) {
  if (!orders.length) return `<div class="empty">暂无充值记录</div>`;
  return `
    <table>
      <thead><tr>${admin ? "<th>用户</th>" : ""}<th>金额</th><th>到账额度</th><th>支付方式</th><th>状态</th><th>备注</th><th>时间</th>${admin ? "<th>操作</th>" : ""}</tr></thead>
      <tbody>
        ${orders.map(order => `
          <tr>
            ${admin ? `<td>${escapeHtml(order.email || "-")}</td>` : ""}
            <td><strong>¥${money(order.amount)}</strong></td>
            <td>${(order.quota || 0).toLocaleString()}</td>
            <td>${order.channel === "alipay" ? "💙 支付宝" : "💚 微信"}</td>
            <td><span class="tag ${order.status === "pending" ? "warn" : "green"}">${order.status === "paid" ? "✅ 已确认" : "⏳ 待确认"}</span></td>
            <td style="max-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(order.note || "-")}</td>
            <td>${date(order.createdAt)}</td>
            ${admin ? `<td>${order.status === "pending" ? `<button class="secondary" data-action="confirm-order" data-id="${order.id}" style="color:var(--green)">${icons.check}确认到账</button>` : `<span style="color:var(--muted);font-size:12px">${date(order.confirmedAt)}</span>`}</td>` : ""}
          </tr>
        `).join("")}
      </tbody>
    </table>`;
}

// ── API Docs Page ───────────────────────────────
function renderDocs() {
  renderShell(`
    <div class="doc-section">
      <div class="panel" style="margin-bottom:16px">
        <h2>📚 API 使用指南</h2>
        <p>本中转站兼容 OpenAI SDK 格式，只需修改 <code>base_url</code> 即可使用所有支持的AI模型。</p>
      </div>

      <div class="panel" style="margin-bottom:16px">
        <h3>🔗 API 端点</h3>
        <p>所有模型统一使用以下端点：</p>
        <div class="code-block">Base URL: https://your-domain.com/v1
Chat Completions: POST /v1/chat/completions
Embeddings: POST /v1/embeddings
Images: POST /v1/images/generations</div>
      </div>

      <div class="panel" style="margin-bottom:16px">
        <h3>🔐 认证方式</h3>
        <p>在后台生成API密钥后，在请求头中携带：</p>
        <div class="code-block">Authorization: Bearer sk-your-api-key-here</div>
      </div>

      <div class="panel" style="margin-bottom:16px">
        <h3>💬 聊天补全 (Chat Completions)</h3>
        <p>调用示例 - 使用 OpenAI Python SDK：</p>
        <div class="code-block">from openai import OpenAI

client = OpenAI(
    api_key="sk-your-api-key",
    base_url="https://your-domain.com/v1"
)

response = client.chat.completions.create(
    model="gpt-4o",  # 或其他支持的模型
    messages=[
        {"role": "system", "content": "你是一个有用的助手"},
        {"role": "user", "content": "你好！"}
    ]
)

print(response.choices[0].message.content)</div>
      </div>

      <div class="panel" style="margin-bottom:16px">
        <h3>📟 cURL 示例</h3>
        <div class="code-block">curl https://your-domain.com/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer sk-your-api-key" \\
  -d '{
    "model": "claude-sonnet-4",
    "messages": [{"role": "user", "content": "你好"}]
  }'</div>
      </div>

      <div class="panel" style="margin-bottom:16px">
        <h3>🎯 支持的模型列表</h3>
        <p>所有可用模型的 model ID 如下，请求时填入 <code>model</code> 字段即可：</p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>供应商</th><th>模型名称</th><th>Model ID</th><th>类型</th><th>价格</th></tr></thead>
            <tbody>
              ${state.models.filter(m => m.status === "active").map(m => `
                <tr>
                  <td><span class="card-provider ${providerClass(m.provider)}" style="display:inline-flex">${escapeHtml(m.provider)}</span></td>
                  <td><strong>${escapeHtml(m.name)}</strong></td>
                  <td><code>${m.id}</code></td>
                  <td><span class="tag">${categoryIcon(m.category)} ${categoryLabel(m.category)}</span></td>
                  <td>$${Number(m.pricePer1k).toFixed(4)}/1K tokens</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="panel">
        <h3>❓ 常见问题</h3>
        <p><strong>Q: 如何充值？</strong><br>登录后进入「充值中心」，选择支付方式并提交订单，付款后等待管理员确认即可。</p>
        <p><strong>Q: 支持哪些模型？</strong><br>支持 OpenAI GPT-4o/4.1/o3、Claude Opus/Sonnet/Haiku、Gemini 2.5 Pro/Flash、DeepSeek V3/R1、Grok 3 等 20+ 模型。</p>
        <p><strong>Q: API格式兼容吗？</strong><br>完全兼容 OpenAI SDK 格式，只需修改 base_url 和 api_key 即可迁移。</p>
      </div>
    </div>`);
}

// ── Admin Panel ─────────────────────────────────
function renderAdmin() {
  renderShell(`
    <section class="admin-grid">
      <!-- 站点设置 -->
      <form class="panel" data-form="settings">
        <div class="panel-head"><h2>⚙️ 站点设置</h2><button class="secondary" type="submit">💾 保存设置</button></div>
        <div class="form-row">
          <label class="field"><span>站点名称</span><div class="input-wrap"><input name="siteName" value="${escapeHtml(state.settings.siteName)}"></div></label>
          <label class="field"><span>站点描述</span><div class="input-wrap"><input name="siteDesc" value="${escapeHtml(state.settings.siteDesc || "")}"></div></label>
        </div>
        <div class="form-row">
          <label class="field"><span>最低充值金额 (元)</span><div class="input-wrap"><input name="lowestPriceCny" type="number" min="1" value="${escapeHtml(state.settings.lowestPriceCny)}"></div></label>
          <label class="field"><span>每元额度 (tokens)</span><div class="input-wrap"><input name="quotaPerCny" type="number" min="1" value="${escapeHtml(state.settings.quotaPerCny)}"></div></label>
        </div>
        <label class="field"><span>支付宝收款码图片URL</span><div class="input-wrap"><input name="alipayQr" value="${escapeHtml(state.settings.alipayQr)}" placeholder="https://... 或 /uploads/alipay.png"></div></label>
        <label class="field"><span>微信收款码图片URL</span><div class="input-wrap"><input name="wechatQr" value="${escapeHtml(state.settings.wechatQr)}" placeholder="https://... 或 /uploads/wechat.png"></div></label>
        <label class="field"><span>付款说明</span><div class="input-wrap"><textarea name="paymentNote">${escapeHtml(state.settings.paymentNote)}</textarea></div></label>
        <div class="message ok" id="settings-message"></div>
      </form>

      <!-- 模型管理 -->
      <div class="panel">
        <div class="panel-head"><h2>🤖 模型管理</h2><button class="secondary" data-action="add-model">${icons.plus}添加模型</button></div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>ID</th><th>供应商</th><th>名称</th><th>类型</th><th>价格/1K</th><th>状态</th><th>热门</th><th>操作</th></tr></thead>
            <tbody>
              ${state.models.map(m => `
                <tr>
                  <td><code>${m.id}</code></td>
                  <td>${escapeHtml(m.provider)}</td>
                  <td>${escapeHtml(m.name)}</td>
                  <td><span class="tag">${categoryLabel(m.category)}</span></td>
                  <td>
                    <form data-form="model-price" data-id="${m.id}" class="form-inline">
                      <input name="pricePer1k" type="number" step="0.0001" min="0" value="${m.pricePer1k}" style="width:100px">
                      <button class="secondary" type="submit" style="min-height:32px;font-size:12px">保存</button>
                    </form>
                  </td>
                  <td>
                    <button class="secondary" data-action="toggle-model" data-id="${m.id}" data-field="status" data-value="${m.status === "active" ? "disabled" : "active"}" style="min-height:28px;font-size:12px">
                      ${m.status === "active" ? "✅ 启用" : "❌ 禁用"}
                    </button>
                  </td>
                  <td>
                    <button class="secondary" data-action="toggle-model" data-id="${m.id}" data-field="popular" data-value="${!m.popular}" style="min-height:28px;font-size:12px">
                      ${m.popular ? "⭐ 是" : "☆ 否"}
                    </button>
                  </td>
                  <td><button class="danger" data-action="delete-model" data-id="${m.id}" style="min-height:28px;font-size:12px">${icons.trash}</button></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <!-- 用户管理 -->
      <div class="panel">
        <div class="panel-head"><h2>👥 用户管理</h2></div>
        <div class="table-wrap">${renderAdminUsers()}</div>
      </div>

      <!-- 订单确认 -->
      <div class="panel">
        <div class="panel-head"><h2>📦 订单确认</h2></div>
        <div class="table-wrap">${renderOrdersTable(state.adminOrders, true)}</div>
      </div>
    </section>`);
}

function renderAdminUsers() {
  if (!state.adminUsers.length) return `<div class="empty">暂无用户</div>`;
  return `
    <table>
      <thead><tr><th>邮箱</th><th>角色</th><th>额度</th><th>已用</th><th>剩余</th><th>状态</th><th>调整额度</th></tr></thead>
      <tbody>
        ${state.adminUsers.map(u => `
          <tr>
            <td>${escapeHtml(u.email)}</td>
            <td><span class="tag ${u.role === "admin" ? "" : "warn"}">${u.role === "admin" ? "👑 管理员" : "👤 用户"}</span></td>
            <td>${(u.quota || 0).toLocaleString()}</td>
            <td>${(u.used || 0).toLocaleString()}</td>
            <td><strong>${(u.remaining || 0).toLocaleString()}</strong></td>
            <td><span class="tag ${u.status === "disabled" ? "red" : "green"}">${u.status === "active" ? "正常" : "停用"}</span></td>
            <td>
              <form data-form="quota" data-id="${u.id}" class="form-inline">
                <input name="quota" type="number" min="0" value="${u.quota}" style="width:100px">
                <button class="secondary" type="submit" style="min-height:32px;font-size:12px">💾</button>
              </form>
            </td>
          </tr>
        `).join("")}
      </tbody>
    </table>`;
}

// ── Modal ────────────────────────────────────────
function renderModal() {
  if (state.modal?.type === "secret") {
    return `
      <div class="modal-backdrop">
        <div class="modal">
          <h3>🔑 API密钥已生成</h3>
          <p style="color:var(--muted);font-size:14px">⚠️ 完整密钥只显示一次，请立即复制保存！</p>
          <div class="secret" id="secret-text">${escapeHtml(state.modal.secret)}</div>
          <div style="display:flex;gap:8px;margin-top:14px">
            <button class="primary" data-action="copy-secret" style="flex:1">📋 复制密钥</button>
            <button class="secondary" data-action="close-modal" style="flex:1">关闭</button>
          </div>
        </div>
      </div>`;
  }
  if (state.modal?.type === "add-model") {
    return `
      <div class="modal-backdrop">
        <form class="modal" data-form="add-model">
          <h3>➕ 添加/编辑模型</h3>
          <label class="field"><span>模型ID (英文)</span><div class="input-wrap"><input name="id" placeholder="例如: gpt-5" required></div></label>
          <label class="field"><span>供应商</span><div class="input-wrap"><input name="provider" placeholder="例如: OpenAI" required></div></label>
          <label class="field"><span>模型名称</span><div class="input-wrap"><input name="name" placeholder="例如: GPT-5" required></div></label>
          <label class="field"><span>描述</span><div class="input-wrap"><textarea name="desc" placeholder="简要描述模型的功能特点"></textarea></div></label>
          <div class="form-row">
            <label class="field"><span>类型</span>
              <div class="input-wrap">
                <select name="category">
                  <option value="chat">💬 对话</option>
                  <option value="reasoning">🧠 推理</option>
                  <option value="image">🎨 图像</option>
                  <option value="video">🎬 视频</option>
                  <option value="code">💻 编程</option>
                </select>
              </div>
            </label>
            <label class="field"><span>价格 ($/1K tokens)</span><div class="input-wrap"><input name="pricePer1k" type="number" step="0.0001" min="0" value="0.001" required></div></label>
          </div>
          <label class="field" style="flex-direction:row;align-items:center;gap:8px">
            <input name="popular" type="checkbox" style="width:auto"> 标记为热门模型
          </label>
          <div style="display:flex;gap:8px;margin-top:12px">
            <button class="primary" type="submit" style="flex:1">保存</button>
            <button class="secondary" data-action="close-modal" type="button" style="flex:1">取消</button>
          </div>
        </form>
      </div>`;
  }
  return "";
}

// ── Data loading ────────────────────────────────
async function loadBase() {
  const data = await api("/api/me");
  state.user = data.user;
  state.settings = data.settings;
}

async function loadModels() {
  try {
    const data = await api("/api/models");
    state.models = data.models;
  } catch { state.models = []; }
}

async function loadTokens() {
  const data = await api("/api/tokens");
  state.tokens = data.tokens;
}

async function loadOrders() {
  const data = await api("/api/orders");
  state.orders = data.orders;
}

async function loadUsages() {
  try {
    const data = await api("/api/usages");
    state.usages = data.usages || [];
  } catch { state.usages = []; }
}

async function loadAdmin() {
  const [users, orders] = await Promise.all([
    api("/api/admin/users"),
    api("/api/admin/orders")
  ]);
  state.adminUsers = users.users;
  state.adminOrders = orders.orders;
}

async function refresh() {
  await loadBase();
  await loadModels();

  // 未登录 → 显示落地页
  if (!state.user) return renderLanding();

  // 已登录 → 加载对应页面数据
  if (state.view === "dashboard") {
    await Promise.all([loadTokens(), loadUsages()]);
    return renderDashboard();
  }
  if (state.view === "models") {
    return renderModels();
  }
  if (state.view === "billing") {
    await loadOrders();
    return renderBilling();
  }
  if (state.view === "docs") {
    return renderDocs();
  }
  if (state.view === "admin") {
    if (state.user.role !== "admin") { state.view = "dashboard"; return refresh(); }
    await loadAdmin();
    return renderAdmin();
  }
  // fallback
  return renderDashboard();
}

// ── Event Handlers ──────────────────────────────
app.addEventListener("click", async (event) => {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  const action = target.dataset.action;
  event.preventDefault();

  try {
    // ── Navigation ──
    if (action === "go-home") {
      state.view = "models";
      if (!state.user) { await loadModels(); renderLanding(); }
      else await refresh();
    }
    if (action === "go-login") {
      state.authMode = "login";
      renderAuth();
    }
    if (action === "go-register") {
      state.authMode = "register";
      renderAuth();
    }
    if (action === "switch-auth") {
      state.authMode = state.authMode === "login" ? "register" : "login";
      renderAuth();
    }
    if (action === "logout") {
      await api("/api/logout", { method: "POST" });
      state.user = null;
      state.view = "models";
      await refresh();
    }
    if (action === "view") {
      state.view = target.dataset.view;
      await refresh();
    }

    // ── Token actions ──
    if (action === "new-token") {
      const name = prompt("🔑 为密钥取个名字", "我的API密钥");
      if (!name) return;
      const data = await api("/api/tokens", { method: "POST", body: { name } });
      state.modal = { type: "secret", secret: data.secret };
      await loadTokens();
      renderDashboard();
    }
    if (action === "delete-token") {
      if (!confirm("确认删除这个密钥？此操作不可恢复。")) return;
      await api(`/api/tokens/${encodeURIComponent(target.dataset.id)}`, { method: "DELETE" });
      await refresh();
      toast("密钥已删除");
    }
    if (action === "copy-secret") {
      const text = document.querySelector("#secret-text")?.textContent;
      if (text) {
        await navigator.clipboard.writeText(text);
        toast("✅ 密钥已复制到剪贴板");
      }
    }
    if (action === "close-modal") {
      state.modal = null;
      await refresh();
    }

    // ── Billing actions ──
    if (action === "pay-channel") {
      state.payChannel = target.dataset.channel;
      renderBilling();
    }

    // ── Model filter ──
    if (action === "filter-models") {
      state.modelFilter = target.dataset.provider;
      if (state.user) renderModels();
      else renderLanding();
    }

    // ── Admin actions ──
    if (action === "confirm-order") {
      if (!confirm("确认该订单已收款？将自动为用户增加额度。")) return;
      await api(`/api/admin/orders/${encodeURIComponent(target.dataset.id)}/confirm`, { method: "POST" });
      await refresh();
      toast("✅ 订单已确认，额度已到账");
    }
    if (action === "add-model") {
      state.modal = { type: "add-model" };
      renderAdmin();
    }
    if (action === "delete-model") {
      if (!confirm("确认删除此模型？")) return;
      await api(`/api/admin/models/${encodeURIComponent(target.dataset.id)}`, { method: "DELETE" });
      await loadModels();
      await refresh();
      toast("模型已删除");
    }
    if (action === "toggle-model") {
      await api(`/api/admin/models/${encodeURIComponent(target.dataset.id)}`, {
        method: "PATCH",
        body: { [target.dataset.field]: target.dataset.field === "popular" ? target.dataset.value === "true" : target.dataset.value }
      });
      await loadModels();
      await refresh();
    }

    // ── Amount presets ──
    if (target.classList.contains("amount-preset")) {
      const input = document.querySelector("#amount-input");
      if (input) {
        input.value = target.dataset.amount;
        input.dispatchEvent(new Event("input"));
      }
    }

  } catch (error) {
    toast("❌ " + error.message, "error");
  }
});

// ── Form submissions ────────────────────────────
app.addEventListener("submit", async (event) => {
  const form = event.target.closest("form");
  if (!form) return;
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());

  try {
    if (form.dataset.form === "login") {
      await api("/api/login", { method: "POST", body: data });
      state.view = "models";
      await refresh();
      toast("✅ 登录成功！");
    }
    if (form.dataset.form === "register") {
      await api("/api/register", { method: "POST", body: data });
      state.authMode = "login";
      renderAuth();
      const msg = document.querySelector("#auth-message");
      if (msg) { msg.textContent = "🎉 注册成功，请登录"; msg.classList.add("ok"); }
    }
    if (form.dataset.form === "order") {
      const body = { channel: state.payChannel, amount: Number(data.amount), note: data.note };
      await api("/api/orders", { method: "POST", body });
      await refresh();
      const msg = document.querySelector("#order-message");
      if (msg) { msg.textContent = "✅ 订单已提交，请扫码付款后等待管理员确认"; msg.classList.add("ok"); }
      toast("📝 订单已提交");
    }
    if (form.dataset.form === "quota") {
      await api(`/api/admin/users/${encodeURIComponent(form.dataset.id)}`, { method: "PATCH", body: { quota: Number(data.quota) } });
      await refresh();
      toast("✅ 额度已更新");
    }
    if (form.dataset.form === "settings") {
      await api("/api/admin/settings", { method: "PATCH", body: { ...data, lowestPriceCny: Number(data.lowestPriceCny), quotaPerCny: Number(data.quotaPerCny) } });
      await refresh();
      toast("✅ 设置已保存");
    }
    if (form.dataset.form === "model-price") {
      await api(`/api/admin/models/${encodeURIComponent(form.dataset.id)}`, { method: "PATCH", body: { pricePer1k: Number(data.pricePer1k) } });
      await loadModels();
      await refresh();
      toast("✅ 模型价格已更新");
    }
    if (form.dataset.form === "add-model") {
      await api("/api/admin/models", {
        method: "POST",
        body: { ...data, popular: data.popular === "on", pricePer1k: Number(data.pricePer1k) }
      });
      state.modal = null;
      await loadModels();
      await refresh();
      toast("✅ 模型已保存");
    }
  } catch (error) {
    const msg = form.querySelector(".message");
    if (msg) { msg.textContent = "❌ " + error.message; msg.classList.remove("ok"); }
    else toast("❌ " + error.message, "error");
  }
});

// ── Dynamic UI updates ──────────────────────────
app.addEventListener("input", (event) => {
  const target = event.target;
  if (target.id === "amount-input" && state.view === "billing") {
    const preview = document.querySelector("#quota-preview");
    if (preview) {
      const val = Math.max(0, Number(target.value) || 0);
      preview.textContent = (val * (state.settings?.quotaPerCny || 10000)).toLocaleString();
    }
  }
});

// ── Init ────────────────────────────────────────
refresh().catch((error) => {
  app.innerHTML = `<main class="auth-shell"><div class="auth-card"><h2>⚠️ 启动失败</h2><p style="color:var(--muted)">${escapeHtml(error.message)}</p><p style="color:var(--muted)">请确认服务器已启动：<code>node server.js</code></p></div></main>`;
});
