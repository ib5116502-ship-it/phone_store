import express from "express";
import path from "path";

import fileUpload from "express-fileupload"
import { fileURLToPath } from "url";

import productRouter from "./src/routes/productRoute.js";
import categoryRouter from "./src/routes/categoryRouter.js";
import userRouter from "./src/routes/userRoute.js";
import cors from "cors"

import connectDB from "./src/config/db.js";


const __filename = fileURLToPath(import.meta.url)
const __dirname  = path.dirname(__filename)


const app = express();
app.use(express.json())
app.use(fileUpload({}))
app.use('/uploads' , express.static(path.resolve(__dirname,"uploads")))
app.use(cors())
connectDB();

app.use("/api/product" , productRouter )
app.use("/api/user" , userRouter )
app.use("/api/category" , categoryRouter )


const PORT = 5000;

app.listen(PORT, () => {
  console.log("Сервер успешно запущен: " + PORT);
});
