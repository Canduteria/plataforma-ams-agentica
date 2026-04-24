import { apiClient } from './apiClient';
import { mockDatabase } from '../data/mockDatabase';

/**
 * SAP Unified Service Layer
 * This service acts as a bridge between the Frontend and the Backend (BTP / Mock).
 * If no configuration is present, it elegantly falls back to the MockDatabase.
 */

const getSystemConfig = () => {
  // We'll get this from the store/localStorage
  return {
    btpUrl: localStorage.getItem('btp_url') || '',
    authType: localStorage.getItem('btp_auth_type') || 'None',
    isSapBackend: true,
  };
};

export const sapService = {
  // --- 🛰️ TELEMETRY & MONITORING (S/4HANA & HANA) ---
  getDashboardTelemetry: async () => {
    const config = getSystemConfig();
    if (!config.btpUrl) return mockDatabase.agentsData; // Fallback

    try {
      // Example endpoint for S/4 Monitoring OData
      return await apiClient('/sap/opu/odata/sap/Z_TELEMETRY_SRV/TelemetrySet', {}, config);
    } catch (e) {
      console.warn("SAP Integration failed, using Mocks:", e);
      return mockDatabase.agentsData;
    }
  },

  // --- ⚖️ GRC & HITL (Governance) ---
  getPendingApprovals: async () => {
    const config = getSystemConfig();
    if (!config.btpUrl) return mockDatabase.hitlData;

    try {
      // Example integration with SAP GRC Access Control
      return await apiClient('/sap/bc/grc/approvals', {}, config);
    } catch (e) {
      return mockDatabase.hitlData;
    }
  },

  submitDecision: async (id, decision) => {
    const config = getSystemConfig();
    if (!config.btpUrl) return { success: true, id };

    return await apiClient(`/sap/bc/grc/approvals/${id}`, {
      method: 'POST',
      body: JSON.stringify({ decision, timestamp: new Date().toISOString() })
    }, config);
  },

  // --- 📜 AUDIT TRAIL & LOGS ---
  getAuditLogs: async () => {
    const config = getSystemConfig();
    if (!config.btpUrl) return mockDatabase.fullAuditLogs;

    try {
      return await apiClient('/sap/opu/odata/sap/Z_AUDIT_SRV/LogsSet', {}, config);
    } catch (e) {
      return mockDatabase.fullAuditLogs;
    }
  },

  // --- 💰 FINOPS (SAP Ariba / Cost Management) ---
  getCostDistribution: async () => {
    const config = getSystemConfig();
    if (!config.btpUrl) return mockDatabase.sapOperationsData;

    try {
      return await apiClient('/api/v1/finops/costs', {}, config);
    } catch (e) {
      return mockDatabase.sapOperationsData;
    }
  }
};
