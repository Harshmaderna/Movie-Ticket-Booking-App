import { createClient } from "redis";


export const redisClient = createClient({
    url: "redis://localhost:6379"
});

redisClient.on("error", (err) => {
    console.log(("Redis Error:", err));
});

export const connectRedis = async () => {
    try {
        await redisClient.connect();
        console.log("Redis connected successfully");
    } catch (error) {
        console.log("Redis connection failed", error.message);
    }
}