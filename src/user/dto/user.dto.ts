import {
  IsString,
  IsEmail,
  IsNumberString,
  Length,
  IsEnum,
} from 'class-validator';
import { Role } from '@prisma/client';

export class CreateUserDto {
  @IsString()
  name: string;

  @IsString()
  @Length(6, 20)
  password: string;

  @IsEmail()
  email: string;

  @IsNumberString()
  phone: string;

  @IsEnum(Role)
  role?: Role;
}
