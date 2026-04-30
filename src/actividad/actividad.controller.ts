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
import { ActividadService } from './actividad.service';
import { CreateActividadDto } from './dto/create-actividad.dto';
import { UpdateActividadDto } from './dto/update-actividad.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Rol } from '../auth/enums/rol.enum';
import { GetUser } from '../auth/decorators/get-user.decorator';
import { User } from '../user/entities/user.entity';

@Controller('actividades')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ActividadController {
  constructor(private readonly actividadService: ActividadService) {}

  @Post()
  @Roles(Rol.ADMIN, Rol.DOCENTE)
  async create(
    @Body() dto: CreateActividadDto,
    @GetUser() user: User
  ) {
    return this.actividadService.create(dto, user);
  }

  @Get()
  async findAll(@GetUser() user: User) {
    return this.actividadService.findAll(user);
  }

  @Get(':id')
  async findOne(
    @Param('id', ParseIntPipe) id: number,
    @GetUser() user: User
  ) {
    return this.actividadService.findOne(id, user);
  }

  @Patch(':id')
  @Roles(Rol.ADMIN, Rol.DOCENTE)
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateActividadDto,
    @GetUser() user: User
  ) {
    return this.actividadService.update(id, dto, user);
  }

  @Delete(':id')
  @Roles(Rol.ADMIN, Rol.DOCENTE)
  async remove(
    @Param('id', ParseIntPipe) id: number,
    @GetUser() user: User
  ) {
    return this.actividadService.remove(id, user);
  }
}
