const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.send('user list')
})

router.get('/new', (req, res) => {
    res.send('Create New User')
})

router.get('/:id', (req, res) => {
    res.send(`User Details:  ${req.params.id}`)
})

module.exports = router;