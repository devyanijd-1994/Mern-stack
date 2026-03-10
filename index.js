import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import bodyParser from "body-parser";

const app = express();
app.use(express.json());
app.use(bodyParser.json());
dotenv.config();

app.get('/', (req, res) => {
    res.send("API is running");
})

mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("Mongo DB connected"))
.catch(err => console.log(err));



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on PORT ${PORT}`)
});