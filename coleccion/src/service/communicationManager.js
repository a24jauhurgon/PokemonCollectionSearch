import axios from "axios";

const apiClient = axios.create({
    baseURL: 'https://pokeapi.co/',
    timeout: 10000,
});

apiClient.interceptors.response.use(
    (res) => res.data,
    (err) => {
        console.error('API call error:', err);
        return Promise.reject(err);
    }
);

export default apiClient;