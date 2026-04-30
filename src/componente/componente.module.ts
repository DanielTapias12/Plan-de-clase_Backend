import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ComponenteService } from './componente.service';
import { ComponenteController } from './componente.controller';
import { Componente } from './entities/componente.entity';
import { OrientacionModule } from '../orientacion/orientacion.module';

import { Competencia } from '../competencia/entities/competencia.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Componente, Competencia]),
    OrientacionModule
  ],
  controllers: [ComponenteController],
  providers: [ComponenteService],
  exports: [TypeOrmModule],
})
export class ComponenteModule {}
