const express=require('express');
var mysql=require('mysql2');
var util=require('util');

var router=express.Router();

var conn=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'root',
    database:'ronaldo'
})
var exe=util.promisify(conn.query).bind(conn);


router.get('/',async(req,res)=>{
    // res.send("Welcome Website");
    var sql="SELECT *from slider"
     var da= await exe(sql);

      var about="SELECT *from about"
     var about_data= await exe(about);

      var technology="SELECT * from technology";
     var technology_data= await exe(technology);

      var sql="SELECT *from edu"
     var edu_data= await exe(sql);

      var experience="SELECT *from experience"
     var experience_data= await exe(experience);

      var awards="SELECT *from awards"
     var awards_data= await exe(awards);
        
         var proo="SELECT *from proo";
       var proo_data= await exe(proo);

       var blog="SELECT *from blog";
     var blog_data= await exe(blog);

      var message="SELECT *from message";
     var message_data= await exe(message);

      var sql12 = `SELECT * FROM contact_info`
    var data12 = await exe(sql12)

      var service = `SELECT * FROM service`;
    var service_data = await exe(service);

      var send="SELECT *from send";
     var send_data= await exe(send);
     
    //  res.send();

    //  res.send(da);
    res.render('user/index',{slider:da[0],about:about_data[0],technology:technology_data,edu:edu_data,experience:experience_data,awards:awards_data,proo:proo_data
        ,blog:blog_data,message:message_data[0],contact_info:data12,service:service_data,send:send_data
    });
})

router.get('/about',(req,res)=>{
    res.send("Welcome Website About");
})

module.exports=router;