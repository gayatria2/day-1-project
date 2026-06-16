const express=require('express');
const app=express();
// Routes
app.set('view engine','ejs');
app.use(express.static('public'));
app.use(express.urlencoded({extended:true}))
var user=require('./routes/user');
var admin=require('./routes/admin');

app.use('/',user);
app.use('/admin',admin);

app.listen(3000,()=>{
    console.log("Server Run");
})