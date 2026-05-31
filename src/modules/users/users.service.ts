import { Injectable, NotFoundException } from '@nestjs/common';

export interface User {
  id: string;
  email: string;
  roles: string[];
  createdAt: Date;
}

@Injectable()
export class UsersService {
  private readonly users: User[] = [];

  findAll(): User[] {
    return this.users;
  }

  findOne(id: string): User {
    const user = this.users.find((u) => u.id === id);
    if (!user) throw new NotFoundException(`Usuario ${id} no encontrado`);
    return user;
  }
}
