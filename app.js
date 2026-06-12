const express = require('express');
const webpush = require('web-push');
const bodyParser = require('body-parser');
const path = require('path');
const { prototype } = require('module');
const app = express();
//set static path
app.use(express.static(path.join(__dirname,"client")));
app.use(bodyParser.json());
const publicVapidKey = 'BCkfAQG7iOGFJOFrOOlj7H3UdQiPW1u_WrW_7iayYdEv7l1Vsn2zE2OFh3YXV5KEG97qKcdMYhyGMG-M4NUubKE';
const privateVapidKey = 'tvythXIRmPoqaH7A4em1D0FiUm24uacgY4KQ7TPyWTQ';
webpush.setVapidDetails('mailto:test@test.com',publicVapidKey,privateVapidKey);
//Subscribe Route
app.post('/subscribe',(req,res)=>{
    //Get pushSubscription object
    const subscription = req.body;
    //send 201 = resource created
    res.status(201).json({});
    //create payload
    const payload = JSON.stringify({title:'push test'});
    webpush.sendNotification(subscription,payload).catch(err=>console.error(err));
});
const port = 5000;
app.listen(port,()=>console.log(`server started on ported  ${port}`))