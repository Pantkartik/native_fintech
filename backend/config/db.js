import { neon } from "@neondatabase/serverless"
import dotenv from "dotenv"

dotenv.config()

// creates a sql func for the database creation
export const sql = neon(process.env.DATABASE_URL)
