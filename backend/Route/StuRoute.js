const express = require(express)
const route = express.Router()
const StuController = require("../Server/Controller/Stucontroller")

route.get("save/", StuController.dataSave)