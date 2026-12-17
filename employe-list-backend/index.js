import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import routes from "./routes/route.js";
import cors from "cors";
import employeeRouter from "./routes/employee.js";


dotenv.config();
connectDB();


const app = express();
app.use(cors({
    origin: "*",
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(routes);
app.use("/employee", employeeRouter);




const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${process.env.PORT}`);
    
});