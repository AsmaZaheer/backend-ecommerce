const express = require('express');
const router = express.Router();
const { getProducts, createProduct, updateProduct, deleteProduct } = require('../controllers/productController');

// All product routes are public/simple for now as per instructions "user can add product"
// We will secure the frontend mostly. If backend security needed, we'd add middleware.
router.get('/', getProducts);
router.post('/', createProduct);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);

module.exports = router;
