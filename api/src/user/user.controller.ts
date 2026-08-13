import {
  Body,
  Controller,
  Get,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { UserService } from './user.service';
import { AuthGuard } from 'src/common/guards/aut.guard';
import { editUserSchema, type editUserDto } from './dto/edit-user.dto';
import type { Request } from 'express';
import { ZodValidationPipe } from 'src/common/pipes/zod-validation.pipe';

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

  @Patch('me')
  @UseGuards(AuthGuard)
  edit(
    @Body(new ZodValidationPipe(editUserSchema)) body: editUserDto,
    @Req() request: Request,
  ) {
    return this.userService.editUser(request.user!.id, body);
  }

  @Get('me')
  @UseGuards(AuthGuard)
  findMe(@Req() request: Request) {
    return this.userService.getMe(request.user!.id);
  }
}
