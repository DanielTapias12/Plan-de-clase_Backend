import { IsNotEmpty, IsString, IsArray, IsOptional } from 'class-validator';

export class CreateCompetenciaDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsString()
  @IsNotEmpty()
  descripcion: string;

  @IsString()
  @IsNotEmpty()
  habilidades_especificas: string;

  @IsArray()
  @IsOptional()
  componentesIds?: number[];
}
