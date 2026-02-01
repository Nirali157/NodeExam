const express = require("express")
const { addCategory, getCategory, deleteCategory, updateCategory } = require("../Controller/CategoryController")

const C_router = express.Router()

C_router.post('/', addCategory)
C_router.get('/', getCategory)
C_router.get('/:id', deleteCategory)
C_router.delete('/:id', deleteCategory)
C_router.patch('/:id', updateCategory)


module.exports = C_router