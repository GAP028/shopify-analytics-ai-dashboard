import axios from "axios";

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000/api";

const apiClient = axios.create({
  baseURL: apiBaseUrl,
  timeout: 8000
});

const normalizeApiError = (error, fallbackMessage) => {
  if (error.response?.data?.message) {
    return error.response.data.message;
  }

  if (error.code === "ECONNABORTED") {
    return "Le serveur met trop de temps à répondre.";
  }

  return fallbackMessage;
};

/** @returns {Promise<number>} latence GET /api/health en ms */
export const getHealth = async () => {
  const started = performance.now();
  await apiClient.get("/health");
  return Math.round(performance.now() - started);
};

/**
 * @param {"7" | "30"} [range]
 */
export const getStats = async (range = "7") => {
  try {
    const response = await apiClient.get("/stats", { params: { range } });
    return response.data;
  } catch (error) {
    throw new Error(normalizeApiError(error, "Impossible de charger les statistiques."));
  }
};

export const getProducts = async () => {
  try {
    const response = await apiClient.get("/products");
    return response.data;
  } catch (error) {
    throw new Error(normalizeApiError(error, "Impossible de charger les produits."));
  }
};

/**
 * @param {"7" | "30"} [range]
 */
export const getInsights = async (range = "7") => {
  try {
    const response = await apiClient.get("/insights", { params: { range } });
    return response.data;
  } catch (error) {
    throw new Error(normalizeApiError(error, "Impossible de charger les insights."));
  }
};

export const getApiBaseUrl = () => apiBaseUrl;
