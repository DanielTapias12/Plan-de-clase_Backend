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
import { MetodologiaService } from './metodologia.service';
import { CreateMetodologiaDto } from './dto/create-metodologia.dto';
import { UpdateMetodologiaDto } from './dto/update-metodologia.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Rol } from '../auth/enums/rol.enum';

@Controller('metodologias')
@UseGuards(JwtAuthGuard, RolesGuard)
export class MetodologiaController {
  constructor(private readonly metodologiaService: MetodologiaService) {}

  @Post()
  @Roles(Rol.ADMIN)
  async create(@Body() dto: CreateMetodologiaDto) {
    return this.metodologiaService.create(dto);
  }

  @Get()
  async findAll() {
    return this.metodologiaService.findAll();
  }

  @Patch(':id')
  @Roles(Rol.ADMIN)
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateMetodologiaDto,
  ) {
    return this.metodologiaService.update(id, dto);
  }

  @Delete(':id')
  @Roles(Rol.ADMIN)
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.metodologiaService.remove(id);
  }
}
