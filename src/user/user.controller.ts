import {
  Body,
  Controller,
  Get,
  Post,
  NotFoundException,
  BadRequestException,
  UseGuards,
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/user.dto';
import { upDatePassword } from './dto/updatePassword.dto';
import { JwtAuthGuard } from '../auth/strateges/guard/jwt-auth.guard';
import { RolesGuard } from '../auth/strateges/roles/roles.guard';
import { Roles } from '../auth/strateges/roles/roles.decorator';


@Controller('user')
export class UserController {
  constructor(private userServices: UserService) { }
  @Get('/all')
  @UseGuards(JwtAuthGuard ,RolesGuard)
  @Roles('Admin')
  async getAllUser() {
    const user = await this.userServices.getAllUser();
    if (!user) {
      throw new NotFoundException('fetch user failed');
    }
    return user;
  }
  @UseGuards(JwtAuthGuard ,RolesGuard)
  @Roles('Admin')
  @Post('/create')
  async userCreate(@Body() body: CreateUserDto) {
    const update = await this.userServices.createUser(body)
    if (!update) {
      throw new BadRequestException('User Not created');
    } else {
      return 'User Created';
    }
  }

  @Post('/update')
  @UseGuards(JwtAuthGuard ,RolesGuard)
  @Roles('student')
  async upDatePassword(@Body() pass: upDatePassword) {
    const update = await this.userServices.upDatePassword(pass);
    if (!update) {
      return new BadRequestException('User Not updated');
    } else {
      return 'User Updated';
    }
  }
}
