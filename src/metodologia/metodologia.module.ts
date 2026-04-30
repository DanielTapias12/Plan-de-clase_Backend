import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MetodologiaService } from './metodologia.service';
import { MetodologiaController } from './metodologia.controller';
import { Metodologia } from './entities/metodologia.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Metodologia])],
  controllers: [MetodologiaController],
  providers: [MetodologiaService],
  exports: [TypeOrmModule],
})
export class MetodologiaModule {}
