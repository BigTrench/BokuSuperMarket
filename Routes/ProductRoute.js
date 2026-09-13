const express = require('express');
const router = express.Router();

const productController = require('../Controllers/ProductController');

//define the routes
router.post('/createproduct', productController.createProduct);
router.put('/updateproduct/:id', productController.updateProduct);
router.get('/getAllProducts', productController.getAllProducts);
router.get('/getproduct/:id', productController.getProductById);
router.delete('/deleteproduct/:id', productController.deleteProduct); 

//export the router to use it in other files
module.exports = router;