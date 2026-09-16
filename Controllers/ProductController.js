const product = require('../Models/Products');


exports.createProduct = async (req, res) => {
    try {
        if (!req.body.name || !req.body.size || !req.body.description || !req.body.price || !req.body.category || !req.body.quantity || !req.user.id) {
            return res.status(400).json({ message: 'All fields are required' });
        }
        
        const { name, size, description, price, category, quantity } = req.body;
        const newProduct = new product({ name, size, description, price, category, quantity, createdBy: req.user.id });
        await newProduct.save();
        res.status(201).json({ message: 'Product created successfully', product: newProduct });
    } catch (error) {
        res.status(500).json({ message: 'Error creating product', error: error.message });
    }
};

// update product
exports.updateProduct = async (req, res) => {
    try {
        const { id } = req.params; //where id is the product to be updated
        const { name, size, description, price, category, quantity } = req.body;
        const updatedProduct = await product.findByIdAndUpdate(id, { name, size, description, price, category, quantity }, { new: true });
        if (!updatedProduct) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.status(200).json({ message: 'Product updated successfully', product: updatedProduct });
    }
    catch (error) {
        res.status(500).json({ message: 'Error updating product', error: error.message });
    }
};

//Get all products
exports.getAllProducts = async (req, res) => {
    try {
        const products = await product.find();
        res.status(200).json({ message: 'Products fetched successfully', products });
    }
    catch (error) {
        res.status(500).json({ message: 'Error fetching products', error: error.message });
    }
};

//Get product by id
exports.getProductById = async (req, res) => {
    try {
        const { id } = req.params;
        const productById = await product.findById(id);
        if (!productById) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.status(200).json({ message: 'Product fetched successfully', product: productById });
    }
    catch (error) {
        res.status(500).json({ message: 'Error fetching product', error: error.message });
    }
};

//Delete product
exports.deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedProduct = await product.findByIdAndDelete(id);
        if (!deletedProduct) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.status(200).json({ message: 'Product deleted successfully', product: deletedProduct });
    }
    catch (error) {
        res.status(500).json({ message: 'Error deleting product', error: error.message });
    }
};


