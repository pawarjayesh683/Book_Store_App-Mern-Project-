const express = require("express");
const app = express();
require("dotenv").config();
require("./config/db.js")
const router = require("./routes/booksRoutes.js")
const cors = require("cors")


app.use(cors({
    origin:'http://localhost:5173',
    methods:["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"],
}))

const books = require("./models/bookModel.js")

app.use(express.json());
// app.get("/", (req, res) => {
//     res.send("Hello Jayesh Server has started")
// })

app.use("/api/books", router)


const PORT = process.env.PORT;

app.listen(PORT, () => console.log(`Server runs successfully on http://localhost:${PORT}`));