import express, { json } from "express";
import dotenv from "dotenv"
import {sql} from "./config/db.js"
dotenv.config()
const app = express()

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

app.get('/', (req, res) => {
    res.send("Hello")
})
// get route for api/user
app.get('/api/transactions/:userid',async(req,res)=>{

    try {
        const userid=req.params;
       const transaction= await sql`
        SELECT * FROM transactions WHERE user_id=${userid} ORDER BY created_at DESC
        `
        res.status(200).json(transaction)
        
    } catch (error) {
        console.log("Error",{message:"INTERNAL ERROR"})
        res.status(500).send("ERROR")
    }
})

// delete route for duplicacy reduction
app.delete('/api/transactions/:id',async (req,res)=>{
    try {
        const {id}= req.params
       const result = await sql`
        DELETE FROM transactions WHERE id=${id} RETURNING *

        `
        if(result.length()===0){
            res.status(404).json({message:"transactions not found"})
        }
        req.status(200).json({message:"Deletion completed!"})
    } catch (error) {
        console.log("Error",{message:"INTERNAL ERROR"})
        res.status(500).send("ERROR")
    }

})
// route for user api transaction
app.post('/api/transactions',async(req,res)=>{
    try {
         const {title,amount,category,user_id}=req.body;
         if(!title || !category || !user_id || amount==undefined){
            res.status(400).send("Something went wrong").log("there is a user error");
         }

         // inserting the transaction of user into the sql
           const transaction = await sql`
            INSERT INTO transactions(user_id,title,amount,category) 
            VALUES(${user_id},${title},${amount},${category})
            RETURNING * 
         ` // THIS MEANS RETURNING EVERY FIELD
         req.status(201).json(transaction[0])

    } catch (error) {
        console.log("Error",{message:"INTERNAL ERROR"})
        res.status(500).send("ERROR")
    }
})

// 
app.get('/api/transactions/summary/:userId',async(req,res)=>{
    try {
        const {userid}= req.params;
        const balanceResult = await sql`
        SELECT COALESCE (SUM(amount),0) as balance FROM transactions WHERE user_id =${userid}
        `
        const incomeResult=await sql`
            SELECT COALENSCE(SUM(amount),0)as income FROM transactions
            WHERE user_id=${userid} AND amount>0
        `
         const expenseResult=await sql`
            SELECT COALENSCE(SUM(amount),0)as expense FROM transactions
            WHERE user_id=${userid} AND amount<0
        `
        res.status(200).json({
            balance:balanceResult[0].balance,
            income:incomeResult[0].income,
            expenses:expenseResult[0].expenses,
        })

        
            
    } catch (error) {
         console.log("Error",{message:"INTERNAL ERROR"})
        res.status(500).send("ERROR")
    }
})
console.log("myport: ",process.env.PORT) // this will give undefined in console to fix this we post to the env



initDB().then(()=>{
    app.listen(PORT,()=>{
        console.log("Server started at port ",PORT)
    })
})