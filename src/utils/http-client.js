import http from "k6/http";
import { check } from "k6";
import { getEnv } from "../config/environments.js";
import { metrics } from "./custom-metrics.js";

const env = getEnv();

export class HttpClient {
    constructor(baseHeaders = {}) {
        this.baseHeaders = {
            "Content-Type": "application/json",
            Accept: "application/json",
            ...baseHeaders,
        };
    }

    #buildUrl(path) {
        return `${env.baseUrl}${path}`;
    }

    #defaultParams(tags = {}) {
        return {
            headers: this.baseHeaders,
            timeout: env.timeout,
            tags,
        };
    }

    #handleResponse(res, expectedStatus = 200) {
        const ok = check(res, {
            [`status is ${expectedStatus}`]: (r) => r.status === expectedStatus,
            "response time < SLA": (r) => r.timings.duration < 2000,
            "has response body": (r) => r.body && r.body.length > 0,
        });

        if (!ok) {
            // Categoriza o erro: infra (5xx) vs negócio (4xx)
            res.status >= 500
                ? metrics.infraErrors.add(1, { endpoint: res.url })
                : metrics.businessErrors.add(1, { endpoint: res.url });
        }

        return res;
    }

    get(path, tags = {}) {
        const res = http.get(this.#buildUrl(path), this.#defaultParams(tags));
        return this.#handleResponse(res);
    }

}