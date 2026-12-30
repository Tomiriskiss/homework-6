import { BadRequestException, Body, Controller, Get, Post } from '@nestjs/common';
import type { Plant } from './plant.js';
import { PlantsService } from './plants.service.js';

@Controller('plants')
export class PlantsController {
  constructor(private readonly plantsService: PlantsService) {}

  @Get()
  findAll(): Plant[] {
    return this.plantsService.findAll();
  }

  @Post()
  create(@Body() body: { title?: unknown } | undefined): Plant {
    const title = body?.title;
    if (typeof title !== 'string' || title.trim() === '') {
      throw new BadRequestException('Название растения не может быть пустым');
    }
    return this.plantsService.create(title.trim());
  }
}
