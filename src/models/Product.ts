import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ProductAttrs {
  name: string;
  description?: string;
  stockQuantity: number;
  lowStockThreshold?: number;
}

export interface ProductDocument extends Document {
  name: string;
  description?: string;
  stockQuantity: number;
  lowStockThreshold?: number;
  createdAt: Date;
  updatedAt: Date;
}

type ProductModel = Model<ProductDocument>;

const ProductSchema = new Schema<ProductDocument, ProductModel>(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    stockQuantity: { type: Number, required: true, min: 0 },
    lowStockThreshold: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true }
);

export const Product = (mongoose.models.Product || mongoose.model<ProductDocument, ProductModel>('Product', ProductSchema));


