import { IsNotEmpty, IsString } from 'class-validator';

export class CreateMetodologiaDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsString()
  @IsNotEmpty()
  descripcion: string;

  @IsString()
  @IsNotEmpty()
  tipo_enfoque: string;
}
