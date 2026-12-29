const express = require("express");
const app = express();
const port = 8080 ; 
const path = require("path");
const methodOverride = require('method-override')

const { v4: uuidv4 } = require('uuid');

app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(methodOverride("_method"))

app.set("view engine", "ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));

app.listen(port,() => {
console.log("app listening on port", port);
});
 
let posts = [
    {
      id :  uuidv4() ,
      username : "Aayush Raj",
      content : "I Love Coding"
    },
    {
      id : uuidv4(),
      username : "Rudra Pandey",
      content : "Business me bhut paisa h"
    },
    {
      id : uuidv4(),
      username : "Uttam Pandey",
      content : "Do number kaam me jo mja h wo business me kha"
    },
];

app.get("/posts" , (req,res) => {
    res.render("index.ejs" , {posts}); 
});

app.get("/posts/new",(req,res) =>{
  res.render("new.ejs");
});

app.post("/posts" , (req,res) => {
  let {username,content} = req.body;
  let id = uuidv4();
  posts.push({username,content,id});
  res.redirect("/posts");
});

app.get("/posts/:id" , (req,res) =>{
  let {id} = req.params ;
  let post = posts.find((p) => id === p.id);
  res.render("show.ejs" , {post});
});

app.patch("/posts/:id" , (req,res)=>{
   let {id} = req.params ;
   let post = posts.find((p) => id === p.id);
   post.content = req.body.content ;
   res.redirect("/posts");
});

app.get("/posts/:id/edit" , (req,res)=>{
    let {id} = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("edit.ejs",{post});
    
});

app.delete("/posts/:id" , (req,res)=>{
    let {id} = req.params;
    posts = posts.filter((p) => id !== p.id);
    res.redirect("/posts");
});