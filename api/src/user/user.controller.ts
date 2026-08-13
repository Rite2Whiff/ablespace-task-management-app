import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { AuthGuard } from 'src/common/guards/aut.guard';

@Controller('user')
export class UserController {
  constructor(private userService: UserService) {}

  @Post('auth')
  login(@Body('token') token: string) {
    return this.userService.googleAuth(token);
  }

  @Get()
  @UseGuards(AuthGuard)
  log() {
    return { message: 'You are a logged in User' };
  }
}
