import { promises } from 'dns';
import { prisma } from '../config/db.config';
import {
  BadRequestException,
  Body,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Course } from '@prisma/client';
import { CreateCoursesDTO } from './courses-dto/createcourses.dto';

@Injectable()
export class CoursesRepository {
  async getAll(): Promise<Course[]> {
    try {
      const courses = await prisma.course.findMany();
      if (courses?.length) {
        throw new NotFoundException('Data Fetching Failed ');
      }
      return courses;
    } catch {
      throw new BadRequestException();
    }
  }

  async CreateCourses(@Body() body: CreateCoursesDTO): Promise<Course> {
    const createCourses = await prisma.course.create({
      data: {
        courseName: body.courseName,
        courseCode: String(body.courseCode),
        instructorId: Number(body.instructorId),
      },
    });
    return createCourses;
  }

  async CourseEnrolled(@Body() body:CreateCoursesDTO ){
    
  }
}
