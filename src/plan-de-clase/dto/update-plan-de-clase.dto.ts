import { PartialType } from '@nestjs/mapped-types';
import { CreatePlanDeClaseDto } from './create-plan-de-clase.dto';

export class UpdatePlanDeClaseDto extends PartialType(CreatePlanDeClaseDto) {}
