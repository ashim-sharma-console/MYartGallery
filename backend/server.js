import express from "express"
import "dotenv/config"
import connectDB from "./database/db.js"
import userRoute from "./routes/userRoutes.js"
import productRoute from './routes/productRoute.js'
import cartRoute from './routes/cartRoute.js'
import cors from "cors"

const app = express()
const PORT = process.env.PORT || 8000

//middlerware
app.use(express.json())
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}))


//useres:=
app.use('/api/v1/user', userRoute)

//products:=
app.use('/api/v1/product', productRoute)

//cart Route:
app.use('/api/v1/cart', cartRoute)


app.use('/api/v1/user', userRoute)

app.listen(PORT, () => {
    connectDB()
    console.log(`Server in running :${PORT}`)
})