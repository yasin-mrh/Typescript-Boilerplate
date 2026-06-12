import http from "http";

import app from "./app.ts";

const PORT = 8000;

const server = http.createServer(app);

server.listen(PORT, () => {
    console.log("Server is started...");
    console.log(`Address: http://localhost:${PORT}`);
});
