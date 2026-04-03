
import { UserApi } from "../../api/user-api.js";
import { thresholds } from "../../config/thresholds.js";

export const options = {
    scenarios: {
        smoke: {
            executor: 'constant-vus',
            vus: 1,
            duration: '10s',
        }
    },
    thresholds,
};

export default function () {
    const userApi = new UserApi();
    userApi.listUsers();
}
