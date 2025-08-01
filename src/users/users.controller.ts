import { Controller, Get, Post, Put, Delete, Body, Param, ParseIntPipe, NotFoundException } from '@nestjs/common';
import { UsersService } from './users.service';
import { UserEntity } from './user.entity';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  getAll(): UserEntity[] {
    return this.usersService.findAll();
  }

  @Get(':id')
  getOne(@Param('id', ParseIntPipe) id: number): UserEntity {
    const user = this.usersService.findOne(id);
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  @Post()
  create(@Body() user: Omit<UserEntity, 'id'>): UserEntity {
    return this.usersService.create(user);
  }

  @Put(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() user: Partial<Omit<UserEntity, 'id'>>): UserEntity {
    const updated = this.usersService.update(id, user);
    if (!updated) throw new NotFoundException('User not found');
    return updated;
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number): { message: string } {
    const removed = this.usersService.remove(id);
    if (!removed) throw new NotFoundException('User not found');
    return { message: 'User deleted successfully' };
  }
}
