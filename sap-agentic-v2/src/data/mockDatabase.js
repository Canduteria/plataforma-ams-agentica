export const mockDatabase = {
    activityLogs: [
        { text: "IncidentBot classified and resolved 14 tickets autonomously.", time: "5 min ago" },
        { text: "ProcurementBot detected 7 blocked invoices in MIRO — auto-cleared 5.", time: "9 min ago" },
        { text: "CodeGuard identified and fixed 2 security vulnerabilities in ABAP code.", time: "12 min ago" },
        { text: "ClosingBot initiated FI period-end pre-check for April close.", time: "18 min ago" },
        { text: "BasisMaster optimized HANA memory consumption in Production.", time: "22 min ago" },
        { text: "PatchAdvisor flagged 3 security OSS notes pending application.", time: "25 min ago" },
        { text: "MasterDataAgent found 12 duplicate vendor records — escalating to MDG team.", time: "31 min ago" },
        { text: "InterfaceWatcher resolved a connectivity issue with external API.", time: "38 min ago" }
    ],
    agentsData: [
        { id: "incidentbot",      name: "IncidentBot",      icon: "fa-robot",            status: "Active",   tickets: 45, autonomy: 92, mttr: "12 min", tokensIn: 12400000, tokensOut: 3100000, cost: 2847, costPerTicket: 0.063, trendPct:  8, modules: ["SM", "ITSM", "L1/L2"] },
        { id: "changeadvisor",    name: "ChangeAdvisor",    icon: "fa-code-branch",      status: "Active",   tickets: 18, autonomy: 84, mttr: "22 min", tokensIn:  8900000, tokensOut: 4200000, cost: 3124, costPerTicket: 0.174, trendPct:  0, modules: ["TMS", "CTS", "ABAP"] },
        { id: "releasepilot",     name: "ReleasePilot",     icon: "fa-truck-fast",       status: "Standby",  tickets: 12, autonomy: 96, mttr: "35 min", tokensIn:  6100000, tokensOut: 2800000, cost: 1654, costPerTicket: 0.138, trendPct: -3, modules: ["TMS", "Basis", "CTS"] },
        { id: "rootcause",        name: "RootCause",        icon: "fa-magnifying-glass", status: "Active",   tickets:  9, autonomy: 77, mttr: "45 min", tokensIn: 14200000, tokensOut: 5100000, cost: 2958, costPerTicket: 0.329, trendPct: 15, modules: ["HANA", "ST22", "SM21"] },
        { id: "codeguard",        name: "CodeGuard",        icon: "fa-shield-halved",    status: "Active",   tickets: 24, autonomy: 89, mttr: "18 min", tokensIn:  5300000, tokensOut: 3600000, cost:  891, costPerTicket: 0.037, trendPct:  0, modules: ["ABAP", "SCI", "GRC"] },
        { id: "basismaster",      name: "BasisMaster",      icon: "fa-server",           status: "Active",   tickets: 31, autonomy: 82, mttr: "25 min", tokensIn:  3800000, tokensOut: 1200000, cost:  503, costPerTicket: 0.016, trendPct: -5, modules: ["Basis", "HANA", "OS"] },
        { id: "interfacewatcher", name: "InterfaceWatcher", icon: "fa-link",             status: "Active",   tickets: 15, autonomy: 91, mttr: "10 min", tokensIn:  2100000, tokensOut:  900000, cost:  312, costPerTicket: 0.021, trendPct:  0, modules: ["PI/PO", "IDoc", "RFC"] },
        { id: "grcadvisor",       name: "GRCAdvisor",       icon: "fa-user-lock",        status: "Active",   tickets: 12, autonomy: 95, mttr: "15 min", tokensIn:  1800000, tokensOut:  700000, cost:  253, costPerTicket: 0.021, trendPct: -2, modules: ["GRC", "SU01", "SAP ID"] },
        { id: "closingbot",       name: "ClosingBot",       icon: "fa-calendar-check",   status: "Standby",  tickets:  8, autonomy: 71, mttr: "55 min", tokensIn: 18500000, tokensOut: 6200000, cost: 3420, costPerTicket: 0.428, trendPct:  5, modules: ["FI", "CO", "FBL3N"] },
        { id: "procurementbot",   name: "ProcurementBot",   icon: "fa-cart-shopping",    status: "Active",   tickets: 38, autonomy: 86, mttr: "18 min", tokensIn:  8200000, tokensOut: 2900000, cost: 1876, costPerTicket: 0.049, trendPct: -2, modules: ["MM", "MR11", "MRP"] },
        { id: "patchadvisor",     name: "PatchAdvisor",     icon: "fa-file-medical",     status: "Active",   tickets: 14, autonomy: 88, mttr: "30 min", tokensIn:  7100000, tokensOut: 3400000, cost: 1243, costPerTicket: 0.089, trendPct:  0, modules: ["Basis", "OSS", "SNOTE"] },
        { id: "masterdataagent",  name: "MasterDataAgent",  icon: "fa-database",         status: "Active",   tickets: 22, autonomy: 83, mttr: "20 min", tokensIn:  5800000, tokensOut: 2100000, cost:  987, costPerTicket: 0.045, trendPct: -4, modules: ["MDG", "MM60", "BP"] }
    ],
    agentCostHistory: {
        labels: ['W-7', 'W-6', 'W-5', 'W-4', 'W-3', 'W-2', 'W-1', 'Now'],
        series: [
            { name: 'IncidentBot',      color: '#00aeef', data: [0.071, 0.068, 0.072, 0.065, 0.060, 0.058, 0.061, 0.063] },
            { name: 'ChangeAdvisor',    color: '#0056a8', data: [0.155, 0.160, 0.168, 0.172, 0.170, 0.175, 0.171, 0.174] },
            { name: 'ReleasePilot',     color: '#10b981', data: [0.150, 0.148, 0.145, 0.143, 0.141, 0.140, 0.139, 0.138] },
            { name: 'RootCause',        color: '#f59e0b', data: [0.275, 0.281, 0.290, 0.305, 0.312, 0.318, 0.325, 0.329] },
            { name: 'CodeGuard',        color: '#8b5cf6', data: [0.038, 0.037, 0.038, 0.037, 0.037, 0.036, 0.037, 0.037] },
            { name: 'BasisMaster',      color: '#ef4444', data: [0.019, 0.018, 0.018, 0.017, 0.017, 0.016, 0.016, 0.016] },
            { name: 'InterfaceWatcher', color: '#06b6d4', data: [0.022, 0.022, 0.021, 0.021, 0.021, 0.021, 0.021, 0.021] },
            { name: 'GRCAdvisor',       color: '#84cc16', data: [0.024, 0.023, 0.022, 0.022, 0.021, 0.021, 0.021, 0.021] },
            { name: 'ClosingBot',       color: '#ec4899', data: [0.445, 0.441, 0.438, 0.435, 0.432, 0.430, 0.429, 0.428] },
            { name: 'ProcurementBot',   color: '#f97316', data: [0.055, 0.053, 0.052, 0.051, 0.050, 0.050, 0.049, 0.049] },
            { name: 'PatchAdvisor',     color: '#14b8a6', data: [0.095, 0.093, 0.092, 0.091, 0.090, 0.090, 0.089, 0.089] },
            { name: 'MasterDataAgent',  color: '#a855f7', data: [0.051, 0.050, 0.048, 0.047, 0.046, 0.046, 0.045, 0.045] }
        ]
    },
    agentHeatmapData: {
        days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        agents: [
            { name: 'IncidentBot',      values: [2100, 2350, 2200, 2500, 1950,  800,  300] },
            { name: 'ChangeAdvisor',    values: [1200, 1350, 1500, 1400, 1600,  200,  100] },
            { name: 'ReleasePilot',     values: [ 400,  350,  600,  900, 1800,  100,   50] },
            { name: 'RootCause',        values: [1800, 2100, 1950, 2200, 1700,  400,  150] },
            { name: 'CodeGuard',        values: [ 700,  850,  780,  820,  750,  100,   50] },
            { name: 'BasisMaster',      values: [ 450,  480,  500,  460,  430,  900, 1100] },
            { name: 'InterfaceWatcher', values: [ 300,  310,  290,  320,  300,  280,  260] },
            { name: 'GRCAdvisor',       values: [ 220,  240,  230,  250,  210,   80,   40] },
            { name: 'ClosingBot',       values: [3200, 3400, 3100, 3500, 4200,   50,   30] },
            { name: 'ProcurementBot',   values: [1100, 1250, 1180, 1300, 1400,  150,   80] },
            { name: 'PatchAdvisor',     values: [ 600,  650,  580,  700,  620,  800,  400] },
            { name: 'MasterDataAgent',  values: [ 800,  850,  820,  900,  780,  200,  100] }
        ]
    },
    agentBudgets: [
        { id: 'incidentbot',      name: 'IncidentBot',      budget: 3500, spent: 2847, alertPct: 90 },
        { id: 'changeadvisor',    name: 'ChangeAdvisor',    budget: 3200, spent: 3124, alertPct: 90 },
        { id: 'releasepilot',     name: 'ReleasePilot',     budget: 2000, spent: 1654, alertPct: 85 },
        { id: 'rootcause',        name: 'RootCause',        budget: 3000, spent: 2958, alertPct: 80 },
        { id: 'codeguard',        name: 'CodeGuard',        budget: 1200, spent:  891, alertPct: 85 },
        { id: 'basismaster',      name: 'BasisMaster',      budget:  700, spent:  503, alertPct: 90 },
        { id: 'interfacewatcher', name: 'InterfaceWatcher', budget:  500, spent:  312, alertPct: 85 },
        { id: 'grcadvisor',       name: 'GRCAdvisor',       budget:  400, spent:  253, alertPct: 85 },
        { id: 'closingbot',       name: 'ClosingBot',       budget: 4000, spent: 3420, alertPct: 80 },
        { id: 'procurementbot',   name: 'ProcurementBot',   budget: 2200, spent: 1876, alertPct: 85 },
        { id: 'patchadvisor',     name: 'PatchAdvisor',     budget: 1500, spent: 1243, alertPct: 85 },
        { id: 'masterdataagent',  name: 'MasterDataAgent',  budget: 1200, spent:  987, alertPct: 85 }
    ],
    sapOperationsData: [
        { operation: "Incident Classification (L1)",  agent: "IncidentBot",      tokensAvg:  1200, costAvg: 0.002, volumeMonth: 890, totalCost:  1.78 },
        { operation: "Autonomous Resolution (L2)",    agent: "IncidentBot",      tokensAvg: 14500, costAvg: 0.021, volumeMonth: 450, totalCost:  9.45 },
        { operation: "Root Cause Analysis (L3/HANA)", agent: "RootCause",        tokensAvg: 68000, costAvg: 0.102, volumeMonth:  87, totalCost:  8.87 },
        { operation: "Transport Request Validation",  agent: "ReleasePilot",     tokensAvg: 22000, costAvg: 0.033, volumeMonth:  95, totalCost:  3.14 },
        { operation: "ABAP Code Audit",               agent: "CodeGuard",        tokensAvg: 11500, costAvg: 0.017, volumeMonth: 156, totalCost:  2.65 },
        { operation: "User Unlock / Password Reset",  agent: "GRCAdvisor",       tokensAvg:  3200, costAvg: 0.005, volumeMonth: 310, totalCost:  1.55 },
        { operation: "IDoc Monitoring (check)",       agent: "InterfaceWatcher", tokensAvg:  1800, costAvg: 0.003, volumeMonth: 520, totalCost:  1.56 },
        { operation: "Kernel Patch Assessment",       agent: "BasisMaster",      tokensAvg: 85000, costAvg: 0.128, volumeMonth:  12, totalCost:  1.54 },
        { operation: "GRC Compliance Check",          agent: "GRCAdvisor",       tokensAvg:  4500, costAvg: 0.007, volumeMonth: 180, totalCost:  1.26 },
        { operation: "FI Period-End Closing Check",   agent: "ClosingBot",       tokensAvg: 92000, costAvg: 0.138, volumeMonth:   8, totalCost:  1.10 },
        { operation: "GR/IR Clearing (MR11)",         agent: "ClosingBot",       tokensAvg: 45000, costAvg: 0.067, volumeMonth:  24, totalCost:  1.61 },
        { operation: "Blocked Invoice Analysis",      agent: "ProcurementBot",   tokensAvg:  9800, costAvg: 0.015, volumeMonth: 340, totalCost:  5.10 },
        { operation: "PO Exception / MRP Alert",      agent: "ProcurementBot",   tokensAvg:  5200, costAvg: 0.008, volumeMonth: 480, totalCost:  3.84 },
        { operation: "OSS Note Applicability Check",  agent: "PatchAdvisor",     tokensAvg: 38000, costAvg: 0.057, volumeMonth:  65, totalCost:  3.71 },
        { operation: "Security Note Priority Scan",   agent: "PatchAdvisor",     tokensAvg: 22000, costAvg: 0.033, volumeMonth:  45, totalCost:  1.49 },
        { operation: "Duplicate Master Data Check",   agent: "MasterDataAgent",  tokensAvg: 12000, costAvg: 0.018, volumeMonth: 210, totalCost:  3.78 },
        { operation: "Material Master Completeness",  agent: "MasterDataAgent",  tokensAvg:  7500, costAvg: 0.011, volumeMonth: 180, totalCost:  1.98 }
    ],
    rolesData: [
        { user: "fsainzji", role: "Z_SAP_BASIS_ADMIN", status: "Active", login: "2026-04-15 18:45" },
        { user: "n-d-analyst", role: "Z_SAP_READ_ONLY", status: "Active", login: "2026-04-15 17:30" },
        { user: "llm-orchestrator", role: "Z_AGENT_SUPERVISOR", status: "System", login: "N/A" }
    ],
    policiesData: [
        { id: "p1", name: "Production TR Approval", desc: "Confidence threshold for automatic imports.", value: 95 },
        { id: "p2", name: "Sensitive Data Access", desc: "Threshold for PI/PO data viewing.", value: 80 },
        { id: "p3", name: "System Restart Authorization", desc: "Threshold for autonomous BasisMaster actions.", value: 98 }
    ],
    operatorsData: [
        {
            id: 1, name: "Franc Jiménez", username: "fsainzji", email: "franc.jimenez@nttdata.com",
            role: "L3 SAP Basis", level: "L3", specialty: "Basis", status: "Online", hitlEnabled: true,
            avatar: "FJ", color: "#00aeef",
            hitlApproved: 31, hitlRejected: 3, hitlPending: 2,
            avgResponseMin: 2.8, lastAccess: "2026-04-20 09:15", activeTickets: 2,
            coverage: "Morning", lang: "es",
            agents: ["BasisMaster", "RootCause", "ReleasePilot", "PatchAdvisor"],
            active: true
        },
        {
            id: 2, name: "Maria García", username: "mgarcia", email: "maria.garcia@nttdata.com",
            role: "SAP Functional Expert", level: "L2", specialty: "FI/CO", status: "Busy", hitlEnabled: true,
            avatar: "MG", color: "#10b981",
            hitlApproved: 18, hitlRejected: 1, hitlPending: 1,
            avgResponseMin: 4.1, lastAccess: "2026-04-20 08:47", activeTickets: 4,
            coverage: "Morning", lang: "es",
            agents: ["IncidentBot", "ChangeAdvisor", "GRCAdvisor", "ClosingBot", "MasterDataAgent"],
            active: true
        },
        {
            id: 3, name: "Carlos Torres", username: "ctorres", email: "carlos.torres@nttdata.com",
            role: "Security Admin", level: "L3", specialty: "Security/GRC", status: "Online", hitlEnabled: true,
            avatar: "CT", color: "#8b5cf6",
            hitlApproved: 22, hitlRejected: 5, hitlPending: 0,
            avgResponseMin: 3.5, lastAccess: "2026-04-20 10:02", activeTickets: 0,
            coverage: "Afternoon", lang: "es",
            agents: ["CodeGuard", "GRCAdvisor", "InterfaceWatcher"],
            active: true
        },
        {
            id: 4, name: "Ana Souza", username: "asouza", email: "ana.souza@nttdata.com",
            role: "L2 SAP SD/MM", level: "L2", specialty: "SD/MM", status: "Offline", hitlEnabled: false,
            avatar: "AS", color: "#f59e0b",
            hitlApproved: 9, hitlRejected: 0, hitlPending: 0,
            avgResponseMin: 6.2, lastAccess: "2026-04-19 17:30", activeTickets: 0,
            coverage: "Afternoon", lang: "pt",
            agents: ["IncidentBot", "InterfaceWatcher", "ProcurementBot"],
            active: true
        }
    ],
    simulationScenarios: [
        { title: "HANA DB Memory Leak",             type: "CRITICAL", agent: "BasisMaster"    },
        { title: "Unauthorized Batch Job",           type: "WARNING",  agent: "GRCAdvisor"     },
        { title: "Massive IDoc Lock",                type: "HIGH",     agent: "InterfaceWatcher"},
        { title: "Transport Failure (PRD)",          type: "CRITICAL", agent: "ChangeAdvisor"  },
        { title: "FI Period Close Blocked",          type: "CRITICAL", agent: "ClosingBot"     },
        { title: "500 Blocked Invoices (Month-End)", type: "HIGH",     agent: "ProcurementBot" },
        { title: "Critical CVSS 9.1 Patch Unread",  type: "CRITICAL", agent: "PatchAdvisor"   },
        { title: "Master Data Corruption (MDG)",     type: "HIGH",     agent: "MasterDataAgent"}
    ],
    chatResponses: {
        default: {
            thinking: [
                { icon: "fa-magnifying-glass", text: "Analyzing incident description..." },
                { icon: "fa-database", text: "Checking SAP knowledge base..." }
            ],
            response: "I've analyzed your request. I recommend checking transaction **ST22** for related dumps or **SM21** for system logs."
        },
        "locked": {
            thinking: [
                { icon: "fa-user-lock", text: "Identifying user status in SU01..." },
                { icon: "fa-shield-halved", text: "Verifying security policies..." }
            ],
            response: "The user is indeed locked due to multiple failed login attempts. I can unlock them autonomously. **Action: BAPI_USER_UNLOCK executed.**"
        },
        "sm50": {
            thinking: [
                { icon: "fa-server", text: "Connecting to work process monitor..." }
            ],
            response: "I see a work process in `PRIV` mode. This usually indicates a memory bottleneck. I've alerted the Basis agent."
        }
    },
    hitlData: [
        { id: 1, agent: "ChangeAdvisor",   action: "Transport Request: DEVK900124 to PRD",               risk: "High",     icon: "fa-code-branch", context: "El SAP GRC indica riesgo crítico de sobrescribir tabla vital." },
        { id: 2, agent: "IncidentBot",     action: "Reset Lock on PROD_ADMIN user",                       risk: "Medium",   icon: "fa-user-shield", context: "Logins fallidos recientes detectados por un script Python externo." },
        { id: 3, agent: "ReleasePilot",    action: "Execute Kernel Patch on AppServer 02",                risk: "Critical", icon: "fa-server", context: "Nota SAP 3425180 manda parche urgente para vulnerabilidad de memoria." },
        { id: 4, agent: "ClosingBot",      action: "Close FI Posting Period April (client 100)",          risk: "High",     icon: "fa-calendar-check", context: "No hay documentos pendientes en FBL3N. Validación FI OK." },
        { id: 5, agent: "PatchAdvisor",    action: "Apply Security Note 3425180 (CVSS 9.1) to PRD",      risk: "Critical", icon: "fa-file-medical", context: "Vuln CVSS 9.1. El agente ha probado el parche en QAS sin dumps." },
        { id: 6, agent: "MasterDataAgent", action: "Merge 12 duplicate vendor records in MDG (BP merge)", risk: "Medium",   icon: "fa-database", context: "Concidencia de CIF y NIF del 100% en las cuentas agrupadas." }
    ],
    fullAuditLogs: [
        { time: "2026-04-20 10:14:22", agent: "ProcurementBot",   action: "Auto-cleared 5 blocked invoices via MR11 (tolerance < €50)",         result: "Success"      },
        { time: "2026-04-20 09:58:10", agent: "ClosingBot",       action: "FI period-end pre-check April: 3 open items detected in FBL3N",       result: "Pending HITL" },
        { time: "2026-04-20 09:45:07", agent: "PatchAdvisor",     action: "Security note 3425180 (CVSS 9.1) flagged — PRD application pending",  result: "Pending HITL" },
        { time: "2026-04-20 09:31:55", agent: "MasterDataAgent",  action: "12 duplicate vendor BPs identified via MDG deduplication engine",     result: "Pending HITL" },
        { time: "2026-04-20 09:15:43", agent: "IncidentBot",      action: "Automatic classification of ticket #88219",                           result: "Success"      },
        { time: "2026-04-20 09:02:18", agent: "ChangeAdvisor",    action: "Analysis of TR DEVK900124 dependencies",                              result: "Pending HITL" },
        { time: "2026-04-19 17:58:34", agent: "RootCause",        action: "HANA DB memory dump analysis (ST22) for INC-8839",                    result: "Success"      },
        { time: "2026-04-19 17:42:12", agent: "IncidentBot",      action: "BAPI_USER_UNLOCK executed for JSMITH",                                result: "Success"      },
        { time: "2026-04-19 16:30:00", agent: "Orchestrator",     action: "Daily Health Check for SAP Swarm (12 agents)",                        result: "Success"      },
        { time: "2026-04-19 15:12:44", agent: "ProcurementBot",   action: "MRP exception report processed — 23 alerts triaged autonomously",     result: "Success"      },
        { time: "2026-04-19 14:05:30", agent: "MasterDataAgent",  action: "Material master completeness check — 8 records updated",              result: "Success"      },
        { time: "2026-04-19 13:48:11", agent: "PatchAdvisor",     action: "OSS note applicability scan — 65 notes evaluated, 3 actionable",      result: "Success"      }
    ]
};
