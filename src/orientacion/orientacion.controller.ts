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
import { OrientacionService } from './orientacion.service';
import { CreateOrientacionDto } from './dto/create-orientacion.dto';
import { UpdateOrientacionDto } from './dto/update-orientacion.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Rol } from '../auth/enums/rol.enum';

@Controller('orientaciones')
@UseGuards(JwtAuthGuard, RolesGuard)
export class OrientacionController {
  constructor(private readonly orientacionService: OrientacionService) {}

  @Post()
  @Roles(Rol.ADMIN)
  async create(@Body() dto: CreateOrientacionDto) {
    return this.orientacionService.create(dto);
  }

  @Get()
  async findAll() {
    return this.orientacionService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.orientacionService.findOne(id);
  }

  @Patch(':id')
  @Roles(Rol.ADMIN)
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateOrientacionDto,
  ) {
    return this.orientacionService.update(id, dto);
  }

  @Delete(':id')
  @Roles(Rol.ADMIN)
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.orientacionService.remove(id);
  }
}
