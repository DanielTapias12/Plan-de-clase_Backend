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
import { EvidenciaService } from './evidencia.service';
import { CreateEvidenciaDto } from './dto/create-evidencia.dto';
import { UpdateEvidenciaDto } from './dto/update-evidencia.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Rol } from '../auth/enums/rol.enum';
import { GetUser } from '../auth/decorators/get-user.decorator';
import { User } from '../user/entities/user.entity';

@Controller('evidencias')
@UseGuards(JwtAuthGuard, RolesGuard)
export class EvidenciaController {
  constructor(private readonly evidenciaService: EvidenciaService) {}

  @Post()
  @Roles(Rol.ADMIN, Rol.DOCENTE)
  async create(
    @Body() dto: CreateEvidenciaDto,
    @GetUser() user: User,
  ) {
    return this.evidenciaService.create(dto, user);
  }

  @Get()
  async findAll(@GetUser() user: User) {
    return this.evidenciaService.findAll(user);
  }

  @Get(':id')
  async findOne(
    @Param('id', ParseIntPipe) id: number,
    @GetUser() user: User,
  ) {
    return this.evidenciaService.findOne(id, user);
  }

  @Patch(':id')
  @Roles(Rol.ADMIN, Rol.DOCENTE)
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateEvidenciaDto,
    @GetUser() user: User,
  ) {
    return this.evidenciaService.update(id, dto, user);
  }

  @Delete(':id')
  @Roles(Rol.ADMIN, Rol.DOCENTE)
  async remove(
    @Param('id', ParseIntPipe) id: number,
    @GetUser() user: User,
  ) {
    return this.evidenciaService.remove(id, user);
  }
}
