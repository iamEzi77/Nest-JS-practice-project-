import { IsInt, IsString } from "class-validator";

export class CourseEnrolledDTO{
    @IsString()
    CourseCode:string

    @IsInt()
    studentId:Number

}