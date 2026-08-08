import "dotenv/config";
import  express from "express"
import { PrismaClient } from "./generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcrypt"


const app = express()
app.use(express.json())


const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!
});

const prisma = new PrismaClient({
  adapter
});


app.get('/users',async(req ,res )=>{
    const user = await prisma.user.findMany ();

    res.json ({
        user
    })
})

app.get('/todos',async (req,res)=>{
    const id = req.body.id

    const todo = await prisma.user.findFirst({
        where : {
            id : id 
        },
        select :{
            username : true,
            password : true
        }
    })
    res.json ({
        todo
    })
})


app.listen (3000);


 async function createUser(){
   const user = await prisma.user.create({
        data : {
            username : "22",
            password : "nuhan",
            age      : 21,
            city     : "chikmagulur"
        }
    })  
 }
 createUser();