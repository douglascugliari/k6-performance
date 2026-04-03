import { Counter, Rate, Trend, Gauge } from "k6/metrics";

// Métricas técnicas customizadas
export const metrics = {
    // Latência por feature de negócio
    checkoutDuration: new Trend("checkout_duration", true),
    searchDuration: new Trend("search_duration", true),

    // Taxa de sucesso de operações críticas
    checkoutSuccessRate: new Rate("checkout_success_rate"),
    loginSuccessRate: new Rate("login_success_rate"),

    // Contadores de erros por categoria
    businessErrors: new Counter("business_errors_total"),
    infraErrors: new Counter("infra_errors_total"),

    // Usuários ativos (Gauge — sobe e desce)
    activeVUs: new Gauge("active_vus"),
};