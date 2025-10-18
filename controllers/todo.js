const moment=require("moment");
const Todo=require("../models/Todo");
const { title } = require("process");

const homeController=async(req,res,next)=>{
    try{
        const todos=await Todo.find({}).sort({createdAt:-1})

            res.locals.moment=moment

        res.render("index",{title:"List ToDo",todos})
    }catch(error){
        res.status(500).json({message:error.message})
    }
}

const addtodoformcontroller=(req,res,next)=>{
     try{
        res.render("addtodo",{title:"add-todo"})
    }catch(error){
        res.status(500).json({message:error.message})
    }
}

const updateformcontroller= async(req,res,next)=>{
     try{
        const { id } = req.params;
        const todo = await Todo.findById(id)
        res.render("updatetodo", { title: "Update ToDo", todo });
    }catch(error){
        res.status(500).json({message:error.message})
    }
}

const deleteformcontroller=(req,res,next)=>{
     try{
        const { id } = req.params;
        res.render("deletetodo",{title:"Delete ToDo",id})
    }catch(error){
        res.status(500).json({message:error.message})
    }
}

const addtodocontroller=async(req,res,next)=>{
     try{
        const {title,desc}=req.body;
        if(!title){
            return res.status(400).json({message:"title is required"})
        }
        const newtodo=new Todo({title,desc})
        await newtodo.save()

        res.redirect("/")
    }catch(error){
        res.status(500).json({message:error.message})
    }
}

const updatetodocontroller=async(req,res,next)=>{
    try{
        const {id}=req.params;
        const {title,desc}=req.body;
        const todo=await Todo.findById(id)

        if(!todo){
            return res.status(404).json({message:"Todo not found"})
        }
        todo.title=title;
        todo.desc=desc;
        await todo.save()

        res.redirect("/");
    }catch(error){
        res.status(500).json({message:error.message})
    }

}

const deletetodoController=async(req,res,next)=>{
     try{
        const{id,confirm}=req.query;

       if(confirm ==="yes"){
        await Todo.findByIdAndDelete(id);
       }
       res.redirect("/")
    }catch(error){
        res.status(500).json({message:error.message})
    }
}


module.exports={homeController,addtodoformcontroller,updateformcontroller,deleteformcontroller,addtodocontroller,updatetodocontroller,deletetodoController}