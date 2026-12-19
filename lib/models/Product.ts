import mongoose, { Document, Schema, model } from 'mongoose';

export interface IProduct extends Document {
  name: string;
  price: number;
  description: string;
  category: string;
  imageUrl?: string;
  images: string[];
  averageRating: number;
  reviewCount: number;
  createdAt: Date;
  updatedAt: Date;
  getImages(): string[];
}

const MAX_IMAGES = 10;

const productSchema = new Schema<IProduct>({
  name: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  imageUrl: {
    type: String,
  },
  images: {
    type: [String],
    default: [],
  },
  averageRating: {
    type: Number,
    default: 0,
  },
  reviewCount: {
    type: Number,
    default: 0,
  },
}, { timestamps: true });

productSchema.index({ category: 1 });
productSchema.index({ name: 'text' });

productSchema.methods.getImages = function(): string[] {
  if (this.images && this.images.length > 0) {
    return this.images;
  }
  if (this.imageUrl) {
    return [this.imageUrl];
  }
  return [];
};

export const Product = mongoose.models?.Product || model<IProduct>('Product', productSchema);
export const MAX_IMAGES_PER_PRODUCT = MAX_IMAGES;