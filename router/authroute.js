const express = require('express')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const authModel = require('../userModel/authModel')

const authrouter = express.Router()

authrouter.post('/register', async (req, res) => {
    const { username, password } = req.body
    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await authModel.create({ username, password: hashedPassword })
    res.send(user)
})

authrouter.post('/login', async (req, res) => {
    const { username, password } = req.body

    const user = await authModel.findOne({ username })
    if (!user) {
        res.status(400).json({ message: 'user not found' })
    }

    const match = await bcrypt.compare(password, user.password)
    if (!match) {
        res.status(400).json({ message: 'invalid password' })
    }

    const token = jwt.sign({ id: user._id }, 'SECRETKEY')
    // res.json({ token, user })
      res.cookie("token", token)
    res.redirect('/product')
})
authrouter.get('/register', (req, res) => {
    res.render('register')
})

authrouter.get('/login', (req, res) => {
    res.render('login')
})

authrouter.get('/logout', (req, res) => {
    res.clearCookie('token')
    res.redirect('/auth/login')
})

module.exports = authrouter