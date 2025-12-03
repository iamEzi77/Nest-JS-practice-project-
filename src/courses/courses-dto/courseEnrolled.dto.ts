import { IsArray, IsInt, IsOptional, IsString } from "class-validator";

export class CourseEnrolledDTO {
    @IsOptional()
    @IsString()
    CourseCode?: string

    @IsInt()
    studentId: number
    @IsArray()
    @IsString({ each: true })
    courseEnrolled: string[]
    @IsArray()
    @IsString({ each: true })
    courseDisEnrolled: string[]

}