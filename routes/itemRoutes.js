import express from 'express';
import { createProducts, deleteProducts, updateProducts } from '../controller/itemsMain.js';

const router = express.Router();

router.post('/products', createProducts);
router.put('/products/:id', updateProducts);
router.delete('/products/:id', deleteProducts)

export default router;