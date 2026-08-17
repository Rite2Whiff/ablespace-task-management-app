import {
  Body,
  Controller,
  Post,
  Req,
  UploadedFile,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { TaskService } from './task.service';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { createTaskSchema, type CreateTaskDto } from './dto/create-task.dto';

import { AuthGuard } from 'src/common/guards/aut.guard';
import type { Request } from 'express';
import { ZodValidationPipe } from 'src/common/pipes/zod-validation.pipe';

@Controller('task')
export class TaskController {
  constructor(private taskService: TaskService) {}

  @Post()
  @UseGuards(AuthGuard)
  @UseInterceptors(FilesInterceptor('files'))
  createTask(
    @Body(new ZodValidationPipe(createTaskSchema)) body: CreateTaskDto,
    @UploadedFiles() files: Express.Multer.File[],
    @Req() request: Request,
  ) {
    return this.taskService.createTask(request.user!.id, body, files);
  }
}
