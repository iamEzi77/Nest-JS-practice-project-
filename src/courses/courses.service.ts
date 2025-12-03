import { Body, Injectable } from '@nestjs/common';
import { CoursesRepository } from './course.repository';
import { CreateCoursesDTO } from './courses-dto/createcourses.dto';
import { CourseEnrolledDTO } from './courses-dto/courseEnrolled.dto';

@Injectable()
export class CoursesService {
  constructor(private CourseRepo: CoursesRepository) { }
  getAll() {
    return this.CourseRepo.getAll();
  }

  createCourses(@Body() body: CreateCoursesDTO) {
    return this.CourseRepo.CreateCourses(body);
  }

  courseEnrolled(@Body() body: CourseEnrolledDTO) {
    return this.CourseRepo.CourseEnrolled(body)
  }
}
