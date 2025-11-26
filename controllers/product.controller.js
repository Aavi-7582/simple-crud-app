import Product from "../models/product.model.js"


const getProducts=async (req,res)=>{
    try {   
        const pro=await Product.find({})
        res.status(200).json(pro)
        
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

const addProduct=async (req, res) => {
    try {
        const product = await Product.create(req.body);
        res.status(200).json(product)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const getProductwithId=async (req, res) => {

    try {
        const { id } = req.params;
        const pro = await Product.findById(id)

        if (!pro) {
            return res.status(404).json({ message: 'product did not found' })
        }
        res.status(200).json(pro);

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const editProductwithId=async (req, res) => {
    try {
        const { id } = req.params
        const pro = await Product.findByIdAndUpdate(id, req.body)

        if (!pro) {
            return res.status(404).json({ message: "product did not found" })
        }

        const updataedPro = await Product.findById(id)
        return res.status(200).json(updataedPro)
    }
    catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const deleteProductwithId=async (req, res) => {
    try {
        const { id } = req.params;
        const prod = await Product.findByIdAndDelete(id)

        if (!prod) {
            return res.status(404).json({ message: 'product not found' })
        }

        res.status(200).json({ 'message': "product deleted succesfully" })

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export {getProducts,addProduct,getProductwithId,editProductwithId,deleteProductwithId};
