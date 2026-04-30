import { PartialType } from '@nestjs/mapped-types';
import { CreateMetodologiaDto } from './create-metodologia.dto';

export class UpdateMetodologiaDto extends PartialType(CreateMetodologiaDto) {}
