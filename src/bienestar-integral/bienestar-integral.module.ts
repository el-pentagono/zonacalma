import { Module } from '@nestjs/common';
import { Bienestar-integralController } from './bienestar-integral.controller';
import { Bienestar-integralService } from './bienestar-integral.service';
@Module({ controllers: [Bienestar-integralController], providers: [Bienestar-integralService], exports: [Bienestar-integralService] })
export class Bienestar-integralModule {}
