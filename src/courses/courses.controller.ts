import { Body, Controller, Get, Post } from '@nestjs/common';
import { CoursesService } from './courses.service';
import { CreateCoursesDTO } from './courses-dto/createcourses.dto';

@Controller('courses')
export class CoursesController {
  constructor(private courseServices: CoursesService) {}
  @Get('/all')
  getAll() {
    return this.courseServices.getAll();
  }

  @Post('/create')
  createCourses(@Body() body: CreateCoursesDTO) {
    return this.courseServices.createCourses(body);
  }
}
