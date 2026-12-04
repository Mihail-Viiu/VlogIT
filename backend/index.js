const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const UserDataModel = require('./models/user_data')
const app = express()
app.use(express.json())
app.use(cors())
mongoose.connect("mongodb://127.0.0.1:27017/VlogIT");
app.post('/register', async (req, res) => {
    try {
        const { name, phone, email, password } = req.body;
        const normalizedEmail = email.toLowerCase().trim();
        const normalizedPhone = phone.trim();

        const existingUser = await UserDataModel.findOne({
            $or: [{ email: normalizedEmail }, { phone: normalizedPhone }]
        });

        if (existingUser) {
            if (existingUser.email === normalizedEmail && existingUser.phone === normalizedPhone) {
                return res.status(400).json({ message: "Există deja un cont cu acest email și acest număr de telefon!" });
            }
            if (existingUser.email === normalizedEmail) {
                return res.status(400).json({ message: "Acest email este deja folosit!" });
            }
            if (existingUser.phone === normalizedPhone) {
                return res.status(400).json({ message: "Acest număr de telefon este deja folosit!" });
            }
        }

        const newUser = await UserDataModel.create({
            name: name.trim(),
            phone: normalizedPhone,
            email: normalizedEmail,
            password
        });

        res.status(201).json(newUser);
    } catch (err) {
        res.status(500).json({ message: "Eroare de server", error: err });
    }
});
app.post("/login",(req, res) =>{
    const {email,password} = req.body;
    UserDataModel.findOne({email:email}).then(user => {
        if(user) {
            if(user.password === password) {
                res.status(200).json({ message: "Success!" })
            } else {
                res.status(401).json({ message: "Parola este incorectă!" })
            }
        } else {
            res.status(404).json({ message: "Nu exista un cont cu acest email!" })
        }
    })
})
app.listen(3001, ()=>{
    console.log("Ruleaza serverul")
})