const express = require('express');
const app = express();

app.set('view engine', 'ejs')


app.get('/', (req, res, next) => {
    res.render('index', { text : 'created for demo!!!'})
})

app.use(logger)

const userRouter = require('./routes/users');
app.use('/users', userRouter)



function logger(req, res, next) {
    console.log(`orginal url : ${req.originalUrl} and method is ${req.method}`)
    next()
}

app.listen(3000);