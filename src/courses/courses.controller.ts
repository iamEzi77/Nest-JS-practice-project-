import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { CoursesService } from './courses.service';
import { CreateCoursesDTO } from './courses-dto/createcourses.dto';
import { JwtAuthGuard } from '../auth/strateges/guard/jwt-auth.guard';
import { RolesGuard } from '../auth/strateges/roles/roles.guard';
import { Roles } from '../auth/strateges/roles/roles.decorator';

@Controller('courses')
export class CoursesController {
  constructor(private courseServices: CoursesService) {}
  @Get('/all')
  @UseGuards(JwtAuthGuard , RolesGuard)
  @Roles("Admin")
  getAll() {
    return this.courseServices.getAll();
  }


  @Post('/create')
  @UseGuards(JwtAuthGuard , RolesGuard)
  @Roles("Admin")
  createCourses(@Body() body: CreateCoursesDTO) {
    return this.courseServices.createCourses(body);
  }
}
