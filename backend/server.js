import express, { json } from "express";
import dotenv from "dotenv"
import {sql} from "./config/db.js"
dotenv.config()
const app = express()
import transactionsRoute from "./routes/transactionsRoutes.js"

const PORT = process.env.PORT || 5001
app.use(express.json())

async function initDB() {
    try {
        await sql ` CREATE TABLE IF NOT EXISTS transactions(
        id SERIAL PRIMARY KEY,
        userid VARCHAR(255) NOT NULL,
        title VARCHAR(255) NOT NULL,
        amount DECIMAL(10,2) NOT NULL,
        category VARCHAR(255) NOT NULL,
        created_at DATE NOT NULL DEFAULT CURRENT_DATE
        )
        `
        console.log("Db is initialized")
    } catch (error) {
        console.log("Error init db ",error)
        process.exit(1) // status code 1 means failure and 0 means success

    }
}
app.use("/api/transactions/",transactionsRoute)

console.log("myport: ",process.env.PORT) // this will give undefined in console to fix this we post to the env



initDB().then(()=>{
    app.listen(PORT,()=>{
        console.log("Server started at port ",PORT)
    })
})