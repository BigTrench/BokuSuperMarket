const express = require('express');
//import authentication middleware
const { verifyToken } = require('../Middleware/auth');

//import authorization middleware
const { authorize } = require('../Middleware/role');


const router = express.Router();

const productController = require('../Controllers/ProductController');

//define the routes
router.post('/createproduct', verifyToken, authorize('superadmin'), productController.createProduct);

router.put('/updateproduct/:id', verifyToken, authorize('storekeeper'), productController.updateProduct);
router.get('/getAllProducts', verifyToken, authorize('superadmin'), productController.getAllProducts);
router.get('/getproduct/:id', verifyToken, authorize('superadmin'), productController.getProductById);
router.delete('/deleteproduct/:id', verifyToken, authorize('superadmin'), productController.deleteProduct); 

//export the router to use it in other files
module.exports = router;