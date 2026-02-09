import express from 'express';
import {
  getAllProducts,
  getProductById,
  calculateVAT,
  createProduct,
  getProductWithVAT
} from '../controllers/productController.js';

const router = express.Router();

router.get('/products', getAllProducts);

router.get('/products/:id', getProductById);

router.get('/products/:productId/vat', getProductWithVAT);

router.post('/products/calculate-vat', calculateVAT);

router.post('/products', createProduct);

export default router;