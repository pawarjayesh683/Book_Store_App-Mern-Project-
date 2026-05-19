const mongoose = require("mongoose");
const URI = process.env.MONGO_LINK;

mongoose.connect(URI)
.then(() => {
    console.log("Data Base Connected Successfully")
})
.catch(() => {
    console.log("Data Base Not Connected Successfully")

})