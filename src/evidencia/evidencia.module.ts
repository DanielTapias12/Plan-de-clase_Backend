import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EvidenciaService } from './evidencia.service';
import { EvidenciaController } from './evidencia.controller';
import { Evidencia } from './entities/evidencia.entity';
import { Actividad } from '../actividad/entities/actividad.entity';
import { Competencia } from '../competencia/entities/competencia.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Evidencia, Actividad, Competencia])],
  controllers: [EvidenciaController],
  providers: [EvidenciaService],
  exports: [TypeOrmModule],
})
export class EvidenciaModule {}
