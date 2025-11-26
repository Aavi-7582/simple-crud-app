import mongoose from "mongoose"

const ProductSchema = mongoose.Schema(
    {
        name: {
            type: String,
            require: [true, 'Please enter your name']
        },
        quantity: {
            type: Number,
            required: true,
            default: 0
        },
        price: {
            type: Number,
            reuired: true,
            default: 0
        },
        image: {
            type: String,
            reuired: false
        }
    }, {
    timestamps: true
    }

)



const Prodcut=mongoose.model('Product',ProductSchema)
export default Prodcut