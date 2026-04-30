import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RecursoService } from './recurso.service';
import { RecursoController } from './recurso.controller';
import { Recurso } from './entities/recurso.entity';
import { TipoRecurso } from '../tipo-recurso/entities/tipo-recurso.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Recurso, TipoRecurso])],
  controllers: [RecursoController],
  providers: [RecursoService],
  exports: [TypeOrmModule],
})
export class RecursoModule {}
