import { 
  Controller, 
  Get, 
  Post, 
  Patch, 
  Delete, 
  Body, 
  Param, 
  UseGuards, 
  ParseIntPipe 
} from '@nestjs/common';
import { TipoDiscapacidadService } from './tipo-discapacidad.service';
import { CreateTipoDiscapacidadDto } from './dto/create-tipo-discapacidad.dto';
import { UpdateTipoDiscapacidadDto } from './dto/update-tipo-discapacidad.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Rol } from '../auth/enums/rol.enum';

@Controller('tipos-discapacidad')
@UseGuards(JwtAuthGuard, RolesGuard)
export class TipoDiscapacidadController {
  constructor(private readonly discapacidadService: TipoDiscapacidadService) {}

  @Post()
  @Roles(Rol.ADMIN)
  async create(@Body() dto: CreateTipoDiscapacidadDto) {
    return this.discapacidadService.create(dto);
  }

  @Get()
  async findAll() {
    return this.discapacidadService.findAll();
  }

  @Patch(':id')
  @Roles(Rol.ADMIN)
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateTipoDiscapacidadDto,
  ) {
    return this.discapacidadService.update(id, dto);
  }

  @Delete(':id')
  @Roles(Rol.ADMIN)
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.discapacidadService.remove(id);
  }
}
