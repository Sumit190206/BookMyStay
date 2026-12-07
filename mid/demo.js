const express = require("express");
const app = express();
const port = 4040;
const path = require("path");
const ExpressError = require("./ExpressError");
app.use(express.urlencoded({extended:true}));

app.get("/" ,(req,res)=>{
    res.send("Hello");
});
// app.get("/err" , (req,res)=>{
//     abc = abc;
// })

app.get("/admin" , (req ,res )=>{
    throw new ExpressError(403,"Acciess Denied" );
})
// app.use((err,req,res,next)=>{
//    let(statu , message) = err;
//    res.status(statu).send(message);
// })
app.listen(port,(req,res)=>{
    console.log("App Is working");
})