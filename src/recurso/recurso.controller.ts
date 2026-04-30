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
import { RecursoService } from './recurso.service';
import { CreateRecursoDto } from './dto/create-recurso.dto';
import { UpdateRecursoDto } from './dto/update-recurso.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { GetUser } from '../auth/decorators/get-user.decorator';
import { User } from '../user/entities/user.entity';
import { Rol } from '../auth/enums/rol.enum';

@Controller('recursos')
@UseGuards(JwtAuthGuard, RolesGuard)
export class RecursoController {
  constructor(private readonly recursoService: RecursoService) {}

  @Post()
  @Roles(Rol.ADMIN, Rol.DOCENTE)
  async create(
    @Body() dto: CreateRecursoDto,
    @GetUser() user: User,
  ) {
    return this.recursoService.create(dto, user);
  }

  @Get()
  async findAll() {
    return this.recursoService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.recursoService.findOne(id);
  }

  @Patch(':id')
  @Roles(Rol.ADMIN, Rol.DOCENTE)
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateRecursoDto,
    @GetUser() user: User,
  ) {
    return this.recursoService.update(id, dto, user);
  }

  @Delete(':id')
  @Roles(Rol.ADMIN, Rol.DOCENTE)
  async remove(
    @Param('id', ParseIntPipe) id: number,
    @GetUser() user: User,
  ) {
    return this.recursoService.remove(id, user);
  }
}
