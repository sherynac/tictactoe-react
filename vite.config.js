const backend = process.env.VITE_BACKEND_URL || "http://localhost:8081";
const proxy = {
  "/api": { target: backend, changeOrigin: true },
  "/ws": { target: backend, ws: true },
};

export default {
  server: { proxy },
  preview: { proxy },
};
