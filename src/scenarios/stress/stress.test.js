import { UserApi } from "../../api/user-api.js";
import { thresholds } from "../../config/thresholds.js";

export const options = {
    thresholds,
    stages: [
        { duration: "2m", target: 100 }, // carga normal
        { duration: "5m", target: 100 },
        { duration: "2m", target: 200 }, // acima do normal
        { duration: "5m", target: 200 },
        { duration: "2m", target: 300 }, // início do stress
        { duration: "5m", target: 300 },
        { duration: "2m", target: 400 }, // stress elevado
        { duration: "5m", target: 400 },
        { duration: "5m", target: 0 }, // recovery
    ],
};

export default function () {
    const userApi = new UserApi();
    userApi.listUsers();
}