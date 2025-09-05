import express from 'express';
import path from 'path';
import routeMsg from './backend/router/routeMsg.js';

const app=express();
app.set('view engine','ejs');
app.set('views',path.resolve('./views'));
const assetPath=path.resolve('./public');
app.use(express.static(assetPath));
const PORT=process.env.PORT 

app.use('/message',routeMsg);
app.listen(PORT,(err)=>{
    if(err) console.log(err);
    console.log(`Server is running on port ${PORT}`);
})
