import { Controller, Post,  Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDTO } from './dto/register.dto';
import { LoginDTO } from './dto/login.dto';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post('register')
    async register(@Body() data: RegisterDTO) {
        return this.authService.register(data);
    }

    @Post('login')
    async login(@Body() data: LoginDTO) {
        return this.authService.login(data.email, data.password);
    }

}
