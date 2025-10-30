
import axios from 'axios';
const WP_URL = process.env.NEXT_PUBLIC_WP_URL;
const API_KEY = process.env.NEXT_PUBLIC_API_KEY;
const client = axios.create({ baseURL: `${WP_URL}/wp-json` });
client.interceptors.request.use(config => { if (API_KEY) config.headers['x-api-key'] = API_KEY; return config; });
export default client;
