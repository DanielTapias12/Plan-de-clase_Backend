import { IsNotEmpty, IsString, IsNumber } from 'class-validator';

export class CreateRecursoDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsNumber()
  @IsNotEmpty()
  tipoRecursoId: number;
}
