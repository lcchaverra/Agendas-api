import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Roles } from './entities/roles.entity';

@Injectable()
export class RolesService {

    constructor(
        @InjectRepository(Roles)
        private rolesRepository: Repository<Roles>,
    ){}

    findAll() {
        return this.rolesRepository.find();
    }

    findOne(id: number) {
        return this.rolesRepository.findOneBy({ id });
    }

    create(data: Partial<Roles>) {
        const role = this.rolesRepository.create(data);
        return this.rolesRepository.save(role);
    }

    update(id: number, data: Partial<Roles>) {
        this.rolesRepository.update(id, data);
        return this.rolesRepository.findOneBy({ id });
    }

    delete(id: number) {
        const role = this.rolesRepository.findOneBy({ id });
        this.rolesRepository.delete(id);
        return role;
    }
}
