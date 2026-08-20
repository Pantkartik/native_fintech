import express from "express";
import dotenv from "dotenv"
const app = express()

const PORT = process.env.PORT || 5001
dotenv.config()

app.get('/', (req, res) => {
    res.send("Hello")
})

console.log("myport: ",process.env.PORT) // this will give undefined in console to fix this we post to the env

app.listen(PORT, () => {
    console.log("Server is up and running at port ",PORT)
})
