const mongoose = require('mongoose');
const Chat=require("./models/chat.js");

main().then(()=>{
    console.log("conection successfull");
}).catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}
//const Chat=require("./models/chat.js");

main().then(()=>{
    console.log("conection successfull");
}).catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}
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
Chat.insertMany(chatAll);
