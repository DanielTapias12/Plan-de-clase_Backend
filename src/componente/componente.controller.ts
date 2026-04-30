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
import { ComponenteService } from './componente.service';
import { CreateComponenteDto } from './dto/create-componente.dto';
import { UpdateComponenteDto } from './dto/update-componente.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Rol } from '../auth/enums/rol.enum';

@Controller('componentes')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ComponenteController {
  constructor(private readonly componenteService: ComponenteService) {}

  @Post()
  @Roles(Rol.ADMIN)
  async create(@Body() dto: CreateComponenteDto) {
    return this.componenteService.create(dto);
  }

  @Get()
  async findAll() {
    return this.componenteService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.componenteService.findOne(id);
  }

  @Patch(':id')
  @Roles(Rol.ADMIN)
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateComponenteDto,
  ) {
    return this.componenteService.update(id, dto);
  }

  @Delete(':id')
  @Roles(Rol.ADMIN)
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.componenteService.remove(id);
  }
}
