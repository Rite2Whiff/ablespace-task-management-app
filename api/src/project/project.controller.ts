import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import {
  createProjectSchema,
  type CreateProjectDto,
} from './dto/create-project.dto';
import { ProjectService } from './project.service';
import { ZodValidationPipe } from 'src/common/pipes/zod-validation.pipe';
import { AuthGuard } from 'src/common/guards/aut.guard';

@Controller('project')
export class ProjectController {
  constructor(private projectService: ProjectService) {}

  @Post()
  @UseGuards(AuthGuard)
  create(
    @Body(new ZodValidationPipe(createProjectSchema)) body: CreateProjectDto,
  ) {
    return this.projectService.createProject(body);
  }
}
