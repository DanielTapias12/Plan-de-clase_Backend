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
import { TipoRecursoService } from './tipo-recurso.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Rol } from '../auth/enums/rol.enum';

@Controller('tipos-recursos')
@UseGuards(JwtAuthGuard, RolesGuard)
export class TipoRecursoController {
  constructor(private readonly recursoService: TipoRecursoService) {}

  @Post()
  @Roles(Rol.ADMIN)
  async create(@Body('nombre') nombre: string) {
    return this.recursoService.create(nombre);
  }

  @Get()
  async findAll() {
    return this.recursoService.findAll();
  }

  @Patch(':id')
  @Roles(Rol.ADMIN)
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body('nombre') nombre: string,
  ) {
    return this.recursoService.update(id, nombre);
  }

  @Delete(':id')
  @Roles(Rol.ADMIN)
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.recursoService.remove(id);
  }
}
