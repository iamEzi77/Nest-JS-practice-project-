import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class upDatePassword {
  @IsString()
  email: string;

  @IsString()
  @IsNotEmpty()
  password: string;

  @IsString()
  @MinLength(6)
  newPassword: string;
}
