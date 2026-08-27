const { default: mongoose } = require("mongoose");

const StuModel = new mongoose.Schema({
    Name:String,
    Rollno:Number,
    Fees:Number,
    City:String
})
const Student = mongoose.model("Student",StuModel);
module.exports = Student;