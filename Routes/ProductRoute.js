const express = require('express');
const router = express.Router();

const productController = require('../Controllers/ProductController');

//define the routes
router.post('/createproduct', productController.createProduct);
router.put('/:id', productController.updateProduct);
router.get('/getAllProducts', productController.getAllProducts);
router.get('/:id', productController.getProductById);
router.delete('/:id', productController.deleteProduct); 

//export the router to use it in other files
module.exports = router;