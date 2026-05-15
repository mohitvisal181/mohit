const express = require('express');

const mongoose = require('mongoose');

const cors = require('cors');

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect('mongodb://127.0.0.1:27017/userdb')
.then(() => console.log("MongoDB Connected"));

const UserSchema = new mongoose.Schema({

    name: String,
    email: String

});

const User = mongoose.model("User", UserSchema);



// Create API
app.post('/adduser', async(req,res)=>{

    const user = new User({
        
        name: req.body.name,
        email: req.body.email

    });

    await user.save();
    res,send("User Added");
});


// Read API
app.get('/users', async(req,res)=>{

    const user = await User.find();
    res.json(users);
});


// Update API
app.put('/update/:id', async(req,res)=>{

    await User.findByIdAndUpdate(req.params.id,{

        name: req.body.name,
        email: req.body.email
    });

    res.send("User Updated");
});


// Delete API
app.delete('/delete/:id', async(req,res)=>{

    await User.findByIdAndDelete(req.params.id);
    res.send("User Deleted");
});


app.listen(3000, ()=>{

    console.log("Server Running on Port 3000");
});



