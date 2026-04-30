import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrientacionService } from './orientacion.service';
import { OrientacionController } from './orientacion.controller';
import { Orientacion } from './entities/orientacion.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Orientacion])],
  controllers: [OrientacionController],
  providers: [OrientacionService],
  exports: [TypeOrmModule],
})
export class OrientacionModule {}
