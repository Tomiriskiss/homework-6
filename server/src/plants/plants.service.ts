import { Injectable } from '@nestjs/common';
import type { Plant } from './plant.js';

@Injectable()
export class PlantsService {
  // Данные живут в памяти процесса и пропадают при перезапуске.
  private readonly plants: Plant[] = [];
  private nextId = 1;

  findAll(): Plant[] {
    return this.plants;
  }

  create(title: string): Plant {
    const plant: Plant = { id: this.nextId++, title };
    this.plants.push(plant);
    return plant;
  }
}
