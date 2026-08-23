import express from "express";
const Router=express.Router()


// route for user api transaction
Router.post('/',async(req,res)=>{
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
// get route for api/user
Router.get('/:userid',async(req,res)=>{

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
Router.delete('/:id',async (req,res)=>{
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

// summary route for user 
Router.get('/summary/:userId',async(req,res)=>{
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
export default Router