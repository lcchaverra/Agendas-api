import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {

    constructor(
        @InjectRepository(User)
        private usersRepository: Repository<User>,
    ) {}

    findAll() {
        return this.usersRepository.find();
    }

    findOne(id: number) {
        return this.usersRepository.findOneBy({ id });
    }

    findByEmail(email: string) {
        return this.usersRepository.findOneBy({ email });
    }

    create(data: Partial<User>) {
        const user = this.usersRepository.create(data);
        return this.usersRepository.save(user);
    }

    update(id: number, user: Partial<User>) {
        this.usersRepository.update(id, user);
        return this.usersRepository.findOneBy({id});
    }

    delete(id: number) {
        const user = this.usersRepository.findOneBy({ id });
        this.usersRepository.delete(id);
        return user;
    }
}
