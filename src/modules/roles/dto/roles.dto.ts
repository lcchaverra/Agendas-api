import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString } from "class-validator";

export class CreateRoleDto {
    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    name: string;

    @ApiProperty()
    @IsString()
    description?: string;

    @ApiProperty()
    @IsNotEmpty()
    isActive: boolean;
}

export class UpdateRoleDto {
    @ApiProperty()
    @IsString()
    name?: string;

    @ApiProperty()
    @IsString()
    description?: string;

    @ApiProperty()
    isActive?: boolean;
}

