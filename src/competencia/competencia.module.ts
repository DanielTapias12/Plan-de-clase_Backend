import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CompetenciaService } from './competencia.service';
import { CompetenciaController } from './competencia.controller';
import { Competencia } from './entities/competencia.entity';
import { ComponenteModule } from '../componente/componente.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Competencia]),
    ComponenteModule
  ],
  controllers: [CompetenciaController],
  providers: [CompetenciaService],
  exports: [TypeOrmModule],
})
export class CompetenciaModule {}
