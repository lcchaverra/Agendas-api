import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { RolesService } from './roles.service';
import { CreateRoleDto, UpdateRoleDto } from './dto/roles.dto';

@ApiTags('roles')
@ApiBearerAuth('access-token')
@Controller('roles')
@UseGuards(AuthGuard('jwt'))
export class RolesController {
    constructor(private readonly rolesService: RolesService) {}

    @Get()
    GetAllRoles() {
        return this.rolesService.findAll();
    }

    @Get(':id')
    GetRole(@Param('id') id: string | number) {
        return this.rolesService.findOne(Number(id));
    }

    @Post()
    CreateRole(@Body() role: CreateRoleDto) {
        return this.rolesService.create(role);
    }

    @Put(':id')
    UpdateRole(@Param('id') id: string | number, @Body() role: UpdateRoleDto) {
        return this.rolesService.update(Number(id), role);
    }

    @Delete(':id')
    DeleteRole(@Param('id') id: string | number) {
        return this.rolesService.delete(Number(id));
    }
}
