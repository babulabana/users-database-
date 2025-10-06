import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './user.schema';

@Injectable()
export class UsersService {
  constructor(@InjectModel('User') private userModel: Model<User>) {}

  getUsers() {
    return this.userModel.find().exec();
  }

  addUser(name: string, age: number, mobileNo: string) {
    const newUser = new this.userModel({ name, age, mobileNo });
    return newUser.save();
  }

  updateUser(id: string, name: string, age: number, mobileNo: string) {
    return this.userModel.findByIdAndUpdate(id, { name, age, mobileNo });
  }

  deleteUser(id: string) {
    return this.userModel.findByIdAndDelete(id);
  }
}
