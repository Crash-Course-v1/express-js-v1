const express = require('express');
const router = express.Router();

router.use(Routeslogger)

router.get('/', (req, res) => {
    console.log(`req.query.name : ${req.query.name}`);
    res.send('user list')
})

// router.get('/new', (req, res) => {
//     res.send('Create New User')
// })

router.get('/new',(req, res) => {
    res.render('users/new', {firstName : 'test'})
})

router.post('/', (req, res) => {
    console.log(`req.body.firstName : ${req.body.firstName}`);
    res.send('Create User')
})

router.route('/:id')
    .get((req, res) => {
        res.send(`User Details:  ${req.params.id} and name is ${req.user.name}`)
    })
    .put((req, res) => {
        res.send(`update user with id:   ${req.params.id}`)
    })
    .delete((req, res) => {
        res.send(`Delete User with id:   ${req.params.id}`)
    })

// router.get('/:id', (req, res) => {
//     res.send(`User Details:  ${req.params.id}`)
// })

// router.put('/:id', (req, res) => {
//     res.send(`update user with id:   ${req.params.id}`)
// })

// router.post('/:id', (req, res) => {
//     res.send(`Delete User with id:   ${req.params.id}`)
// })

const users = [
    {id: 1, name: 'John'},
    {id: 2, name: 'Jane'},
    {id: 3, name: 'Jim'},
    {id: 4, name: 'Jill'},
    {id: 5, name: 'Joe'},
    {id: 6, name: 'Jack'},
    {id: 7, name: 'Jill'},
    {id: 8, name: 'Joe'},
    {id: 9, name: 'Jack'},
    {id: 10, name: 'Jill'},
]

router.param('id', (req, res, next, id) => {
    req.user = users[id]
    console.log(`middleware from routes : ${req.user.name}`);
    console.log(`middleware from routes : ${id}`);
    next()
})

function Routeslogger(req, res, next) {
    console.log(`another middleware from routes : orginal url : ${req.originalUrl} and method is ${req.method}`)
    next()
}

module.exports = router;