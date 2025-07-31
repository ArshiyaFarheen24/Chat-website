const express=require("express");
const app=express();
const path=require("path");
const mongoose = require('mongoose');
const methodOverride = require("method-override");
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,"public")));
const Chat=require("./models/chat.js");
app.use(express.urlencoded({extended:true}));
//const methodOverride = require("method-override");
app.use(methodOverride("_method"));

main().then(()=>{
    console.log("conection successfull");
}).catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}
// let c=new Chat(
//     {
//         from:"arshi",
//         to:"insu",
//         msg:"how are u my dear",
//         created_at:new Date()
//     }
// );
// c.save().then((res)=>{
//     console.log(res);
// });
let chatAll=[
    {
        from:"rohit",
        to:"mohit",
        msg:"hi dude",
        created_at:new Date()
    },
    {
        from:"boby",
        to:"doe",
        msg:"good morning",
        created_at:new Date()
    }
];
//Chat.insertMany(chatAll);
let port=8010;
app.get("/",(req,res)=>
{
    res.send("working");
});
//show posts
app.get("/chats",async (req,res)=>
{
    let a= await Chat.find();
    //console.log(a);
    //res.send("working hey");
    res.render("index.ejs",{ a });
})
//create route
app.get("/chats/new",(req,res)=>
{
    res.render("new.ejs");
})
//edit route
app.get("/chats/:id/edit",async (req,res)=>
{
    let { id } = req.params;
    let chat=await Chat.findById(id);
    res.render("edit.ejs",{ chat })

})
//update route
app.put("/chats/:id",async (req,res)=>
{
    let { id } = req.params;
    let { msg: newMsg }=req.body;
    console.log(newMsg);
    let updateChat=await Chat.findByIdAndUpdate(id,{msg:newMsg},{runValidators:true,new:true});
    console.log(updateChat);
    res.redirect("/chats");
})
//delete route
app.delete("/chats/:id", async (req,res)=>
{
    let { id } = req.params;
    let del=await Chat.findByIdAndDelete(id);
    console.log(del);
    res.redirect("/chats");
})
//add chats to main
app.post("/chats",(req,res)=>
{
    let {from,to,msg}=req.body;
    let newChat=new Chat({
        from:from,
        to:to,
        msg:msg,
        created_at:new Date()
    });
    newChat.save().then((res)=>
    {
        console.log("chat saved");
    }).catch((err)=>
    {
        console.log(err);
    });
    res.redirect("/chats");
});
app.listen(port,(req,res)=>
{
    console.log(`listening at ${port}`);
})