import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { CoursesModule } from './courses/courses.module';
import { AuthController } from './auth/auth.controller';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [UserModule, CoursesModule, AuthModule],
  controllers: [AppController, AuthController],
  providers: [AppService],
  exports: [],
})
export class AppModule {}
