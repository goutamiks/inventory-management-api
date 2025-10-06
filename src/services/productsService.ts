import { Product, ProductDocument, ProductAttrs } from '../models/Product';
import mongoose from 'mongoose';

export async function createProduct(attrs: ProductAttrs): Promise<ProductDocument> {
  if (attrs.stockQuantity < 0) throw new Error('stockQuantity cannot be negative');
  const product = new Product(attrs);
  return product.save();
}

export async function listProducts(): Promise<ProductDocument[]> {
  return Product.find().sort({ createdAt: -1 });
}

export async function getProduct(id: string): Promise<ProductDocument | null> {
  if (!mongoose.isValidObjectId(id)) return null;
  return Product.findById(id);
}

export async function updateProduct(
  id: string,
  updates: Partial<ProductAttrs>
): Promise<ProductDocument | null> {
  if (!mongoose.isValidObjectId(id)) return null;
  if (updates.stockQuantity !== undefined && updates.stockQuantity < 0) {
    throw new Error('stockQuantity cannot be negative');
  }
  return Product.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
}

export async function deleteProduct(id: string): Promise<ProductDocument | null> {
  if (!mongoose.isValidObjectId(id)) return null;
  return Product.findByIdAndDelete(id);
}

export async function increaseStock(id: string, amount: number): Promise<ProductDocument | null> {
  if (!mongoose.isValidObjectId(id)) return null;
  if (!Number.isFinite(amount) || amount <= 0) throw new Error('amount must be a positive number');
  return Product.findByIdAndUpdate(
    id,
    { $inc: { stockQuantity: amount } },
    { new: true, runValidators: true }
  );
}

export async function decreaseStock(id: string, amount: number): Promise<ProductDocument | null> {
  if (!mongoose.isValidObjectId(id)) return null;
  if (!Number.isFinite(amount) || amount <= 0) throw new Error('amount must be a positive number');

  // Atomic conditional decrement without transactions
  const updated = await Product.findOneAndUpdate(
    { _id: id, stockQuantity: { $gte: amount } },
    { $inc: { stockQuantity: -amount } },
    { new: true, runValidators: true }
  );
  if (updated) return updated;

  const exists = await Product.exists({ _id: id });
  if (!exists) return null;

  throw new Error('insufficient stock');
}

export async function listLowStock(): Promise<ProductDocument[]> {
  return Product.find({ $expr: { $lt: ['$stockQuantity', '$lowStockThreshold'] } });
}


