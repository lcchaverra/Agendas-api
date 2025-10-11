import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, MinLength } from "class-validator";

export class RegisterDTO {
    @ApiProperty()
    @IsNotEmpty()
    name: string;

    @ApiProperty()
    @IsEmail()
    email: string;

    @ApiProperty()
    @MinLength(6)
    @IsNotEmpty()
    password: string;

    @ApiProperty({ required: false })
    rol?: number;

    @ApiProperty({ required: false })
    isActive?: boolean;
}