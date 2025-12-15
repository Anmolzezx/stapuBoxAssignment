import axios from "axios";
import { ENV } from "../../env"
import { getToken } from "../helpers/tokenStorage";

const apiClient = axios.create({
    baseURL: ENV.BASE_URL,
    headers: {
        'Content-Type': 'application/json',
        'X-Api-Token': ENV.API_TOKEN,
    }
})

apiClient.interceptors.request.use(async (config) => {
    const token = await getToken();
    if(token) {
        config.headers.Authorization = `Bearer ${token}`;

    }
    return config;
})

export default apiClient;