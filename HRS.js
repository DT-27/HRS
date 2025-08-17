const express = require ("express");

const ejs   = require("ejs");

const bodyparser = require("body-parser");

const mongoose  = require("mongoose");

const fs = require('fs');


const app = express();

app.set("views", __dirname + "/views");

     app.use(express.urlencoded({ extended: false }));

     app.set("view engine","ejs");
     app.use(express.static(__dirname + 'startbootstrap-business-frontpage-master/dist/css/'));

const users = JSON.parse(fs.readFileSync('user.json', 'utf-8'));

app.get("/", (req, res) =>{
  res.render("Login");
});


app.post("/login", (req,res) =>{

    const { name, email, password } = req.body;

    const user = users.find(u => u.email === email && u.password === password);
  
    if (user) {
      res.render("record",{ doctorName: name });
    } else {
      res.render("Login");
    }
  });


app.get("/register", (req,res)=>{
    res.render("SignIn");
});

app.get("SignIn", (req,res)=>{
res.render("SignIn");
});

app.get("/patient/54321", (req,res)=>{
    res.render("patient_12345");
});

app.get("/records",(req,res)=>{
  res.render("record",{doctorName:drname});
})

app.get("/addpa",(req,res)=>{
res.render("addpa")
})
     const server = app.listen(process.env.PORT || 5000, () => {
       const port = server.address().port;
       console.log(`Express is working on port ${port}`);
     });
