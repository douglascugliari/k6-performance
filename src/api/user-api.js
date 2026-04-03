
import { HttpClient } from "../utils/http-client.js";

export class UserApi extends HttpClient {

    listUsers() {
        return this.get("/usuarios", { endpoint: "list_users" });
    }

}