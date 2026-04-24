# Agentic SAP AMS Dashboard — MVP on SAP BTP
## Technical Brief for Architecture Review

**Versión:** 1.0  
**Fecha:** 2026-04-21  
**Autor:** NTT DATA AMS Practice  
**Destinatario:** Equipo de Arquitectura SAP BTP  
**Clasificación:** Interno / Confidencial

---

## 1. Resumen Ejecutivo

Este documento describe la hoja de ruta técnica para transformar el mockup de **Agentic SAP AMS Dashboard** en un **MVP productivo desplegado sobre SAP Business Technology Platform (BTP)**. La plataforma orquesta un enjambre de **12 agentes de IA autónomos** especializados en operaciones SAP S/4HANA, con capacidades de Human-in-the-Loop (HITL), auditoría completa, FinOps y gestión de operadores.

### Veredicto de Viabilidad

| Dimensión | Valoración | Observación |
|---|---|---|
| Viabilidad técnica | ✅ Alta | Todos los componentes tienen soporte nativo en BTP |
| Complejidad de integración | ⚠️ Media-Alta | Conectividad RFC/BAPI a S/4HANA requiere diseño cuidadoso |
| Madurez del stack IA en BTP | ✅ Alta | SAP AI Core + GenAI Hub en GA desde 2024 |
| Riesgo de seguridad | ⚠️ Medio | Agentes con acceso a PRD requieren HITL estricto y auditabilidad |
| Tiempo hasta MVP | 🕐 5-7 meses | Con equipo de 4-6 personas |

---

## 2. Arquitectura Target en SAP BTP

### 2.1 Vista de Alto Nivel

```
┌──────────────────────────────────────────────────────────────────────┐
│                        SAP BTP Global Account                        │
│                                                                      │
│  ┌─────────────────────────────────────────────────────────────┐    │
│  │                   Subaccount: AMS-Agentic                   │    │
│  │                                                              │    │
│  │  ┌─────────────┐   ┌──────────────────┐   ┌─────────────┐  │    │
│  │  │  FRONTEND   │   │   BACKEND (CAP)  │   │  AGENTIC    │  │    │
│  │  │             │   │                  │   │   LAYER     │  │    │
│  │  │ SAPUI5/     │◄──►  CAP Node.js     │◄──► SAP AI Core │  │    │
│  │  │ Build Apps  │   │  OData v4 API    │   │ GenAI Hub   │  │    │
│  │  │             │   │  HANA Cloud DB   │   │ (Claude /   │  │    │
│  │  └─────────────┘   │  XSUAA Auth      │   │  GPT-4o)    │  │    │
│  │                    └──────────────────┘   └──────┬──────┘  │    │
│  │                                                   │         │    │
│  │  ┌─────────────┐   ┌──────────────────┐          │         │    │
│  │  │  WORKFLOW   │   │   INTEGRATION    │          │         │    │
│  │  │             │   │                  │          │         │    │
│  │  │ SAP Build   │◄──► SAP Integration  │◄─────────┘         │    │
│  │  │ Process     │   │  Suite (CPI)     │                    │    │
│  │  │ Automation  │   │  Event Mesh      │                    │    │
│  │  │ (HITL)      │   └────────┬─────────┘                    │    │
│  │  └─────────────┘            │                              │    │
│  └──────────────────────────────┼───────────────────────────── ┘   │
│                                 │                                   │
└─────────────────────────────────┼───────────────────────────────────┘
                                  │ RFC / OData / BAPI
                                  ▼
                    ┌─────────────────────────┐
                    │   SAP S/4HANA (On-Prem  │
                    │   o Private Cloud)       │
                    │                         │
                    │  Cloud Connector         │
                    │  RFC Destinations        │
                    │  OData Services          │
                    └─────────────────────────┘
```

### 2.2 Capas de la Arquitectura

#### Capa 1 — Frontend (Presentation)
- **Tecnología:** SAPUI5 + Fiori Elements **o** SAP Build Apps (low-code)
- **Hosting:** SAP BTP, Cloud Foundry (HTML5 Application Repository)
- **Autenticación:** SAP Identity Authentication Service (IAS) + XSUAA
- **Portal:** Embebible en SAP Build Work Zone (Standard Edition)
- **Decisión de diseño:** Migración del mockup HTML/CSS/JS actual a SAPUI5 es directa; Build Apps reduce tiempo si el equipo no tiene experiencia UI5.

#### Capa 2 — Backend (CAP Application)
- **Tecnología:** SAP Cloud Application Programming Model (CAP) — Node.js
- **Runtime:** Cloud Foundry o Kyma (Kubernetes)
- **Base de datos:** SAP HANA Cloud (persistencia de logs, configuración de agentes, auditoria, operadores)
- **API:** OData v4 (consumido por frontend) + REST (consumido por agentes)
- **Responsabilidades:**
  - Gestión de estado de agentes
  - Persistencia de Audit Trail
  - API de configuración HITL
  - FinOps: almacenamiento de métricas de consumo de tokens
  - Gestión de operadores y sus assignments

#### Capa 3 — Agentic Orchestration Layer
- **Tecnología core:** SAP AI Core + **GenAI Hub**
- **Modelo LLM:** Claude 3.5 Sonnet / GPT-4o (disponibles en GenAI Hub)
- **Framework de orquestación:** LangChain (Python) o LlamaIndex, desplegado como servicio en AI Core
- **Patrón:** Multi-agent Swarm con orquestador central
- **Tool Calling:** Cada agente tiene un conjunto de "tools" (funciones) que mapean a BAPIs/RFCs de S/4HANA
- **Memoria:** SAP HANA Cloud Vector Engine para RAG (contexto de tickets históricos, notas OSS, documentación SAP)

**Agentes del MVP (12 total):**

| Agente | Módulo SAP | Tools Principales |
|---|---|---|
| IncidentBot | SM/ITSM | `BAPI_HELPDESK_*`, clasificación LLM |
| ChangeAdvisor | TMS/CTS | `RFC_READ_TABLE` en E070, análisis dependencias |
| ReleasePilot | TMS | `TP_IMPORT_REQUEST`, validación ambientes |
| RootCause | HANA/ST22 | `RFC_GET_DUMP`, análisis ST22/SM21 |
| CodeGuard | ABAP/SCI | `RFC_ABAP_DOCU`, SCI API |
| BasisMaster | Basis | `SXPG_COMMAND_EXECUTE`, métricas HANA |
| InterfaceWatcher | PI/PO/IDoc | `IDOC_READ_COMPLETELY`, monitorización CPI |
| GRCAdvisor | GRC/SU01 | `BAPI_USER_*`, análisis SoD |
| ClosingBot | FI/CO | `BAPI_ACC_*`, FBL3N RFC, OKB9 |
| ProcurementBot | MM | `BAPI_PO_*`, MR11 RFC, MRP alerts |
| PatchAdvisor | Basis/OSS | Note API (OSS/SAP Support Portal), SNOTE RFC |
| MasterDataAgent | MDG | MDG OData APIs, `BAPI_BUPA_*` |

#### Capa 4 — Integración con S/4HANA
- **Conectividad:** SAP Cloud Connector (SCC) — túnel seguro sin abrir puertos en firewall
- **Protocolo principal:** RFC sobre SCC para BAPIs; OData v4 para entidades estándar S/4HANA
- **Servicios a exponer desde S/4HANA:**
  - Custom OData services para operaciones de lectura de alta frecuencia
  - BAPIs estándar SAP para acciones (con autorización Z_AGENT_EXECUTE)
  - SAP Event Mesh: eventos en tiempo real (IDoc errors, system alerts via SM62)
- **Destinations BTP:** Una destination por sistema S/4HANA (DEV/QAS/PRD) con autenticación OAuth2

#### Capa 5 — HITL y Workflow
- **Tecnología:** SAP Build Process Automation (SBPA)
- **Patrón:**
  1. Agente detecta acción de riesgo Alto/Crítico
  2. CAP backend crea tarea de aprobación en SBPA
  3. Notificación push al operador asignado (email + SAP Work Zone inbox)
  4. Operador aprueba/rechaza en < X minutos (SLA configurable)
  5. SBPA callback a CAP → agente ejecuta o descarta acción
- **Escalado automático:** Si no hay respuesta en SLA, escala al siguiente operador disponible

#### Capa 6 — Observabilidad y FinOps
- **SAP AI Launchpad:** Monitorización de deployments de modelos, métricas de inferencia
- **SAP Cloud ALM:** Alertas de salud de la plataforma
- **Custom FinOps en CAP/HANA:** 
  - Interceptor en capa de AI Core para capturar tokens_in / tokens_out por llamada
  - Agregación por agente, operación y día
  - Dashboard existente consume OData API del CAP

---

## 3. Plan de Actividades por Fases

### Fase 0 — Foundations & Architecture (Semanas 1-3)

| Actividad | Responsable | Duración |
|---|---|---|
| Aprovisionamiento BTP subaccount (AI Core, HANA Cloud, CF, SBPA, IAS) | BTP Admin | 3 días |
| Diseño definitivo de arquitectura de datos (HANA Cloud schema) | Arquitecto BTP | 1 semana |
| Definición de roles y autorización SAP S/4HANA para agentes (rol `Z_AGENT_*`) | Basis + Security | 1 semana |
| Setup Cloud Connector + destinations DEV/QAS/PRD | Basis | 3 días |
| Definición de SLAs HITL y matriz de riesgo por acción de agente | Functional Lead | 1 semana |
| Setup repositorio Git + pipeline CI/CD (SAP BTP Continuous Integration) | DevOps | 2 días |

**Entregables:** Architecture Decision Record (ADR), BTP landscape aprovisionado, roles SAP definidos.

---

### Fase 1 — Core Platform (Semanas 4-8)

| Actividad | Responsable | Duración |
|---|---|---|
| Desarrollo CAP application (data model: Agents, Tickets, AuditLog, Operators, FinOps) | Full-Stack Dev | 2 semanas |
| HANA Cloud schema + CDS views | Full-Stack Dev | 1 semana |
| Autenticación: IAS + XSUAA + role collections | BTP Admin + Dev | 3 días |
| Migración frontend mockup → SAPUI5 / Build Apps | Frontend Dev | 3 semanas |
| OData v4 bindings frontend ↔ CAP | Frontend Dev | 1 semana |

**Entregables:** CAP app desplegada, frontend funcional con datos reales de HANA.

---

### Fase 2 — Agentic Layer (Semanas 6-14)

*Puede solaparse con Fase 1 en las últimas semanas.*

| Actividad | Responsable | Duración |
|---|---|---|
| Setup SAP AI Core: resource groups, docker registry, serving | MLOps Engineer | 1 semana |
| Selección y configuración de modelo en GenAI Hub (Claude / GPT-4o) | AI Engineer | 3 días |
| Desarrollo del Orchestrator Agent (routing, intent detection, swarm coordination) | AI Engineer | 2 semanas |
| Desarrollo de tools para S/4HANA (RFC wrappers como LangChain tools) | ABAP + AI Eng | 3 semanas |
| Implementación de los 12 agentes especializados (system prompts + tools + memory) | AI Engineer | 4 semanas |
| RAG setup: indexación de notas OSS, documentación SAP en HANA Vector Engine | AI Engineer | 1 semana |
| Integración agentes ↔ CAP backend (estado, logs, FinOps token tracking) | Full-Stack Dev | 1 semana |

**Entregables:** 12 agentes operativos en AI Core, conectados a S/4HANA DEV, con traza completa en Audit Trail.

---

### Fase 3 — HITL & Governance (Semanas 12-16)

| Actividad | Responsable | Duración |
|---|---|---|
| Diseño de flujos de aprobación en SAP Build Process Automation | BPA Developer | 1 semana |
| Implementación de workflows HITL por nivel de riesgo (Medium/High/Critical) | BPA Developer | 2 semanas |
| Integración CAP ↔ SBPA (trigger + callback) | Full-Stack Dev | 1 semana |
| Notificaciones a operadores (email + Work Zone inbox + Teams/Slack opcional) | Dev | 3 días |
| Testing HITL end-to-end en QAS | QA + Functional | 1 semana |

**Entregables:** Flujos HITL operativos, notificaciones a operadores, escalado automático por SLA.

---

### Fase 4 — FinOps & Observabilidad (Semanas 14-17)

| Actividad | Responsable | Duración |
|---|---|---|
| Interceptor de tokens en capa AI Core (logging por agente/operación) | AI Engineer | 1 semana |
| Agregaciones FinOps en HANA Cloud (heatmap, trend, budget) | Full-Stack Dev | 1 semana |
| Dashboard FinOps conectado a datos reales (sustituye datos mock) | Frontend Dev | 1 semana |
| Alertas de presupuesto (Budget Governance → notificación al responsable) | Dev | 3 días |

**Entregables:** Dashboard FinOps con datos reales, alertas de budget activas.

---

### Fase 5 — Hardening, Testing & Go-Live (Semanas 17-22)

| Actividad | Responsable | Duración |
|---|---|---|
| Penetration testing del API CAP + validación XSUAA scopes | Security | 1 semana |
| Performance testing: latencia agente → S/4HANA PRD | QA | 1 semana |
| UAT con operadores reales (Franc, Maria, Carlos, Ana) | QA + Functional | 2 semanas |
| Documentación de operación y runbooks | Tech Writer | 1 semana |
| Despliegue PRD + hypercare (2 semanas monitorización activa) | DevOps + Team | 2 semanas |

**Entregables:** MVP en producción, documentación completa, KPIs baseline establecidos.

---

## 4. Resumen de Plazos

```
Sem  1  2  3  4  5  6  7  8  9 10 11 12 13 14 15 16 17 18 19 20 21 22
     ├──────────┤
F0   [Foundations]
               ├────────────────┤
F1              [Core Platform       ]
                     ├──────────────────────────────┤
F2               [Agentic Layer                              ]
                                    ├────────────────┤
F3                                  [HITL & Governance    ]
                                             ├──────────┤
F4                                           [FinOps     ]
                                                    ├──────────────────┤
F5                                                  [Testing & Go-Live  ]
```

**Duración total estimada: ~22 semanas (5.5 meses)**  
Con equipo de 6 personas a plena dedicación. Con equipo de 4 personas: ~28 semanas (7 meses).

---

## 5. Equipo Recomendado

| Perfil | Dedicación | Responsabilidades Clave |
|---|---|---|
| Arquitecto BTP Senior | 50% | Decisiones de arquitectura, ADRs, revisión de fases |
| AI / ML Engineer (LangChain + AI Core) | 100% | Agentes, orquestación, RAG, AI Core config |
| Full-Stack Developer (CAP + SAPUI5) | 100% | Backend CAP, HANA schema, frontend SAPUI5 |
| Integration Developer (CPI + RFC) | 100% | Cloud Connector, destinations, wrappers RFC/OData |
| BPA Developer (SBPA) | 50% | Flujos HITL, notificaciones, escalado |
| ABAP Developer / Basis Consultant | 50% | Roles Z_AGENT, BAPIs custom, testing en S/4HANA |

---

## 6. Stack Tecnológico Consolidado

### SAP BTP Services (Necesarios)

| Servicio | Tier | Uso |
|---|---|---|
| SAP AI Core | Extended | Despliegue de agentes LLM |
| SAP AI Launchpad | Standard | Monitorización modelos |
| SAP HANA Cloud | Standard | Persistencia datos + Vector Engine (RAG) |
| SAP Cloud Application Programming Model | Free (framework) | Backend API |
| SAP Build Process Automation | Standard | Flujos HITL |
| SAP Build Work Zone, Standard | Standard | Portal / Launchpad |
| SAP Integration Suite | Standard | Conectividad CPI + Event Mesh |
| SAP Identity Authentication Service | Free (tenant) | Autenticación |
| SAP Cloud Connector | Free (on-prem) | Túnel seguro a S/4HANA |
| SAP BTP Continuous Integration & Delivery | Free | Pipeline CI/CD |

### Tecnologías Open Source / Externas

| Tecnología | Versión | Uso |
|---|---|---|
| LangChain (Python) | ≥ 0.2 | Framework de orquestación multi-agente |
| LangGraph | ≥ 0.1 | Gestión de estado del swarm (grafo de agentes) |
| FastAPI | ≥ 0.110 | API HTTP para serving de agentes en AI Core |
| Docker | - | Containerización de agentes para AI Core |
| Node.js + @sap/cds | ≥ 18 LTS | Runtime CAP backend |
| SAPUI5 | ≥ 1.120 | Frontend |

### Modelos LLM (via GenAI Hub)

| Modelo | Uso Recomendado | Coste Aprox. |
|---|---|---|
| Claude 3.5 Sonnet | Agentes de razonamiento complejo (RootCause, ClosingBot) | ~$3/M tokens in |
| GPT-4o | Agentes de alta velocidad (IncidentBot, InterfaceWatcher) | ~$2.5/M tokens in |
| Claude 3 Haiku | Clasificación rápida / embeddings tasks | ~$0.25/M tokens in |

---

## 7. Riesgos y Mitigaciones

| Riesgo | Probabilidad | Impacto | Mitigación |
|---|---|---|---|
| Latencia LLM > 10s en acciones críticas | Media | Alto | Usar modelos rápidos (Haiku/GPT-4o-mini) para clasificación; reservar Sonnet para análisis profundo |
| Permisos RFC/BAPI insuficientes en PRD | Alta | Alto | Definir rol `Z_AGENT_READ` y `Z_AGENT_EXECUTE` en Fase 0; revisión Security antes de conectar PRD |
| Alucinaciones de agente en acciones destructivas | Baja | Crítico | HITL obligatorio para cualquier acción de escritura en PRD; double-confirmation pattern |
| Coste de tokens desbordando presupuesto | Media | Medio | Budget Governance con alertas al 80%; circuit breaker automático al 95% |
| Rechazo del usuario por autonomía excesiva | Media | Alto | Onboarding progresivo: modo "Suggest Only" en las primeras 4 semanas antes de activar autonomía |
| Disponibilidad del Cloud Connector | Baja | Alto | HA cluster de SCC (activo-activo); health check cada 60s desde Integration Suite |
| Datos sensibles expuestos al modelo LLM | Media | Crítico | PII masking middleware antes de enviar a GenAI Hub; datos de empleados → pseudonimización |

---

## 8. Consideraciones de Seguridad (Mandatorias)

1. **Zero Trust para agentes:** Cada agente tiene sus propias credenciales OAuth2 con scopes mínimos (`Z_AGENT_<MODULE>_READ / EXECUTE`). Ningún agente tiene acceso de superusuario.

2. **Audit Trail inmutable:** Cada acción de agente (incluidas las rechazadas) se persiste en HANA Cloud con timestamp, agente, acción, resultado y operador responsable. No se permite DELETE sobre audit logs.

3. **PII Masking:** Middleware obligatorio entre agentes y GenAI Hub que detecta y pseudonimiza datos personales (nombres, emails, BP numbers) antes del envío al modelo.

4. **HITL no bypasseable:** Las acciones clasificadas como High/Critical tienen HITL hardcodeado en el motor de orquestación, no configurable por los operadores.

5. **Segregación DEV/QAS/PRD:** Los agentes en DEV no tienen acceso a PRD bajo ningún concepto. Destinations separadas con credenciales independientes.

6. **Rotación de credenciales:** Credenciales de RFC/OAuth2 con rotación automática cada 90 días vía SAP Credential Store (servicio BTP).

---

## 9. Estimación de Costes BTP (Referencia)

> *Estimaciones basadas en precios BTP CPEA/BTPEA 2025. Requieren validación con SAP Account Executive.*

| Servicio | Modelo | Estimación Mensual (MVP) |
|---|---|---|
| SAP AI Core (Extended) | Por inferencia | €800 - €2.000 (según volumen de tickets) |
| SAP HANA Cloud | 1 unidad (30 GB) | €600/mes |
| SAP Build Process Automation | Por automation unit | €300 - €500/mes |
| SAP Integration Suite | Standard | €800/mes |
| SAP Build Work Zone | Por usuario | €5-10/usuario/mes |
| SAP BTP CF Runtime | Por GB/hora | €200 - €400/mes |
| **Total plataforma BTP** | | **~€2.700 - €4.300/mes** |
| LLM (GenAI Hub — tokens) | Por token | €1.500 - €3.500/mes (12 agentes, ~250 tickets/día) |
| **Total operación MVP** | | **~€4.200 - €7.800/mes** |

**ROI esperado:** Si el coste humano equivalente (operadores L1/L2) es de €15.000-25.000/mes para el mismo volumen de tickets, el ROI positivo se alcanza desde el primer mes de producción.

---

## 10. Próximos Pasos Recomendados

1. **[ ] Workshop de arquitectura** (2h) con el equipo de arquitectos para validar decisiones de diseño y ajustar el stack según el landscape BTP existente del cliente.

2. **[ ] Discovery de integraciones** (1 semana) con el equipo Basis para inventariar BAPIs/RFCs disponibles en cada módulo SAP y nivel de autorización alcanzable.

3. **[ ] PoC de viabilidad IA** (2 semanas): desplegar IncidentBot en AI Core sobre S/4HANA DEV para validar latencias, calidad de respuesta del modelo y coste real de tokens.

4. **[ ] Definición del Governance Board**: quién aprueba los umbrales HITL, quién gestiona los presupuestos por agente, proceso de onboarding de nuevos agentes.

5. **[ ] Kick-off de Fase 0**: aprovisionamiento del subaccount BTP y definición de roles SAP en paralelo al Workshop de arquitectura.

---

*Documento generado por NTT DATA AMS Practice — Agentic AI Center of Excellence*  
*Para revisión y comentarios, contactar con el equipo de arquitectura AMS.*
