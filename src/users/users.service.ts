import { Injectable } from '@nestjs/common';
import { UserEntity } from './user.entity';

@Injectable()
export class UsersService {
  private users: UserEntity[] = [];
  private idCounter = 1;

  findAll(): UserEntity[] {
    return this.users;
  }

  findOne(id: number): UserEntity | undefined {
    return this.users.find(user => user.id === id);
  }

  create(user: Omit<UserEntity, 'id'>): UserEntity {
    const newUser = { id: this.idCounter++, ...user };
    this.users.push(newUser);
    return newUser;
  }

  update(id: number, updatedUser: Partial<Omit<UserEntity, 'id'>>): UserEntity | null {
    const user = this.findOne(id);
    if (!user) {
      return null;
    }
    Object.assign(user, updatedUser);
    return user;
  }

  remove(id: number): boolean {
    const index = this.users.findIndex(user => user.id === id);
    if (index === -1) return false;
    this.users.splice(index, 1);
    return true;
  }
}
