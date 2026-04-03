// Thresholds mapeados a SLOs reais do negócio
export const thresholds = {
    // Latência P95 < 500ms (SLO crítico)
    http_req_duration: ["p(95)<500", "p(99)<1500"],

    // Taxa de falha < 1%
    http_req_failed: ["rate<0.01"],

    // Checks de negócio devem passar > 99%
    checks: ["rate>0.99"],

    // Métricas customizadas por endpoint
    "http_req_duration{endpoint:checkout}": ["p(95)<800"],
    "http_req_duration{endpoint:search}": ["p(95)<300"],
};