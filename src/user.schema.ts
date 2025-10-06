import { Schema, Document } from 'mongoose';

export interface User extends Document {
  name: string;
  age: number;
  mobileNo: string;
}

export const UserSchema = new Schema({
  name: String,
  age: Number,
  mobileNo: String,
});
