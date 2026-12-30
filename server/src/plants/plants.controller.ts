import { BadRequestException, Body, Controller, Get, Post } from '@nestjs/common';
import type { Plant } from './plant.js';
import { PlantsService } from './plants.service.js';

const MAX_TITLE_LENGTH = 100;

@Controller('plants')
export class PlantsController {
  constructor(private readonly plantsService: PlantsService) {}

  @Get()
  findAll(): Plant[] {
    return this.plantsService.findAll();
  }

  @Post()
  create(@Body() body: { title?: unknown } | undefined): Plant {
    const title = typeof body?.title === 'string' ? body.title.trim() : '';
    if (title === '') {
      throw new BadRequestException('Название растения не может быть пустым');
    }
    if (title.length > MAX_TITLE_LENGTH) {
      throw new BadRequestException(
        `Название растения не может быть длиннее ${MAX_TITLE_LENGTH} символов`,
      );
    }
    return this.plantsService.create(title);
  }
}
