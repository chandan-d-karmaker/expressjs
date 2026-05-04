const express = require('express');
const app = express();
const port = process.env.PORT || 8000;

app.get('/', (req, res)=>{
    res.send('hello form the express');
})

const users = [
    {id: 1, name: 'John' , email: 'john@example.com'},
    {id: 2, name: 'Jane', email: 'jane@example.com'},
    {id: 3, name: 'Doe', email: 'doe@example.com'},
]

app.get('/users', (req, res)=>{
    res.json(users);
})

app.get('/about', (req, res)=>{
    res.send('hello form the express in users');
})



app.listen(port, ()=>{
    console.log(`server is running w express port: ${port}`);
})