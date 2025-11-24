import { IsInt, IsString } from 'class-validator';

export class CreateCoursesDTO {
  @IsString()
  courseName: string;

  @IsString()
  courseCode: String;

  @IsInt()
  instructorId: Number;
}
