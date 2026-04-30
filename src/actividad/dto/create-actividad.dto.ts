import { IsNotEmpty, IsString, IsNumber, IsArray, IsOptional } from 'class-validator';

export class CreateActividadDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsString()
  @IsNotEmpty()
  descripcion: string;

  @IsString()
  @IsNotEmpty()
  momento: string;

  @IsString()
  @IsNotEmpty()
  duracion: string;

  @IsNumber()
  @IsNotEmpty()
  planId: number;

  @IsArray()
  @IsOptional()
  recursosIds?: number[];
}
