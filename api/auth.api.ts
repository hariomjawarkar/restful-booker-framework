import { request } from "@playwright/test";
import dotenv from "dotenv";

dotenv.config();

export async function getToken() {
    const apiContext = await request.newContext();
    const response = await apiContext.post(`${process.env.API_URL}/auth`, {
        data: {
            username: "admin",
            password: "password123"
        },
        headers: {
            "Content-Type": "application/json"
        }
    });

    const responseData = await response.json();
    return responseData.token;
}