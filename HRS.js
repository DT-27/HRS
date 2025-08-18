const express = require ("express");

const ejs   = require("ejs");

const bodyparser = require("body-parser");

const mongoose  = require("mongoose");

const fs = require('fs');
const session = require('express-session');



const app = express();

app.set("views", __dirname + "/views");

     app.use(express.urlencoded({ extended: false }));

     app.set("view engine","ejs");
     app.use(express.static(__dirname + 'startbootstrap-business-frontpage-master/dist/css/'));

     app.use(session({
       secret: 'your-secret-key',
       resave: false,
       saveUninitialized: true
     }));

const users = JSON.parse(fs.readFileSync('user.json', 'utf-8'));

// Temporary storage
let patients = [];

            app.get("/", (req, res) =>{
              res.render("Login");
            });


            app.post("/login", (req,res) =>{

              const { name, email, password } = req.body;
             const user = users.find(u => u.email === email && u.password === password);

             if (user) {
               req.session.doctorName = name; // Save to session
               res.redirect("/records"); // Redirect to the /records page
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
                app.get("/patient/1111", (req,res)=>{
                    res.render("patient_1111");
                });

                app.get("/patient/2222", (req,res)=>{
                    res.render("patient_2222");
                });

                app.get("/patient/3333", (req,res)=>{
                    res.render("patient_3333");
                });

                app.get("/patient/4444", (req,res)=>{
                    res.render("patient_4444");
                });

                app.get("/patient/5555", (req,res)=>{
                    res.render("patient_5555");
                });

            app.get("/records", (req, res) => {
              const doctorName = req.session.doctorName;
              res.render("record", { doctorName, patients });
            });

            app.get("/addpa",(req,res)=>{
             res.render("addpa", { doctorName: req.session.doctorName || "Doctor" });
            })
            app.post("/addpa", (req, res) => {
              const {
                name,
                ID,
                DOB,
                gender,
                bloodType,
                allergies,
                number,
                email,
                visit,
                condition,
                medications,
                history,
                remark,
                status
              } = req.body;

              // Build patient object with unique ID
              const newPatient = {
                id: patients.length + 1,  // unique auto id
                name,
                ID,
                DOB,
                gender,
                bloodType,
                allergies,
                number,
                email,
                visit,
                condition,
                medications: medications ? medications.split(",") : [], // allow list
                history: history ? history.split("\n") : [], // allow list
                remark,
                status
              };

              patients.push(newPatient);

              console.log(" Patient added:", newPatient);

              res.redirect("/records"); // Redirect to records list
            });

            app.get("/patient/:id", (req, res) => {
              const patientId = parseInt(req.params.id);
              const patient = patients.find(p => p.id === patientId);

              if (!patient) {
                console.error(` Patient with ID ${patientId} not found.`);
                return res.status(404).send("Patient not found");
              }

              res.render("patientProfile", { patient, doctorName: req.session.doctorName });
            });


                 const server = app.listen(process.env.PORT || 5000, () => {
                   const port = server.address().port;
                   console.log(`Express is working on port ${port}`);
                 });
