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
  message: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  send: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 2 11 13"/><path d="m22 2-7 20-4-9-9-4z"/></svg>',
  stop: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="1"/></svg>'
};

const app = document.querySelector("#app");
const state = {
  user: null, settings: null, view: "models", authMode: "login",
  tokens: [], orders: [], adminUsers: [], adminOrders: [],
  models: [], usages: [], payChannel: "alipay", modelFilter: "all", modal: null,
  // Chat state
  chatMessages: [], chatModel: "gpt-4o-mini", chatLoading: false, chatAbort: null,
  adminSettings: {}
};

// ── API ─────────────────────────────────────────
async function api(path, options = {}) {
  const res = await fetch(path, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    credentials: "include",
    ...options,
    body: options.body ? JSON.stringify(options.body) : undefined
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error?.message || data.error || "请求失败");
  return data;
}

function escapeHtml(value) { return String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[c]); }
function money(v) { return Number(v || 0).toFixed(2); }
function date(v) { return v ? new Date(v).toLocaleString("zh-CN", { hour12: false }) : "-"; }
function toast(msg, type = "success") {
  const el = document.createElement("div"); el.className = `toast ${type}`; el.textContent = msg;
  document.body.appendChild(el); setTimeout(() => el.remove(), 2500);
}
function providerClass(p) {
  const m = { "OpenAI": "openai", "Anthropic": "anthropic", "Google": "google", "DeepSeek": "deepseek", "Meta": "meta", "xAI": "xai", "Mistral": "mistral", "Midjourney": "midjourney", "Stability AI": "stability", "GitHub": "github", "Cursor": "cursor" };
  return m[p] || "";
}
function catLabel(c) { return { chat: "对话", reasoning: "推理", image: "图像", video: "视频", code: "编程" }[c] || c; }
function catEmoji(c) { return { chat: "💬", reasoning: "🧠", image: "🎨", video: "🎬", code: "💻" }[c] || "🤖"; }

function navItem(view, icon, label) {
  return `<button class="${state.view === view ? "active" : ""}" data-action="view" data-view="${view}">${icons[icon]}<span>${label}</span></button>`;
}

function modelCard(m) {
  return `
    <div class="model-card">
      ${m.popular ? '<div class="badge-pop">🔥</div>' : ""}
      <div class="card-provider ${providerClass(m.provider)}">${escapeHtml(m.provider)}</div>
      <h3 class="card-name">${escapeHtml(m.name)}</h3>
      <p class="card-desc">${escapeHtml(m.desc)}</p>
      <div class="card-meta">
        <div class="card-price">$${Number(m.pricePer1k).toFixed(4)}<small>/1K tokens</small></div>
        <div class="card-tags"><span class="tag">${catEmoji(m.category)} ${catLabel(m.category)}</span></div>
      </div>
    </div>`;
}

// ── Landing ─────────────────────────────────────
function renderLanding() {
  const providers = [...new Set(state.models.map(m => m.provider))];
  const activeModels = state.models.filter(m => m.status === "active");
  const filtered = state.modelFilter === "all" ? activeModels : activeModels.filter(m => m.provider === state.modelFilter);

  app.innerHTML = `
    <nav class="landing-nav">
      <div class="logo-area"><div class="logo-icon">AI</div><span class="logo-text">${escapeHtml(state.settings?.siteName || "AI中转站")}</span></div>
      <div class="nav-links">
        <a href="#models">模型</a><a href="#features">优势</a>
        <button class="btn-nav-primary" data-action="go-login">登录 / 注册</button>
      </div>
    </nav>
    <section class="hero">
      <h1>一站式 <span class="grad">AI模型API</span> 中转服务</h1>
      <p>接入 OpenAI、Claude、Gemini、DeepSeek、Grok 等 20+ 主流AI模型<br>统一API格式，按量计费，即充即用</p>
      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
        <button class="primary" style="width:auto;padding:12px 32px;font-size:16px" data-action="go-login">🚀 开始使用</button>
        <button class="secondary" style="width:auto;padding:12px 24px" data-action="go-register">免费注册</button>
      </div>
      <div class="hero-stats">
        <div class="hero-stat"><strong>${activeModels.length}+</strong><span>AI模型</span></div>
        <div class="hero-stat"><strong>6+</strong><span>供应商</span></div>
        <div class="hero-stat"><strong>¥1</strong><span>起充</span></div>
      </div>
    </section>
    <section class="section" id="models">
      <div class="section-header"><h2>🤖 AI模型广场</h2><p>支持市面所有主流AI模型</p></div>
      <div class="provider-tabs">
        <button class="${state.modelFilter === 'all' ? 'active' : ''}" data-action="filter-models" data-provider="all">🔥 全部</button>
        ${providers.map(p => `<button class="${state.modelFilter === p ? 'active' : ''}" data-action="filter-models" data-provider="${escapeHtml(p)}">${escapeHtml(p)}</button>`).join("")}
      </div>
      <div class="model-grid">${filtered.map(m => modelCard(m)).join("")}</div>
    </section>
    <section class="section" id="features">
      <div class="section-header"><h2>✨ 为什么选择我们</h2></div>
      <div class="feature-grid">
        ${[
          ["🔑","一键生成API密钥","注册即生成OpenAI兼容密钥"],
          ["💰","按量计费灵活充值","支付宝/微信支付，¥1起充"],
          ["⚡","兼容OpenAI SDK","改base_url即可用，零迁移成本"],
          ["🛡️","密钥哈希存储","安全可靠"],
          ["🔄","多模型自由切换","20+模型一个API全搞定"],
          ["📊","用量实时可见","消费一目了然"]
        ].map(([icon, title, desc]) => `<div class="feature-card"><div class="feat-icon">${icon}</div><h3>${title}</h3><p>${desc}</p></div>`).join("")}
      </div>
    </section>
    <footer class="landing-footer"><p>© 2026 ${escapeHtml(state.settings?.siteName || "AI中转站")}</p></footer>`;
}

// ── Auth ────────────────────────────────────────
function renderAuth() {
  const isLogin = state.authMode === "login";
  app.innerHTML = `
    <main class="auth-shell"><section class="auth-wrap">
      <div class="brand-logo">AI</div><h1 class="brand-title">${escapeHtml(state.settings?.siteName || "AI中转站")}</h1>
      <p class="brand-subtitle">一站式AI模型API中转服务</p>
      <form class="auth-card" data-form="${isLogin ? "login" : "register"}">
        <h2>${isLogin ? "👋 欢迎回来" : "🎉 创建账户"}</h2>
        <p>${isLogin ? "登录以继续使用" : "注册即接入20+主流AI模型"}</p>
        <label class="field"><span>邮箱</span><div class="input-wrap">${icons.mail}<input name="email" autocomplete="email" placeholder="请输入邮箱" required></div></label>
        <label class="field"><span>密码</span><div class="input-wrap">${icons.lock}<input name="password" type="password" placeholder="至少8位密码" required></div></label>
        <button class="primary" type="submit">${isLogin ? "登录" : "注册"}</button>
        <div class="message" id="auth-message"></div>
      </form>
      <div class="switch-line">${isLogin ? "还没有账户？" : "已有账户？"}<a href="#" data-action="switch-auth">${isLogin ? "立即注册" : "去登录"}</a></div>
      <p style="margin-top:16px;color:var(--muted);font-size:13px"><a href="#" data-action="go-home">← 返回首页</a></p>
    </section></main>`;
}

// ── App Shell ───────────────────────────────────
function renderShell(content) {
  const isAdmin = state.user?.role === "admin";
  app.innerHTML = `
    <div class="app-shell">
      <aside class="sidebar">
        <div class="side-brand"><div class="brand-logo">AI</div><div><strong>${escapeHtml(state.settings?.siteName || "AI中转站")}</strong><span>AI Relay Station</span></div></div>
        <nav class="nav">
          ${navItem("chat", "message", "AI聊天")}
          ${navItem("models", "cpu", "模型广场")}
          ${navItem("dashboard", "key", "我的后台")}
          ${navItem("billing", "card", "充值中心")}
          ${navItem("docs", "book", "API文档")}
          ${isAdmin ? navItem("admin", "settings", "管理后台") : ""}
        </nav>
        <div class="sidebar-footer">
          <button class="secondary" data-action="go-home" style="width:100%;margin-bottom:6px">${icons.home}首页</button>
          <div class="user-pill" style="margin-bottom:6px"><span title="${escapeHtml(state.user.email)}">${escapeHtml(state.user.email)}</span><button class="icon-btn" title="退出" data-action="logout">${icons.logout}</button></div>
        </div>
      </aside>
      <main class="main">
        <header class="topbar"><div><h1>${viewTitle()}</h1><p>${viewSubtitle()}</p></div></header>
        ${content}
      </main>
    </div>
    ${state.modal ? renderModal() : ""}`;
}

function viewTitle() {
  const t = { chat: "💬 AI聊天", dashboard: "我的后台", billing: "充值中心", admin: "管理后台", docs: "API文档", models: "模型广场" };
  return t[state.view] || "AI中转站";
}
function viewSubtitle() {
  const t = {
    chat: "在线测试AI模型对话效果，支持流式输出",
    dashboard: "管理API密钥，查看额度与使用记录",
    billing: `最低 ${state.settings.lowestPriceCny} 元起充 · ${state.settings.quotaPerCny} 额度/元`,
    admin: "用户管理 · 订单确认 · 模型定价 · 站点设置",
    docs: "学习如何通过API调用各AI模型",
    models: `已接入 ${state.models.filter(m => m.status === "active").length} 个AI模型`
  };
  return t[state.view] || "";
}

// ── Chat Playground ─────────────────────────────
function renderChat() {
  renderShell(`
    <div class="chat-container">
      <div class="chat-sidebar">
        <div class="panel-head" style="margin-bottom:10px"><h2>⚙️ 设置</h2></div>
        <label class="field"><span>选择模型</span>
          <div class="input-wrap">
            <select id="chat-model-select" style="padding:8px 0">
              ${state.models.filter(m => m.status === "active" && (m.category === "chat" || m.category === "reasoning")).map(m => `<option value="${m.id}" ${state.chatModel === m.id ? "selected" : ""}>${escapeHtml(m.provider)} · ${escapeHtml(m.name)}</option>`).join("")}
            </select>
          </div>
        </label>
        <button class="secondary" id="chat-clear-btn" style="width:100%;margin-top:8px">🗑️ 清空对话</button>
        <div style="margin-top:12px;padding:10px;background:var(--primary-light);border-radius:8px;font-size:12px;color:var(--muted);line-height:1.6">
          💡 <strong>提示：</strong>在此测试AI模型，消耗你的账户额度。对话内容会实时流式输出。
        </div>
      </div>
      <div class="chat-main">
        <div class="chat-messages" id="chat-messages">
          ${state.chatMessages.length === 0 ? `<div class="chat-empty">
            <div style="font-size:48px;margin-bottom:12px">💬</div>
            <h3>开始AI对话</h3>
            <p>选择一个模型，输入消息开始测试AI能力</p>
          </div>` : ""}
          ${state.chatMessages.map((msg, i) => `
            <div class="chat-msg ${msg.role}">
              <div class="chat-avatar">${msg.role === "user" ? "👤" : "🤖"}</div>
              <div class="chat-bubble">
                <div class="chat-content">${formatChatContent(msg.content)}</div>
                <div class="chat-meta">${msg.model ? escapeHtml(msg.model) + " · " : ""}${msg.tokens ? msg.tokens + " tokens" : ""}</div>
              </div>
            </div>
          `).join("")}
          ${state.chatLoading ? `<div class="chat-msg assistant"><div class="chat-avatar">🤖</div><div class="chat-bubble"><div class="chat-content"><span class="typing-dots"><span></span><span></span><span></span></span></div></div></div>` : ""}
        </div>
        <form class="chat-input-area" data-form="chat">
          <textarea name="prompt" placeholder="输入消息... (Shift+Enter 换行, Enter 发送)" rows="1" id="chat-input" ${state.chatLoading ? "disabled" : ""}></textarea>
          ${state.chatLoading
            ? `<button type="button" class="danger" id="chat-stop-btn" style="padding:0 16px">${icons.stop} 停止</button>`
            : `<button type="submit" class="primary" style="width:auto;padding:0 20px">${icons.send} 发送</button>`}
        </form>
      </div>
    </div>`);

  // 滚动到底部
  setTimeout(() => {
    const el = document.querySelector("#chat-messages");
    if (el) el.scrollTop = el.scrollHeight;
  }, 100);
}

function formatChatContent(text) {
  return String(text || "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/```(\w*)\n?([\s\S]*?)```/g, '<pre class="chat-code"><code>$2</code></pre>')
    .replace(/`([^`]+)`/g, '<code class="chat-inline-code">$1</code>')
    .replace(/\n/g, "<br>");
}

// ── Dashboard ───────────────────────────────────
function renderDashboard() {
  renderShell(`
    <section class="stats">
      <div class="stat"><span>💰 总额度</span><strong>${(state.user.quota || 0).toLocaleString()}</strong></div>
      <div class="stat"><span>📊 已使用</span><strong>${(state.user.used || 0).toLocaleString()}</strong></div>
      <div class="stat"><span>🎯 剩余</span><strong>${(state.user.remaining || 0).toLocaleString()}</strong></div>
    </section>
    <section class="grid">
      <div class="panel">
        <div class="panel-head"><h2>🔑 API密钥</h2><button class="secondary" data-action="new-token">${icons.plus}新建</button></div>
        <div class="table-wrap">${renderTokensTable()}</div>
      </div>
      <div class="panel">
        <div class="panel-head"><h2>📋 使用记录</h2></div>
        ${renderUsageList()}
      </div>
    </section>`);
}

function renderTokensTable() {
  if (!state.tokens.length) return '<div class="empty">还没有API密钥</div>';
  return `<table><thead><tr><th>名称</th><th>前缀</th><th>状态</th><th>创建时间</th><th>操作</th></tr></thead><tbody>
    ${state.tokens.map(t => `<tr><td><strong>${escapeHtml(t.name)}</strong></td><td><code style="font-size:12px">${escapeHtml(t.prefix)}</code></td><td><span class="tag green">${escapeHtml(t.status)}</span></td><td>${date(t.createdAt)}</td><td><button class="danger" data-action="delete-token" data-id="${t.id}">${icons.trash}</button></td></tr>`).join("")}
  </tbody></table>`;
}

function renderUsageList() {
  if (!state.usages.length) return '<div class="empty">暂无使用记录</div>';
  return `<div style="max-height:300px;overflow-y:auto"><table><thead><tr><th>模型</th><th>Tokens</th><th>时间</th></tr></thead><tbody>
    ${state.usages.slice(0, 15).map(u => `<tr><td>${escapeHtml(u.modelName || u.model)}</td><td>${(u.tokens || 0).toLocaleString()}</td><td>${date(u.createdAt)}</td></tr>`).join("")}
  </tbody></table></div>`;
}

// ── Models Page ─────────────────────────────────
function renderModels() {
  const providers = [...new Set(state.models.map(m => m.provider))];
  const filtered = (state.modelFilter === "all" ? state.models : state.models.filter(m => m.provider === state.modelFilter)).filter(m => m.status === "active");
  renderShell(`
    <div class="provider-tabs" style="justify-content:flex-start;margin-bottom:20px">
      <button class="${state.modelFilter === 'all' ? 'active' : ''}" data-action="filter-models" data-provider="all">🔥 全部</button>
      ${providers.map(p => `<button class="${state.modelFilter === p ? 'active' : ''}" data-action="filter-models" data-provider="${escapeHtml(p)}">${escapeHtml(p)}</button>`).join("")}
    </div>
    <div class="model-grid">${filtered.map(m => modelCard(m)).join("")}</div>`);
}

// ── Billing ─────────────────────────────────────
function renderBilling() {
  const qr = state.payChannel === "alipay" ? state.settings.alipayQr : state.settings.wechatQr;
  const presets = [1, 5, 10, 20, 50, 100, 200, 500];
  renderShell(`
    <section class="grid">
      <form class="panel" data-form="order">
        <div class="panel-head"><h2>💳 创建充值订单</h2></div>
        <div class="segmented" style="margin-bottom:16px">
          <button type="button" class="${state.payChannel === 'alipay' ? 'active' : ''}" data-action="pay-channel" data-channel="alipay">💙 支付宝</button>
          <button type="button" class="${state.payChannel === 'wechat' ? 'active' : ''}" data-action="pay-channel" data-channel="wechat">💚 微信支付</button>
        </div>
        <label class="field"><span>快速选择</span><div class="amount-presets">${presets.map(p => `<button type="button" class="amount-preset" data-amount="${p}">¥${p}</button>`).join("")}</div></label>
        <label class="field"><span>金额 (元)</span><div class="input-wrap"><input name="amount" type="number" min="${state.settings.lowestPriceCny}" step="1" value="${state.settings.lowestPriceCny}" required id="amount-input"></div></label>
        <div style="margin:12px 0;padding:12px;border-radius:8px;background:var(--primary-light);color:var(--primary);font-weight:600;font-size:14px">💡 到账：<span id="quota-preview">${(state.settings.lowestPriceCny * state.settings.quotaPerCny).toLocaleString()}</span> tokens</div>
        <label class="field"><span>付款备注</span><div class="input-wrap"><textarea name="note" placeholder="付款后填写交易单号"></textarea></div></label>
        <button class="primary" type="submit">📝 提交订单</button>
        <div class="message" id="order-message"></div>
      </form>
      <div>
        <div class="panel" style="margin-bottom:16px">
          <div class="panel-head"><h2>${state.payChannel === 'alipay' ? '💙 支付宝' : '💚 微信'}收款码</h2></div>
          <div class="qr-box">${qr ? `<img src="${escapeHtml(qr)}" alt="收款码">` : "⚠️ 管理员未配置收款码"}</div>
          <p style="color:var(--muted);font-size:13px;margin-top:8px">${escapeHtml(state.settings.paymentNote)}</p>
        </div>
        <div class="panel"><div class="panel-head"><h2>📖 流程</h2></div>
          <ol style="color:var(--muted);line-height:2;font-size:14px;padding-left:18px;margin:0"><li>选择支付方式</li><li>输入金额并提交</li><li>扫码付款</li><li>填写交易号</li><li>等待确认到账 ✅</li></ol>
        </div>
      </div>
    </section>
    <section class="panel" style="margin-top:16px"><div class="panel-head"><h2>📋 我的订单</h2></div><div class="table-wrap">${renderOrdersTable(state.orders)}</div></section>`);
}

function renderOrdersTable(orders, admin = false) {
  if (!orders.length) return '<div class="empty">暂无记录</div>';
  return `<table><thead><tr>${admin ? "<th>用户</th>" : ""}<th>金额</th><th>额度</th><th>方式</th><th>状态</th><th>备注</th><th>时间</th>${admin ? "<th>操作</th>" : ""}</tr></thead><tbody>
    ${orders.map(o => `<tr>${admin ? `<td>${escapeHtml(o.email || "-")}</td>` : ""}<td><strong>¥${money(o.amount)}</strong></td><td>${(o.quota || 0).toLocaleString()}</td><td>${o.channel === "alipay" ? "💙支付宝" : "💚微信"}</td><td><span class="tag ${o.status === 'pending' ? 'warn' : 'green'}">${o.status === 'paid' ? '✅已确认' : '⏳待确认'}</span></td><td style="max-width:100px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(o.note || "-")}</td><td>${date(o.createdAt)}</td>${admin ? `<td>${o.status === 'pending' ? `<button class="secondary" data-action="confirm-order" data-id="${o.id}" style="color:var(--green)">${icons.check}确认</button>` : date(o.confirmedAt)}</td>` : ""}</tr>`).join("")}
  </tbody></table>`;
}

// ── API Docs ────────────────────────────────────
function renderDocs() {
  renderShell(`
    <div class="doc-section">
      <div class="panel" style="margin-bottom:16px"><h2>📚 API 使用指南</h2><p>兼容 OpenAI SDK 格式，修改 <code>base_url</code> 即可使用。</p></div>
      <div class="panel" style="margin-bottom:16px"><h3>🔗 端点</h3><div class="code-block">Base URL: http://localhost:3000/v1
Chat: POST /v1/chat/completions</div></div>
      <div class="panel" style="margin-bottom:16px"><h3>🔐 认证</h3><div class="code-block">Authorization: Bearer sk-your-api-key</div></div>
      <div class="panel" style="margin-bottom:16px"><h3>💬 Python SDK 示例</h3><div class="code-block">from openai import OpenAI
client = OpenAI(
    api_key="sk-your-key",
    base_url="http://localhost:3000/v1"
)
response = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role":"user","content":"你好"}]
)
print(response.choices[0].message.content)</div></div>
      <div class="panel" style="margin-bottom:16px"><h3>📟 cURL</h3><div class="code-block">curl http://localhost:3000/v1/chat/completions \\
  -H "Authorization: Bearer sk-your-key" \\
  -H "Content-Type: application/json" \\
  -d '{"model":"claude-sonnet-4","messages":[{"role":"user","content":"Hello"}]}'</div></div>
      <div class="panel"><h3>🎯 可用模型</h3><div class="table-wrap"><table><thead><tr><th>供应商</th><th>名称</th><th>Model ID</th><th>价格</th></tr></thead><tbody>
        ${state.models.filter(m => m.status === "active").map(m => `<tr><td><span class="card-provider ${providerClass(m.provider)}" style="display:inline-flex">${escapeHtml(m.provider)}</span></td><td>${escapeHtml(m.name)}</td><td><code>${m.id}</code></td><td>$${Number(m.pricePer1k).toFixed(4)}/1K</td></tr>`).join("")}
      </tbody></table></div></div>
    </div>`);
}

// ── Admin ───────────────────────────────────────
function renderAdmin() {
  const pkeys = state.adminSettings.providerKeys || {};
  const providers = ["OpenAI", "Anthropic", "Google", "DeepSeek", "xAI", "Meta", "Mistral"];
  renderShell(`
    <section class="admin-grid">
      <!-- 站点设置 -->
      <form class="panel" data-form="settings">
        <div class="panel-head"><h2>⚙️ 站点设置</h2><button class="secondary" type="submit">💾 保存</button></div>
        <div class="form-row">
          <label class="field"><span>站点名称</span><div class="input-wrap"><input name="siteName" value="${escapeHtml(state.settings.siteName)}"></div></label>
          <label class="field"><span>站点描述</span><div class="input-wrap"><input name="siteDesc" value="${escapeHtml(state.settings.siteDesc || "")}"></div></label>
        </div>
        <div class="form-row">
          <label class="field"><span>最低充值(元)</span><div class="input-wrap"><input name="lowestPriceCny" type="number" min="1" value="${state.settings.lowestPriceCny}"></div></label>
          <label class="field"><span>每元额度</span><div class="input-wrap"><input name="quotaPerCny" type="number" min="1" value="${state.settings.quotaPerCny}"></div></label>
        </div>
        <label class="field"><span>支付宝收款码URL</span><div class="input-wrap"><input name="alipayQr" value="${escapeHtml(state.settings.alipayQr)}" placeholder="https://..."></div></label>
        <label class="field"><span>微信收款码URL</span><div class="input-wrap"><input name="wechatQr" value="${escapeHtml(state.settings.wechatQr)}" placeholder="https://..."></div></label>
        <label class="field"><span>付款说明</span><div class="input-wrap"><textarea name="paymentNote">${escapeHtml(state.settings.paymentNote)}</textarea></div></label>
      </form>

      <!-- 🔑 供应商API密钥配置 -->
      <form class="panel" data-form="provider-keys">
        <div class="panel-head"><h2>🔑 供应商API密钥</h2><button class="secondary" type="submit">💾 保存密钥</button></div>
        <p style="color:var(--muted);font-size:13px;margin-bottom:16px">配置各供应商的上游API密钥，用户即可通过中转站调用对应模型。密钥加密存储在服务器。</p>
        ${providers.map(p => {
          const key = p.toLowerCase();
          const hasKey = pkeys[key] ? true : false;
          return `<label class="field">
            <span>${escapeHtml(p)} ${hasKey ? '✅ 已配置' : '⚠️ 未配置'}</span>
            <div class="input-wrap"><input name="pk_${key}" type="password" placeholder="${hasKey ? '已配置（留空不修改）' : '请输入 ' + p + ' API Key'}" autocomplete="off"></div>
          </label>`;
        }).join("")}
        <div class="message ok" id="pkey-message"></div>
      </form>

      <!-- 模型管理 -->
      <div class="panel">
        <div class="panel-head"><h2>🤖 模型管理</h2><button class="secondary" data-action="add-model">${icons.plus}添加</button></div>
        <div class="table-wrap"><table><thead><tr><th>ID</th><th>供应商</th><th>名称</th><th>价格/1K</th><th>状态</th><th>热门</th><th>操作</th></tr></thead><tbody>
          ${state.models.map(m => `<tr>
            <td><code>${m.id}</code></td><td>${escapeHtml(m.provider)}</td><td>${escapeHtml(m.name)}</td>
            <td><form data-form="model-price" data-id="${m.id}" class="form-inline"><input name="pricePer1k" type="number" step="0.0001" min="0" value="${m.pricePer1k}" style="width:90px"><button class="secondary" type="submit" style="min-height:30px;font-size:11px">保存</button></form></td>
            <td><button class="secondary" data-action="toggle-model" data-id="${m.id}" data-field="status" data-value="${m.status === 'active' ? 'disabled' : 'active'}" style="min-height:26px;font-size:11px">${m.status === 'active' ? '✅' : '❌'}</button></td>
            <td><button class="secondary" data-action="toggle-model" data-id="${m.id}" data-field="popular" data-value="${!m.popular}" style="min-height:26px;font-size:11px">${m.popular ? '⭐' : '☆'}</button></td>
            <td><button class="danger" data-action="delete-model" data-id="${m.id}" style="min-height:26px;font-size:11px">${icons.trash}</button></td>
          </tr>`).join("")}
        </tbody></table></div>
      </div>

      <!-- 用户 -->
      <div class="panel"><div class="panel-head"><h2>👥 用户管理</h2></div><div class="table-wrap">${renderAdminUsers()}</div></div>
      <!-- 订单 -->
      <div class="panel"><div class="panel-head"><h2>📦 订单确认</h2></div><div class="table-wrap">${renderOrdersTable(state.adminOrders, true)}</div></div>
    </section>`);
}

function renderAdminUsers() {
  if (!state.adminUsers.length) return '<div class="empty">暂无用户</div>';
  return `<table><thead><tr><th>邮箱</th><th>角色</th><th>额度</th><th>已用</th><th>剩余</th><th>状态</th><th>调整</th></tr></thead><tbody>
    ${state.adminUsers.map(u => `<tr>
      <td>${escapeHtml(u.email)}</td><td><span class="tag ${u.role === 'admin' ? '' : 'warn'}">${u.role}</span></td>
      <td>${(u.quota || 0).toLocaleString()}</td><td>${(u.used || 0).toLocaleString()}</td><td><strong>${(u.remaining || 0).toLocaleString()}</strong></td>
      <td><span class="tag ${u.status === 'disabled' ? 'red' : 'green'}">${u.status}</span></td>
      <td><form data-form="quota" data-id="${u.id}" class="form-inline"><input name="quota" type="number" min="0" value="${u.quota}" style="width:90px"><button class="secondary" type="submit" style="min-height:30px;font-size:11px">💾</button></form></td>
    </tr>`).join("")}
  </tbody></table>`;
}

// ── Modal ───────────────────────────────────────
function renderModal() {
  if (state.modal?.type === "secret") {
    const baseUrl = window.location.origin;
    const key = state.modal.secret;
    // Cherry Studio 配置 JSON
    const cherryConfig = JSON.stringify({
      "providers": {
        [state.settings?.siteName || "AI中转站"]: {
          "api": baseUrl + "/v1",
          "key": key,
          "models": state.models.filter(m => m.status === "active").map(m => m.id)
        }
      }
    }, null, 2);

    return `<div class="modal-backdrop"><div class="modal" style="width:min(540px,100%)">
      <h3>🔑 API密钥已生成</h3>
      <p style="color:var(--muted);font-size:14px;margin-bottom:8px">⚠️ 密钥只显示一次，请立即保存</p>

      <div style="margin-bottom:12px">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px">
          <span style="font-weight:650;font-size:13px">🔗 API地址</span>
          <button class="secondary" data-action="copy-text" data-copy="${escapeHtml(baseUrl + '/v1')}" style="min-height:26px;font-size:11px;padding:2px 10px">📋 复制</button>
        </div>
        <code style="display:block;padding:8px 12px;background:#f1f5f9;border-radius:6px;font-size:13px;word-break:break-all">${escapeHtml(baseUrl)}/v1</code>
      </div>

      <div style="margin-bottom:14px">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px">
          <span style="font-weight:650;font-size:13px">🔑 API Key</span>
          <button class="secondary" data-action="copy-text" data-copy="${escapeHtml(key)}" style="min-height:26px;font-size:11px;padding:2px 10px">📋 复制</button>
        </div>
        <div class="secret" id="secret-text" style="font-size:12px">${escapeHtml(key)}</div>
      </div>

      <!-- 🍒 Cherry Studio 一键导入 -->
      <div style="background:linear-gradient(135deg,#fff5f5,#fce4ec);border:1px solid #f8bbd0;border-radius:10px;padding:14px;margin-bottom:8px">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">
          <span style="font-size:20px">🍒</span>
          <strong style="color:#c62828">一键导入 Cherry Studio</strong>
        </div>
        <p style="font-size:12px;color:#666;margin:0 0 8px">Cherry Studio 是一款免费的AI桌面客户端，支持多模型切换。复制下方配置，在 Cherry Studio 中导入即可使用。</p>
        <div style="background:#fff;border-radius:6px;padding:10px;font-size:11px;font-family:Consolas,monospace;max-height:120px;overflow-y:auto;white-space:pre-wrap;color:#333;margin-bottom:8px">${escapeHtml(cherryConfig)}</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <button class="primary" data-action="copy-text" data-copy="${escapeHtml(cherryConfig)}" style="width:auto;padding:6px 14px;font-size:12px;min-height:auto;flex:1">🍒 复制Cherry配置</button>
          <button class="secondary" data-action="copy-cherry-guide" style="width:auto;font-size:12px;min-height:auto;flex:1">📖 怎么导入？</button>
        </div>
      </div>

      <button class="secondary" data-action="close-modal" style="width:100%;margin-top:4px">关闭</button>
    </div></div>`;
  }
  if (state.modal?.type === "add-model") {
    return `<div class="modal-backdrop"><form class="modal" data-form="add-model"><h3>➕ 添加模型</h3>
      <label class="field"><span>Model ID</span><div class="input-wrap"><input name="id" placeholder="如: gpt-5" required></div></label>
      <label class="field"><span>供应商</span><div class="input-wrap"><input name="provider" placeholder="如: OpenAI" required></div></label>
      <label class="field"><span>名称</span><div class="input-wrap"><input name="name" placeholder="如: GPT-5" required></div></label>
      <label class="field"><span>描述</span><div class="input-wrap"><textarea name="desc"></textarea></div></label>
      <div class="form-row"><label class="field"><span>类型</span><div class="input-wrap"><select name="category"><option value="chat">💬对话</option><option value="reasoning">🧠推理</option><option value="image">🎨图像</option><option value="video">🎬视频</option><option value="code">💻编程</option></select></div></label>
      <label class="field"><span>价格($/1K)</span><div class="input-wrap"><input name="pricePer1k" type="number" step="0.0001" min="0" value="0.001" required></div></label></div>
      <label class="field" style="flex-direction:row;align-items:center;gap:8px"><input name="popular" type="checkbox" style="width:auto"> 🔥热门</label>
      <div style="display:flex;gap:8px;margin-top:12px"><button class="primary" type="submit" style="flex:1">保存</button><button class="secondary" data-action="close-modal" type="button" style="flex:1">取消</button></div>
    </form></div>`;
  }
  return "";
}

// ── Data Loading ────────────────────────────────
async function loadBase() { const d = await api("/api/me"); state.user = d.user; state.settings = d.settings; }
async function loadModels() { try { state.models = (await api("/api/models")).models; } catch { state.models = []; } }
async function loadTokens() { state.tokens = (await api("/api/tokens")).tokens; }
async function loadOrders() { state.orders = (await api("/api/orders")).orders; }
async function loadUsages() { try { state.usages = (await api("/api/usages")).usages || []; } catch { state.usages = []; } }
async function loadAdmin() {
  const [users, orders, settings] = await Promise.all([api("/api/admin/users"), api("/api/admin/orders"), api("/api/admin/settings")]);
  state.adminUsers = users.users; state.adminOrders = orders.orders; state.adminSettings = settings.settings;
}

async function refresh() {
  await loadBase(); await loadModels();
  if (!state.user) return renderLanding();
  if (state.view === "chat") return renderChat();
  if (state.view === "dashboard") { await Promise.all([loadTokens(), loadUsages()]); return renderDashboard(); }
  if (state.view === "models") return renderModels();
  if (state.view === "billing") { await loadOrders(); return renderBilling(); }
  if (state.view === "docs") return renderDocs();
  if (state.view === "admin") { if (state.user.role !== "admin") { state.view = "dashboard"; return refresh(); } await loadAdmin(); return renderAdmin(); }
  return renderDashboard();
}

// ── Chat Functions ──────────────────────────────
async function sendChatMessage(prompt) {
  if (!prompt.trim() || state.chatLoading) return;

  state.chatMessages.push({ role: "user", content: prompt.trim() });
  state.chatMessages.push({ role: "assistant", content: "", model: state.chatModel, tokens: 0 });
  state.chatLoading = true;
  renderChat();

  const controller = new AbortController();
  state.chatAbort = controller;

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        model: state.chatModel,
        messages: state.chatMessages.filter(m => m.content !== "" || m.role === "user").map(m => ({ role: m.role, content: m.content }))
      }),
      signal: controller.signal
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: "请求失败" }));
      throw new Error(err.error?.message || err.error || "请求失败");
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    const lastMsg = state.chatMessages.at(-1);

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      const lines = buffer.split("\n");
      buffer = lines.pop() || "";

      for (const line of lines) {
        const data = line.replace(/^data:\s*/, "").trim();
        if (!data || data === "[DONE]") continue;
        try {
          const j = JSON.parse(data);
          // OpenAI 格式
          if (j.choices?.[0]?.delta?.content) {
            lastMsg.content += j.choices[0].delta.content;
          }
          // Anthropic 格式
          if (j.delta?.text) lastMsg.content += j.delta.text;
          if (j.content_block?.text) lastMsg.content += j.content_block.text;
          // Gemini 格式
          if (j.candidates?.[0]?.content?.parts?.[0]?.text) {
            lastMsg.content += j.candidates[0].content.parts[0].text;
          }
          // 错误
          if (j.error) throw new Error(j.error.message || "上游错误");
        } catch (e) {
          if (e.message && !e.message.includes("JSON")) throw e;
        }
      }

      // 更新渲染（每个chunk更新）
      const msgEl = document.querySelector("#chat-messages");
      if (msgEl) {
        const bubbles = msgEl.querySelectorAll(".chat-bubble .chat-content");
        const lastBubble = bubbles[bubbles.length - 1];
        if (lastBubble) lastBubble.innerHTML = formatChatContent(lastMsg.content);
        msgEl.scrollTop = msgEl.scrollHeight;
      }
    }
  } catch (e) {
    if (e.name !== "AbortError") {
      const lastMsg = state.chatMessages.at(-1);
      if (lastMsg && !lastMsg.content) lastMsg.content = "❌ 错误: " + e.message;
    }
  } finally {
    state.chatLoading = false;
    state.chatAbort = null;
    renderChat();
    // 刷新额度
    loadBase().then(() => {
      const statEls = document.querySelectorAll(".stat strong");
      if (statEls.length) refresh();
    });
  }
}

// ── Event Handlers ──────────────────────────────
app.addEventListener("click", async (event) => {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  const action = target.dataset.action;
  event.preventDefault();

  try {
    if (action === "go-home") { state.view = "models"; state.chatMessages = []; await refresh(); }
    if (action === "go-login") { state.authMode = "login"; renderAuth(); }
    if (action === "go-register") { state.authMode = "register"; renderAuth(); }
    if (action === "switch-auth") { state.authMode = state.authMode === "login" ? "register" : "login"; renderAuth(); }
    if (action === "logout") { await api("/api/logout", { method: "POST" }); state.user = null; state.chatMessages = []; state.view = "models"; await refresh(); }
    if (action === "view") { state.view = target.dataset.view; await refresh(); }

    if (action === "new-token") {
      const name = prompt("密钥名称", "我的密钥"); if (!name) return;
      const data = await api("/api/tokens", { method: "POST", body: { name } });
      state.modal = { type: "secret", secret: data.secret }; await loadTokens(); renderDashboard();
    }
    if (action === "delete-token") { if (!confirm("确认删除？")) return; await api(`/api/tokens/${encodeURIComponent(target.dataset.id)}`, { method: "DELETE" }); await refresh(); toast("已删除"); }
    if (action === "copy-secret" || action === "copy-text") {
      const text = target.dataset.copy || document.querySelector("#secret-text")?.textContent;
      if (text) { await navigator.clipboard.writeText(text); toast("✅ 已复制到剪贴板"); }
    }
    if (action === "close-modal") { state.modal = null; await refresh(); }
    if (action === "pay-channel") { state.payChannel = target.dataset.channel; renderBilling(); }
    if (action === "filter-models") { state.modelFilter = target.dataset.provider; state.user ? renderModels() : renderLanding(); }
    if (action === "confirm-order") {
      if (!confirm("确认收款？")) return;
      await api(`/api/admin/orders/${encodeURIComponent(target.dataset.id)}/confirm`, { method: "POST" });
      await refresh(); toast("✅ 已确认");
    }
    if (action === "add-model") { state.modal = { type: "add-model" }; renderAdmin(); }
    if (action === "delete-model") { if (!confirm("删除此模型？")) return; await api(`/api/admin/models/${encodeURIComponent(target.dataset.id)}`, { method: "DELETE" }); await loadModels(); await refresh(); toast("已删除"); }
    if (action === "toggle-model") {
      await api(`/api/admin/models/${encodeURIComponent(target.dataset.id)}`, { method: "PATCH", body: { [target.dataset.field]: target.dataset.field === "popular" ? target.dataset.value === "true" : target.dataset.value } });
      await loadModels(); await refresh();
    }
    if (target.classList.contains("amount-preset")) { const inp = document.querySelector("#amount-input"); if (inp) { inp.value = target.dataset.amount; inp.dispatchEvent(new Event("input")); } }
    if (action === "chat-clear") { state.chatMessages = []; renderChat(); }
    if (action === "stop-chat") { if (state.chatAbort) state.chatAbort.abort(); }
    if (action === "copy-cherry-guide") {
      alert(`📖 Cherry Studio 导入教程：

1️⃣ 打开 Cherry Studio
   （没有的话去 cherry-ai.com 下载）

2️⃣ 点击左下角 ⚙️「设置」
   → 选择「模型服务」

3️⃣ 点击「添加提供商」
   → 类型选择「OpenAI」

4️⃣ 填入信息：
   • 名称：随便写（如「我的中转站」）
   • API 地址：刚才复制的地址
   • API Key：刚才生成的 sk-... 密钥

5️⃣ 点击「保存」
   模型列表会自动加载

6️⃣ 返回聊天界面
   选择刚添加的模型就能用了 ✅

💡 提示：刚才点了「复制Cherry配置」的话，
   可以直接粘贴JSON配置，更快！`);
    }
  } catch (error) { toast("❌ " + error.message, "error"); }
});

// ── Form Submissions ────────────────────────────
app.addEventListener("submit", async (event) => {
  const form = event.target.closest("form");
  if (!form) return;
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());

  try {
    if (form.dataset.form === "login") { await api("/api/login", { method: "POST", body: data }); state.view = "chat"; state.chatMessages = []; await refresh(); toast("✅ 登录成功"); }
    if (form.dataset.form === "register") { await api("/api/register", { method: "POST", body: data }); state.authMode = "login"; renderAuth(); const m = document.querySelector("#auth-message"); if (m) { m.textContent = "🎉 注册成功，请登录"; m.classList.add("ok"); } }
    if (form.dataset.form === "order") { await api("/api/orders", { method: "POST", body: { channel: state.payChannel, amount: Number(data.amount), note: data.note } }); await refresh(); toast("📝 订单已提交"); }
    if (form.dataset.form === "quota") { await api(`/api/admin/users/${encodeURIComponent(form.dataset.id)}`, { method: "PATCH", body: { quota: Number(data.quota) } }); await refresh(); toast("✅ 已更新"); }
    if (form.dataset.form === "settings") { await api("/api/admin/settings", { method: "PATCH", body: { ...data, lowestPriceCny: Number(data.lowestPriceCny), quotaPerCny: Number(data.quotaPerCny) } }); await refresh(); toast("✅ 已保存"); }
    if (form.dataset.form === "provider-keys") {
      const pkeys = {};
      for (const [k, v] of Object.entries(data)) { if (k.startsWith("pk_") && v && String(v).trim()) pkeys[k.replace("pk_", "")] = String(v).trim(); }
      await api("/api/admin/settings", { method: "PATCH", body: { providerKeys: pkeys } });
      toast("✅ 密钥已保存"); await refresh();
    }
    if (form.dataset.form === "model-price") { await api(`/api/admin/models/${encodeURIComponent(form.dataset.id)}`, { method: "PATCH", body: { pricePer1k: Number(data.pricePer1k) } }); await loadModels(); await refresh(); toast("✅ 已更新"); }
    if (form.dataset.form === "add-model") { await api("/api/admin/models", { method: "POST", body: { ...data, popular: data.popular === "on", pricePer1k: Number(data.pricePer1k) } }); state.modal = null; await loadModels(); await refresh(); toast("✅ 已保存"); }
    if (form.dataset.form === "chat") {
      const prompt = data.prompt?.trim();
      if (prompt) {
        document.querySelector("#chat-input").value = "";
        await sendChatMessage(prompt);
      }
    }
  } catch (error) {
    const msg = form.querySelector(".message"); if (msg) { msg.textContent = "❌ " + error.message; msg.classList.remove("ok"); } else toast("❌ " + error.message, "error");
  }
});

// ── Dynamic Updates ─────────────────────────────
app.addEventListener("input", (event) => {
  if (event.target.id === "amount-input") { const p = document.querySelector("#quota-preview"); if (p) p.textContent = (Math.max(0, Number(event.target.value) || 0) * (state.settings?.quotaPerCny || 10000)).toLocaleString(); }
});

// Chat input: Enter to send, Shift+Enter to newline
app.addEventListener("keydown", (event) => {
  if (event.target.id === "chat-input" && event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    const form = event.target.closest("form");
    if (form) form.dispatchEvent(new Event("submit"));
  }
});

// Chat stop button
app.addEventListener("click", (event) => {
  if (event.target.closest("#chat-stop-btn") && state.chatAbort) {
    state.chatAbort.abort();
  }
  if (event.target.closest("#chat-clear-btn")) {
    state.chatMessages = []; renderChat();
  }
});

// ── Init ────────────────────────────────────────
refresh().catch((error) => {
  app.innerHTML = `<main class="auth-shell"><div class="auth-card"><h2>⚠️ 启动失败</h2><p style="color:var(--muted)">${escapeHtml(error.message)}</p><p style="color:var(--muted)">请确认服务器已启动：<code>node server.js</code></p></div></main>`;
});
