import neon from "@neondatabase/serverless"

import { configDotenv } from "dotenv"


// creates a sql func for the database creation
export const sql=neon(process.env.DATABASE_URL)
