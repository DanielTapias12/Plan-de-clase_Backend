import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';
import { IsBoolean, IsOptional, IsString, IsEnum, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { Rol } from '../../auth/enums/rol.enum';

export class UpdatePerfilDto {
  @IsString()
  @IsOptional()
  bio?: string;

  @IsString()
  @IsOptional()
  telefono?: string;

  @IsString()
  @IsOptional()
  avatar_url?: string;
}

export class UpdateUserDto extends PartialType(CreateUserDto) {
  @IsBoolean({ message: 'activo debe ser un valor booleano' })
  @IsOptional()
  activo?: boolean;

  @IsEnum(Rol)
  @IsOptional()
  rol?: Rol;

  @ValidateNested()
  @Type(() => UpdatePerfilDto)
  @IsOptional()
  perfil?: UpdatePerfilDto;
}
