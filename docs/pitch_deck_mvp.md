# 📊 Pitch Deck: Agentic SAP Dashboard MVP

A continuación se presenta el contenido estructurado para armar la presentación (Slide Deck). Puedes trasladar este texto a tu plantilla corporativa de PowerPoint de NTT DATA, manteniendo la estética de fondo oscuro y degradados azules/cian (#0059b3, #00b3b3) del dashboard original.

````carousel
## Slide 1: Portada
**Título:** Evolución Agentic SAP Dashboard: De Mockup a MVP
**Subtítulo:** Llevando la Inteligencia Artificial Generativa al Core de SAP de forma segura y escalable.
**Logos:** NTT DATA (Esquina superior izquierda) | SAP BTP & SAP GenAI (Esquina inferior derecha)
**Responsable:** [Tu Nombre/Rol]
**Fecha:** [Fecha del pitch]
<!-- slide -->
## Slide 2: El Reto y la Visión
**El Reto:** 
Las interfaces tradicionales de SAP requieren un alto conocimiento técnico y son rígidas. La adopción de IA generativa en procesos corporativos suele frenarse por miedos sobre la seguridad de los datos (fugas a sistemas públicos).

**Nuestra Visión (El Agentic Dashboard):**
Una experiencia de usuario conversacional y proactiva, 100% cloud-native y *premium*. Los usuarios interactúan con sus datos de SAP ERP mediante lenguaje natural, orquestado por agentes inteligentes que operan en un entorno corporativo auditado y seguro.
<!-- slide -->
## Slide 3: Alcance del MVP (Producto Mínimo Viable)
Para garantizar el éxito y la salida a producción en un plazo corto (Ej: 10 semanas), el MVP se centrará en:

*   **Foco Funcional:** 1 a 2 casos de uso críticos (Ej: "Consultas de facturación" o "Aprobación de flujos de trabajo").
*   **Capacidades de los Agentes:** Lectura estructurada (RAG + Data Extraction) y acciones simples con confirmación expresa humana (Human-in-the-Loop).
*   **Infraestructura Target:** SAP BTP Cloud Foundry o Kyma.
*   **Target Users:** Piloto cerrado con un Squad de Key Users predefinido.
<!-- slide -->
## Slide 4: Principios de Arquitectura BTP
Construido siguiendo los estándares *Clean Core* de SAP:

1.  **Seguridad por Diseño:** Uso absoluto de SAP Cloud Identity Services y *Principal Propagation*. El agente actúa en nombre del usuario, sin saltarse permisos.
2.  **Privacidad de Datos IA:** Integración exclusiva mediante **SAP Generative AI Hub**. Ningún dato de cliente de NTT DATA entrenará modelos públicos.
3.  **Modernidad UI:** Desacoplamiento del Backend OData tradicional mediante un Frontend ágil y moderno (React/Next.js) que emula flujos conversacionales fluidos.
4.  **Escalabilidad:** Orquestación basada en microservicios mediante SAP CAP.
<!-- slide -->
## Slide 5: Seguridad y Cumplimiento (Compliance)
Abordando las preocupaciones de nuestro CISO:

*   🔒 **Confidencialidad:** Los prompts viajan en cifrado end-to-end dentro del tenant de BTP.
*   🚦 **Control de API Limits:** El SAP AI Core gestiona el throttling y el control de gasto mediante cuotas estrictas, evitando facturas sorpresa.
*   🛡️ **Human in the Loop (HITL):** Ninguna operación de modificación (POST/PUT/DELETE) sobre S/4HANA se ejecutará de forma autónoma. El dashboard SIEMPRE pedirá a un humano el click final de "Aprobar Ejecución".
<!-- slide -->
## Slide 6: Estimación Inicial y Perfiles del "Squad MVP"
Para alcanzar un piloto productivo proyectamos un equipo Ágil multidisciplinar de alto rendimiento tecnológico (Perfil NTT DATA Syntphony / Digital):

*   1x **Arquitecto SAP BTP / IA** (Definición técnica y aprovisionamiento BTP).
*   1x **Cloud Developer (SAP CAP / LangChain)** (Creación del router de agentes y servicios backend).
*   1x **Frontend Engineer (React/UI)** (Materialización del diseño premium del dashboard).
*   1x **SAP Basis / OData Integrator** (Mapeo de APIs S/4HANA y configuración Cloud Connector).
*   *Soporte a tiempo parcial:* Product Owner.
<!-- slide -->
## Slide 7: Siguientes Pasos
**Llamada a la Acción (Call to Action):**

1.  Aprobación de créditos BTP para configuración del entorno Sandbox.
2.  Designación de los "Key Users" para afinar las User Stories del MVP.
3.  Firma del Catálogo Inicial de "Tools" (APIs a las que el Agente tendrá acceso).
4.  Inicio del Sprint 0 (Aprovisionamiento y POC técnico de conexión LLM-Dashboard).

*¡Gracias!*
````
