require("dotenv").config();
console.log("JWT_SECRET:", process.env.JWT_SECRET);
const app = require("./app");
const pool = require("./config/db");

const PORT = process.env.PORT || 5000;

async function startServer() {
    try {

        await pool.query("SELECT NOW()");

        console.log("✅ Database Connected");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {

        console.log(error);

    }
}

startServer();