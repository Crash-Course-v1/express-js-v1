const express = require('express');
const app = express();

app.set('view engine', 'ejs')

// app.get('/', (req, res, next) => {
//     res.sendStatus(500)
//     // res.send("<h1>Hello</h1>")
// })

// app.get('/', (req, res, next) => {
//     res.status(404)
//     res.send("<h1>Hello</h1>")
// })

// app.get('/', (req, res, next) => {
//     res.status(500).send('hello Guest!')
// })

// app.get('/', (req, res, next) => {
//     res.status(500).json({message : 'Hello Guest!!!'})
// })

// app.get('/', (req, res, next) => {
//     res.json({message : 'Hello Guest!!!'})
// })

// app.get('/', (req, res, next) => {
//     console.log("here");
//     res.download("server.js")
// })

app.get('/', (req, res, next) => {
    res.render('index', { title : 'created for demo'})
})

// app.get('/users', (req, res) => {
//     res.send('user list')
// })

// app.get('/users/new', (req, res) => {
//     res.send('Create New User')
// })


const userRouter = require('./routes/users');
app.use('/users', userRouter)



app.listen(3000);