import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from 'src/modules/users/users.service';

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService
    ) {}

    async register(data: any){
        const { email, password, name } = data;
        const existingUser = await this.usersService.findByEmail(email);
        if(existingUser){
            throw new ConflictException('Email already in use');
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await this.usersService.create({
            email,
            password: hashedPassword,
            name
        });
        return { message: 'User registered successfully', user: { id: newUser.id, email: newUser.email } };
    }

    async login(email: string, password: string){
        const user = await this.usersService.findByEmail(email);
        if(!user){
            throw new UnauthorizedException('Invalid credentials, user not found');
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if(!isPasswordValid){
            throw new UnauthorizedException('Invalid credentials, wrong password');
        }
        const payload = { sub: user.id, email: user.email };
        const token = this.jwtService.sign(payload);
        return { access_token: token };
    }
}
