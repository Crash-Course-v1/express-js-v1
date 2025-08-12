const express = require('express');
const app = express();

app.use(logger)
app.use(express.static('public'))
app.use(express.urlencoded({extended: true}))
app.use(express.json())

app.set('view engine', 'ejs')


// app.get('/', logger, logger, logger, (req, res, next) => {
//     res.render('index', { text : 'created for demo!!!'})
// })

// app.use(logger)

const userRouter = require('./routes/users');
app.use('/users', userRouter)



function logger(req, res, next) {
    console.log(`middleware from server : orginal url : ${req.originalUrl} and method is ${req.method}`)
    next()
}

app.listen(3000);