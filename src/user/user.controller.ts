import {
  Body,
  Controller,
  Get,
  Post,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/user.dto';
import { upDatePassword } from './dto/updatePassword.dto';

@Controller('user')
export class UserController {
  constructor(private userServices: UserService) {}
  @Get('/all')
  async getAllUser() {
    const user = this.userServices.getAllUser();
    if (!user) {
      throw new NotFoundException('fetch user failed');
    }
    return user;
  }

  @Post('/create')
  userCreate(@Body() body: CreateUserDto) {
    if (!this.userServices.createUser(body)) {
      return new BadRequestException('User Not created');
    } else {
      return 'User Created';
    }
  }

  @Post('/update')
  upDatePassword(@Body() pass: upDatePassword) {
    return this.userServices.upDatePassword(pass);
  }
}
