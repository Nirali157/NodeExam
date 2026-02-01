const mongoose = require('mongoose')

const categorySchema = mongoose.Schema({
    name: {
        type: String
    },
    description: {
        type: String
    }
})

const categoryModel = mongoose.model('categoryTask', categorySchema)

module.exports = categoryModel