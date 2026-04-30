import { PartialType } from '@nestjs/mapped-types';
import { CreateTipoDiscapacidadDto } from './create-tipo-discapacidad.dto';

export class UpdateTipoDiscapacidadDto extends PartialType(CreateTipoDiscapacidadDto) {}
