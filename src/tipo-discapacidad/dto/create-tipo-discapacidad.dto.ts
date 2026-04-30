import { IsNotEmpty, IsString, IsOptional } from 'class-validator';

export class CreateTipoDiscapacidadDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsString()
  @IsOptional()
  descripcion?: string;
}
