import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { nextCookies } from "better-auth/next-js";
import { MongoClient } from "mongodb";

const baseURL = process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:3000";

// Reuse the MongoClient across hot reloads in development.
const globalForMongo = globalThis;
const client =
  globalForMongo.__gatewayEduMongoClient ||
  new MongoClient(process.env.DATABASE_URL);

if (process.env.NODE_ENV !== "production") {
  globalForMongo.__gatewayEduMongoClient = client;
}

const db = client.db("gatewayedu");

export const auth = betterAuth({
  baseURL,
  secret: process.env.BETTER_AUTH_SECRET,
  trustedOrigins: [baseURL],
  database: mongodbAdapter(db, { client }),
  emailAndPassword: {
    enabled: true,
  },
  plugins: [nextCookies()],
});
