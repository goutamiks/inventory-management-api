import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import {
  createProduct,
  listProducts,
  getProduct,
  updateProduct,
  deleteProduct,
  increaseStock,
  decreaseStock,
  listLowStock,
} from '../services/productsService';

const productCreateSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  stockQuantity: z.number().int().nonnegative(),
  lowStockThreshold: z.number().int().nonnegative().optional(),
});

const productUpdateSchema = z.object({
  name: z.string().min(1).optional(),
  description: z.string().optional(),
  stockQuantity: z.number().int().nonnegative().optional(),
  lowStockThreshold: z.number().int().nonnegative().optional(),
});

const stockOpSchema = z.object({ amount: z.number().int().positive() });

export async function createProductHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const data = productCreateSchema.parse(req.body);
    const product = await createProduct(data);
    res.status(201).json(product);
  } catch (err) {
    next(err);
  }
}

export async function listProductsHandler(_req: Request, res: Response, next: NextFunction) {
  try {
    const products = await listProducts();
    res.json(products);
  } catch (err) {
    next(err);
  }
}

export async function getProductHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const product = await getProduct(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    next(err);
  }
}

export async function updateProductHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const data = productUpdateSchema.parse(req.body);
    const product = await updateProduct(req.params.id, data);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    next(err);
  }
}

export async function deleteProductHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const product = await deleteProduct(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

export async function increaseStockHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const { amount } = stockOpSchema.parse(req.body);
    const product = await increaseStock(req.params.id, amount);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    next(err);
  }
}

export async function decreaseStockHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const { amount } = stockOpSchema.parse(req.body);
    const product = await decreaseStock(req.params.id, amount);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    next(err);
  }
}

export async function listLowStockHandler(_req: Request, res: Response, next: NextFunction) {
  try {
    const products = await listLowStock();
    res.json(products);
  } catch (err) {
    next(err);
  }
}


