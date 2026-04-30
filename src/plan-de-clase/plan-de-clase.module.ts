import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PlanDeClaseService } from './plan-de-clase.service';
import { PlanDeClaseController } from './plan-de-clase.controller';
import { PlanDeClase } from './entities/plan-de-clase.entity';
import { TipoRecursoModule } from '../tipo-recurso/tipo-recurso.module';
import { MetodologiaModule } from '../metodologia/metodologia.module';
import { TipoDiscapacidadModule } from '../tipo-discapacidad/tipo-discapacidad.module';
import { CompetenciaModule } from '../competencia/competencia.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([PlanDeClase]),
    TipoRecursoModule,
    MetodologiaModule,
    TipoDiscapacidadModule,
    CompetenciaModule,
  ],
  controllers: [PlanDeClaseController],
  providers: [PlanDeClaseService],
})
export class PlanDeClaseModule {}
