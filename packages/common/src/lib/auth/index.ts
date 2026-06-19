import { betterAuth } from "better-auth";
import { admin } from "better-auth/plugins";
import { Pool } from "pg";

export const auth = betterAuth({
  database: new Pool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    options: "-c search_path=auth,public",
  }),
  emailAndPassword: { enabled: true, autoSignIn: true },
  plugins: [admin()],
  trustedOrigins: [] as string[],
});
if (process.env.NODE_ENV === "development") {
  auth.options.trustedOrigins = ["http://api.localhost.com"];
}
if (process.env.NODE_ENV === "production") {
  auth.options.trustedOrigins = [
    "https://www.app.com",
    "https://admin.app.com",
    "https://api.app.com",
  ];
}
export type Session = typeof auth.$Infer.Session;
