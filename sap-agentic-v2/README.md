# Agentic SAP Dashboard v2 (React + Vite)

Una plataforma de orquestación de agentes IA para entornos SAP S/4HANA y GRC, rediseñada para ofrecer una experiencia premium, escalable y lista para la integración empresarial.

## 🚀 Características Clave

- **Dashboard de Autonomía**: Visualización en tiempo real del ratio de resolución autónoma vs manual mediante **Chart.js**.
- **Chat Agéntico Live**: Interacción con agentes LLM (OpenAI/Anthropic) con soporte de Markdown completo y visualización de pasos de razonamiento ("Thinking Steps").
- **Gobernanza HITL (Human-In-The-Loop)**: Bandeja de entrada para decisiones de alto riesgo inyectadas desde el sistema de orquestación.
- **Modo Simulación**: Escenarios predefinidos (ataques, fallos de sistema) que inyectan eventos reales en la plataforma y activan el **"Modo Crítico"** (UI Roja).
- **SAP BTP Integration Ready**: Arquitectura desacoplada mediante una capa de servicios (`sapService`) preparada para conectar con SAP Business Technology Platform vía OData/REST.

## 🏗️ Arquitectura Técnica

- **Frontend**: React 18 con Vite para una recarga ultrarrápida (HMR).
- **Estado Global**: **Zustand** para una gestión de datos centralizada y eficiente.
- **Estilos**: **Tailwind CSS v4** con un sistema de diseño oscuro premium y efectos de glassmorphism.
- **Capa de Servicios**:
  - `apiClient.js`: Cliente base con soporte para OAuth, Basic Auth y tokens CSRF de SAP.
  - `sapService.js`: Capa de abstracción que maneja el fallback inteligente entre Mocks y sistemas SAP reales.

## 🛠️ Configuración Inicial

1. **Instalación**:
   ```bash
   npm install
   ```
2. **Desarrollo**:
   ```bash
   npm run dev
   ```
3. **Configuración de APIs**:
   - Accede al icono de **Settings** en la barra superior.
   - Pestaña **AI Orchestration**: Introduce tu OpenAI/Anthropic API Key.
   - Pestaña **SAP Integration**: Configura los endpoints de tu Gateway de SAP BTP.

## 📁 Estructura del Proyecto

- `src/views/`: Vistas de la aplicación (Dashboard, Audit, HITL, etc.).
- `src/components/`: Componentes UI reutilizables y gráficos.
- `src/store/`: Estado global de Zustand.
- `src/services/`: Capa de integración con APIs externas y SAP.
- `src/data/`: Bases de datos simuladas (Mocks) y traducciones.

---

Desarrollado para el ecosistema de **SAP AMS** con un enfoque en la excelencia visual y operativa.
