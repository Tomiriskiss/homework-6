import { Module } from '@nestjs/common';
import { PlantsModule } from './plants/plants.module.js';

@Module({ imports: [PlantsModule] })
export class AppModule {}
