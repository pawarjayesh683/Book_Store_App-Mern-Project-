const express = require("express")
const router = express.Router()
const bookModel = require("../models/bookModel");
const { postBook, getBook, getById, putById, deleteById } = require("../controllers/bookController");

router.post("/", postBook);
router.get("/", getBook);
router.get("/:id", getById);      
router.put("/:id", putById);
router.delete("/:id", deleteById);

module.exports = router