import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';
import { Observable } from 'rxjs';
import jwt from 'jsonwebtoken';
import { AuthPayload } from '../interfaces/interfaces';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor() {}
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request: Request = context.switchToHttp().getRequest();
    return this.validateRequest(request);
  }

  validateRequest(request: Request): boolean {
    const token = request.headers.authorization;
    if (!token) {
      throw new UnauthorizedException('You are not authorized');
    }

    if (!process.env.JWT_SECRET) {
      throw new Error('No jwt secret found');
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET) as AuthPayload;
    if (!decoded) {
      throw new UnauthorizedException('You are not authorized');
    }

    request.user = decoded;
    return true;
  }
}
