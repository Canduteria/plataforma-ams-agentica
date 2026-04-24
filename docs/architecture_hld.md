# 🏗️ Diagrama de Arquitectura de Alto Nivel (MVP)

Este diagrama ilustra la arquitectura técnica recomendada para desplegar el **Agentic SAP Dashboard** en el ecosistema SAP BTP con un enfoque 100% Cloud-Native y *Clean Core*.

```mermaid
flowchart TD
    %% Estilos Globales (Branding NTT DATA aproximado)
    classDef frontend fill:#003366,stroke:#00b3b3,stroke-width:2px,color:#fff;
    classDef btp fill:#f0f5f9,stroke:#0059b3,stroke-width:2px,color:#333;
    classDef ai fill:#00b3b3,stroke:#003366,stroke-width:2px,color:#fff;
    classDef sap fill:#ccddff,stroke:#0059b3,stroke-width:2px,color:#000;
    classDef user fill:#ffffff,stroke:#00b3b3,stroke-width:3px,color:#003366;

    %% Nodos principales
    U((Usuario / Key User)):::user

    subgraph SAP_BTP [Entorno SAP BTP - Cloud Foundry / Kyma]
        %% Frontend
        UI["Agentic SAP Dashboard\n(React / Next.js / Vite)"]:::frontend
        
        %% Backend App Router / Orchestrator
        CAP{"BFF / Orquestador\n(SAP CAP Node.js / Python)"}:::btp
        
        %% Componentes de Orquestación GenAI
        subgraph LangChain_Graph [Capa Agentica (LangChain/LlamaIndex)]
            Router([Router Agent]):::ai
            AgentL1([Agente L1 Soporte]):::ai
            AgentData([Agente Análisis Datos]):::ai
            Router --> AgentL1
            Router --> AgentData
        end

        %% Servicios Core BTP
        XSUAA[SAP Cloud Identity\n(IAS / XSUAA)]:::sap
        GenAI[(SAP Generative AI Hub)]:::sap
        Dest[SAP Destination Service]:::sap
        HANA[(SAP HANA Cloud\nConfig / Vector DB)]:::sap
    end

    %% Sistemas Backend On-Premise / Cloud
    subgraph SAP_Backend [Sistemas ERP Backend]
        S4[(SAP S/4HANA\nOData APIs)]:::sap
        Success[(SAP SuccessFactors)]:::sap
    end

    %% Relaciones y Flujos de Datos
    U <-->|1. Petición N.L. y Autenticación| UI
    UI <-->|2. Autenticación SSO| XSUAA
    UI <-->|3. Prompt & UI State| CAP
    
    CAP <-->|4. Gestión Identidad Temporal| XSUAA
    CAP <-->|5. Guardado Historial| HANA
    CAP <-->|6. Petición Orquestación| Router
    
    AgentL1 <-->|7. LLM Calls / Tokens| GenAI
    AgentData <-->|7. LLM Calls / Tokens| GenAI

    AgentL1 <-->|8. Tool Calling API request| Dest
    AgentData <-->|8. Tool Calling API request| Dest

    Dest <-->|9. Principal Propagation| S4
    Dest <-->|9. Principal Propagation| Success

    %% Notas Explicativas
    note1>El GenAI Hub enmascara PII y evita\nque los datos entrenen modelos públicos.]
    GenAI -.- note1

    note2>Destination Service asegura conectividad\ny propaga la identidad del usuario logueado\n(Principal Propagation)]
    Dest -.- note2
```

### Componentes Clave:
1. **Frontend (Agentic Dashboard):** La interfaz visual construida en React, donde el usuario visualiza los agentes, flujos e histórico.
2. **SAP CAP (Cloud Application Programming):** Backend For Frontend (BFF) que actúa como puente seguro entre la web, las identidades de usuario (XSUAA) y la lógica de los agentes.
3. **Capa Agentica:** Escrita habitualmente en Python (o TypeScript). Aquí reside el "cerebro", decidiendo a qué agente especialista derivar el *prompt* y qué herramientas (APIs) tiene permitido ejecutar.
4. **SAP Generative AI Hub:** El proxy empresarial hacia modelos fundacionales (GPT-4o, Claude 3.5, Gemini 1.5). Fundamental para cumplir con las políticas de seguridad del cliente.
5. **Destination Service & S/4HANA:** Vía segura para consultar los datos empresariales en tiempo real, asumiendo estrictamente los permisos del usuario final mediante *Principal Propagation*.
