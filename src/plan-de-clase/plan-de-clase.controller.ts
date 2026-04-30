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
import { PlanDeClaseService } from './plan-de-clase.service';
import { CreatePlanDeClaseDto } from './dto/create-plan-de-clase.dto';
import { UpdatePlanDeClaseDto } from './dto/update-plan-de-clase.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { GetUser } from '../auth/decorators/get-user.decorator';
import { User } from '../user/entities/user.entity';
import { Rol } from '../auth/enums/rol.enum';

@Controller('planes-de-clase')
@UseGuards(JwtAuthGuard, RolesGuard)
export class PlanDeClaseController {
  constructor(private readonly planDeClaseService: PlanDeClaseService) {}

  @Post()
  @Roles(Rol.ADMIN, Rol.DOCENTE)
  async create(
    @Body() dto: CreatePlanDeClaseDto,
    @GetUser() user: User,
  ) {
    return this.planDeClaseService.create(dto, user);
  }

  @Get()
  @Roles(Rol.ADMIN, Rol.DOCENTE)
  async findAll(@GetUser() user: User) {
    return this.planDeClaseService.findAll(user);
  }

  @Get(':id')
  @Roles(Rol.ADMIN, Rol.DOCENTE)
  async findOne(
    @Param('id', ParseIntPipe) id: number,
    @GetUser() user: User,
  ) {
    return this.planDeClaseService.findOne(id, user);
  }

  @Patch(':id')
  @Roles(Rol.ADMIN, Rol.DOCENTE)
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePlanDeClaseDto,
    @GetUser() user: User,
  ) {
    return this.planDeClaseService.update(id, dto, user);
  }

  @Delete(':id')
  @Roles(Rol.ADMIN, Rol.DOCENTE)
  async remove(
    @Param('id', ParseIntPipe) id: number,
    @GetUser() user: User,
  ) {
    return this.planDeClaseService.remove(id, user);
  }
}
