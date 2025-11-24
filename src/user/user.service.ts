import { Body, Injectable } from '@nestjs/common';
import { userRepository } from './user.repository';
import { CreateUserDto } from './dto/user.dto';
import { upDatePassword } from './dto/updatePassword.dto';
@Injectable()
export class UserService {
  constructor(private userRepo: userRepository) {}
  getAllUser() {
    return this.userRepo.findAll();
  }

  createUser(@Body() body: CreateUserDto) {
    return this.userRepo.createUser(body);
  }

  upDatePassword(@Body() pass: upDatePassword) {
    return this.userRepo.upDatePassword(pass);
  }
}
