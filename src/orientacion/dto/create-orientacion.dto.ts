import { IsNotEmpty, IsString, IsNumber } from 'class-validator';

export class CreateOrientacionDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsNumber()
  @IsNotEmpty()
  anio_publicacion: number;

  @IsString()
  @IsNotEmpty()
  vigencia: string;

  @IsString()
  @IsNotEmpty()
  descripcion: string;
}
