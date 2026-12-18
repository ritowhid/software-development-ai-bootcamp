import app from "./app";
import config from "./config";
import { initDB } from "./db";

const main = () => {
    initDB();
    app.listen(config.port, () => {
        console.log(`The express server is running on port ${config.port}`);
    });
};

main();