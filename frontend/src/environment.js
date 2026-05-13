// FIX 2: Changed IS_PROD to false for local development
// Change to true only when deploying to production
let IS_PROD = false;

const server = IS_PROD
    ? "https://apnacollegebackend.onrender.com"
    : "http://localhost:8000";

export default server;