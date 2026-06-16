const {Router}=require('express');
var mysql=require('mysql2');
var util=require('util');
var session=require('express-session');
var fileupload=require('express-fileupload');
var bodyparser=require('body-parser');
var fs=require('fs');
var path=require('path');

var router=Router();

var conn=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'root',
    database:'ronaldo'
})

var exe=util.promisify(conn.query).bind(conn);
router.use(session({
    secret:"a2zsecret",
    resave:true,
    saveUninitialized:true
}))
router.use(bodyparser.urlencoded({extended:true}));
router.use(fileupload());

function login_check123(req,res,next){
        // res.send(req.session.id);

    if(req.session.id){
        next();
    }else{
        res.redirect('/admin/login');
    }
}



router.get('/',(req,res)=>{
    res.send("Welcome Admin");
})
router.get('/login',(req,res)=>{
        // res.send(req.session.id);

    // res.send("Welcome Admin login");
    res.render('admin/login.ejs');
})
router.post('/login_check',async(req,res)=>{
    // res.send( req.body);
    var{username,password}=req.body;
    var sql="select * from login where username=? and password=?"
    var data= await exe(sql,[username,password])
    // res.send( data);
    req.session.id=data[0].id;

    if(req.session.id){
         res.redirect('/admin/dashboard'); 

    }else{
        res.redirect('/admin/login')
    }

})
router.get('/logout',(req,res)=>{
    req.session.destroy();
            // res.send(req.session.id);

    res.redirect('/admin/login');
})


router.get('/dashboard',login_check123,(req,res)=>{
    // res.send(req.session.id);
    res.render('admin/dashboard.ejs')
})
router.get('/update_logo',(req,res)=>{
    res.render('admin/update_logo.ejs')
})

router.get('/slider',async(req,res)=>{
    var sql="SELECT *from slider"
     var da= await exe(sql);
    //  res.send(data);
    res.render('admin/slider.ejs',{data:da[0]})
})
router.post('/slider_update',async(req,res)=>{
    // res.send(req.body);
    var{slider_title_first,slider_title_big,slider_typing_sen1,slider_typing_sen2,slider_typing_sen3}=req.body;
    var sql='update  slider set slider_title_first=?,slider_title_big=?,slider_typing_sen1=?,slider_typing_sen2=?,slider_typing_sen3=? where sid=1';
    var da=await exe(sql,[ slider_title_first,slider_title_big,slider_typing_sen1,slider_typing_sen2,slider_typing_sen3]);
    // res.send(da);
    res.redirect('/admin/slider');
})

router.get('/about', async(req, res) => {
     var sql="SELECT *from about"
     var da= await exe(sql);
    res.render('admin/about.ejs',{data:da[0]});
});

router.post('/about_update',(req,res)=>{
    // res.send(req.body);
    //  res.send(req.files);
   var {my_old_photo,my_desc,my_name,my_dob,my_address,my_email,my_phone,my_project} = req.body;
        // res.send(req.files);
        if(req.files){
            var photoname = req.files.my_photo;
            var chengename = Date.now() + "_" + photoname.name;
            const uploadpath = path.join( __dirname, '..', 'public', 'images', chengename); 
            photoname .mv(uploadpath,(err)=>{
            })
        }else{
            var chengename=my_old_photo
        }
      
    

// res.send("err");
var sql = 'update about set my_photo=?, my_desc=?, my_name=?, my_dob=?, my_address=?, my_email=?, my_phone=?, my_project=? where about_id=1';

var da =  exe(sql, [ chengename,my_desc,my_name,my_dob,my_address,my_email,my_phone,my_project]);
res.redirect('/admin/about');
})

router.get('/technology', async(req, res) => {
     var sql="SELECT * from technology";
     var da= await exe(sql);
    //  res.send(da);
    res.render('admin/technology.ejs',{data:da});
});

router.post('/technology_save',(req,res)=>{
    // res.send(req.files);
      var photoname = req.files.technology_logo;
            var chengename = Date.now() + "_" + photoname.name;
            const uploadpath = path.join( __dirname, '..', 'public', 'images', chengename); 

     
            photoname .mv(uploadpath,(err)=>{

                var sql='Insert into technology(technology_logo)values(?)';
                 var da= exe (sql,[chengename]);
                res.redirect('/admin/technology');
            })
        
    
    
               
            })


router.get('/Education',async (req, res) => {
     var sql="SELECT *from edu"
     var da= await exe(sql);
    res.render('admin/Education.ejs',{data:da});
});


router.post('/Education_save' ,(req, res) => {
    // res.send(req.body);
   var d = req.body;


    

    var sql = `INSERT INTO edu(g_year, g_heading, g_desc, g_paragraph) VALUES(?,?,?,?)`;

    var da= exe(sql, [d.g_year, d.g_heading, d.g_desc, d.g_paragraph]);
//   res.send(da);
    res.redirect('/admin/Education');

});

router.get('/Experience',async (req, res) => {
     var sql="SELECT *from experience"
     var da= await exe(sql);
    res.render('admin/Experience.ejs',{data:da});
});

router.post('/Experience_save' ,(req, res) => {
    // res.send(req.body);
   var d = req.body;


    

    var sql = `INSERT INTO experience(p_year, p_heading, p_desc, p_paragraph) VALUES(?,?,?,?)`;

    var da= exe(sql, [d.p_year, d.p_heading, d.p_desc, d.p_paragraph]);
//   res.send(da);
    res.redirect('/admin/Experience');

});

router.get('/Awards',async (req, res) => {
     var sql="SELECT *from awards"
     var da= await exe(sql);
    res.render('admin/Awards.ejs',{data:da});
});

router.post('/Awards_save' ,(req, res) => {
    // res.send(req.body);
   var d = req.body;


    

    var sql = `INSERT INTO awards(f_year, f_heading, f_desc, f_paragraph) VALUES(?,?,?,?)`;

    var da= exe(sql, [d.f_year, d.f_heading, d.f_desc, d.f_paragraph]);
//   res.send(da);
    res.redirect('/admin/Awards');

});
// services

router.get("/service", async (req, res) => {
    var sql = `SELECT * FROM service`;
    var data = await exe(sql);
    var obj = { "service": data }
    res.render("admin/service.ejs",obj );

});


router.post("/save_service", async (req, res) => {

    var d=req.body;

    var { icon, title, description } = req.body;
    var sql = ` INSERT INTO service (icon, title, description)VALUES (?, ?, ?)`;
    await exe(sql, [icon, title, description]);
    res.redirect("/admin/service");

});

            router.get('/Proo',async (req, res) => {
         var sql="SELECT *from proo";
       var da= await exe(sql);
       res.render('admin/Proo.ejs',{data:da});
        });

     router.post('/Proo_save',(req,res)=>{
    // res.send(req.files);
     var d = req.body;

      var photoname = req.files.proo_photo;
            var chengename = Date.now() + "_" + photoname.name;
            const uploadpath = path.join( __dirname, '..', 'public', 'images', chengename); 

     
            photoname .mv(uploadpath,(err)=>{

                var sql='Insert into proo(proo_photo)values(?)';
                 var da=   exe(sql,[chengename]);
                res.redirect('/admin/Proo');
           
            })
     })
    

    
          router.get('/Blog', async(req, res) => {
     var sql="SELECT *from blog";
     var da= await exe(sql);
    res.render('admin/Blog.ejs',{data:da});
});

     
       router.post('/Blog_save',(req,res)=>{
    // res.send(req.files);
     var d = req.body;

      var photoname = req.files.blog_photo;
            var chengename = Date.now() + "_" + photoname.name;
            const uploadpath = path.join( __dirname, '..', 'public', 'images', chengename); 

     
            photoname .mv(uploadpath,(err)=>{

                var sql='Insert into blog(blog_photo,blog_title,description,blog_date,author)values(?,?,?,?,?)';
                 var da=  exe (sql,[chengename,d.blog_title,d.description,d.blog_date,d.author]);
                res.redirect('/admin/Blog');
            })
        
    
    }) 

    // contact

router.get("/contact_info", async (req, res) => {
    var sql = `SELECT * FROM contact_info`;
    var data = await exe(sql);
    var obj = { "contact_info": data };
    res.render("admin/contact_info.ejs", obj);
});

router.post("/save_contact_info", async (req, res) => {
    var { icon, title, details } = req.body;
    var sql = ` INSERT INTO contact_info(icon, title, details)VALUES (?, ?, ?)`;
    await exe(sql, [ icon, title, details]);
    res.redirect("/admin/contact_info");

});

   router.get('/send', async(req, res) => {
     var sql="SELECT *from send";
     var da= await exe(sql);
    res.render('admin/send.ejs',{data:da});
});


   

router.post("/save_send", async (req, res) => {
    var da=req.body;

    var { name, email, sub, mess } = req.body;

    var sql = `
    INSERT INTO send
    (name, email, sub, mess)
    VALUES (?, ?, ?, ?)
    `;

    await exe(sql, [name, email, sub, mess]);

    res.redirect("/admin/send");
});
               
              

     
        


module.exports=router;