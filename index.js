import express from "express"
import mongoose from "mongoose"
import { router } from "./routes/product.route.js"

const app = express()
const port = 8000

// middleware
app.use(express.json())
app.use(express.urlencoded({ extended: false }))

//routes
app.use('/api/products',router)

//connect db 
mongoose.connect('mongodb+srv://aavishkaramrutwar_db_user:SsahW2Ugz5H6pSHB@cluster0.imj0af9.mongodb.net/?appName=Cluster0 ')
    .then(() => {
        console.log('Connected to DB');
        app.listen(port, () => {
            console.log(`Server Running at : http://localhost:${port}`);
        })
    })
    .catch(() => {
        console.log('Connection failed');
    })






