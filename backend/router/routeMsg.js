import { Router } from "express";
import {urlencoded} from 'express';
const routeMsg=Router();

const msg=[
    {
        msg:"Hello, How are you?",
        author:"Subham",
        date:new Date()
    },
    {
        msg:"I am fine, Thank you!",
        author:"John",
        date:new Date()
    },
    {
        msg:"Thought for the day",
        author:"GodFather",
        date:new Date()
    }
];

routeMsg.get('/',(req,res) => {
    res.render('allMessage', { Messages: msg });
});

routeMsg.use(urlencoded({ extended: true })); // Middleware to parse URL-encoded bodies
routeMsg.get('/new',(req,res) => {
    res.render('newMessage');
});
routeMsg.post('/new', (req,res) => {
    const { msg: message, author } = req.body;
    msg.push({
        msg: message,
        author: author,
        date: new Date()
    });
    console.log(req.body);
    res.redirect('/message'); 

});  

// routeMsg.post('/new',(req,res)=>{
//     const { msg, author } = req.body; // <-- use 'msg' instead of 'message'
//     msg.push({
//         msg: msg,
//         author: author, 
//         date: new Date()
//     });
//     res.redirect('/message');
// });

export default routeMsg;