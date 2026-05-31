import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { HealthController } from './health.controller';
import shieldaiConfig from './config/shieldai.config';
import tramitexpressConfig from './config/tramitexpress.config';
import { Perfil-sensorialModule } from './perfil-sensorial/perfil-sensorial.module';
import { Monitor-acusticoModule } from './monitor-acustico/monitor-acustico.module';
import { Mapa-lugaresModule } from './mapa-lugares/mapa-lugares.module';
import { Alertas-sonorasModule } from './alertas-sonoras/alertas-sonoras.module';
import { Bienestar-integralModule } from './bienestar-integral/bienestar-integral.module';
import { Directorio-profesionalesModule } from './directorio-profesionales/directorio-profesionales.module';
import { ComunidadModule } from './comunidad/comunidad.module';
import { Certificacion-ruidoModule } from './certificacion-ruido/certificacion-ruido.module';
import { Sello-accesibilidadModule } from './sello-accesibilidad/sello-accesibilidad.module';
import { Datos-municipalesModule } from './datos-municipales/datos-municipales.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, load: [shieldaiConfig, tramitexpressConfig] }),
    Perfil-sensorialModule,
    Monitor-acusticoModule,
    Mapa-lugaresModule,
    Alertas-sonorasModule,
    Bienestar-integralModule,
    Directorio-profesionalesModule,
    ComunidadModule,
    Certificacion-ruidoModule,
    Sello-accesibilidadModule,
    Datos-municipalesModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
