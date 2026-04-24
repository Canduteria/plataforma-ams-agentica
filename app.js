// ============================================================
//  AGENTIC SAP DASHBOARD — app.js
//  Translations provided by translations.js (TRANSLATIONS object)
// ============================================================

let currentLang = 'en';

// Global Data (Loaded asynchronously)
let activityLogs = [];
let agentsData = [];
let agentCostHistory = {};
let agentHeatmapData = {};
let agentBudgets = [];
let sapOperationsData = [];
let rolesData = [];
let policiesData = [];
let operatorsData = [];
let operatorsViewMode = 'cards'; // 'cards' | 'table'
let simulationScenarios = [];
let chatResponses = {};
let hitlData = [];
let fullAuditLogs = [];

function simulateFetch() {
    return new Promise((resolve) => {
        setTimeout(() => {
            const db = window.MockDatabase;
            activityLogs = db.activityLogs;
            agentsData = db.agentsData;
            agentCostHistory = db.agentCostHistory;
            agentHeatmapData = db.agentHeatmapData;
            agentBudgets = db.agentBudgets;
            sapOperationsData = db.sapOperationsData;
            rolesData = db.rolesData;
            policiesData = db.policiesData;
            operatorsData = db.operatorsData;
            simulationScenarios = db.simulationScenarios;
            chatResponses = db.chatResponses;
            hitlData = db.hitlData;
            fullAuditLogs = db.fullAuditLogs;
            resolve();
        }, 400); // 400ms network latency
    });
}

// Chart instances
let chartAutonomy = null;
let chartTickets  = null;
let chartBurnRate = null;
let chartRoi      = null;

// ==================== INIT ====================
async function init() {
    console.log("Initializing Agentic Dashboard (Async Mode)...");

    // Fetch mock API data
    try {
        await simulateFetch();
    } catch(e) {
        console.error("Failed to fetch API mocked data", e);
    }
    
    applyTranslations();
    setupLanguageSwitcher();
    setupNotificationBell();
    setupNavigation();
    renderActivityLogs();
    renderAgents();
    setupChat();
    renderOrchestrator();
    renderHITL();
    renderAuditTrail();
    renderOperators();
    renderSimulationMode();
    renderPolicies();
    renderRoles();
    startLogSimulation();
    startEventSimulation();
    
    // UI Enhancements
    setupThemeToggle();
    setupMobileMenu();
    
    // Robust Chart Initialization
    try {
        if (typeof Chart !== 'undefined') {
            initCharts();
        } else {
            console.error("Chart.js CDN not reachable.");
        }
    } catch (e) {
        console.error("Chart initialization failed:", e);
    }
}

function applyTranslations() {
    const t = TRANSLATIONS[currentLang] || TRANSLATIONS['en'];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (t[key] !== undefined && typeof t[key] === 'string') el.innerHTML = t[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.dataset.i18nPlaceholder;
        if (t[key]) el.placeholder = t[key];
    });
    // Sync active lang button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });
}

function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const views = document.querySelectorAll('.view-container');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetView = item.getAttribute('data-view');
            if (!targetView) return;

            // Update UI
            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            // Toggle Views
            views.forEach(v => {
                if (v.id === targetView + '-view') {
                    v.classList.remove('hidden');
                } else {
                    v.classList.add('hidden');
                }
            });
            
            console.log("Switched to view:", targetView);
            // Hide sidebar on mobile after clicking
            const sidebar = document.querySelector('.sidebar');
            if(window.innerWidth <= 768 && sidebar) {
                sidebar.classList.remove('open');
            }
        });
    });
}

function setupThemeToggle() {
    const btn = document.getElementById('theme-toggle-btn');
    const icon = document.getElementById('theme-icon');
    if(!btn) return;
    
    // Check saved preference
    const savedTheme = localStorage.getItem('agentic_theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        if(icon) { icon.classList.remove('fa-sun'); icon.classList.add('fa-moon'); }
    }
    
    btn.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        const isLight = document.body.classList.contains('light-mode');
        localStorage.setItem('agentic_theme', isLight ? 'light' : 'dark');
        
        if (icon) {
            if (isLight) {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
            } else {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
            }
        }
    });
}

function setupMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const sidebar = document.querySelector('.sidebar');
    if(!btn || !sidebar) return;
    
    btn.addEventListener('click', () => {
        sidebar.classList.toggle('open');
    });
}

function renderActivityLogs() {
    const container = document.querySelector('.activity-feed');
    if (!container) return;
    container.innerHTML = activityLogs.map(log => `
        <div class="activity-item">
            <div class="activity-dot"></div>
            <div class="activity-content">
                <p>${log.text}</p>
                <span class="activity-time">${log.time}</span>
            </div>
        </div>
    `).join('');
}

function renderAgents() {
    const container = document.getElementById('agents-grid');
    if (!container) return;

    container.innerHTML = agentsData.map(agent => `
        <div class="agent-card" style="background: var(--bg-card); border: 1px solid var(--border); border-radius: 12px; padding: 20px; transition: transform 0.2s ease;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px;">
                <div style="height: 48px; width: 48px; background: rgba(0, 174, 239, 0.1); border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 20px; color: var(--ntt-cyan);">
                    <i class="fa-solid ${agent.icon}"></i>
                </div>
                <span style="font-size: 11px; font-weight: 600; padding: 4px 8px; border-radius: 4px; ${agent.status === 'Active' ? 'background: rgba(28, 200, 138, 0.1); color: #1cc88a;' : 'background: rgba(246, 194, 62, 0.1); color: #f6c23e;'}">
                    <i class="fa-solid fa-circle" style="font-size: 7px; margin-right: 5px;"></i> ${agent.status}
                </span>
            </div>
            <h3 style="font-size: 16px; margin-bottom: 8px;">${agent.name}</h3>
            <div style="display: flex; flex-wrap: wrap; gap: 4px; margin-bottom: 16px;">
                ${(agent.modules || []).map(m => `<span style="font-size: 10px; font-weight: 600; padding: 2px 7px; border-radius: 4px; background: rgba(0,174,239,0.12); color: #00aeef; letter-spacing: 0.3px;">${m}</span>`).join('')}
            </div>
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; border-top: 1px solid var(--border); padding-top: 15px;">
                <div>
                    <span style="display: block; font-size: 10px; color: var(--text-secondary); text-transform: uppercase;">Autonomy</span>
                    <span style="font-size: 14px; font-weight: 600;">${agent.autonomy}%</span>
                </div>
                <div>
                    <span style="display: block; font-size: 10px; color: var(--text-secondary); text-transform: uppercase;">Avg MTTR</span>
                    <span style="font-size: 14px; font-weight: 600;">${agent.mttr}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function setupChat() {
    const sendBtn = document.getElementById('chat-send-btn');
    const chatInput = document.getElementById('chat-input');
    const suggestions = document.querySelectorAll('.suggestion-chip');

    if (!sendBtn || !chatInput) return;

    sendBtn.addEventListener('click', () => sendChatMessage());
    chatInput.addEventListener('keydown', e => { if (e.key === 'Enter') sendChatMessage(); });

    suggestions.forEach(chip => {
        chip.addEventListener('click', () => {
            chatInput.value = chip.getAttribute('data-msg');
            sendChatMessage();
        });
    });
}

async function sendChatMessage() {
    const chatInput = document.getElementById('chat-input');
    const msg = chatInput.value.trim();
    if (!msg) return;
    chatInput.value = '';

    appendChatMsg('user', msg);
    
    // Check if user has an API Key stored
    const apiKey = localStorage.getItem('openai_api_key');

    // MOCK BEHAVIOR
    if (!apiKey) {
        const msgLower = msg.toLowerCase();
        let responseData = chatResponses.default;
        
        if (msgLower.includes('lock')) responseData = chatResponses.locked;
        if (msgLower.includes('sm50')) responseData = chatResponses.sm50;

        setTimeout(() => {
            showThinkingSteps(responseData.thinking, () => {
                appendChatMsg('bot', responseData.response);
            });
        }, 600);
        return;
    }

    // LIVE LLM BEHAVIOR
    const providerStr = localStorage.getItem('llm_provider') || 'openai|gpt-4o-mini';
    const prvName = providerStr.split('|')[0];
    const thinkingSteps = [
        { icon: "fa-network-wired", text: `Connecting to ${prvName === 'anthropic' ? 'Anthropic' : 'OpenAI'} via Secure Tunnel...` },
        { icon: "fa-brain", text: "Evaluating SAP Basis operational vectors..." }
    ];

    // Trigger API Call in background
    let aiPromise = fetchLLMResponse(msg, apiKey, providerStr);

    // Run animation, wait for both animation and API to finish, then append response
    showThinkingSteps(thinkingSteps, async () => {
        try {
            const aiResponse = await aiPromise;
            appendChatMsg('bot', aiResponse);
        } catch (err) {
            appendChatMsg('bot', `**Auth / Connection Error:** ${err.message}`);
        }
    });
}

function appendChatMsg(sender, text) {
    const container = document.getElementById('chat-messages');
    if (!container) return;

    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-msg ${sender}`;
    msgDiv.style.cssText = `display: flex; gap: 12px; align-self: ${sender === 'bot' ? 'flex-start' : 'flex-end'}; max-width: 80%; flex-direction: ${sender === 'bot' ? 'row' : 'row-reverse'};`;

    const avatar = `<div style="height: 32px; min-width: 32px; background: ${sender === 'bot' ? 'var(--ntt-cyan)' : '#4a5568'}; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 14px;"><i class="fa-solid ${sender === 'bot' ? 'fa-robot' : 'fa-user'}"></i></div>`;
    
    let formattedText = text;
    if (typeof marked !== 'undefined' && typeof DOMPurify !== 'undefined') {
        formattedText = DOMPurify.sanitize(marked.parse(text));
    } else {
        formattedText = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    }

    const bubble = `<div class="markdown-body" style="background: ${sender === 'bot' ? 'rgba(0, 174, 239, 0.1)' : 'rgba(255,255,255,0.05)'}; border: 1px solid ${sender === 'bot' ? 'rgba(0, 174, 239, 0.2)' : 'rgba(255,255,255,0.1)'}; border-radius: ${sender === 'bot' ? '0 16px 16px 16px' : '16px 0 16px 16px'}; padding: 12px 16px; font-size: 14px; width: 100%; overflow-x: auto;">${formattedText}</div>`;

    msgDiv.innerHTML = avatar + bubble;
    container.appendChild(msgDiv);
    container.scrollTop = container.scrollHeight;
}

function showThinkingSteps(steps, callback) {
    const container = document.getElementById('chat-messages');
    const thinkingDiv = document.createElement('div');
    thinkingDiv.style.cssText = 'display: flex; flex-direction: column; gap: 8px; align-self: flex-start; margin-left: 44px; margin-bottom: 10px; background: rgba(0,0,0,0.2); padding: 15px; border-radius: 12px; border: 1px dashed var(--border); min-width: 250px;';
    
    thinkingDiv.innerHTML = `<p style="font-size: 11px; font-weight: 600; color: var(--ntt-cyan); margin-bottom: 5px;"><i class="fa-solid fa-brain"></i> Agentic Reasoning...</p>`;
    
    const stepContainer = document.createElement('div');
    thinkingDiv.appendChild(stepContainer);
    
    const skeletonDiv = document.createElement('div');
    skeletonDiv.className = 'skeleton-loader';
    skeletonDiv.innerHTML = '<div class="skeleton-line"></div><div class="skeleton-line"></div><div class="skeleton-line"></div>';
    thinkingDiv.appendChild(skeletonDiv);

    container.appendChild(thinkingDiv);
    container.scrollTop = container.scrollHeight;

    steps.forEach((step, i) => {
        setTimeout(() => {
            const stepEl = document.createElement('p');
            stepEl.style.cssText = 'font-size: 12px; margin-bottom: 4px;';
            stepEl.innerHTML = `<i class="fa-solid ${step.icon}" style="width: 16px;"></i> ${step.text}`;
            stepContainer.appendChild(stepEl);
            container.scrollTop = container.scrollHeight;

            if (i === steps.length - 1) {
                setTimeout(() => {
                    thinkingDiv.style.display = 'none';
                    callback();
                }, 1200);
            }
        }, i * 1000);
    });
}

function renderOrchestrator() {
    const container = document.getElementById('orchestrator-grid');
    if (!container) return;

    container.innerHTML = agentsData.map(agent => `
        <div class="orchestrator-card" style="background: var(--bg-card); border: 1px solid var(--border); border-radius: 12px; padding: 25px;">
            <div style="display: flex; align-items: center; gap: 15px; margin-bottom: 20px;">
                <div style="height: 40px; width: 40px; background: rgba(255,255,255,0.05); border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 18px;">
                    <i class="fa-solid ${agent.icon}"></i>
                </div>
                <div>
                    <h3 style="font-size: 16px; margin: 0;">${agent.name}</h3>
                    <span style="font-size: 11px; color: ${agent.status === 'Active' ? '#1cc88a' : '#f6c23e'}; font-weight: 600;">
                        ● ${agent.status}
                    </span>
                </div>
            </div>
            
            <div style="display: flex; gap: 10px;">
                <button class="action-btn" onclick="alert('Starting ${agent.name}...')" style="flex: 1; padding: 10px; border-radius: 6px; border: 1px solid var(--border); background: rgba(28, 200, 138, 0.1); color: #1cc88a; font-size: 12px; font-weight: 600; cursor: pointer;">
                    <i class="fa-solid fa-play"></i> Start
                </button>
                <button class="action-btn" onclick="alert('Stopping ${agent.name}...')" style="flex: 1; padding: 10px; border-radius: 6px; border: 1px solid var(--border); background: rgba(231, 74, 59, 0.1); color: #e74a3b; font-size: 12px; font-weight: 600; cursor: pointer;">
                    <i class="fa-solid fa-stop"></i> Stop
                </button>
                <button class="action-btn" style="width: 40px; padding: 10px; border-radius: 6px; border: 1px solid var(--border); background: rgba(255,255,255,0.05); color: white; cursor: pointer;">
                    <i class="fa-solid fa-rotate"></i>
                </button>
            </div>
        </div>
    `).join('');
}

function renderHITL() {
    const container = document.getElementById('hitl-list');
    if (!container) return;

    container.innerHTML = hitlData.map(item => `
        <tr id="hitl-row-${item.id}" style="border-bottom: 1px solid var(--border); transition: background 0.2s;">
            <td style="padding: 15px; display: flex; align-items: center; gap: 10px;">
                <i class="fa-solid ${item.icon}" style="color: var(--ntt-cyan);"></i>
                <span>${item.agent}</span>
            </td>
            <td style="padding: 15px;">${item.action}</td>
            <td style="padding: 15px;">
                <span style="color: ${item.risk === 'Critical' ? '#e74a3b' : item.risk === 'High' ? '#f6c23e' : '#1cc88a'}; font-weight: 600;">
                    ${item.risk}
                </span>
            </td>
            <td style="padding: 15px;">
                <div style="display: flex; gap: 8px;">
                    <button onclick="showHitlContext(${item.id})" style="background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.2); color: white; padding: 5px 10px; border-radius: 4px; cursor: pointer; font-size: 12px;"><i class="fa-solid fa-brain"></i> Context</button>
                    <button onclick="alert('Action approved: ${item.action}'); this.closest('tr').style.opacity='0.3'; this.closest('tr').style.pointerEvents='none';" style="background: rgba(28, 200, 138, 0.1); border: 1px solid rgba(28, 200, 138, 0.2); color: #1cc88a; padding: 5px 10px; border-radius: 4px; cursor: pointer; font-size: 12px;">Approve</button>
                    <button onclick="alert('Action rejected: ${item.action}'); this.closest('tr').style.opacity='0.3'; this.closest('tr').style.pointerEvents='none';" style="background: rgba(231, 74, 59, 0.1); border: 1px solid rgba(231, 74, 59, 0.2); color: #e74a3b; padding: 5px 10px; border-radius: 4px; cursor: pointer; font-size: 12px;">Reject</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function renderAuditTrail() {
    const container = document.getElementById('audit-full-list');
    if (!container) return;

    container.innerHTML = fullAuditLogs.map(log => `
        <tr style="border-bottom: 1px solid var(--border);">
            <td style="padding: 15px; color: var(--text-secondary); font-family: monospace; font-size: 12px;">${log.time}</td>
            <td style="padding: 15px; font-weight: 500;">${log.agent}</td>
            <td style="padding: 15px;">${log.action}</td>
            <td style="padding: 15px;">
                <span style="font-size: 11px; padding: 3px 8px; border-radius: 4px; ${log.result === 'Success' ? 'background: rgba(28, 200, 138, 0.1); color: #1cc88a;' : 'background: rgba(246, 194, 62, 0.1); color: #f6c23e;'}">
                    ${log.result}
                </span>
            </td>
        </tr>
    `).join('');
}

function renderRoles() {
    const container = document.getElementById('roles-list');
    if (!container) return;

    container.innerHTML = rolesData.map(role => `
        <tr style="border-bottom: 1px solid var(--border);">
            <td style="padding: 15px;">${role.user}</td>
            <td style="padding: 15px;"><code style="background: rgba(0,0,0,0.3); padding: 2px 6px; border-radius: 4px;">${role.role}</code></td>
            <td style="padding: 15px;"><span style="color: #1cc88a;">● ${role.status}</span></td>
            <td style="padding: 15px; color: var(--text-secondary); font-size: 12px;">${role.login}</td>
        </tr>
    `).join('');
}

function renderOperators() {
    updateOperatorKPIs();
    const container = document.getElementById('operators-grid');
    if (!container) return;
    if (operatorsViewMode === 'table') {
        renderOperatorsTable(container);
    } else {
        renderOperatorsCards(container);
    }
}

function updateOperatorKPIs() {
    const active = operatorsData.filter(o => o.active);
    const online = active.filter(o => o.status === 'Online').length;
    const totalPending = active.reduce((s, o) => s + o.hitlPending, 0);
    const avgLoad = active.length ? (totalPending / active.length).toFixed(1) : 0;
    const avgResp = active.length
        ? (active.reduce((s, o) => s + o.avgResponseMin, 0) / active.length).toFixed(1)
        : 0;
    const el = id => document.getElementById(id);
    if (el('ops-kpi-online'))   el('ops-kpi-online').textContent   = `${online} / ${active.length}`;
    if (el('ops-kpi-load'))     el('ops-kpi-load').textContent     = `${avgLoad} items`;
    if (el('ops-kpi-response')) el('ops-kpi-response').textContent = `${avgResp} min`;
}

function renderOperatorsCards(container) {
    const statusColor = { Online: '#10b981', Busy: '#f59e0b', Offline: '#6b7280' };
    container.innerHTML = `<div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(300px,1fr)); gap:20px;">` +
        operatorsData.filter(o => o.active).map(op => {
            const sColor = statusColor[op.status] || '#6b7280';
            const agentChips = op.agents.map(a =>
                `<span class="ops-agent-chip">${a}</span>`
            ).join('');
            const hitlRate = op.hitlApproved + op.hitlRejected > 0
                ? Math.round((op.hitlApproved / (op.hitlApproved + op.hitlRejected)) * 100)
                : 0;
            return `
            <div class="ops-card">
                <div class="ops-card-header">
                    <div style="display:flex; align-items:center; gap:12px;">
                        <div class="ops-avatar" style="background:${op.color};">${op.avatar}</div>
                        <div>
                            <h4 style="margin:0; font-size:15px;">${op.name}</h4>
                            <p style="margin:0; font-size:11px; color:var(--text-muted);">${op.username} · ${op.email}</p>
                        </div>
                    </div>
                    <span class="ops-status-badge" style="background:${sColor}22; color:${sColor};">
                        <i class="fa-solid fa-circle" style="font-size:6px;"></i> ${op.status}
                    </span>
                </div>

                <div class="ops-card-meta">
                    <span class="ops-meta-pill">${op.role}</span>
                    <span class="ops-meta-pill">${op.specialty}</span>
                    <span class="ops-meta-pill ${op.hitlEnabled ? 'ops-hitl-on' : 'ops-hitl-off'}">
                        <i class="fa-solid fa-user-check" style="font-size:9px;"></i>
                        HITL ${op.hitlEnabled ? 'Enabled' : 'Disabled'}
                    </span>
                </div>

                <div class="ops-card-stats">
                    <div class="ops-stat">
                        <span class="ops-stat-label">HITL Approved</span>
                        <span class="ops-stat-val" style="color:#10b981;">${op.hitlApproved}</span>
                    </div>
                    <div class="ops-stat">
                        <span class="ops-stat-label">Rejected</span>
                        <span class="ops-stat-val" style="color:#ef4444;">${op.hitlRejected}</span>
                    </div>
                    <div class="ops-stat">
                        <span class="ops-stat-label">Pending</span>
                        <span class="ops-stat-val" style="color:#f59e0b;">${op.hitlPending}</span>
                    </div>
                    <div class="ops-stat">
                        <span class="ops-stat-label">Avg Response</span>
                        <span class="ops-stat-val">${op.avgResponseMin} min</span>
                    </div>
                </div>

                <div style="margin:10px 0 6px;">
                    <div style="display:flex; justify-content:space-between; font-size:11px; color:var(--text-muted); margin-bottom:4px;">
                        <span>Approval rate</span><span style="color:#10b981; font-weight:600;">${hitlRate}%</span>
                    </div>
                    <div style="background:rgba(255,255,255,0.07); border-radius:4px; height:5px; overflow:hidden;">
                        <div style="width:${hitlRate}%; height:100%; background:#10b981; border-radius:4px;"></div>
                    </div>
                </div>

                <div style="margin:10px 0 4px;">
                    <p style="font-size:11px; color:var(--text-muted); margin:0 0 6px;">Supervised agents</p>
                    <div style="display:flex; flex-wrap:wrap; gap:5px;">${agentChips}</div>
                </div>

                <div style="display:flex; justify-content:space-between; align-items:center; margin-top:14px; padding-top:12px; border-top:1px solid rgba(255,255,255,0.06); font-size:11px; color:var(--text-muted);">
                    <span><i class="fa-solid fa-clock" style="margin-right:4px;"></i>${op.coverage} shift · Last: ${op.lastAccess.split(' ')[1]}</span>
                    <div style="display:flex; gap:6px;">
                        <button class="ops-icon-btn" title="Edit" onclick="openOperatorModal(${op.id})">
                            <i class="fa-solid fa-pen-to-square"></i>
                        </button>
                        <button class="ops-icon-btn ops-icon-btn-danger" title="Deactivate" onclick="confirmDeactivate(${op.id})">
                            <i class="fa-solid fa-user-slash"></i>
                        </button>
                    </div>
                </div>
            </div>`;
        }).join('') + `</div>`;
}

function renderOperatorsTable(container) {
    const statusColor = { Online: '#10b981', Busy: '#f59e0b', Offline: '#6b7280' };
    const rows = operatorsData.filter(o => o.active).map(op => {
        const sColor = statusColor[op.status] || '#6b7280';
        const agentChips = op.agents.map(a => `<span class="ops-agent-chip">${a}</span>`).join('');
        return `
        <tr style="border-bottom:1px solid rgba(255,255,255,0.05);"
            onmouseover="this.style.background='rgba(255,255,255,0.03)'"
            onmouseout="this.style.background='transparent'">
            <td style="padding:12px 14px;">
                <div style="display:flex; align-items:center; gap:10px;">
                    <div class="ops-avatar ops-avatar-sm" style="background:${op.color};">${op.avatar}</div>
                    <div>
                        <p style="margin:0; font-size:13px; font-weight:600;">${op.name}</p>
                        <p style="margin:0; font-size:11px; color:var(--text-muted);">${op.username}</p>
                    </div>
                </div>
            </td>
            <td style="padding:12px 14px; font-size:12px;">${op.role}</td>
            <td style="padding:12px 14px;">
                <span style="font-size:11px; color:${sColor}; font-weight:600;">
                    <i class="fa-solid fa-circle" style="font-size:6px;"></i> ${op.status}
                </span>
            </td>
            <td style="padding:12px 14px; font-size:12px; text-align:center;">${op.hitlPending}</td>
            <td style="padding:12px 14px; font-size:12px; text-align:center;">${op.hitlApproved} / ${op.hitlRejected}</td>
            <td style="padding:12px 14px; font-size:12px; text-align:center;">${op.avgResponseMin} min</td>
            <td style="padding:12px 14px;">
                <div style="display:flex; flex-wrap:wrap; gap:4px;">${agentChips}</div>
            </td>
            <td style="padding:12px 14px;">
                <div style="display:flex; gap:6px; justify-content:flex-end;">
                    <button class="ops-icon-btn" title="Edit" onclick="openOperatorModal(${op.id})">
                        <i class="fa-solid fa-pen-to-square"></i>
                    </button>
                    <button class="ops-icon-btn ops-icon-btn-danger" title="Deactivate" onclick="confirmDeactivate(${op.id})">
                        <i class="fa-solid fa-user-slash"></i>
                    </button>
                </div>
            </td>
        </tr>`;
    }).join('');

    container.innerHTML = `
    <div style="background:var(--bg-card); border:1px solid var(--border); border-radius:12px; overflow:hidden;">
        <table style="width:100%; border-collapse:collapse; font-size:13px;">
            <thead>
                <tr style="background:rgba(255,255,255,0.04); color:var(--text-muted); font-size:11px; text-transform:uppercase; letter-spacing:0.05em;">
                    <th style="padding:12px 14px; text-align:left;">Operator</th>
                    <th style="padding:12px 14px; text-align:left;">Role</th>
                    <th style="padding:12px 14px; text-align:left;">Status</th>
                    <th style="padding:12px 14px; text-align:center;">Pending</th>
                    <th style="padding:12px 14px; text-align:center;">Approved / Rejected</th>
                    <th style="padding:12px 14px; text-align:center;">Avg Response</th>
                    <th style="padding:12px 14px; text-align:left;">Agents</th>
                    <th style="padding:12px 14px; text-align:right;">Actions</th>
                </tr>
            </thead>
            <tbody>${rows}</tbody>
        </table>
    </div>`;
}

function setOperatorsView(mode) {
    operatorsViewMode = mode;
    document.getElementById('ops-view-cards').classList.toggle('active', mode === 'cards');
    document.getElementById('ops-view-table').classList.toggle('active', mode === 'table');
    renderOperators();
}

// ==================== OPERATOR MODAL ====================

function openOperatorModal(id) {
    const modal = document.getElementById('operator-modal');
    const title = document.getElementById('ops-modal-title');

    // Build agent checkboxes
    const checkboxContainer = document.getElementById('ops-agent-checkboxes');
    checkboxContainer.innerHTML = agentsData.map(a => `
        <label class="ops-agent-check-label">
            <input type="checkbox" value="${a.name}" class="ops-agent-check" style="accent-color:var(--ntt-cyan);">
            <span class="ops-agent-chip">${a.name}</span>
        </label>`).join('');

    if (id === null) {
        title.textContent = 'New Operator';
        document.getElementById('ops-field-id').value = '';
        document.getElementById('ops-field-name').value = '';
        document.getElementById('ops-field-username').value = '';
        document.getElementById('ops-field-email').value = '';
        document.getElementById('ops-field-role').value = 'L3 SAP Basis';
        document.getElementById('ops-field-specialty').value = 'Basis';
        document.getElementById('ops-field-coverage').value = 'Morning';
        document.getElementById('ops-field-hitl').checked = true;
    } else {
        const op = operatorsData.find(o => o.id === id);
        if (!op) return;
        title.textContent = `Edit — ${op.name}`;
        document.getElementById('ops-field-id').value = op.id;
        document.getElementById('ops-field-name').value = op.name;
        document.getElementById('ops-field-username').value = op.username;
        document.getElementById('ops-field-email').value = op.email;
        document.getElementById('ops-field-role').value = op.role;
        document.getElementById('ops-field-specialty').value = op.specialty;
        document.getElementById('ops-field-coverage').value = op.coverage;
        document.getElementById('ops-field-hitl').checked = op.hitlEnabled;
        // Pre-check assigned agents
        document.querySelectorAll('.ops-agent-check').forEach(cb => {
            cb.checked = op.agents.includes(cb.value);
        });
    }
    modal.classList.remove('hidden');
}

function closeOperatorModal() {
    document.getElementById('operator-modal').classList.add('hidden');
}

function saveOperator() {
    const id       = document.getElementById('ops-field-id').value;
    const name     = document.getElementById('ops-field-name').value.trim();
    const username = document.getElementById('ops-field-username').value.trim();
    if (!name || !username) { alert('Name and SAP Username are required.'); return; }

    const agents = [...document.querySelectorAll('.ops-agent-check:checked')].map(cb => cb.value);
    const data = {
        name,
        username,
        email:       document.getElementById('ops-field-email').value.trim(),
        role:        document.getElementById('ops-field-role').value,
        specialty:   document.getElementById('ops-field-specialty').value,
        coverage:    document.getElementById('ops-field-coverage').value,
        hitlEnabled: document.getElementById('ops-field-hitl').checked,
        agents,
        active: true
    };

    if (id) {
        const idx = operatorsData.findIndex(o => o.id === parseInt(id));
        if (idx > -1) operatorsData[idx] = { ...operatorsData[idx], ...data };
    } else {
        const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
        const colors = ['#00aeef','#10b981','#8b5cf6','#f59e0b','#ef4444','#06b6d4'];
        operatorsData.push({
            id: Date.now(), avatar: initials,
            color: colors[operatorsData.length % colors.length],
            status: 'Offline', level: 'L2',
            hitlApproved: 0, hitlRejected: 0, hitlPending: 0,
            avgResponseMin: 0, lastAccess: '—', activeTickets: 0, lang: 'en',
            ...data
        });
    }
    closeOperatorModal();
    renderOperators();
}

// ==================== DEACTIVATE ====================

function confirmDeactivate(id) {
    const op = operatorsData.find(o => o.id === id);
    if (!op) return;
    const msg = op.hitlPending > 0
        ? `<strong>${op.name}</strong> has <span style="color:#f59e0b;">${op.hitlPending} pending HITL item(s)</span>. They will be unassigned.<br><br>Confirm deactivation?`
        : `Deactivate <strong>${op.name}</strong>? This will remove them from the active swarm supervision. The audit trail will be preserved.`;
    document.getElementById('deactivate-msg').innerHTML = msg;
    document.getElementById('deactivate-confirm-btn').onclick = () => deactivateOperator(id);
    document.getElementById('deactivate-modal').classList.remove('hidden');
}

function deactivateOperator(id) {
    const idx = operatorsData.findIndex(o => o.id === id);
    if (idx > -1) operatorsData[idx].active = false;
    closeDeactivateModal();
    renderOperators();
}

function closeDeactivateModal() {
    document.getElementById('deactivate-modal').classList.add('hidden');
}

function renderSimulationMode() {
    const container = document.getElementById('simulation-grid');
    if (!container) return;
    container.innerHTML = simulationScenarios.map(sim => `
        <div style="background: var(--bg-card); border: 1px solid var(--border); border-radius: 12px; padding: 20px; cursor: pointer; transition: all 0.2s;" onclick="alert('Simulation started: ${sim.title}')">
            <div style="display: flex; justify-content: space-between; margin-bottom: 15px;">
                <span style="font-size: 10px; padding: 3px 8px; border-radius: 4px; background: rgba(255,255,255,0.05); color: ${sim.type === 'CRITICAL' ? '#e74a3b' : '#f6c23e'}; font-weight: 700;">${sim.type}</span>
                <i class="fa-solid fa-play" style="color: var(--ntt-cyan);"></i>
            </div>
            <h4 style="font-size: 15px; margin: 0 0 5px 0;">${sim.title}</h4>
            <p style="font-size: 12px; color: var(--text-secondary); margin: 0;">Primary Agent: ${sim.agent}</p>
        </div>
    `).join('');
}

function renderPolicies() {
    const container = document.getElementById('policy-list');
    if (!container) return;

    container.innerHTML = policiesData.map(pol => `
        <div style="display: flex; flex-direction: column; gap: 10px;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <span style="display: block; font-weight: 600; font-size: 14px;">${pol.name}</span>
                    <span style="display: block; font-size: 11px; color: var(--text-secondary);">${pol.desc}</span>
                </div>
                <span style="color: var(--ntt-cyan); font-weight: 700;">${pol.value}%</span>
            </div>
            <input type="range" class="policy-slider" value="${pol.value}" style="width: 100%; accent-color: var(--ntt-cyan); cursor: pointer;">
        </div>
    `).join('');
}

function startLogSimulation() {
    const container = document.getElementById('logs-viewer-content');
    if (!container) return;
    const lines = [
        "[INFO] Initializing BasisMaster session...",
        "[DEBUG] Scanning HANA work processes (v2.0.44)...",
        "[WARN] Memory threshold exceeded in AppServer_01",
        "[INFO] Triggering automatic garbage collection...",
        "[INFO] ReleasePilot: Preparing TR DEVK900124 for QAS import",
        "[DEBUG] Dependency check passed for 14 objects."
    ];
    let i = 0;
    setInterval(() => {
        const p = document.createElement('p');
        p.style.margin = '0 0 4px 0';
        p.innerHTML = `<span style="color: #666;">[${new Date().toLocaleTimeString()}]</span> ${lines[i % lines.length]}`;
        container.appendChild(p);
        if (container.parentElement.scrollTop > container.parentElement.scrollHeight - 600) {
            container.parentElement.scrollTop = container.parentElement.scrollHeight;
        }
        i++;
    }, 2000);
}

function startEventSimulation() {
    const container = document.getElementById('event-stream-container');
    if (!container) return;
    const events = [
        "AGENT_ACTION: IncidentBot resolved ticket INC-9921",
        "SYSTEM_AUTH: User fsainzji logged in successfully",
        "HITL_TRIGGER: Transport DEVK900122 requires approval",
        "SWARM_SYNC: Knowledge base updated with 3 new notes",
        "SECURITY_ALERT: Multiple failed logins in SU01 (Client 100)"
    ];
    let i = 0;
    setInterval(() => {
        const p = document.createElement('p');
        p.style.margin = '0 0 5px 0';
        p.style.borderLeft = '2px solid var(--ntt-cyan)';
        p.style.paddingLeft = '10px';
        p.innerHTML = `<span style="color: var(--ntt-cyan); font-weight: 700;">>></span> ${events[i % events.length]}`;
        container.appendChild(p);
        container.scrollTop = container.scrollHeight;
        i++;
    }, 3000);
}

function initCharts() {
    // DASHBOARD CHARTS
    const ctxAutonomy = document.getElementById('chart-autonomy');
    if (ctxAutonomy) {
        chartAutonomy = new Chart(ctxAutonomy, {
            type: 'line',
            data: {
                labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7'],
                datasets: [{
                    label: 'Autonomous %',
                    data: [65, 68, 72, 75, 80, 82, 84],
                    borderColor: '#00aeef',
                    tension: 0.4,
                    fill: true,
                    backgroundColor: 'rgba(0, 174, 239, 0.1)'
                }]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });
    }

    const ctxTickets = document.getElementById('chart-tickets');
    if (ctxTickets) {
        chartTickets = new Chart(ctxTickets, {
            type: 'bar',
            data: {
                labels: agentsData.map(a => a.name),
                datasets: [{
                    label: 'Tickets',
                    data: agentsData.map(a => a.tickets),
                    backgroundColor: [
                        '#00aeef', '#0056a8', '#10b981', '#f59e0b',
                        '#8b5cf6', '#ef4444', '#06b6d4', '#84cc16',
                        '#ec4899', '#f97316', '#14b8a6', '#a855f7'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    x: { ticks: { color: '#94a3b8', font: { size: 9 }, maxRotation: 45 } },
                    y: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(148,163,184,0.1)' } }
                }
            }
        });
    }

    // COSTS — Agent consumption table
    renderFinopsAgentTable();

    // COSTS — SAP operations table
    renderFinopsOpsTable();

    // COSTS — Heatmap & Budget Governance
    renderFinopsHeatmap();
    renderBudgetGovernance();

    // COSTS CHARTS
    const ctxBurn = document.getElementById('chart-burn-rate');
    if (ctxBurn) {
        chartBurnRate = new Chart(ctxBurn, {
            type: 'line',
            data: {
                labels: Array.from({length: 30}, (_, i) => i + 1),
                datasets: [{
                    label: 'Actual Spend',
                    data: [400, 850, 1200, 1650, 2100, 2500, 3100, 3600, 4200, 4700],
                    borderColor: '#00aeef',
                    tension: 0.2
                }]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });
    }

    const ctxDonut = document.getElementById('chart-tokens-donut');
    if (ctxDonut) {
        new Chart(ctxDonut, {
            type: 'doughnut',
            data: {
                labels: agentsData.map(a => a.name),
                datasets: [{
                    data: agentsData.map(a => a.cost),
                    backgroundColor: [
                        '#00aeef', '#0056a8', '#10b981', '#f59e0b',
                        '#8b5cf6', '#ef4444', '#06b6d4', '#84cc16',
                        '#ec4899', '#f97316', '#14b8a6', '#a855f7'
                    ],
                    borderWidth: 2,
                    borderColor: 'var(--bg-card)'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '65%',
                plugins: {
                    legend: {
                        position: 'right',
                        labels: { color: '#94a3b8', font: { size: 11 }, boxWidth: 12, padding: 10 }
                    },
                    tooltip: {
                        callbacks: {
                            label: ctx => ` € ${ctx.parsed.toLocaleString()}  (${((ctx.parsed / 12542) * 100).toFixed(1)}%)`
                        }
                    }
                }
            }
        });
    }

    const ctxRoi = document.getElementById('chart-roi');
    if (ctxRoi) {
        chartRoi = new Chart(ctxRoi, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr'],
                datasets: [
                    { label: 'Human Cost', data: [5000, 5200, 5100, 5300], borderColor: '#94a3b8' },
                    { label: 'Agent Cost', data: [400, 600, 750, 900], borderColor: '#00aeef' }
                ]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });
    }

    const ctxCostTrend = document.getElementById('chart-cost-trend');
    if (ctxCostTrend) {
        new Chart(ctxCostTrend, {
            type: 'line',
            data: {
                labels: agentCostHistory.labels,
                datasets: agentCostHistory.series.map(s => ({
                    label: s.name,
                    data: s.data,
                    borderColor: s.color,
                    backgroundColor: s.color + '18',
                    borderWidth: 2,
                    pointRadius: 3,
                    tension: 0.35,
                    fill: false
                }))
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        ticks: {
                            color: '#94a3b8',
                            callback: v => '€' + v.toFixed(3)
                        },
                        grid: { color: 'rgba(255,255,255,0.05)' }
                    },
                    x: {
                        ticks: { color: '#94a3b8' },
                        grid: { color: 'rgba(255,255,255,0.05)' }
                    }
                },
                plugins: {
                    legend: {
                        labels: { color: '#94a3b8', font: { size: 11 }, boxWidth: 12, padding: 8 }
                    },
                    tooltip: {
                        callbacks: {
                            label: ctx => ` ${ctx.dataset.label}: €${ctx.parsed.y.toFixed(3)}/ticket`
                        }
                    }
                }
            }
        });
    }
}

// ==================== FINOPS TABLES ====================

function renderFinopsAgentTable() {
    const tbody = document.getElementById('finops-agent-tbody');
    if (!tbody) return;

    const totalCost = agentsData.reduce((s, a) => s + a.cost, 0);

    tbody.innerHTML = agentsData.map(a => {
        const pct = ((a.cost / totalCost) * 100).toFixed(1);
        const trendLabel = a.trendPct === 0
            ? '<span style="color:#94a3b8;">→ 0%</span>'
            : a.trendPct > 0
                ? `<span style="color:#ef4444;">↑ +${a.trendPct}%</span>`
                : `<span style="color:#10b981;">↓ ${a.trendPct}%</span>`;

        const tokensInFmt  = (a.tokensIn  / 1e6).toFixed(1) + 'M';
        const tokensOutFmt = (a.tokensOut / 1e6).toFixed(1) + 'M';

        return `
        <tr style="border-bottom:1px solid rgba(255,255,255,0.05); transition: background 0.15s;"
            onmouseover="this.style.background='rgba(255,255,255,0.04)'"
            onmouseout="this.style.background='transparent'">
            <td style="padding:10px 12px; display:flex; align-items:center; gap:8px;">
                <i class="fa-solid ${a.icon}" style="color:var(--ntt-cyan); width:16px;"></i>
                <span>${a.name}</span>
            </td>
            <td style="padding:10px 12px; text-align:right; color:var(--text-muted);">${tokensInFmt}</td>
            <td style="padding:10px 12px; text-align:right; color:var(--text-muted);">${tokensOutFmt}</td>
            <td style="padding:10px 12px; text-align:right; font-weight:600;">€ ${a.cost.toLocaleString()}</td>
            <td style="padding:10px 12px; text-align:right;">
                <div style="display:flex; align-items:center; justify-content:flex-end; gap:6px;">
                    <div style="width:50px; background:rgba(255,255,255,0.08); border-radius:3px; height:5px; overflow:hidden;">
                        <div style="width:${pct}%; height:100%; background:var(--ntt-cyan); border-radius:3px;"></div>
                    </div>
                    <span style="color:var(--text-muted); font-size:12px;">${pct}%</span>
                </div>
            </td>
            <td style="padding:10px 12px; text-align:right;">€ ${a.costPerTicket.toFixed(3)}</td>
            <td style="padding:10px 12px; text-align:center; font-size:13px;">${trendLabel}</td>
        </tr>`;
    }).join('');
}

function renderFinopsOpsTable() {
    const tbody = document.getElementById('finops-ops-tbody');
    if (!tbody) return;

    const maxTokens = Math.max(...sapOperationsData.map(o => o.tokensAvg));

    tbody.innerHTML = sapOperationsData.map(o => {
        const barWidth = Math.round((o.tokensAvg / maxTokens) * 100);
        const tokensLabel = o.tokensAvg >= 1000
            ? (o.tokensAvg / 1000).toFixed(1) + 'k'
            : o.tokensAvg;

        return `
        <tr style="border-bottom:1px solid rgba(255,255,255,0.05); transition: background 0.15s;"
            onmouseover="this.style.background='rgba(255,255,255,0.04)'"
            onmouseout="this.style.background='transparent'">
            <td style="padding:10px 12px;">${o.operation}</td>
            <td style="padding:10px 12px; color:var(--ntt-cyan); font-size:12px;">${o.agent}</td>
            <td style="padding:10px 12px; text-align:right;">
                <div style="display:flex; align-items:center; justify-content:flex-end; gap:6px;">
                    <div style="width:60px; background:rgba(255,255,255,0.08); border-radius:3px; height:5px; overflow:hidden;">
                        <div style="width:${barWidth}%; height:100%; background:#8b5cf6; border-radius:3px;"></div>
                    </div>
                    <span style="color:var(--text-muted); font-size:12px;">${tokensLabel}</span>
                </div>
            </td>
            <td style="padding:10px 12px; text-align:right; color:var(--text-muted);">€ ${o.costAvg.toFixed(3)}</td>
            <td style="padding:10px 12px; text-align:right;">${o.volumeMonth.toLocaleString()}</td>
            <td style="padding:10px 12px; text-align:right; font-weight:600;">€ ${o.totalCost.toFixed(2)}</td>
        </tr>`;
    }).join('');
}

// ==================== LANGUAGE SWITCHER ====================

function setupLanguageSwitcher() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            currentLang = btn.dataset.lang;
            applyTranslations();
            // Re-render notification panel title/footer with new language
            const t = TRANSLATIONS[currentLang] || TRANSLATIONS['en'];
            const panelTitle = document.getElementById('notif-panel-title');
            const clearBtn   = document.getElementById('notif-clear-btn');
            if (panelTitle) panelTitle.textContent = t.notif_title || 'Alerts';
            if (clearBtn)   clearBtn.textContent   = t.notif_clear || 'Clear all';
        });
    });
}

// ==================== NOTIFICATION BELL ====================

let notifications = [];
let notifPanelOpen = false;

function setupNotificationBell() {
    const bell     = document.getElementById('notif-bell');
    const panel    = document.getElementById('notif-panel');
    const clearBtn = document.getElementById('notif-clear-btn');
    if (!bell || !panel) return;

    // Seed initial notifications from translations
    seedNotifications();

    bell.addEventListener('click', (e) => {
        e.stopPropagation();
        notifPanelOpen = !notifPanelOpen;
        panel.classList.toggle('hidden', !notifPanelOpen);
        if (notifPanelOpen) {
            renderNotifPanel();
            // Mark all as read
            notifications.forEach(n => n.unread = false);
            updateBellBadge();
        }
    });

    document.addEventListener('click', (e) => {
        if (notifPanelOpen && !panel.contains(e.target) && e.target !== bell) {
            notifPanelOpen = false;
            panel.classList.add('hidden');
        }
    });

    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            notifications = [];
            renderNotifPanel();
            updateBellBadge();
        });
    }

    // Auto-add a notification every ~18s for demo effect
    setInterval(() => {
        const t = TRANSLATIONS[currentLang] || TRANSLATIONS['en'];
        const pool = t.autoNotifs || [];
        if (pool.length === 0) return;
        const item = pool[Math.floor(Math.random() * pool.length)];
        addNotification(item.type, item.icon, item.title, item.body);
    }, 18000);
}

function seedNotifications() {
    const t = TRANSLATIONS[currentLang] || TRANSLATIONS['en'];
    const pool = t.autoNotifs || [];
    const seeds = pool.slice(0, 3);
    seeds.forEach(n => notifications.push({ ...n, unread: true, time: 'just now' }));
    updateBellBadge();
}

function addNotification(type, icon, title, body) {
    notifications.unshift({ type, icon, title, body, unread: true, time: 'just now' });
    if (notifications.length > 20) notifications.pop();
    updateBellBadge();
    if (notifPanelOpen) renderNotifPanel();
}

function updateBellBadge() {
    const badge = document.getElementById('notif-badge');
    const count = notifications.filter(n => n.unread).length;
    if (!badge) return;
    badge.textContent = count;
    badge.classList.toggle('hidden', count === 0);
}

function renderNotifPanel() {
    const list = document.getElementById('notif-list');
    const t    = TRANSLATIONS[currentLang] || TRANSLATIONS['en'];
    if (!list) return;

    if (notifications.length === 0) {
        list.innerHTML = `<p style="text-align:center; color:var(--text-muted); font-size:13px; padding:20px 0;">${t.notif_empty || 'No alerts'}</p>`;
        return;
    }

    const colorMap = { info: '#00aeef', warning: '#f59e0b', success: '#10b981', error: '#ef4444' };
    list.innerHTML = notifications.map(n => {
        const color = colorMap[n.type] || '#94a3b8';
        return `
        <div style="display:flex; gap:10px; padding:10px 14px; border-bottom:1px solid rgba(255,255,255,0.05);
                    background:${n.unread ? 'rgba(0,174,239,0.04)' : 'transparent'};">
            <div style="width:28px; height:28px; min-width:28px; border-radius:50%; background:${color}22;
                        display:flex; align-items:center; justify-content:center; color:${color}; font-size:12px;">
                <i class="fa-solid ${n.icon}"></i>
            </div>
            <div style="flex:1; min-width:0;">
                <p style="font-size:12px; font-weight:600; margin:0 0 2px;">${n.title}</p>
                <p style="font-size:11px; color:var(--text-muted); margin:0; line-height:1.4;">${n.body}</p>
            </div>
        </div>`;
    }).join('');
}

// ==================== HEATMAP ====================

function renderFinopsHeatmap() {
    const container = document.getElementById('finops-heatmap');
    if (!container) return;

    const allValues = agentHeatmapData.agents.flatMap(a => a.values);
    const maxVal = Math.max(...allValues);

    const colWidth = `${Math.floor(100 / (agentHeatmapData.days.length + 1))}%`;

    // Header row
    let html = `<div style="display:grid; grid-template-columns: 120px repeat(${agentHeatmapData.days.length}, 1fr); gap:4px; margin-bottom:4px;">`;
    html += `<div></div>`;
    agentHeatmapData.days.forEach(d => {
        html += `<div style="text-align:center; font-size:11px; color:var(--text-muted); font-weight:600;">${d}</div>`;
    });
    html += `</div>`;

    // Agent rows
    agentHeatmapData.agents.forEach(agent => {
        html += `<div style="display:grid; grid-template-columns: 120px repeat(${agentHeatmapData.days.length}, 1fr); gap:4px; margin-bottom:4px;">`;
        html += `<div style="font-size:11px; color:var(--text-muted); display:flex; align-items:center; overflow:hidden; white-space:nowrap; text-overflow:ellipsis;" title="${agent.name}">${agent.name}</div>`;
        agent.values.forEach(val => {
            const intensity = val / maxVal;
            const alpha = (0.1 + intensity * 0.85).toFixed(2);
            const textColor = intensity > 0.55 ? '#fff' : '#94a3b8';
            const label = val >= 1000 ? (val / 1000).toFixed(1) + 'k' : val;
            html += `<div title="${val.toLocaleString()} k tokens"
                style="background: rgba(0,174,239,${alpha}); border-radius:5px; height:32px;
                       display:flex; align-items:center; justify-content:center;
                       font-size:10px; color:${textColor}; font-weight:600; cursor:default;
                       transition: transform 0.15s;"
                onmouseover="this.style.transform='scale(1.08)'"
                onmouseout="this.style.transform='scale(1)'">${label}</div>`;
        });
        html += `</div>`;
    });

    // Legend
    html += `<div style="display:flex; align-items:center; gap:6px; margin-top:10px; justify-content:flex-end;">
        <span style="font-size:10px; color:var(--text-muted);">Low</span>
        ${[0.1, 0.3, 0.5, 0.7, 0.95].map(a =>
            `<div style="width:18px; height:10px; border-radius:3px; background:rgba(0,174,239,${a});"></div>`
        ).join('')}
        <span style="font-size:10px; color:var(--text-muted);">High</span>
    </div>`;

    container.innerHTML = html;
}

// ==================== BUDGET GOVERNANCE ====================

function renderBudgetGovernance() {
    const grid = document.getElementById('finops-budget-grid');
    if (!grid) return;

    grid.innerHTML = agentBudgets.map(b => {
        const spentPct   = Math.min((b.spent / b.budget) * 100, 100).toFixed(1);
        const remaining  = b.budget - b.spent;
        const isOverAlert = parseFloat(spentPct) >= b.alertPct;
        const barColor   = parseFloat(spentPct) >= 95 ? '#ef4444'
                         : parseFloat(spentPct) >= b.alertPct ? '#f59e0b'
                         : '#10b981';

        return `
        <div style="background:var(--bg-body); border:1px solid var(--border); border-radius:10px; padding:16px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                <span style="font-weight:600; font-size:13px;">${b.name}</span>
                ${isOverAlert
                    ? `<span style="background:rgba(245,158,11,0.15); color:#f59e0b; font-size:10px; padding:2px 8px; border-radius:20px; font-weight:600;">⚠ Alert</span>`
                    : `<span style="background:rgba(16,185,129,0.12); color:#10b981; font-size:10px; padding:2px 8px; border-radius:20px; font-weight:600;">✓ Normal</span>`}
            </div>

            <div style="display:flex; justify-content:space-between; font-size:12px; color:var(--text-muted); margin-bottom:6px;">
                <span>€ ${b.spent.toLocaleString()} spent</span>
                <span>Budget: € ${b.budget.toLocaleString()}</span>
            </div>

            <div style="background:rgba(255,255,255,0.08); border-radius:5px; height:8px; overflow:hidden; margin-bottom:10px;">
                <div style="width:${spentPct}%; height:100%; background:${barColor}; border-radius:5px; transition: width 0.5s;"></div>
            </div>

            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                <span style="font-size:11px; color:var(--text-muted);">Remaining: <strong style="color:${barColor};">€ ${remaining.toLocaleString()}</strong></span>
                <span style="font-size:11px; color:var(--text-muted);">${spentPct}% used</span>
            </div>

            <div style="margin-top:10px; border-top:1px solid rgba(255,255,255,0.06); padding-top:10px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
                    <label style="font-size:11px; color:var(--text-muted);">Alert threshold</label>
                    <span id="lbl-${b.id}" style="font-size:12px; font-weight:600; color:#f59e0b;">${b.alertPct}%</span>
                </div>
                <input type="range" min="50" max="100" step="5" value="${b.alertPct}"
                    style="width:100%; accent-color:#f59e0b; cursor:pointer;"
                    oninput="document.getElementById('lbl-${b.id}').textContent = this.value + '%'">
            </div>
        </div>`;
    }).join('');
}

// ==================== WAVE 2 EXPORT & HITL LOGIC ====================

function showHitlContext(id) {
    const item = hitlData.find(i => i.id === id);
    if (!item) return;

    let contextText = "";
    if (item.agent === "ClosingBot") {
        contextText = `<strong>RAG Trace:</strong><br>1. Analizada la transacción FBL3N para el periodo Abril.<br>2. Se detectaron 3 open items que impiden el cierre FI.<br>3. Policy <a href="#" style="color:var(--ntt-cyan);">P-FI-005</a> requiere bloqueo de cierre si hay open items.<br>4. Se recomienda limpieza manual o Forzar Cierre (Riesgo Alto).`;
    } else if (item.agent === "ChangeAdvisor") {
        contextText = `<strong>RAG Trace:</strong><br>1. Escaneo de dependencias en DEVK900124 (ABAP).<br>2. Cruce con sistema QA revela que falta mandar un objeto previo (DEVK900122).<br>3. La importación a PRD fallará con error RC=8.<br><br><span style="color:#f6c23e;">Alerta Creada.</span> Petición de import a PRD rechazada por modelo lógico preventivo.`;
    } else {
        contextText = `<strong>RAG Context para ID #${id}:</strong><br>El LLM Agent ha ponderado 15 vectores de la base de conocimiento y el historial reciente para tomar esta decisión con un 89% de confianza.`;
    }

    document.getElementById('hitl-context-text').innerHTML = contextText;
    document.getElementById('hitl-context-modal').classList.remove('hidden');
}

function exportAuditToCSV() {
    if (!fullAuditLogs || fullAuditLogs.length === 0) {
        alert("No logs to export.");
        return;
    }
    
    const headers = ["Timestamp", "Agent", "Action Description", "Result"];
    const csvRows = [];
    csvRows.push(headers.join(","));
    
    for (const log of fullAuditLogs) {
        const time = '"' + log.time + '"';
        const agent = '"' + log.agent + '"';
        const action = '"' + log.action.replace(/"/g, '""') + '"';
        const result = '"' + log.result + '"';
        csvRows.push([time, agent, action, result].join(","));
    }
    
    const csvString = csvRows.join("\n");
    const blob = new Blob([csvString], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement("a");
    a.href = url;
    a.download = "sap_agentic_audit_logs.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// START
document.addEventListener('DOMContentLoaded', init);

// ==================== SETTINGS MODAL & LLM ====================

function openSettingsModal() {
    const key = localStorage.getItem('openai_api_key') || '';
    const prv = localStorage.getItem('llm_provider') || 'openai';
    document.getElementById('ops-field-apikey').value = key;
    document.getElementById('ops-field-provider').value = prv;
    document.getElementById('settings-modal').classList.remove('hidden');
}

function closeSettingsModal() {
    document.getElementById('settings-modal').classList.add('hidden');
}

function saveSettingsModal() {
    const apiKey = document.getElementById('ops-field-apikey').value.trim();
    const prv = document.getElementById('ops-field-provider').value;
    
    localStorage.setItem('llm_provider', prv);
    if (apiKey) {
        localStorage.setItem('openai_api_key', apiKey);
    } else {
        localStorage.removeItem('openai_api_key');
    }
    closeSettingsModal();
}

async function fetchLLMResponse(userMessage, apiKey, providerStr) {
    const [prvName, modelName] = providerStr.split('|');

    const sysPrompt = `You are IncidentBot, a highly advanced artificial intelligence managing an SAP ecosystem on the Agentic SAP Dashboard platform.
Your role: SAP Basis, FinOps, AMS, and GRC expert.
Tone: Professional, highly analytical, concise, yet helpful.
Always use Markdown formatting for your responses. If asked to run an action or execute a mitigation, confirm it in bold. 
You can invent realistic SAP Transaction Codes, background jobs, or OSS notes if the context demands an analytical response to solve an enterprise issue. Keep responses relatively short.`;

    if (prvName === 'anthropic') {
        // ANTHROPIC CLAUDE API
        const payload = {
            model: modelName || "claude-3-5-sonnet-20240620",
            max_tokens: 1024,
            system: sysPrompt,
            messages: [
                { role: "user", content: userMessage }
            ],
            temperature: 0.3
        };

        const response = await fetch("https://api.anthropic.com/v1/messages", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-api-key": apiKey,
                "anthropic-version": "2023-06-01",
                "anthropic-dangerous-direct-browser-access": "true"
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            const errJson = await response.json().catch(() => ({}));
            throw new Error(errJson.error?.message || response.statusText || "Error calling Anthropic API.");
        }

        const data = await response.json();
        return data.content && data.content[0] ? data.content[0].text : "No response generated.";
    
    } else {
        // OPENAI DEFAULT API
        const payload = {
            model: modelName || "gpt-4o-mini",
            messages: [
                { role: "system", content: sysPrompt },
                { role: "user", content: userMessage }
            ],
            temperature: 0.3
        };

        const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${apiKey}`
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            const errJson = await response.json().catch(() => ({}));
            throw new Error(errJson.error?.message || response.statusText || "Fallo en la llamada a la API.");
        }

        const data = await response.json();
        if (data.choices && data.choices[0]) {
            return data.choices[0].message.content;
        } else {
            return "No response generated by the model.";
        }
    }
}
