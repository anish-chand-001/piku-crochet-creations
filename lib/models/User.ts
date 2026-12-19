import mongoose, { Document, Schema, model } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string | null;
  googleId: string | null;
  mobile: string;
  address: string;
  savedAddress?: {
    fullName: string;
    mobile: string;
    addressLine: string;
    pincode: string;
    city: string;
    state: string;
    apartment?: string;
    houseNumber?: string;
  } | null;
  role: 'user';
  wishlist?: mongoose.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    default: null,
  },
  googleId: {
    type: String,
    default: null,
  },
  mobile: {
    type: String,
    default: '',
  },
  address: {
    type: String,
    default: '',
  },
  savedAddress: {
    fullName: { type: String, default: '' },
    mobile: { type: String, default: '' },
    addressLine: { type: String, default: '' },
    pincode: { type: String, default: '' },
    city: { type: String, default: '' },
    state: { type: String, default: '' },
    apartment: { type: String, default: '' },
    houseNumber: { type: String, default: '' },
  },
  role: {
    type: String,
    enum: ['user'],
    default: 'user',
  },
  wishlist: [{
    type: Schema.Types.ObjectId,
    ref: 'Product',
    default: [],
  }],
}, { timestamps: true });

export const User = mongoose.models?.User || model<IUser>('User', userSchema);