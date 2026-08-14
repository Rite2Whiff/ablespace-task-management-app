import { Module } from '@nestjs/common';
import { PrismaService } from 'src/common/services/prisma.service';
import { TaskService } from './task.service';
import { TaskController } from './task.controller';
import { StorageSerivce } from 'src/common/services/storage.service';

@Module({
  controllers: [TaskController],
  providers: [PrismaService, TaskService, StorageSerivce],
})
export class TaskModule {}
