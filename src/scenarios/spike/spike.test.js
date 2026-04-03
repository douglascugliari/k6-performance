
import { UserApi } from "../../api/user-api.js";
import { thresholds } from "../../config/thresholds.js";

export const options = {
    thresholds,
    stages: [
        { duration: "1m", target: 10 }, // baseline
        { duration: "30s", target: 500 }, // spike BRUTAL (0→500 em 30s)
        { duration: "1m", target: 500 }, // sustentado
        { duration: "30s", target: 10 }, // queda brusca
        { duration: "2m", target: 10 }, // recovery monitoring
    ],
};

export default function () {
    const userApi = new UserApi();
    userApi.listUsers();
}