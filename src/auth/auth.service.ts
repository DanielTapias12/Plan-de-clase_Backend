import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UserService } from '../user/user.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { JwtPayload } from './interfaces/jwt-payload.interface';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto) {
    const user = await this.userService.create(registerDto);
    const token = await this.generateToken(user.id_usuario, user.email, user.rol);

    return {
      user: {
        id: user.id_usuario,
        email: user.email,
        nombre: user.nombre,
        rol: user.rol,
        institucion: user.institucion,
      },
      token,
    };
  }

  async login(loginDto: LoginDto) {
    const { email, contrasena } = loginDto;
    const user = await this.userService.findOneByEmail(email);

    if (!user) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    if (!user.activo) {
      throw new UnauthorizedException('Usuario inactivo');
    }

    const isPasswordValid = await bcrypt.compare(contrasena, user.contrasena);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const token = await this.generateToken(user.id_usuario, user.email, user.rol);

    return {
      user: {
        id: user.id_usuario,
        email: user.email,
        nombre: user.nombre,
        rol: user.rol,
        institucion: user.institucion,
      },
      token,
    };
  }

  private async generateToken(
    userId: number,
    email: string,
    role: string,
  ): Promise<string> {
    const payload: JwtPayload = {
      sub: userId,
      email,
      role,
    };

    return await this.jwtService.signAsync(payload);
  }
}
