const mongoose = require('mongoose')

const productSchema = mongoose.Schema({
    name: {
        type: String
    },
    description: {
        type: String
    },
    categoryId: {
        type: mongoose.Schema.Types.String,
        ref: 'categoryTask'
    },
     userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }
})

const productModel = mongoose.model('productTask', productSchema)

module.exports = productModel