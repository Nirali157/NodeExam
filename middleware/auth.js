const jwt = require('jsonwebtoken')

const auth = (req, res, next) => {
    const token = req.cookies.token
    if (!token) return res.redirect('/auth/login')

    const decoded = jwt.verify(token, "SECRETKEY")
    req.userId = decoded.id
    next()
}

module.exports = auth
