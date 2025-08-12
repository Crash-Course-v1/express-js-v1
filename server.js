const express = require('express');
const app = express();

app.set('view engine', 'ejs')

app.get('/', (req, res, next) => {
    res.render('index', { text : 'created for demo!!!'})
})

const userRouter = require('./routes/users');
app.use('/users', userRouter)

app.listen(3000);