import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/common/services/prisma.service';
import { CreateProjectDto } from './dto/create-project.dto';

@Injectable()
export class ProjectService {
  constructor(private prisma: PrismaService) {}

  async createProject(projectBody: CreateProjectDto) {
    const project = await this.prisma.project.create({
      data: {
        title: projectBody.title,
        description: projectBody.description,
        startDate: projectBody.startDate,
        dueDate: projectBody.dueDate,
        priority: projectBody.priority,
        leadId: projectBody.leadId,
      },
    });
    return { message: 'Project successfully created', project };
  }
}
