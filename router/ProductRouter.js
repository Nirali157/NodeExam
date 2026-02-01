const express = require("express")
const { addProduct, getProduct, deleteProduct, updateProduct } = require("../Controller/ProductController")
const auth = require("../middleware/auth")

const P_router = express.Router()



P_router.post('/',auth, addProduct)

P_router.get('/',auth, getProduct)
P_router.delete('/:id',auth, deleteProduct)
P_router.patch('/:id',auth, updateProduct)


module.exports = P_router