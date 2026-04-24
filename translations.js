// ============================================================
//  TRANSLATIONS — i18n module for Agentic SAP Dashboard
//  Supports: es (Español) | en (English) | pt (Português)
// ============================================================

const TRANSLATIONS = {

  // ==================== ESPAÑOL ====================
  es: {
    nav_section_perspectives: "PERSPECTIVAS",
    nav_dashboard: "Dashboard General",
    nav_hitl: "HITL Governance",
    nav_logs: "Audit Trail",
    nav_section_swarm: "SWARM (AGENTES)",
    nav_agents: "Swarm Monitor",
    nav_chat: "Chat con IncidentBot",
    nav_section_control: "CONTROL",
    nav_sim: "Modo Simulación",
    user_name: "Operador L3",
    user_role: "SAP AMS Expert",
    search_placeholder: "Buscar ID de ticket, transacción SAP...",
    notif_title: "Alertas en Tiempo Real",
    notif_clear: "Limpiar todo",
    notif_empty: "No hay alertas",

    page_dashboard_title: "Vista General Operativa",
    page_dashboard_subtitle: "Estado del servicio AMS SAP orquestado por IA",
    kpi_autonomy: "Rango de Autonomía",
    kpi_autonomy_trend: "+12% esta semana",
    kpi_mttr: "MTTR Promedio",
    kpi_mttr_trend: "-45 min (vs Manual)",
    kpi_hitl: "Pendiente HITL",
    kpi_hitl_trend: "Requieren aprobación manual",
    kpi_resolved: "Tickets Resueltos Hoy",
    kpi_resolved_trend: "+23 vs ayer",
    kpi_agents: "Agentes Activos",
    kpi_agents_trend: "Todos operativos",
    kpi_tokens: "Consumo Tokens",
    kpi_tokens_trend: "Este mes",
    section_trends: "Tendencias de la Plataforma",
    chart_autonomy_title: "Autonomía vs Intervención Humana",
    chart_autonomy_period: "Últimas 7 semanas",
    chart_tickets_title: "Volumen de Tickets por Agente",
    chart_tickets_period: "Esta semana",
    chart_legend_autonomous_pct: "Resolución Autónoma %",
    chart_legend_human_pct: "Intervención Humana %",
    chart_legend_autonomous: "Autónomo",
    chart_legend_hitl: "HITL",
    chart_roi_title: "Retorno de Inversión (ROI) Acumulado",
    chart_module_title: "Distribución de Costes por Módulo SAP",
    chart_legend_human: "Coste Humano (Est.)",
    chart_legend_agent: "Coste Agéntico",
    mod_others: "Otros",
    section_activity: "Actividad Reciente en el Audit Trail",

    page_hitl_title: "Bandeja de Aprobación HITL",
    page_hitl_subtitle: "Decisiones de riesgo Nivel 2/3 que requieren intervención humana según el Policy Engine.",
    hitl_empty_title: "Bandeja vacía",
    hitl_empty_msg: "No hay acciones que requieran intervención humana.",
    hitl_confidence: "Confianza",
    hitl_ref: "Ref:",
    btn_approve: "Aprobar",
    btn_reject: "Denegar",
    hitl_approved_prefix: "✅ Aprobada",
    hitl_rejected_prefix: "❌ Denegada",
    hitl_action_msg: "la acción de",
    hitl_ticket_msg: "para el ticket",
    hitl_notif_approved: "HITL Aprobado",
    hitl_notif_rejected: "HITL Denegado",
    hitl_notif_approved_body: "autorizada",
    hitl_notif_rejected_body: "rechazada",

    hitl_req001_context: "Se detecta que el transporte TR-X902 ha superado las pruebas de UAT. Según el runbook de Release Management, está listo para moverse a PRD. Solicito confirmación manual debido a ser un entorno productivo.",
    hitl_req002_context: "Basado en el análisis de dependencias (CMDB), este cambio en el módulo SD choca en la misma ventana de mantenimiento con un parche de Basis. Propongo aplazar este RFC al próximo domingo.",
    hitl_req003_context: "Usuario reporta error SAP 'Account locked'. He verificado SU01. Política de nivel 2 requiere que un humano apruebe el reseteo de contraseñas de usuarios críticos (CFO).",
    hitl_sim_context: "El sistema de simulación ha detectado un escenario crítico: bloqueo masivo de usuarios en cliente 500 (módulo FICO cierre mensual). La política HITL-P003 exige aprobación humana por impacto en cierre de período.",

    page_logs_title: "Audit Trail Completo",
    page_logs_subtitle: "Registro inmutable de todas las decisiones y acciones ejecutadas por los agentes.",
    audit_search_placeholder: "Filtrar por agente, ticket, acción...",
    filter_all_types: "Todos los tipos",
    filter_autonomous: "Autónomo",
    filter_approved: "Aprobado HITL",
    filter_rejected: "Denegado HITL",
    filter_error: "Error",
    filter_all_agents: "Todos los agentes",
    btn_export: "Exportar CSV",
    th_timestamp: "Timestamp",
    th_agent: "Agente",
    th_ticket: "Ticket",
    th_action: "Acción",
    th_type: "Tipo",
    th_confidence: "Confianza",
    audit_empty: "No se encontraron registros.",
    audit_export_notif_title: "Exportación completada",
    audit_export_notif_body: "Audit Trail descargado en CSV.",
    type_autonomous: "Autónomo",
    type_approved: "Aprobado",
    type_rejected: "Denegado",
    type_error: "Error",

    page_agents_title: "Swarm Monitor",
    page_agents_subtitle: "Estado en tiempo real del enjambre multiagente. Cada agente opera de forma autónoma con su propio contexto SAP.",
    metric_tickets: "Tickets Hoy",
    metric_autonomy: "Autonomía",
    metric_mttr: "MTTR Medio",
    metric_autonomy_index: "Índice de autonomía",
    status_active: "Activo",
    status_idle: "Standby",
    status_error: "Error",

    agent_incidentbot_desc: "Clasificación y resolución autónoma de incidencias",
    agent_incidentbot_task: "Analizando <strong>INC-8841</strong> — Error de login masivo en cliente 200 (módulo HR)",
    agent_changeadvisor_desc: "Evaluación de riesgos e impacto de cambios SAP",
    agent_changeadvisor_task: "Ejecutando análisis de dependencias CMDB para <strong>RFC-443</strong>",
    agent_releasepilot_desc: "Gestión y validación del pipeline de transportes SAP",
    agent_releasepilot_task: "En standby — esperando nueva ventana de transporte del viernes",
    agent_rootcause_desc: "Análisis profundo de causa raíz con telemetría HANA",
    agent_rootcause_task: "Correlacionando logs SM50/SM66 para <strong>INC-8839</strong> — Timeout en batch FI",
    agent_codeguard_desc: "Auditoría de calidad ABAP y seguridad de código",
    agent_codeguard_task: "Escaneando <strong>TR-K9005</strong> — Detectado posible loop ineficiente en SELECT",
    agent_basis_desc: "Administración técnica y salud de sistemas SAP",
    agent_basis_task: "Optimizando memoria HANA en <strong>SID PRD</strong> (Nodo 1)",
    agent_interface_desc: "Monitorización de integraciones e interfaces (IDocs, CPI)",
    agent_interface_task: "Reprocesando 12 IDocs fallidos en <strong>ORD_EXT_04</strong>",

    page_chat_title: "Chat con IncidentBot",
    page_chat_subtitle: "Interactúa directamente con el agente de incidencias. Describe un problema SAP y observa el razonamiento agentic en acción.",
    chat_initial_1: "Hola, soy <strong>IncidentBot</strong> — agente autónomo de gestión de incidencias SAP.",
    chat_initial_2: "Describe el problema que estás experimentando e iniciaré el protocolo de análisis y resolución agentic.",
    chat_placeholder: "Describe el incidente SAP...",
    chat_chip_1: "🔒 Usuario bloqueado SU01",
    chat_chip_2: "⚙️ SM50 proceso colgado",
    chat_chip_3: "📋 Job background fallido",
    chat_chip_1_msg: "Usuario bloqueado en SAP, transacción SU01",
    chat_chip_2_msg: "Error en SM50: proceso en work process en estado PRIV desde hace 2 horas",
    chat_chip_3_msg: "Fallo en job background RSUSR003 en el cliente 100",
    thinking_label: "Razonamiento Agentic...",

    sim_title: "🤖 Centro de Simulación Agéntica",
    sim_desc: "Selecciona una historia para demostrar las capacidades del enjambre de agentes SAP.",
    sim_close_btn: "✅ Ver resultado en HITL",
    sim_notif_title: "Nueva tarea HITL",
    sim_notif_body: "Simulación escalada a intervención humana.",

    sim_scenarios: [
      {
        id: "hana_crash",
        title: "🚨 Caída de Base de Datos",
        desc: "Simula una saturación en HANA. El agente RootCause debe investigar y pedir permiso para un reinicio.",
        icon: "fa-database",
        agent: "RootCause",
        steps: [
          { icon: "⚠️", text: "Alerta de telemetría: HANA DB SID PRD reporta 98% CPU Memory" },
          { icon: "🤖", text: "RootCause Agent activado — ejecutando análisis de logs SM50 y dump ST22..." },
          { icon: "🔍", text: "Correlación completada. Causa: proceso batch ZFI_POSTING bloqueado." },
          { icon: "⚖️", text: "Policy Engine: 'Reinicio Nodo' requiere aprobación humana (Riesgo Crítico)" }
        ],
        hitlContext: "HANA DB está al borde del colapso por un proceso Z. RootCause recomienda un reinicio preventivo del nodo 1. ¿Autoriza la operación técnica?"
      },
      {
        id: "release_conflict",
        title: "🚚 Conflicto de Release",
        desc: "Intento de transporte a PRD en ventana prohibida. ReleasePilot y ChangeAdvisor intervienen.",
        icon: "fa-truck-fast",
        agent: "ReleasePilot",
        steps: [
          { icon: "📦", text: "Solicitud detected: Mover TR-K90012 a Producción ( SID PRD )" },
          { icon: "🛡️", text: "ChangeAdvisor comprueba dependencias: Colisión detected con mantenimiento Basis" },
          { icon: "⏸️", text: "ReleasePilot bloquea el transporte preventivamente" },
          { icon: "📬", text: "Enviando a HITL para resolución de conflicto de ventana..." }
        ],
        hitlContext: "Se ha solicitado un transporte fuera de ventana. ChangeAdvisor detecta riesgo de colisión con tareas de parcheado. ¿Desea forzar el transporte o aplazarlo?"
      },
      {
        id: "security_cfo",
        title: "🔒 Brecha Seguridad CFO",
        desc: "Reset de password de usuario crítico detectado. IncidentBot escala por política de riesgo.",
        icon: "fa-user-shield",
        steps: [
          { icon: "🚨", text: "Anomalía: Intento de reseteo de password para usuario 'CFO_PRD' (SU01)" },
          { icon: "🔍", text: "Analizando contexto: Petición desde IP no habitual" },
          { icon: "📊", text: "Confianza: 45%. El enjambre detecta posible brecha de seguridad." }
        ],
        hitlContext: "Intento de acceso/reset a cuenta crítica de finanzas (CFO). IncidentBot ha bloqueado la cuenta preventivamente. ¿Confirmar bloqueo o autorizar acceso?"
      },
      {
        id: "interface_fail",
        title: "🚀 Fallo de iOps & SecOps",
        desc: "Fallo masivo de IDocs debido a un código ABAP ineficiente que satura la memoria HANA.",
        icon: "fa-arrows-rotate",
        agent: "InterfaceWatcher",
        steps: [
          { icon: "📡", text: "InterfaceWatcher: Detectados 450 IDocs en estado 51 (Fallo) en el canal 'Sales_Order'" },
          { icon: "🛡️", text: "CodeGuard: Escaneando programa de proceso... Detectada consulta SQL ineficiente en loop" },
          { icon: "⚙️", text: "BasisMaster: Alerta - SAP Application Server Heap Limit excedido (Saturación HANA)" },
          { icon: "⚖️", text: "Policy Engine: Intervención requerida para parada de emergencia y remediación de código." }
        ],
        hitlContext: "Fallo masivo de interfaces detectado. CodeGuard ha identificado un error de rendimiento en el código Z. ¿Autoriza la parada del job y el despliegue del hotfix?"
      }
    ],

    // --- FASE 1 ---
    nav_section_analytics: "ANALÍTICA",
    nav_costs: "Costes & Tokens",
    nav_section_platform: "PLATAFORMA",
    nav_orchestrator: "Orquestador",
    nav_policy: "Policy Engine",
    nav_logs_explorer: "Log Explorer",
    nav_section_users: "USUARIOS",
    nav_operators: "Operadores",
    nav_roles: "Roles & Permisos",
    nav_event_stream: "Event Stream",

    page_events_title: "Event Stream en Tiempo Real",
    page_events_subtitle: "Flujo centralizado de eventos y telemetría de sistemas SAP.",
    th_severity: "Severidad",
    th_sid: "SID",
    th_module: "Módulo",
    th_description: "Descripción",

    page_costs_title: "Monitor de Costes & Tokens",
    page_costs_subtitle: "Telemetría financiera y consumo de LLM por el enjambre de agentes.",
    cost_total: "Coste API Acumulado",
    cost_tokens: "Tokens Procesados (Mes)",
    cost_avg: "Coste Medio por Ticket",
    cost_budget: "Presupuesto Asignado",
    cost_forecast: "Previsión Fin de Mes",
    cost_per_incident: "Coste por Incidente",
    cost_per_transport: "Coste por Transporte",
    cost_tokens_per_hour: "Tokens / Hora",
    cost_budget_used: "Presupuesto Consumido",
    chart_donut_title: "Distribución de Tokens por Agente",
    finops_agent_table_title: "Consumo Detallado por Agente",
    finops_th_agent: "Agente",
    finops_th_tokens_in: "Tokens Input",
    finops_th_tokens_out: "Tokens Output",
    finops_th_cost: "Coste (€)",
    finops_th_pct: "% Total",
    finops_th_cost_ticket: "€ / Ticket",
    finops_th_trend: "Tendencia WoW",
    finops_ops_table_title: "Coste Unitario por Operación SAP",
    finops_ops_th_operation: "Operación SAP",
    finops_ops_th_agent: "Agente",
    finops_ops_th_tokens_avg: "Tokens Medios",
    finops_ops_th_cost_avg: "Coste Medio",
    finops_ops_th_volume: "Volumen / Mes",
    finops_ops_th_total: "Total Mensual",
    finops_cost_trend_title: "Evolución €/Ticket por Agente (8 semanas)",
    finops_heatmap_title: "Heatmap de Consumo (Agente × Día)",
    finops_budget_title: "Budget Governance por Agente",
    finops_budget_subtitle: "Configura el umbral de alerta por agente. Las acciones se congelan al alcanzarlo.",
    chart_costs_title: "Consumo de Tokens por Agente",
    chart_costs_period: "Últimos 30 días",
    chart_ratio_title: "Coste Resolutivo vs Penalización HITL",
    chart_burn_rate_title: "Previsión de Gasto Mensual (Burn Rate)",
    agent_cost_tokens: "Tokens",
    agent_cost_euros: "Euros (€)",

    page_orchestrator_title: "Orquestador & Control de Agentes",
    page_orchestrator_subtitle: "Supervisión y control del ciclo de vida del swarm de agentes.",
    orchestrator_status: "Status",
    btn_start: "Start",
    btn_stop: "Stop",
    btn_restart: "Restart",
    modal_stop_title: "Detener Agente",
    modal_stop_desc: "¿Estás seguro que deseas detener este agente? Esta acción interrumpirá el procesamiento de tickets activos.",
    btn_confirm: "Confirmar",
    btn_cancel: "Cancelar",

    page_policy_title: "Policy Engine",
    page_policy_subtitle: "Reglas de gobierno que determinan la autonomía y requerimientos de HITL.",
    th_policy: "Política",
    th_threshold: "Umbral Confianza",
    th_risk: "Nivel Riesgo",
    th_active: "Activa",
    btn_save: "Guardar Cambios",

    page_logexplorer_title: "Log Explorer",
    page_logexplorer_subtitle: "Acceso puro a los ficheros de auditoría de los agentes.",
    btn_tail: "Tail -f",
    btn_download: "Descargar .log",

    page_operators_title: "Gestión de Operadores",
    page_operators_subtitle: "Administración del equipo AMS que opera la plataforma.",
    th_operator: "Operador",
    th_role: "Rol",
    th_last_login: "Último Acceso",
    btn_add_operator: "Añadir Operador",
    page_roles_title: "Matriz de Roles & Permisos",
    page_roles_subtitle: "Control de acceso basado en roles (RBAC) para los módulos de la plataforma.",

    chatResponseKeys: {
      "usuario bloqueado": true,
      "su01": true,
      "sm50": true,
      "job background": true
    },
    chatResponses: {
      default: [{
        thinking: [
          { icon: "fa-magnifying-glass", text: "Analizando descripción del incidente con NLP..." },
          { icon: "fa-database", text: "Consultando RAG Knowledge Store (Notas OSS, ITSM histórico)..." },
          { icon: "fa-sitemap", text: "Verificando CMDB: clasificación de CIs afectados..." },
          { icon: "fa-shield-halved", text: "Evaluando nivel de riesgo según Policy Engine..." }
        ],
        response: "He analizado el incidente. Basándome en el knowledge store y el histórico de tickets similares, el patrón sugiere un bloqueo de usuario estándar. Puedo ejecutar `BAPI_USER_UNLOCK` de forma autónoma si el usuario no es crítico. ¿Confirmas que el usuario afectado no tiene rol SAP_ALL o el perfil CFO?"
      }],
      "usuario bloqueado": [{
        thinking: [
          { icon: "fa-magnifying-glass", text: "Clasificando incidente: tipo USER_LOCK..." },
          { icon: "fa-database", text: "Verificando SU01: perfil de usuario y roles asignados..." },
          { icon: "fa-shield-halved", text: "Comprobando política HITL-P002: umbral de confianza para usuarios críticos..." },
          { icon: "fa-check", text: "Confianza: 94%. Dentro del umbral autónomo L1." }
        ],
        response: "✅ Incidente clasificado como **USER_LOCK — Nivel 1**.\n\nHe consultado SU01 y verificado que el usuario no tiene perfiles críticos. Ejecutaré el desbloqueo autónomamente:\n\n`BAPI_USER_UNLOCK USERNAME='[USER]' CLIENT=100`\n\nEl ticket quedará registrado en el Audit Trail. MTTR estimado: **2 minutos**."
      }],
      "su01": [{
        thinking: [
          { icon: "fa-magnifying-glass", text: "Clasificando incidente: tipo USER_LOCK..." },
          { icon: "fa-database", text: "Verificando SU01: perfil de usuario y roles asignados..." },
          { icon: "fa-shield-halved", text: "Comprobando política HITL-P002: umbral de confianza para usuarios críticos..." },
          { icon: "fa-check", text: "Confianza: 94%. Dentro del umbral autónomo L1." }
        ],
        response: "✅ Incidente clasificado como **USER_LOCK — Nivel 1**.\n\nHe consultado SU01 y verificado que el usuario no tiene perfiles críticos. Ejecutaré el desbloqueo autónomamente:\n\n`BAPI_USER_UNLOCK USERNAME='[USER]' CLIENT=100`\n\nEl ticket quedará registrado en el Audit Trail. MTTR estimado: **2 minutos**."
      }],
      "sm50": [{
        thinking: [
          { icon: "fa-magnifying-glass", text: "Clasificando incidente: tipo WORKPROCESS_HANG..." },
          { icon: "fa-server", text: "Conectando con telemetría SM50/SM66 del sistema..." },
          { icon: "fa-clock", text: "Analizando duración y estado del work process..." },
          { icon: "fa-shield-halved", text: "Evaluando impacto: ¿diálogo, background o spool?" }
        ],
        response: "⚠️ Detectado work process en estado **PRIV** durante más de 2h — patrón asociado a memory leak o lock de tabla.\n\nAnálisis completado:\n- **Work Process DIA #4** — PID 93401\n- **Tabla bloqueada**: BSEG\n- **Impacto**: 3 usuarios afectados en cliente 100\n\nAcción recomendada: `SM50_CANCEL PID=93401` + análisis de dump ST22. ¿Autorizo la cancelación del workprocess?"
      }],
      "job background": [{
        thinking: [
          { icon: "fa-magnifying-glass", text: "Clasificando incidente: tipo BACKGROUND_JOB_FAILURE..." },
          { icon: "fa-database", text: "Consultando SM37: log de ejecución del job..." },
          { icon: "fa-file-code", text: "Analizando dump ST22 y syslog del servidor..." },
          { icon: "fa-shield-halved", text: "Evaluando impacto en cierre de período FI..." }
        ],
        response: "🔴 Job **RSUSR003** ha terminado con **ERROR** en cliente 100.\n\nCausa identificada: fallo en autorización objeto S_USER_GRP — el job runner no tiene el perfil actualizado tras el último transport.\n\nPlan de resolución:\n1. `SU01: asignar perfil S_USER_ADM al job runner`\n2. Re-ejecutar job manualmente en SM37\n\nEste incidente requiere **aprobación HITL** (modificación de autorizaciones). Lo he añadido a la bandeja de aprobación."
      }]
    },

    activity: [
      { text: "IncidentBot clasificó y resolvió 14 tickets de reseteo de contraseña autónomamente.", time: "Hace 5 min" },
      { text: "RAG Knowledge Store se actualizó con 3 nuevas notas OSS de SAP.", time: "Hace 12 min" },
      { text: "RootCause Agent identificó un cuello de botella en BD HANA (SM50).", time: "Hace 23 min" },
      { text: "ReleasePilot completó la validación de TR-X901 en entorno QAS.", time: "Hace 31 min" }
    ],

    autoNotifs: [
      { type: 'info',    icon: 'fa-robot',                title: 'IncidentBot activo',        body: 'Iniciando análisis de INC-8845 — SM50 timeout detectado.' },
      { type: 'warning', icon: 'fa-triangle-exclamation', title: 'Umbral de confianza bajo',  body: 'RootCause Agent reporta 68% en INC-8847. Escalando a HITL.' },
      { type: 'success', icon: 'fa-check-circle',         title: 'Transporte validado',       body: 'ReleasePilot: TR-X905 superó todas las validaciones QAS.' },
      { type: 'info',    icon: 'fa-database',             title: 'RAG Knowledge actualizado', body: '4 nuevas notas OSS indexadas en el knowledge store.' },
      { type: 'warning', icon: 'fa-clock',                title: 'SLA en riesgo',             body: 'Ticket INC-8840 lleva 47 min sin resolver. Escalando.' },
      { type: 'success', icon: 'fa-bolt',                 title: '50 tickets resueltos',      body: 'IncidentBot ha alcanzado su hito diario autónomamente.' },
      { type: 'info',    icon: 'fa-code-branch',          title: 'RFC evaluado',              body: 'ChangeAdvisor completó análisis de impacto de RFC-445.' }
    ],

    simSteps: [
      { icon: '🚨', text: 'Orquestador detecta anomalía: bloqueo masivo de usuarios en SID PRD, cliente 500' },
      { icon: '🤖', text: 'IncidentBot Agent activado — iniciando protocolo de diagnóstico autónomo...' },
      { icon: '🔍', text: 'Consultando RAG Knowledge Store + histórico ITSM (127 tickets similares analizados)' },
      { icon: '📊', text: 'Evaluando confianza: 69% — Por debajo del umbral autónomo L2 (>80%)' },
      { icon: '⚖️', text: 'Policy Engine activa regla HITL-P003: impacto en cierre de período → requiere aprobación' },
      { icon: '📬', text: 'Tarea escalada a la Bandeja HITL. Notificación enviada al Operador L3.' }
    ]
  },

  // ==================== ENGLISH ====================
  en: {
    nav_section_perspectives: "PERSPECTIVES",
    nav_dashboard: "General Dashboard",
    nav_hitl: "HITL Governance",
    nav_logs: "Audit Trail",
    nav_section_swarm: "SWARM (AGENTS)",
    nav_agents: "Swarm Monitor",
    nav_chat: "Chat with IncidentBot",
    nav_section_control: "CONTROL",
    nav_sim: "Simulation Mode",
    user_name: "L3 Operator",
    user_role: "SAP AMS Expert",
    search_placeholder: "Search ticket ID, SAP transaction...",
    notif_title: "Real-Time Alerts",
    notif_clear: "Clear all",
    notif_empty: "No alerts",

    page_dashboard_title: "Operational Overview",
    page_dashboard_subtitle: "AI-orchestrated SAP AMS service status",
    kpi_autonomy: "Autonomy Range",
    kpi_autonomy_trend: "+12% this week",
    kpi_mttr: "Average MTTR",
    kpi_mttr_trend: "-45 min (vs Manual)",
    kpi_hitl: "Pending HITL",
    kpi_hitl_trend: "Require manual approval",
    kpi_resolved: "Tickets Resolved Today",
    kpi_resolved_trend: "+23 vs yesterday",
    kpi_agents: "Active Agents",
    kpi_agents_trend: "All operational",
    kpi_tokens: "Token Consumption",
    kpi_tokens_trend: "This month",
    section_trends: "Platform Trends",
    chart_autonomy_title: "Autonomy vs Human Intervention",
    chart_autonomy_period: "Last 7 weeks",
    chart_tickets_title: "Ticket Volume by Agent",
    chart_tickets_period: "This week",
    chart_legend_autonomous_pct: "Autonomous Resolution %",
    chart_legend_human_pct: "Human Intervention %",
    chart_legend_autonomous: "Autonomous",
    chart_legend_hitl: "HITL",
    chart_roi_title: "Cumulative Return on Investment (ROI)",
    chart_module_title: "Cost Distribution by SAP Module",
    chart_legend_human: "Human Cost (Est.)",
    chart_legend_agent: "Agentic Cost",
    mod_others: "Others",
    section_activity: "Recent Audit Trail Activity",

    page_hitl_title: "HITL Approval Queue",
    page_hitl_subtitle: "Risk decisions Level 2/3 requiring human intervention according to the Policy Engine.",
    hitl_empty_title: "Empty queue",
    hitl_empty_msg: "No actions require human intervention.",
    hitl_confidence: "Confidence",
    hitl_ref: "Ref:",
    btn_approve: "Approve",
    btn_reject: "Deny",
    hitl_approved_prefix: "✅ Approved",
    hitl_rejected_prefix: "❌ Denied",
    hitl_action_msg: "the action by",
    hitl_ticket_msg: "for ticket",
    hitl_notif_approved: "HITL Approved",
    hitl_notif_rejected: "HITL Denied",
    hitl_notif_approved_body: "authorized",
    hitl_notif_rejected_body: "rejected",

    hitl_req001_context: "Transport TR-X902 has passed UAT tests. According to the Release Management runbook, it is ready to move to PRD. Manual confirmation required as this is a production environment.",
    hitl_req002_context: "Based on CMDB dependency analysis, this change in the SD module conflicts with a Basis patch in the same maintenance window. I propose deferring this RFC to next Sunday.",
    hitl_req003_context: "User reports SAP 'Account locked' error. Verified via SU01. Level 2 policy requires human approval for resetting passwords of critical users (CFO).",
    hitl_sim_context: "The simulation system has detected a critical scenario: mass user lockout in client 500 (FICO module month-end closing). Policy HITL-P003 requires human approval due to period-close impact.",

    page_logs_title: "Full Audit Trail",
    page_logs_subtitle: "Immutable record of all decisions and actions executed by agents.",
    audit_search_placeholder: "Filter by agent, ticket, action...",
    filter_all_types: "All types",
    filter_autonomous: "Autonomous",
    filter_approved: "HITL Approved",
    filter_rejected: "HITL Denied",
    filter_error: "Error",
    filter_all_agents: "All agents",
    btn_export: "Export CSV",
    th_timestamp: "Timestamp",
    th_agent: "Agent",
    th_ticket: "Ticket",
    th_action: "Action",
    th_type: "Type",
    th_confidence: "Confidence",
    audit_empty: "No records found.",
    audit_export_notif_title: "Export complete",
    audit_export_notif_body: "Audit Trail downloaded as CSV.",
    type_autonomous: "Autonomous",
    type_approved: "Approved",
    type_rejected: "Denied",
    type_error: "Error",

    page_agents_title: "Swarm Monitor",
    page_agents_subtitle: "Real-time status of the multi-agent swarm. Each agent operates autonomously with its own SAP context.",
    metric_tickets: "Today's Tickets",
    metric_autonomy: "Autonomy",
    metric_mttr: "Avg MTTR",
    metric_autonomy_index: "Autonomy index",
    status_active: "Active",
    status_idle: "Standby",
    status_error: "Error",

    agent_incidentbot_desc: "Autonomous classification and resolution of incidents",
    agent_incidentbot_task: "Analyzing <strong>INC-8841</strong> — Mass login error in client 200 (HR module)",
    agent_changeadvisor_desc: "Risk and impact assessment of SAP changes",
    agent_changeadvisor_task: "Running CMDB dependency analysis for <strong>RFC-443</strong>",
    agent_releasepilot_desc: "SAP transport pipeline management and validation",
    agent_releasepilot_task: "In standby — waiting for new transport window on Friday",
    agent_rootcause_desc: "Deep root cause analysis with HANA telemetry",
    agent_rootcause_task: "Correlating SM50/SM66 logs for <strong>INC-8839</strong> — Timeout in FI batch",
    agent_codeguard_desc: "ABAP quality audit and code security",
    agent_codeguard_task: "Scanning <strong>TR-K9005</strong> — Possible inefficient loop in SELECT detected",
    agent_basis_desc: "Technical administration and SAP system health",
    agent_basis_task: "Optimizing HANA memory in <strong>SID PRD</strong> (Node 1)",
    agent_interface_desc: "Monitoring of integrations and interfaces (IDocs, CPI)",
    agent_interface_task: "Reprocessing 12 failed IDocs in <strong>ORD_EXT_04</strong>",

    page_chat_title: "Chat with IncidentBot",
    page_chat_subtitle: "Interact directly with the incident agent. Describe a SAP problem and observe agentic reasoning in action.",
    chat_initial_1: "Hello, I'm <strong>IncidentBot</strong> — autonomous SAP incident management agent.",
    chat_initial_2: "Describe the problem you're experiencing and I'll initiate the agentic analysis and resolution protocol.",
    chat_placeholder: "Describe the SAP incident...",
    chat_chip_1: "🔒 Locked user SU01",
    chat_chip_2: "⚙️ SM50 hung process",
    chat_chip_3: "📋 Failed background job",
    chat_chip_1_msg: "User locked in SAP, transaction SU01",
    chat_chip_2_msg: "Error in SM50: work process in PRIV state for the last 2 hours",
    chat_chip_3_msg: "Background job RSUSR003 failed on client 100",
    thinking_label: "Agentic Reasoning...",

    sim_title: "🤖 Agentic Simulation Center",
    sim_desc: "Select a story to demonstrate the capabilities of the SAP agent swarm.",
    sim_close_btn: "✅ View result in HITL",
    sim_notif_title: "New HITL task",
    sim_notif_body: "Simulation escalated to human intervention.",

    sim_scenarios: [
      {
        id: "hana_crash",
        title: "🚨 Database Crash",
        desc: "Simulate HANA saturation. RootCause agent must investigate and request permission for a restart.",
        icon: "fa-database",
        agent: "RootCause",
        steps: [
          { icon: "⚠️", text: "Telemetry alert: HANA DB SID PRD reports 98% CPU Memory" },
          { icon: "🤖", text: "RootCause Agent activated — running SM50 and ST22 dump analysis..." },
          { icon: "🔍", text: "Correlation complete. Cause: ZFI_POSTING batch process locked." },
          { icon: "⚖️", text: "Policy Engine: 'Node Restart' requires human approval (Critical Risk)" }
        ],
        hitlContext: "HANA DB is on the verge of collapse due to a Z process. RootCause recommends a preventive restart of node 1. Do you authorize this technical operation?"
      },
      {
        id: "release_conflict",
        title: "🚚 Release Conflict",
        desc: "PRD transport attempt during forbidden window. ReleasePilot and ChangeAdvisor intervene.",
        icon: "fa-truck-fast",
        agent: "ReleasePilot",
        steps: [
          { icon: "📦", text: "Request detected: Move TR-K90012 to Production (SID PRD)" },
          { icon: "🛡️", text: "ChangeAdvisor checks dependencies: Collision detected with Basis maintenance" },
          { icon: "⏸️", text: "ReleasePilot blocks transport preventively" },
          { icon: "📬", text: "Sending to HITL for window conflict resolution..." }
        ],
        hitlContext: "A transport has been requested outside the maintenance window. ChangeAdvisor detects a risk of collision with patching tasks. Do you want to force the transport or postpone it?"
      },
      {
        id: "security_cfo",
        title: "🔒 CFO Security Breach",
        desc: "Critical user password reset detected. IncidentBot escalates due to risk policy.",
        icon: "fa-user-shield",
        agent: "IncidentBot",
        steps: [
          { icon: "🚨", text: "Anomaly: Password reset attempt for user 'CFO_PRD' (SU01)" },
          { icon: "🔍", text: "Analyzing context: Request from unusual IP" },
          { icon: "📊", text: "Confidence: 45%. The swarm detects a possible security breach." },
          { icon: "⚖️", text: "Policy Engine: HITL-P002 (VIP Users) activated. Immediate block." }
        ],
        hitlContext: "Attempted access/reset of a critical finance account (CFO). IncidentBot has proactively blocked the account. Confirm block or authorize access?"
      },
      {
        id: "interface_fail",
        title: "🚀 iOps & SecOps Failure",
        desc: "Massive IDoc failure due to inefficient ABAP code saturating HANA memory.",
        icon: "fa-arrows-rotate",
        agent: "InterfaceWatcher",
        steps: [
          { icon: "📡", text: "InterfaceWatcher: 450 IDocs in status 51 (Fail) detected in the 'Sales_Order' channel" },
          { icon: "🛡️", text: "CodeGuard: Scanning process program... Inefficient SQL query in loop detected" },
          { icon: "⚙️", text: "BasisMaster: Alert - SAP Application Server Heap Limit exceeded (HANA Saturation)" },
          { icon: "⚖️", text: "Policy Engine: Intervention needed for emergency stop and code remediation." }
        ],
        hitlContext: "Massive interface failure detected. CodeGuard has identified a performance error in Z code. Authorize job stop and hotfix deployment?"
      }
    ],

    // --- FASE 1 ---
    nav_section_analytics: "ANALYTICS",
    nav_costs: "Costs & Tokens",
    nav_section_platform: "PLATFORM",
    nav_orchestrator: "Orchestrator",
    nav_policy: "Policy Engine",
    nav_logs_explorer: "Log Explorer",
    nav_section_users: "USERS",
    nav_operators: "Operators",
    nav_roles: "Roles & Permissions",
    nav_event_stream: "Event Stream",

    page_events_title: "Real-Time Event Stream",
    page_events_subtitle: "Centralized stream of events and telemetry from SAP systems.",
    th_severity: "Severity",
    th_sid: "SID",
    th_module: "Module",
    th_description: "Description",

    page_costs_title: "Costs & Tokens Monitor",
    page_costs_subtitle: "Financial telemetry and LLM consumption by the agent swarm.",
    cost_total: "Cumulative API Cost",
    cost_tokens: "Tokens Processed (Month)",
    cost_avg: "Average Cost per Ticket",
    cost_budget: "Assigned Budget",
    cost_forecast: "Month-End Forecast",
    cost_per_incident: "Cost per Incident",
    cost_per_transport: "Cost per Transport",
    cost_tokens_per_hour: "Tokens / Hour",
    cost_budget_used: "Budget Used",
    chart_donut_title: "Token Distribution by Agent",
    finops_agent_table_title: "Detailed Consumption by Agent",
    finops_th_agent: "Agent",
    finops_th_tokens_in: "Input Tokens",
    finops_th_tokens_out: "Output Tokens",
    finops_th_cost: "Cost (€)",
    finops_th_pct: "% Total",
    finops_th_cost_ticket: "€ / Ticket",
    finops_th_trend: "WoW Trend",
    finops_ops_table_title: "Unit Cost by SAP Operation",
    finops_ops_th_operation: "SAP Operation",
    finops_ops_th_agent: "Agent",
    finops_ops_th_tokens_avg: "Avg Tokens",
    finops_ops_th_cost_avg: "Avg Cost",
    finops_ops_th_volume: "Volume / Month",
    finops_ops_th_total: "Monthly Total",
    finops_cost_trend_title: "€/Ticket Evolution by Agent (8 weeks)",
    finops_heatmap_title: "Token Consumption Heatmap (Agent × Day)",
    finops_budget_title: "Budget Governance by Agent",
    finops_budget_subtitle: "Set alert thresholds per agent. Actions freeze when the threshold is reached.",
    chart_costs_title: "Token Consumption by Agent",
    chart_costs_period: "Last 30 days",
    chart_ratio_title: "Resolution Cost vs HITL Penalty",
    chart_burn_rate_title: "Monthly Spending Forecast (Burn Rate)",
    agent_cost_tokens: "Tokens",
    agent_cost_euros: "Euros (€)",

    page_orchestrator_title: "Orchestrator & Agent Control",
    page_orchestrator_subtitle: "Supervision and lifecycle control of the agent swarm.",
    orchestrator_status: "Status",
    btn_start: "Start",
    btn_stop: "Stop",
    btn_restart: "Restart",
    modal_stop_title: "Stop Agent",
    modal_stop_desc: "Are you sure you want to stop this agent? This action will interrupt active ticket processing.",
    btn_confirm: "Confirm",
    btn_cancel: "Cancel",

    page_policy_title: "Policy Engine",
    page_policy_subtitle: "Governance rules that determine autonomy and HITL requirements.",
    th_policy: "Policy",
    th_threshold: "Confidence Threshold",
    th_risk: "Risk Level",
    th_active: "Active",
    btn_save: "Save Changes",

    page_logexplorer_title: "Log Explorer",
    page_logexplorer_subtitle: "Raw access to agent audit files.",
    btn_tail: "Tail -f",
    btn_download: "Download .log",

    page_operators_title: "Operator Management",
    page_operators_subtitle: "Administration of the AMS team operating the platform.",
    th_operator: "Operator",
    th_role: "Role",
    th_last_login: "Last Login",
    btn_add_operator: "Add Operator",
    page_roles_title: "Roles & Permissions Matrix",
    page_roles_subtitle: "Role-Based Access Control (RBAC) for platform modules.",

    chatResponseKeys: {
      "su01": true,
      "locked": true,
      "sm50": true,
      "background": true
    },
    chatResponses: {
      default: [{
        thinking: [
          { icon: "fa-magnifying-glass", text: "Analyzing incident description with NLP..." },
          { icon: "fa-database", text: "Querying RAG Knowledge Store (OSS Notes, ITSM history)..." },
          { icon: "fa-sitemap", text: "Verifying CMDB: classification of affected CIs..." },
          { icon: "fa-shield-halved", text: "Evaluating risk level according to Policy Engine..." }
        ],
        response: "I've analyzed the incident. Based on the knowledge store and similar ticket history, the pattern suggests a standard user lockout. I can execute `BAPI_USER_UNLOCK` autonomously if the user is not critical. Can you confirm the affected user does not have the SAP_ALL role or CFO profile?"
      }],
      "su01": [{
        thinking: [
          { icon: "fa-magnifying-glass", text: "Classifying incident: type USER_LOCK..." },
          { icon: "fa-database", text: "Checking SU01: user profile and assigned roles..." },
          { icon: "fa-shield-halved", text: "Verifying policy HITL-P002: confidence threshold for critical users..." },
          { icon: "fa-check", text: "Confidence: 94%. Within autonomous L1 threshold." }
        ],
        response: "✅ Incident classified as **USER_LOCK — Level 1**.\n\nI checked SU01 and confirmed the user has no critical profiles. I will execute the unlock autonomously:\n\n`BAPI_USER_UNLOCK USERNAME='[USER]' CLIENT=100`\n\nThe ticket will be logged in the Audit Trail. Estimated MTTR: **2 minutes**."
      }],
      "locked": [{
        thinking: [
          { icon: "fa-magnifying-glass", text: "Classifying incident: type USER_LOCK..." },
          { icon: "fa-database", text: "Checking SU01: user profile and assigned roles..." },
          { icon: "fa-shield-halved", text: "Verifying policy HITL-P002: confidence threshold for critical users..." },
          { icon: "fa-check", text: "Confidence: 94%. Within autonomous L1 threshold." }
        ],
        response: "✅ Incident classified as **USER_LOCK — Level 1**.\n\nI checked SU01 and confirmed the user has no critical profiles. I will execute the unlock autonomously:\n\n`BAPI_USER_UNLOCK USERNAME='[USER]' CLIENT=100`\n\nThe ticket will be logged in the Audit Trail. Estimated MTTR: **2 minutes**."
      }],
      "sm50": [{
        thinking: [
          { icon: "fa-magnifying-glass", text: "Classifying incident: type WORKPROCESS_HANG..." },
          { icon: "fa-server", text: "Connecting to SM50/SM66 system telemetry..." },
          { icon: "fa-clock", text: "Analyzing work process duration and state..." },
          { icon: "fa-shield-halved", text: "Evaluating impact: dialog, background or spool?" }
        ],
        response: "⚠️ Detected work process in **PRIV** state for over 2h — pattern associated with memory leak or table lock.\n\nAnalysis complete:\n- **Work Process DIA #4** — PID 93401\n- **Locked table**: BSEG\n- **Impact**: 3 users affected on client 100\n\nRecommended action: `SM50_CANCEL PID=93401` + ST22 dump analysis. Shall I authorize the workprocess cancellation?"
      }],
      "background": [{
        thinking: [
          { icon: "fa-magnifying-glass", text: "Classifying incident: type BACKGROUND_JOB_FAILURE..." },
          { icon: "fa-database", text: "Checking SM37: job execution log..." },
          { icon: "fa-file-code", text: "Analyzing ST22 dump and server syslog..." },
          { icon: "fa-shield-halved", text: "Evaluating impact on FI period close..." }
        ],
        response: "🔴 Job **RSUSR003** finished with **ERROR** on client 100.\n\nIdentified cause: authorization failure for object S_USER_GRP — the job runner's profile was not updated after the last transport.\n\nResolution plan:\n1. `SU01: assign profile S_USER_ADM to job runner`\n2. Re-run job manually in SM37\n\nThis incident requires **HITL approval** (authorization modification). I've added it to the approval queue."
      }]
    },

    activity: [
      { text: "IncidentBot classified and resolved 14 password reset tickets autonomously.", time: "5 min ago" },
      { text: "RAG Knowledge Store updated with 3 new SAP OSS notes.", time: "12 min ago" },
      { text: "RootCause Agent identified a HANA DB bottleneck (SM50).", time: "23 min ago" },
      { text: "ReleasePilot completed validation of TR-X901 in QAS environment.", time: "31 min ago" }
    ],

    autoNotifs: [
      { type: 'info',    icon: 'fa-robot',                title: 'IncidentBot active',        body: 'Starting analysis of INC-8845 — SM50 timeout detected.' },
      { type: 'warning', icon: 'fa-triangle-exclamation', title: 'Low confidence threshold',  body: 'RootCause Agent reports 68% on INC-8847. Escalating to HITL.' },
      { type: 'success', icon: 'fa-check-circle',         title: 'Transport validated',       body: 'ReleasePilot: TR-X905 passed all QAS validations.' },
      { type: 'info',    icon: 'fa-database',             title: 'RAG Knowledge updated',     body: '4 new OSS notes indexed in the knowledge store.' },
      { type: 'warning', icon: 'fa-clock',                title: 'SLA at risk',               body: 'Ticket INC-8840 has been unresolved for 47 min. Escalating.' },
      { type: 'success', icon: 'fa-bolt',                 title: '50 tickets resolved',       body: 'IncidentBot has reached its daily milestone autonomously.' },
      { type: 'info',    icon: 'fa-code-branch',          title: 'RFC evaluated',             body: 'ChangeAdvisor completed impact analysis for RFC-445.' }
    ],

    simSteps: [
      { icon: '🚨', text: 'Orchestrator detects anomaly: mass user lockout on SID PRD, client 500' },
      { icon: '🤖', text: 'IncidentBot Agent activated — starting autonomous diagnostic protocol...' },
      { icon: '🔍', text: 'Querying RAG Knowledge Store + ITSM history (127 similar tickets analyzed)' },
      { icon: '📊', text: 'Evaluating confidence: 69% — Below autonomous L2 threshold (>80%)' },
      { icon: '⚖️', text: 'Policy Engine triggers rule HITL-P003: period-close impact → requires approval' },
      { icon: '📬', text: 'Task escalated to HITL queue. Notification sent to L3 Operator.' }
    ]
  },

  // ==================== PORTUGUÊS ====================
  pt: {
    nav_section_perspectives: "PERSPECTIVAS",
    nav_dashboard: "Dashboard Geral",
    nav_hitl: "HITL Governance",
    nav_logs: "Audit Trail",
    nav_section_swarm: "SWARM (AGENTES)",
    nav_agents: "Monitor do Swarm",
    nav_chat: "Chat com IncidentBot",
    nav_section_control: "CONTROLE",
    nav_sim: "Modo Simulação",
    user_name: "Operador L3",
    user_role: "SAP AMS Expert",
    search_placeholder: "Buscar ID de ticket, transação SAP...",
    notif_title: "Alertas em Tempo Real",
    notif_clear: "Limpar tudo",
    notif_empty: "Sem alertas",

    page_dashboard_title: "Visão Geral Operacional",
    page_dashboard_subtitle: "Status do serviço AMS SAP orquestrado por IA",
    kpi_autonomy: "Faixa de Autonomia",
    kpi_autonomy_trend: "+12% esta semana",
    kpi_mttr: "MTTR Médio",
    kpi_mttr_trend: "-45 min (vs Manual)",
    kpi_hitl: "HITL Pendente",
    kpi_hitl_trend: "Requerem aprovação manual",
    kpi_resolved: "Tickets Resolvidos Hoje",
    kpi_resolved_trend: "+23 vs ontem",
    kpi_agents: "Agentes Ativos",
    kpi_agents_trend: "Todos operacionais",
    kpi_tokens: "Consumo de Tokens",
    kpi_tokens_trend: "Este mês",
    section_trends: "Tendências da Plataforma",
    chart_autonomy_title: "Autonomia vs Intervenção Humana",
    chart_autonomy_period: "Últimas 7 semanas",
    chart_tickets_title: "Volume de Tickets por Agente",
    chart_tickets_period: "Esta semana",
    chart_legend_autonomous_pct: "Resolução Autônoma %",
    chart_legend_human_pct: "Intervenção Humana %",
    chart_legend_autonomous: "Autônomo",
    chart_legend_hitl: "HITL",
    chart_roi_title: "Retorno de Investimento (ROI) Acumulado",
    chart_module_title: "Distribuição de Custos por Módulo SAP",
    chart_legend_human: "Custo Humano (Est.)",
    chart_legend_agent: "Custo Agêntico",
    mod_others: "Otros",
    section_activity: "Atividade Recente no Audit Trail",

    page_hitl_title: "Fila de Aprovação HITL",
    page_hitl_subtitle: "Decisões de risco Nível 2/3 que requerem intervenção humana segundo o Policy Engine.",
    hitl_empty_title: "Fila vazia",
    hitl_empty_msg: "Não há ações que requeiram intervenção humana.",
    hitl_confidence: "Confiança",
    hitl_ref: "Ref:",
    btn_approve: "Aprovar",
    btn_reject: "Negar",
    hitl_approved_prefix: "✅ Aprovada",
    hitl_rejected_prefix: "❌ Negada",
    hitl_action_msg: "a ação de",
    hitl_ticket_msg: "para o ticket",
    hitl_notif_approved: "HITL Aprovado",
    hitl_notif_rejected: "HITL Negado",
    hitl_notif_approved_body: "autorizada",
    hitl_notif_rejected_body: "rejeitada",

    hitl_req001_context: "O transporte TR-X902 passou nos testes de UAT. Segundo o runbook de Release Management, está pronto para ser movido para PRD. Solicito confirmação manual por ser um ambiente produtivo.",
    hitl_req002_context: "Com base na análise de dependências (CMDB), esta mudança no módulo SD conflita na mesma janela de manutenção com um patch de Basis. Proponho adiar este RFC para o próximo domingo.",
    hitl_req003_context: "Usuário reporta erro SAP 'Account locked'. Verifiquei via SU01. A política nível 2 requer que um humano aprove o reset de senhas de usuários críticos (CFO).",
    hitl_sim_context: "O sistema de simulação detectou um cenário crítico: bloqueio massivo de usuários no cliente 500 (módulo FICO fechamento mensal). A política HITL-P003 exige aprovação humana pelo impacto no fechamento do período.",

    page_logs_title: "Audit Trail Completo",
    page_logs_subtitle: "Registro imutável de todas as decisões e ações executadas pelos agentes.",
    audit_search_placeholder: "Filtrar por agente, ticket, ação...",
    filter_all_types: "Todos os tipos",
    filter_autonomous: "Autônomo",
    filter_approved: "Aprovado HITL",
    filter_rejected: "Negado HITL",
    filter_error: "Erro",
    filter_all_agents: "Todos os agentes",
    btn_export: "Exportar CSV",
    th_timestamp: "Timestamp",
    th_agent: "Agente",
    th_ticket: "Ticket",
    th_action: "Ação",
    th_type: "Tipo",
    th_confidence: "Confiança",
    audit_empty: "Nenhum registro encontrado.",
    audit_export_notif_title: "Exportação concluída",
    audit_export_notif_body: "Audit Trail baixado em CSV.",
    type_autonomous: "Autônomo",
    type_approved: "Aprovado",
    type_rejected: "Negado",
    type_error: "Erro",

    page_agents_title: "Monitor do Swarm",
    page_agents_subtitle: "Status em tempo real do enxame multiagente. Cada agente opera de forma autônoma com seu próprio contexto SAP.",
    metric_tickets: "Tickets Hoje",
    metric_autonomy: "Autonomia",
    metric_mttr: "MTTR Médio",
    metric_autonomy_index: "Índice de autonomia",
    status_active: "Ativo",
    status_idle: "Standby",
    status_error: "Erro",

    agent_incidentbot_desc: "Classificação e resolução autônoma de incidentes",
    agent_incidentbot_task: "Analisando <strong>INC-8841</strong> — Erro de login massivo no cliente 200 (módulo RH)",
    agent_changeadvisor_desc: "Avaliação de riscos e impacto de mudanças SAP",
    agent_changeadvisor_task: "Executando análise de dependências CMDB para <strong>RFC-443</strong>",
    agent_releasepilot_desc: "Gestão e validação do pipeline de transportes SAP",
    agent_releasepilot_task: "Em standby — aguardando nova janela de transporte de sexta-feira",
    agent_rootcause_desc: "Análise profunda de causa raíz com telemetria HANA",
    agent_rootcause_task: "Correlacionando logs SM50/SM66 para <strong>INC-8839</strong> — Timeout no batch FI",
    agent_codeguard_desc: "Auditoria de qualidade ABAP e segurança de código",
    agent_codeguard_task: "Escaneando <strong>TR-K9005</strong> — Detectado possível loop ineficiente no SELECT",
    agent_basis_desc: "Administração técnica e saúde de sistemas SAP",
    agent_basis_task: "Otimizando memória HANA em <strong>SID PRD</strong> (Nó 1)",
    agent_interface_desc: "Monitoramento de integrações e interfaces (IDocs, CPI)",
    agent_interface_task: "Reprocessando 12 IDocs falhos em <strong>ORD_EXT_04</strong>",

    page_chat_title: "Chat com IncidentBot",
    page_chat_subtitle: "Interaja diretamente com o agente de incidentes. Descreva um problema SAP e observe o raciocínio agêntico em ação.",
    chat_initial_1: "Olá, sou o <strong>IncidentBot</strong> — agente autônomo de gestão de incidentes SAP.",
    chat_initial_2: "Descreva o problema que está experimentando e iniciarei o protocolo de análise e resolução agêntica.",
    chat_placeholder: "Descreva o incidente SAP...",
    chat_chip_1: "🔒 Usuário bloqueado SU01",
    chat_chip_2: "⚙️ SM50 processo travado",
    chat_chip_3: "📋 Job background falhou",
    chat_chip_1_msg: "Usuário bloqueado no SAP, transação SU01",
    chat_chip_2_msg: "Erro no SM50: work process em estado PRIV há 2 horas",
    chat_chip_3_msg: "Falha no job background RSUSR003 no cliente 100",
    thinking_label: "Raciocínio Agêntico...",

    sim_title: "🤖 Centro de Simulação Agêntica",
    sim_desc: "Selecione uma história para demostrar as capacidades do enxame de agentes SAP.",
    sim_close_btn: "✅ Ver resultado no HITL",
    sim_notif_title: "Nova tarefa HITL",
    sim_notif_body: "Simulação escalada para intervenção humana.",

    sim_scenarios: [
      {
        id: "hana_crash",
        title: "🚨 Queda de Banco de Dados",
        desc: "Simula uma saturação no HANA. O agente RootCause deve investigar e pedir permissão para um reinício.",
        icon: "fa-database",
        agent: "RootCause",
        steps: [
          { icon: "⚠️", text: "Alerta de telemetria: HANA DB SID PRD reporta 98% CPU Memory" },
          { icon: "🤖", text: "RootCause Agent ativado — executando análise de logs SM50 e dump ST22..." },
          { icon: "🔍", text: "Correlação concluída. Causa: processo batch ZFI_POSTING bloqueado." },
          { icon: "⚖️", text: "Policy Engine: 'Reinício de Nó' requer aprovação humana (Risco Crítico)" }
        ],
        hitlContext: "HANA DB está à beira do colapso devido a um processo Z. RootCause recomenda um reinício preventivo do nó 1. Autoriza a operação técnica?"
      },
      {
        id: "release_conflict",
        title: "🚚 Conflito de Release",
        desc: "Tentativa de transporte para PRD em janela proibida. ReleasePilot e ChangeAdvisor intervêm.",
        icon: "fa-truck-fast",
        agent: "ReleasePilot",
        steps: [
          { icon: "📦", text: "Solicitação detectada: Mover TR-K90012 para Produção ( SID PRD )" },
          { icon: "🛡️", text: "ChangeAdvisor verifica dependências: Colisão detectada com manutenção Basis" },
          { icon: "⏸️", text: "ReleasePilot bloqueia o transporte preventivamente" },
          { icon: "📬", text: "Enviando para o HITL para resolução de conflito de janela..." }
        ],
        hitlContext: "Um transporte foi solicitado fora da janela. ChangeAdvisor detecta risco de colisão com tarefas de patching. Deseja forçar o transporte ou adiar?"
      },
      {
        id: "security_cfo",
        title: "🔒 Brecha Segurança CFO",
        desc: "Reset de senha de usuário crítico detectado. IncidentBot escala por política de risco.",
        icon: "fa-user-shield",
        agent: "IncidentBot",
        steps: [
          { icon: "🚨", text: "Anomalia: Tentativa de redefinição de senha para o usuário 'CFO_PRD' (SU01)" },
          { icon: "🔍", text: "Analisando contexto: Pedido de IP não habitual" },
          { icon: "📊", text: "Confiança: 45%. O enxame detecta uma possível brecha de segurança." },
          { icon: "⚖️", text: "Policy Engine: HITL-P002 (Usuários VIP) ativada. Bloqueio imediato." }
        ],
        hitlContext: "Tentativa de acesso/reset de conta financeira crítica (CFO). IncidentBot bloqueou a conta preventivamente. Confirmar bloqueio ou autorizar acesso?"
      },
      {
        id: "interface_fail",
        title: "🚀 Falha de iOps & SecOps",
        desc: "Falha maciça de IDocs devido a código ABAP ineficiente que satura a memória HANA.",
        icon: "fa-arrows-rotate",
        agent: "InterfaceWatcher",
        steps: [
          { icon: "📡", text: "InterfaceWatcher: Detectados 450 IDocs em estado 51 (Falha) no canal 'Sales_Order'" },
          { icon: "🛡️", text: "CodeGuard: Escaneando programa de processo... Detectada consulta SQL ineficiente em loop" },
          { icon: "⚙️", text: "BasisMaster: Alerta - SAP Application Server Heap Limit excedido (Saturação HANA)" },
          { icon: "⚖️", text: "Policy Engine: Intervenção necessária para parada de emergência e remediação de código." }
        ],
        hitlContext: "Falha maciça de interfaces detectada. CodeGuard identificou um erro de desempenho no código Z. Autoriza a parada do job e a implementação do hotfix?"
      }
    ],

    // --- FASE 1 ---
    nav_section_analytics: "ANALÍTICA",
    nav_costs: "Custos & Tokens",
    nav_section_platform: "PLATAFORMA",
    nav_orchestrator: "Orquestrador",
    nav_policy: "Policy Engine",
    nav_logs_explorer: "Log Explorer",
    nav_section_users: "USUÁRIOS",
    nav_operators: "Operadores",
    nav_roles: "Roles & Permissões",
    nav_event_stream: "Event Stream",

    page_events_title: "Event Stream em Tempo Real",
    page_events_subtitle: "Fluxo centralizado de eventos e telemetria de sistemas SAP.",
    th_severity: "Severidade",
    th_sid: "SID",
    th_module: "Módulo",
    th_description: "Descrição",

    page_costs_title: "Monitor de Custos & Tokens",
    page_costs_subtitle: "Telemetria financeira e consumo de LLM pelo enxame de agentes.",
    cost_total: "Custo API Acumulado",
    cost_tokens: "Tokens Processados (Mês)",
    cost_avg: "Custo Médio por Ticket",
    cost_budget: "Orçamento Atribuído",
    cost_forecast: "Previsão Fim de Mês",
    cost_per_incident: "Custo por Incidente",
    cost_per_transport: "Custo por Transporte",
    cost_tokens_per_hour: "Tokens / Hora",
    cost_budget_used: "Orçamento Consumido",
    chart_donut_title: "Distribuição de Tokens por Agente",
    finops_agent_table_title: "Consumo Detalhado por Agente",
    finops_th_agent: "Agente",
    finops_th_tokens_in: "Tokens Input",
    finops_th_tokens_out: "Tokens Output",
    finops_th_cost: "Custo (€)",
    finops_th_pct: "% Total",
    finops_th_cost_ticket: "€ / Ticket",
    finops_th_trend: "Tendência WoW",
    finops_ops_table_title: "Custo Unitário por Operação SAP",
    finops_ops_th_operation: "Operação SAP",
    finops_ops_th_agent: "Agente",
    finops_ops_th_tokens_avg: "Tokens Médios",
    finops_ops_th_cost_avg: "Custo Médio",
    finops_ops_th_volume: "Volume / Mês",
    finops_ops_th_total: "Total Mensal",
    finops_cost_trend_title: "Evolução €/Ticket por Agente (8 semanas)",
    finops_heatmap_title: "Heatmap de Consumo (Agente × Dia)",
    finops_budget_title: "Budget Governance por Agente",
    finops_budget_subtitle: "Configure o limiar de alerta por agente. As ações são congeladas ao atingi-lo.",
    chart_costs_title: "Consumo de Tokens por Agente",
    chart_costs_period: "Últimos 30 dias",
    chart_ratio_title: "Custo Resolutivo vs Penalização HITL",
    chart_burn_rate_title: "Previsão de Gastos Mensais (Burn Rate)",
    agent_cost_tokens: "Tokens",
    agent_cost_euros: "Euros (€)",

    page_orchestrator_title: "Orquestrador & Controle de Agentes",
    page_orchestrator_subtitle: "Supervisão e controle do ciclo de vida do enxame de agentes.",
    orchestrator_status: "Status",
    btn_start: "Start",
    btn_stop: "Stop",
    btn_restart: "Restart",
    modal_stop_title: "Parar Agente",
    modal_stop_desc: "Tem certeza de que deseja parar este agente? Esta ação interromperá o processamento de tickets ativos.",
    btn_confirm: "Confirmar",
    btn_cancel: "Cancelar",

    page_policy_title: "Policy Engine",
    page_policy_subtitle: "Regras de governança que determinam a autonomia e requisitos de HITL.",
    th_policy: "Política",
    th_threshold: "Limiar Confiança",
    th_risk: "Nível Risco",
    th_active: "Ativa",
    btn_save: "Salvar Alterações",

    page_logexplorer_title: "Log Explorer",
    page_logexplorer_subtitle: "Acesso puro aos arquivos de auditoria dos agentes.",
    btn_tail: "Tail -f",
    btn_download: "Baixar .log",

    page_operators_title: "Gestão de Operadores",
    page_operators_subtitle: "Administração da equipe AMS que opera a plataforma.",
    th_operator: "Operador",
    th_role: "Role",
    th_last_login: "Último Acesso",
    btn_add_operator: "Adicionar Operador",
    page_roles_title: "Matriz de Roles & Permissões",
    page_roles_subtitle: "Controle de acesso baseado em roles (RBAC) para os módulos da plataforma.",

    chatResponseKeys: {
      "bloqueado": true,
      "su01": true,
      "sm50": true,
      "job background": true
    },
    chatResponses: {
      default: [{
        thinking: [
          { icon: "fa-magnifying-glass", text: "Analisando descrição do incidente com NLP..." },
          { icon: "fa-database", text: "Consultando RAG Knowledge Store (Notas OSS, histórico ITSM)..." },
          { icon: "fa-sitemap", text: "Verificando CMDB: classificação dos CIs afetados..." },
          { icon: "fa-shield-halved", text: "Avaliando nível de risco segundo o Policy Engine..." }
        ],
        response: "Analisei o incidente. Com base no knowledge store e no histórico de tickets similares, o padrão sugere um bloqueio de usuário padrão. Posso executar `BAPI_USER_UNLOCK` de forma autônoma se o usuário não for crítico. Confirma que o usuário afetado não possui o perfil SAP_ALL ou CFO?"
      }],
      "bloqueado": [{
        thinking: [
          { icon: "fa-magnifying-glass", text: "Classificando incidente: tipo USER_LOCK..." },
          { icon: "fa-database", text: "Verificando SU01: perfil do usuário e perfis atribuídos..." },
          { icon: "fa-shield-halved", text: "Verificando política HITL-P002: limiar de confiança para usuários críticos..." },
          { icon: "fa-check", text: "Confiança: 94%. Dentro do limiar autônomo L1." }
        ],
        response: "✅ Incidente classificado como **USER_LOCK — Nível 1**.\n\nVerifiquei o SU01 e confirmei que o usuário não possui perfis críticos. Executarei o desbloqueio de forma autônoma:\n\n`BAPI_USER_UNLOCK USERNAME='[USER]' CLIENT=100`\n\nO ticket será registrado no Audit Trail. MTTR estimado: **2 minutos**."
      }],
      "su01": [{
        thinking: [
          { icon: "fa-magnifying-glass", text: "Classificando incidente: tipo USER_LOCK..." },
          { icon: "fa-database", text: "Verificando SU01: perfil do usuário e perfis atribuídos..." },
          { icon: "fa-shield-halved", text: "Verificando política HITL-P002: limiar de confiança para usuários críticos..." },
          { icon: "fa-check", text: "Confiança: 94%. Dentro do limiar autônomo L1." }
        ],
        response: "✅ Incidente classificado como **USER_LOCK — Nível 1**.\n\nVerifiquei o SU01 e confirmei que o usuário não possui perfis críticos. Executarei o desbloqueio de forma autônoma:\n\n`BAPI_USER_UNLOCK USERNAME='[USER]' CLIENT=100`\n\nO ticket será registrado no Audit Trail. MTTR estimado: **2 minutos**."
      }],
      "sm50": [{
        thinking: [
          { icon: "fa-magnifying-glass", text: "Classificando incidente: tipo WORKPROCESS_HANG..." },
          { icon: "fa-server", text: "Conectando à telemetria SM50/SM66 do sistema..." },
          { icon: "fa-clock", text: "Analisando duração e estado do work process..." },
          { icon: "fa-shield-halved", text: "Avaliando impacto: diálogo, background ou spool?" }
        ],
        response: "⚠️ Work process detectado em estado **PRIV** há mais de 2h — padrão associado a memory leak ou lock de tabela.\n\nAnálise concluída:\n- **Work Process DIA #4** — PID 93401\n- **Tabela bloqueada**: BSEG\n- **Impacto**: 3 usuários afetados no cliente 100\n\nAção recomendada: `SM50_CANCEL PID=93401` + análise de dump ST22. Autorizo o cancelamento do workprocess?"
      }],
      "job background": [{
        thinking: [
          { icon: "fa-magnifying-glass", text: "Classificando incidente: tipo BACKGROUND_JOB_FAILURE..." },
          { icon: "fa-database", text: "Consultando SM37: log de execução do job..." },
          { icon: "fa-file-code", text: "Analisando dump ST22 e syslog do servidor..." },
          { icon: "fa-shield-halved", text: "Avaliando impacto no fechamento do período FI..." }
        ],
        response: "🔴 Job **RSUSR003** terminou com **ERRO** no cliente 100.\n\nCausa identificada: falha de autorização no objeto S_USER_GRP — o job runner não tem o perfil atualizado após o último transporte.\n\nPlano de resolução:\n1. `SU01: atribuir perfil S_USER_ADM ao job runner`\n2. Re-executar job manualmente no SM37\n\nEste incidente requer **aprovação HITL** (modificação de autorizações). Adicionei à fila de aprovação."
      }]
    },

    activity: [
      { text: "IncidentBot classificou e resolveu 14 tickets de redefinição de senha de forma autônoma.", time: "Há 5 min" },
      { text: "RAG Knowledge Store atualizado com 3 novas notas OSS da SAP.", time: "Há 12 min" },
      { text: "RootCause Agent identificou um gargalo no BD HANA (SM50).", time: "Há 23 min" },
      { text: "ReleasePilot concluiu a validação do TR-X901 no ambiente QAS.", time: "Há 31 min" }
    ],

    autoNotifs: [
      { type: 'info',    icon: 'fa-robot',                title: 'IncidentBot ativo',         body: 'Iniciando análise de INC-8845 — timeout SM50 detectado.' },
      { type: 'warning', icon: 'fa-triangle-exclamation', title: 'Limiar de confiança baixo', body: 'RootCause Agent reporta 68% em INC-8847. Escalando para HITL.' },
      { type: 'success', icon: 'fa-check-circle',         title: 'Transporte validado',       body: 'ReleasePilot: TR-X905 passou em todas as validações QAS.' },
      { type: 'info',    icon: 'fa-database',             title: 'RAG Knowledge atualizado',  body: '4 novas notas OSS indexadas no knowledge store.' },
      { type: 'warning', icon: 'fa-clock',                title: 'SLA em risco',              body: 'Ticket INC-8840 está há 47 min sem resolução. Escalando.' },
      { type: 'success', icon: 'fa-bolt',                 title: '50 tickets resolvidos',     body: 'IncidentBot atingiu sua meta diária de forma autônoma.' },
      { type: 'info',    icon: 'fa-code-branch',          title: 'RFC avaliado',              body: 'ChangeAdvisor concluiu análise de impacto do RFC-445.' }
    ],

    simSteps: [
      { icon: '🚨', text: 'Orquestrador detecta anomalia: bloqueio massivo de usuários no SID PRD, cliente 500' },
      { icon: '🤖', text: 'IncidentBot Agent ativado — iniciando protocolo de diagnóstico autônomo...' },
      { icon: '🔍', text: 'Consultando RAG Knowledge Store + histórico ITSM (127 tickets similares analisados)' },
      { icon: '📊', text: 'Avaliando confiança: 69% — Abaixo do limiar autônomo L2 (>80%)' },
      { icon: '⚖️', text: 'Policy Engine ativa regra HITL-P003: impacto no fechamento do período → requer aprovação' },
      { icon: '📬', text: 'Tarefa escalada para a Fila HITL. Notificação enviada ao Operador L3.' }
    ]
  }
};
