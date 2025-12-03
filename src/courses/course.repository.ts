import { prisma } from '../config/db.config';
import {
  BadRequestException,
  Body,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Course } from '@prisma/client';
import { CreateCoursesDTO } from './courses-dto/createcourses.dto';
import { CourseEnrolledDTO } from './courses-dto/courseEnrolled.dto';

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

  async CourseEnrolled(@Body() body: CourseEnrolledDTO) {
    const student = await prisma.user.findUnique({
      where: {
        id: Number(body.studentId)
      }
    })

    if (!student) {
      throw new NotFoundException("Student not found")
    }

    if (body.courseEnrolled.length > 0) {
      try {
        for (const code of body.courseEnrolled) {
          const course = await prisma.course.update({
            where: { courseCode: code },
            data: {
              studentEnrolled: {
                connect: { id: Number(body.studentId) }
              }
            }
          })
        }
      } catch {
        throw new BadRequestException()
      }
    }

    try {
      if (body.courseDisEnrolled.length > 0) {
        for (const code of body.courseDisEnrolled) {
          const studentDisEnrolled = await prisma.course.update({
            where: { courseCode: code },
            data: {
              studentEnrolled: {
                disconnect: { id: Number(body.studentId) }
              }
            }
          })
        }
      }
      return {
        success: true,
        message: "Courses updated successfully"
      }
    } catch {
      throw new BadRequestException()
    }
  }
}
