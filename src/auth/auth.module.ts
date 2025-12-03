import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.services';
import {JwtModule} from "@nestjs/jwt"
import { AuthRespository } from './auth.repository';
import { PassportModule } from '@nestjs/passport';
import { LocalStrateges } from './strateges/local.strateges';
import { JwtStrategy } from './strateges/jwt.strateges';
import { RolesGuard } from './strateges/roles/roles.guard';
import { LocalAuthGuard } from './strateges/guard/local-auth.guard';
@Module({
    imports :[
      PassportModule,
      JwtModule.register({
      secret: process.env.JWT_SECRET,
    }),],
    controllers: [AuthController],
  providers: [ 
    AuthService,
    AuthRespository,
    LocalStrateges,   
    JwtStrategy,
    RolesGuard,
    LocalAuthGuard
  ],
  exports: [
    AuthService,
    AuthRespository,
    JwtStrategy,
    PassportModule,
    JwtModule,
    RolesGuard
  ]
})
export class AuthModule {}
