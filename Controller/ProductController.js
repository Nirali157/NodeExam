const productModel = require("../userModel/productModel")

// const addProduct = async (req, res) => {
//     // const data = await productModel.create(req.body)
//     // res.send(data)
// }


const addProduct = async (req, res) => {
    await productModel.create({
        name: req.body.name,
        description: req.body.description,
        categoryId: req.body.categoryId,
        userId: req.userId
    })
    res.redirect('/product')
}

// const getProduct = async (req, res) => {
//     const data = await productModel.find().populate('categoryId')
//     // res.send(data))

// }

const getProduct = async (req, res) => {
    const data = await productModel.find({ userId: req.userId }).populate('categoryId')
    res.render('taskList', { data })
}

const deleteProduct = async (req, res) => {
    const data = await productModel.findByIdAndDelete(req.params.id)
    res.send("deleted")
}

const updateProduct = async (req, res) => {
    const data = await productModel.findByIdAndUpdate(req.params.id, req.body)
    res.send(data)
}

module.exports = { addProduct, getProduct, deleteProduct, updateProduct }