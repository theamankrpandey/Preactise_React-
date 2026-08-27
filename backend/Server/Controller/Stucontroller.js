const StuModel = require("../Model/Stumodel")

const dataSave =async (req,res)=>{
    const {N,R,F,C}=req.body
    const student = await StuModel.create({
        Name:N,
        Rollno:R,
        Fees:F,
        City:S
    })
    res.send("data Saved!! ")
}

module.exports={dataSave}