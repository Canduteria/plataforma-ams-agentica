# 🛠️ Catálogo Inicial de "Tools" (Agent Tooling)

Para que un modelo base de Inteligencia Artificial (LLM) se convierta en un **Agente Activo**, debemos proporcionarle "Tools" (Herramientas). A nivel técnico, esto significa enseñarle el esquema JSON de una API de SAP y darle permiso para llamarla cuando lo considere necesario para responder al usuario.

Para limitar el riesgo y el alcance del MVP, se propone habilitar un catálogo cerrado y **predominantemente de solo lectura (Read-Only)**.

## Perfil: Agente Auxiliar de Compras / Supply Chain (Ejemplo MVP)

| ID de la Tool | Nombre de la Función (LLM) | Descripción para el Agente (Prompt) | Backend SAP Asociado (API) | Nivel de Acceso (R/W) | Requerimientos de Seguridad |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `SAP_TOOL_01` | `get_purchase_order_status` | *Obtiene el estado actual, proveedor y fechas de entrega de un Pedido de Compra (PO) indicando su ID.* | S/4HANA OData OData V2 (`API_PURCHASEORDER_PROCESS_SRV`) | 🟢 Solo Lectura (GET) | Principal Propagation (Validar rol de visualizador PO) |
| `SAP_TOOL_02` | `search_vendors_by_material` | *Busca los proveedores homologados para un material específico basándose en su ID o nombre.* | S/4HANA OData V4 (`API_BUSINESS_PARTNER`) | 🟢 Solo Lectura (GET) | Ninguno especial |
| `SAP_TOOL_03` | `get_material_stock` | *Obtiene el inventario en tiempo real (stock disponible) de un material en una planta concreta.* | S/4HANA OData V2 (`API_MATERIAL_STOCK_SRV`) | 🟢 Solo Lectura (GET) | Validar autorización nivel Planta |
| `SAP_TOOL_04` | `generate_sales_report` | *Genera un análisis estadístico de los últimos meses basado en parámetros. (Devuelve un JSON para que UI pinte un gráfico)* | SAP HANA Cloud / CAP Custom View | 🟢 Analítica (GET) | N/A |
| `SAP_TOOL_05` | `create_purchase_requisition` | *Prepara un borrador de Solicitud de Compra (Requisition). **IMPORTANTE:** Esta tool devuelve el borrador, no lo graba en firme.* | S/4HANA OData V2 (`API_PURCHASEREQ_PROCESS_SRV`) | 🟡 Escritura Borrador (POST) | **Human-in-the-Loop:** UI debe mostrar "Confirmar Solicitud". |
| `SAP_TOOL_06` | `approve_workflow_item` | *Aprueba un elemento en la bandeja de entrada del usuario (ej. vacaciones, compras).* | SAP BTP Workflow Service / Task Center | 🔴 Ejecución Final (POST) | **Extrema:** Doble factor o validación UI explícita ("Aprobar de verdad"). |

> [!IMPORTANT]
> **Normativa de Implementación de Tools en el MVP:**
> 1. Ninguna "Tool" con nivel 🔴 (Ejecución Final) puede ser invocada de forma autónoma (en background o Auto-Mode) por el Agente.
> 2. Cada invocación del LLM para el Tool Calling se guardará en un *Audit Log* (Base de datos HANA) para revisar si el modelo está sufriendo "alucinaciones" sistemáticas con parámetros inválidos.
