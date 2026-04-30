import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ActividadService } from './actividad.service';
import { ActividadController } from './actividad.controller';
import { Actividad } from './entities/actividad.entity';
import { PlanDeClase } from '../plan-de-clase/entities/plan-de-clase.entity';
import { Recurso } from '../recurso/entities/recurso.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Actividad, PlanDeClase, Recurso])],
  controllers: [ActividadController],
  providers: [ActividadService],
  exports: [TypeOrmModule],
})
export class ActividadModule {}
