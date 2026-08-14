import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/common/services/prisma.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { StorageSerivce } from 'src/common/services/storage.service';

@Injectable()
export class TaskService {
  constructor(
    private prisma: PrismaService,
    private storageService: StorageSerivce,
  ) {}

  async createTask(
    userId: string,
    taskBody: CreateTaskDto,
    file: { filePath: string; mimetype: string },
  ) {
    await this.storageService.storeFile(file);

    const task = await this.prisma.task.create({
      data: {
        title: taskBody.title,
        description: taskBody.description,
        status: taskBody.status,
        priority: taskBody.priority,
        startDate: taskBody.startDate,
        dueDate: taskBody.dueDate,
        createdBy: {
          connect: { id: userId },
        },
        project: {
          connect: { id: taskBody.projectId },
        },
        labels: {
          connectOrCreate: taskBody.labels.map((label) => ({
            where: { name: label.name },
            create: { name: label.name },
          })),
        },
        resources: {
          create: taskBody.resources.map((resource) => ({
            name: resource.name,
            link: resource.link,
            file: taskBody.files,
          })),
        },
      },
    });
    return { message: 'Task successfully connected', task };
  }
}
