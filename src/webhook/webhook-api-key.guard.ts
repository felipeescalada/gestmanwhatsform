import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';

@Injectable()
export class WebhookApiKeyGuard implements CanActivate {
  constructor(private readonly config: ConfigService) {}

  canActivate(context: ExecutionContext): boolean {
    const expectedKey = this.config.get<string>('WEBHOOK_API_KEY');

    if (!expectedKey) {
      throw new Error('WEBHOOK_API_KEY env var is not set');
    }

    const request = context.switchToHttp().getRequest<Request>();
    const receivedKey = request.headers['x-api-key'];

    if (!receivedKey || receivedKey !== expectedKey) {
      throw new UnauthorizedException('Invalid or missing API key');
    }

    return true;
  }
}
