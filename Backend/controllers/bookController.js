const bookModel = require("../models/bookModel");

const postBook = async (req, res) => {
    try {
        const {title, author, publishYear} = req.body;
        if(!title || !author || !publishYear) {
           return res.status(400).send("Send all the feilds: Title, Author and PublishYear")
        }
        const booksData = await bookModel.create({
            title: title,
            author: author,
            publishYear: publishYear
        })

        res.status(201).json({
            success: true,
            data: booksData
        })

    } catch (error) {
        res.status(500).send({message: error.message})
    }
}

const getBook = async (req, res) => {
    try {
        const data = await bookModel.find({});
        res.status(200).json(data)

    } catch (error) {
        res.status(500).send({"message": error})
    }
}

const getById = async (req, res) => {
    try {
        const { id } = req.params;
        const book = await bookModel.findById(id);
        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }
        res.status(200).json(book)
    } catch (error) {
        res.status(500).send(error)
    }
}

const putById = async (req, res) => {
    try {
        const {title, author, publishYear} = req.body;
        if(!title || !author || !publishYear){
           return  res.status(400).send({message:"Send all the required fields"})
        }

        const { id } = req.params;
        const result = await bookModel.findByIdAndUpdate(id, req.body, )
        if(!result){
            return res.status(400).json({message:"Book not Found"})
        }
        res.status(200).send({message:"Book Updated Successfully"})


    } catch (error) {
        res.status(500).send(error)
    }
}


const deleteById = async (req, res) => {
    try {
        const { id } = req.params;
        const deleteData = await bookModel.findByIdAndDelete(id);
        if(!deleteData) {
            return res.status(400).send({message: "Book not found"})
        }
        res.status(200).send({message: "Book Deleted Successfully"})
    } catch (error) {
        res.status(500).send(error)
    }
}


module.exports = {postBook, getBook, getById, putById, deleteById}