import { Controller, Get, Post, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('users')
@ApiBearerAuth('access-token')
@Controller('users')
@UseGuards(AuthGuard('jwt'))
export class UsersController {
    constructor(private readonly usersService: UsersService) {}

    @Get()
    GetAllUsers() {
        return this.usersService.findAll();
    }

    @Get(':id')
    GetUser(@Param('id') id: string | number) {
        return this.usersService.findOne(Number(id));
    }

    @Post()
    CreateUser(@Body() user: CreateUserDto) {
        return this.usersService.create(user);
    }

    @Post(':id')
    UpdateUser(@Param('id') id: string | number, @Body() user: CreateUserDto) {
        return this.usersService.update(Number(id), user);
    }

    @Delete(':id')
    DeleteUser(@Param('id') id: string | number) {
        return this.usersService.delete(Number(id));
    }

}
