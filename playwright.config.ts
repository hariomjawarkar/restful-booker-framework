import { defineConfig } from "@playwright/test";
import dotenv from "dotenv";

dotenv.config();

export default defineConfig({
    testDir: "./tests",
    retries: 2,
    workers: 2,
    timeout: 90000,
    use: {
        baseURL: process.env.BASE_URL,
        navigationTimeout: 90000,
        headless: true,
        screenshot: "only-on-failure",
        video: "retain-on-failure"
    },
    reporter: [
        ["html"],
        ["allure-playwright"]
    ]
});