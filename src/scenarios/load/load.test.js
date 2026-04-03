
import { UserApi } from "../../api/user-api.js";
import { thresholds } from "../../config/thresholds.js";

export const options = {
    thresholds,
    scenarios: {
        // Cenário 1: Carga constante — simula operação normal
        constant_load: {
            executor: "constant-vus",
            vus: 50,
            duration: "5m",
            tags: { scenario: "constant_load" },
        },

        // Cenário 2: Ramping — simula horário de pico gradual
        ramp_up_load: {
            executor: "ramping-vus",
            startVUs: 0,
            stages: [
                { duration: "2m", target: 100 },  // aquecimento
                { duration: "5m", target: 100 },  // pico sustentado
                { duration: "2m", target: 0 },    // cooldown
            ],
            tags: { scenario: "ramp_up" },
        },

        // Cenário 3: Arrival rate — controla RPS independente de VUs
        arrival_rate: {
            executor: "constant-arrival-rate",
            rate: 200,          // 200 req/s
            timeUnit: "1s",
            duration: "3m",
            preAllocatedVUs: 50,
            maxVUs: 200,
            tags: { scenario: "arrival_rate" },
        },
    },
};


export default function () {
    const userApi = new UserApi();
    userApi.listUsers();
}
