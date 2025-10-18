const express=require("express")
const router=express.Router()

const Todo=require("../models/Todo")
const todo=require("../controllers/todo")

router.get("/", todo.homeController)

router.get("/add-todo",todo.addtodoformcontroller)

router.get("/update-todo/:id",todo.updateformcontroller)

router.get("/delete-todo/:id",todo.deleteformcontroller)
router.get("/confirm-delete",todo.deletetodoController)

router.post("/add-todo",todo.addtodocontroller)

router.post("/update-todo/:id",todo.updatetodocontroller)

module.exports=router;