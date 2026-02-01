const categoryModel = require("../userModel/CategoryModel")

const addCategory = async (req, res) => {
    // const data = await categoryModel.create(req.body)
    // res.send(data)
    const data = await categoryModel.create({
        name:req.body.name,
        description:req.body.description
    })
    res.redirect('/category')
}

// const getCategory = async (req, res) => {
//     const data = await categoryModel.find({})
//     res.send(data)
// }

const getCategory = async (req, res) => {
    const data = await categoryModel.find({})
    res.render('taskItem',{data})
}

const deleteCategory = async (req, res) => {
    const data = await categoryModel.findByIdAndDelete(req.params.id)
    // res.send("deleted")
    res.redirect('/category')
}

const updateCategory = async (req, res) => {
    const data = await categoryModel.findByIdAndUpdate(req.params.id, req.body)
    res.send(data)
}

module.exports = { addCategory, getCategory, deleteCategory, updateCategory }