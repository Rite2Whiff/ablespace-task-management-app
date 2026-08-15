import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/common/services/prisma.service';
import { CreateTaskDto, createTaskSchema } from './dto/create-task.dto';
import { StorageSerivce } from 'src/common/services/storage.service';

@Injectable()
export class TaskService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly storageService: StorageSerivce,
  ) {}

  async createTask(
    userId: string,
    taskBody: CreateTaskDto,
    files: Express.Multer.File[],
  ) {
    const result = createTaskSchema.safeParse(taskBody);

    if (!result.success) {
      throw new BadRequestException(result.error);
    }

    const fileArray = await this.storageService.storeFiles(files);

    const resources = result.data.resources.map((resource) => {
      if (resource.type === 'LINK') {
        return {
          name: resource.name,
          type: resource.type,
          url: resource.url,
        };
      }

      const file = fileArray[resource.fileIndex!];

      if (!file) {
        throw new BadRequestException(
          `Invalid fileIndex: ${resource.fileIndex}`,
        );
      }

      return {
        name: resource.name,
        type: resource.type,
        s3Key: file.key,
        mimeType: file.mimetype,
      };
    });

    const task = await this.prisma.task.create({
      data: {
        title: result.data.title,
        description: result.data.description,
        status: result.data.status,
        priority: result.data.priority,
        startDate: result.data.startDate,
        dueDate: result.data.dueDate,

        createdBy: {
          connect: {
            id: userId,
          },
        },

        project: {
          connect: {
            id: result.data.projectId,
          },
        },

        labels: {
          connectOrCreate: result.data.labels.map((label) => ({
            where: {
              name: label.name,
            },
            create: {
              name: label.name,
            },
          })),
        },

        resources: {
          create: resources,
        },
      },
    });

    return {
      message: 'Task successfully created',
      task,
    };
  }
}
