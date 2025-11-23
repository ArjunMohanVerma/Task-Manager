import express from "express"
import dotenv from "dotenv"
dotenv.config();
import bodyParser from "body-parser";
import todoRoutes from './routes/todoRoute.js';
import userRoute from "./routes/userRoutes.js"
import cors from "cors";
const PORT = process.env.PORT || 5000
import DB from './models/db.js'
DB();

const app =express();
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(express.json());
app.use(bodyParser.json());



app.use("/api/todos", todoRoutes);
app.use("/auth",userRoute);

app.listen(PORT, ()=>{
    console.log("server is running at port 5000");
})