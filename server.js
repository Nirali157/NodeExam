    const express=require('express')
    const db=require('./config/db')
    const cookieParser = require('cookie-parser')
    const authrouter = require('./router/authroute')
    const C_router = require('./router/CategoryRouter')
    const P_router = require('./router/ProductRouter')

    const app=express()
app.use(cookieParser())
    app.set('view engine','ejs')
    app.use(express.urlencoded())
    app.use(express.json())

    app.use('/auth',authrouter)
    app.use('/category',C_router)
    app.use('/product',P_router)

    app.listen(7810,()=>{
        console.log('server listen')
    })