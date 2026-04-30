import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TipoRecursoService } from './tipo-recurso.service';
import { TipoRecursoController } from './tipo-recurso.controller';
import { TipoRecurso } from './entities/tipo-recurso.entity';

@Module({
  imports: [TypeOrmModule.forFeature([TipoRecurso])],
  controllers: [TipoRecursoController],
  providers: [TipoRecursoService],
  exports: [TypeOrmModule], // Para que PlanDeClase pueda usar el repositorio
})
export class TipoRecursoModule {}
