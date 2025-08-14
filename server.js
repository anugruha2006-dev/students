const express=require('express');
const app=express();

const dotenv=require('dotenv');
dotenv.config();

const mongoose=require('mongoose')
const port=process.env.port

app.use(express.json());
const student=[{name:'John Doe',
    id:'1',
    age:'20',
    course:'computer science'}
    ,{name:'Jane Smith',
    id:'2',
    age:'22',
    course:'mathematics'
     },
    {name:'Bob Johnson',
    id:'3',
    age:'19',
    course:'physics'
     }]
    app.get('/student',function(req,res){
        res.send(student);
    })
    app.get('/student/:id',function(req,res)
    {
        id=req.params.id
        res.json(student[id-1]);
    })


     app.listen(port,function(){
        console.log(`the server is running on ${port}`)
    })



    
    
