import { IsNotEmpty, IsString, IsArray, IsOptional, IsNumber, ArrayNotEmpty } from 'class-validator';

export class CreatePlanDeClaseDto {
  @IsString()
  @IsNotEmpty()
  objetivo: string;

  @IsString()
  @IsNotEmpty()
  duracion: string;

  @IsOptional()
  metodologiaId?: number;

  @IsArray()
  @IsOptional()
  discapacidadesIds?: number[];

  @IsArray()
  @ArrayNotEmpty({ message: 'Debes asignar al menos una competencia' })
  @IsNumber({}, { each: true, message: 'Cada competenciaId debe ser un número' })
  competenciasIds: number[];

  @IsString()
  @IsNotEmpty()
  grado: string;

  @IsString()
  @IsNotEmpty()
  tema: string;
}
