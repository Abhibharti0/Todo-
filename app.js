const express=require("express")
const path=require("path");
const bodyParser=require("body-parser")
const todoRoutes=require("./routes/todo")
const connectMongodb = require("./init/mongodb");
const { constants } = require("buffer");
const dotenv=require("dotenv")

//enviroment variable
dotenv.config()

console.log(process.env.NAME)

const app=express();

connectMongodb();



app.set("view engine","ejs")
app.use(express.static(path.join(__dirname,"public")))
app.use(bodyParser.urlencoded({extended:true}))

app.use("/",todoRoutes)


module.exports=app;