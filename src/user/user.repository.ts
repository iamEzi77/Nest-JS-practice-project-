import {
  BadRequestException,
  Body,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { prisma } from '../config/db.config';
import { CreateUserDto } from './dto/user.dto';
import { upDatePassword } from './dto/updatePassword.dto';
import { Role, User } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class userRepository {
  async findAll(): Promise<User[]> {
    try {
      const user = await prisma.user.findMany();
      if (!user) {
        throw new NotFoundException(" data Fetching Failed")
      }
      return user;
    } catch {
      throw new BadRequestException()
    }
  }

  async createUser(@Body() body: CreateUserDto): Promise<User> {
    const Round = Number(process.env.ROUND);
    const encryptedPassword = await bcrypt.hash(body.password, Round);
    const user = await prisma.user.create({
      data: {
        name: body.name,
        email: body.email,
        password: String(encryptedPassword),
        phone: body.phone,
        role: body.role as Role,
      },
    });
    return user;
  }

  async upDatePassword(@Body() body: upDatePassword) {
    const user = await prisma.user.findUnique({
      where: { email: body.email },
    });
    if (!user) {
      throw new NotFoundException('User Not found');
    }
    const password = await bcrypt.compare(body?.password, user?.password);
    if (!password) {
      throw new UnauthorizedException('Password invalid');
    }

    try {
      const updatePassword = await bcrypt.hash(
        body.newPassword,
        Number(process.env.ROUND),
      );
      const updated = await prisma.user.update({
        where: { email: body.email },
        data: {
          password: updatePassword,
        },
      });
      return updated;
    } catch {
      throw new BadRequestException('password not updated');
    }
  }

}
