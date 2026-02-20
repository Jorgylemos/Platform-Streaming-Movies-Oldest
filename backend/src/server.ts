import http from 'node:http';
import { app } from './app';
import { env } from './env';

const server = http.createServer(app)
if (env.NODE_ENV != "test") {
    server.listen(env.PORT, '0.0.0.0', () => {
        console.log(`Listening at port ${env.PORT}`);
    })

    server.on("error", (err) => {
        console.error("Server Error", err);
        process.exit(1);
    })

    process.on("SIGTERM", () => {
        server.close(() => {
            console.log("Proccess Terminated!");
        })
    })

    process.on("SIGINT", () => {
        server.close(() => {
            console.log("Proccess Interrupted!");
            process.exit(0);
        })
    })
}