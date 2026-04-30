import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { PlanDeClaseModule } from './plan-de-clase/plan-de-clase.module';
import { MetodologiaModule } from './metodologia/metodologia.module';
import { TipoDiscapacidadModule } from './tipo-discapacidad/tipo-discapacidad.module';
import { OrientacionModule } from './orientacion/orientacion.module';
import { ComponenteModule } from './componente/componente.module';
import { CompetenciaModule } from './competencia/competencia.module';
import { ActividadModule } from './actividad/actividad.module';
import { RecursoModule } from './recurso/recurso.module';
import { EvidenciaModule } from './evidencia/evidencia.module';
import { CloudinaryModule } from './cloudinary/cloudinary.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.get('DB_HOST'),
        port: +configService.get('DB_PORT'),
        username: configService.get('DB_USERNAME'),
        password: configService.get('DB_PASSWORD'),
        database: configService.get('DB_DATABASE'),
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        synchronize: true, // Solo en desarrollo
      }),
      inject: [ConfigService],
    }),

    UserModule,
    AuthModule,
    PlanDeClaseModule,
    MetodologiaModule,
    TipoDiscapacidadModule,
    OrientacionModule,
    ComponenteModule,
    CompetenciaModule,
    ActividadModule,
    RecursoModule,
    EvidenciaModule,
    CloudinaryModule,
  ],
})
export class AppModule {}
