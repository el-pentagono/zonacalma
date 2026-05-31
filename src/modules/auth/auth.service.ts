import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  async login(email: string, password: string) {
    if (!email || !password) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    // TODO: validar contra el repositorio de usuarios real
    const payload = { sub: 'user-id', email, roles: ['user'] };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
