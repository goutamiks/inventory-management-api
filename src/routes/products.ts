import { Router } from 'express';
import {
  createProductHandler,
  listProductsHandler,
  getProductHandler,
  updateProductHandler,
  deleteProductHandler,
  increaseStockHandler,
  decreaseStockHandler,
  listLowStockHandler,
} from '../controllers/productsController';

const router = Router();

// CRUD
router.post('/', createProductHandler);
router.get('/', listProductsHandler);
router.get('/low-stock', listLowStockHandler); // bonus endpoint
router.get('/:id', getProductHandler);
router.patch('/:id', updateProductHandler);
router.delete('/:id', deleteProductHandler);

// Inventory operations
router.post('/:id/increase', increaseStockHandler);
router.post('/:id/decrease', decreaseStockHandler);

export default router;


