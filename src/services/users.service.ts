
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from 'src/user.schema';
import { CreateUserDto } from 'src/DTO/create-user.dto';
import { UpdateUserDto } from 'src/DTO/update-user.dto';

@Injectable()
export class UsersService {
  constructor(@InjectModel('User') private userModel: Model<User>) {}

  // Get all users
  getUsers() {
    return this.userModel.find().exec();
  }

  // Add user using DTO
  addUser(createUserDto: CreateUserDto) {
    const newUser = new this.userModel(createUserDto);
    return newUser.save();
  }

  // Update user using DTO
  updateUser(id: string, updateUserDto: UpdateUserDto) {
    return this.userModel.findByIdAndUpdate(id, updateUserDto, { new: true });
  }

  // Delete user
  deleteUser(id: string) {
    return this.userModel.findByIdAndDelete(id);
  }
}
