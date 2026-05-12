const express = require('express');
const cors = require('cors')
// ki hoise

const app = express()
const port = process.env.PORT || 5000;

//  middle ware
app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
    res.send('Hello from user server world.')
})

const users = [
    {id: 1, name: 'kamrul hasan', email: 'kamrul@gmal.com'},
    {id: 2, name: 'kamrul hasan', email: 'kamrul@gmal.com'},
    {id: 3, name: 'kamrul hasan', email: 'kamrul@gmal.com'},
]

app.get('/users', (req, res) => {
    res.send(users)
})

app.post('/users', (req, res)=>{
    console.log('data in the request:', req.body);
    

    // add new user
    const newUser = req.body;
    newUser.id = users.length + 1;
    users.push(newUser);

    res.send({success: true, data: newUser, message: 'new user added successfully'})
})

app.get('/products', (req, res) => {
    res.send('Products are jumping up!')
})

app.listen(port, () => {
    console.log(`server running on ${port}`);
})