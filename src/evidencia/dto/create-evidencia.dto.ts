import { IsNotEmpty, IsString, IsNumber, IsOptional } from 'class-validator';

export class CreateEvidenciaDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsString()
  @IsNotEmpty()
  descripcion: string;

  @IsString()
  @IsNotEmpty()
  criterios_evaluacion: string;

  @IsNumber()
  @IsNotEmpty()
  actividadId: number;

  @IsNumber()
  @IsOptional()
  competenciaId?: number;
}
