import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import * as jwt from 'jsonwebtoken';
import { Request } from 'express';

type AuthenticatedRequest = Request & {
  user?: {
    sub: string;
    email: string;
  };
};

@Injectable()
export class JwtAuthGuard implements CanActivate {
constructor() {}
  canActivate(context: ExecutionContext): boolean {
    const request = context
      .switchToHttp()
      .getRequest<AuthenticatedRequest>();

    const authorization = request.headers.authorization;
    const [type, token] = authorization?.split(' ') ?? [];

    if (type !== 'Bearer' || !token) {
      throw new UnauthorizedException('Token no proporcionado');
    }

    try {
      const secret = process.env.JWT_SECRET ?? 'clave-desarrollo-local';

      const decoded = jwt.verify(token, secret);

      if (
        typeof decoded === 'string' ||
        !decoded.sub ||
        typeof decoded.email !== 'string'
      ) {
        throw new UnauthorizedException('Token inválido');
      }

      request.user = {
        sub: String(decoded.sub),
        email: decoded.email,
      };

      return true;
    } catch {
      throw new UnauthorizedException('Token inválido o expirado');
    }
  }
}