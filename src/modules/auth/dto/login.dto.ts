import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty } from "class-validator";

export class LoginDTO {
    @ApiProperty()
    @IsEmail()
    email: string;

    @ApiProperty({ example: '123456', description: 'Password must be at least 6 characters' })
    @IsNotEmpty()
    password: string;
}