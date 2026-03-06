import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DatabaseService } from '../database/database.service';

type JwtPayload = {
  sub: number;
  email: string;
};

@Injectable()
export class AtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor(
    config: ConfigService,
    private database: DatabaseService,
  ) {
    super({
      // jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),

      jwtFromRequest: ExtractJwt.fromExtractors([
        (request: { Authentication: string }) => {
          return request?.Authentication;
        },
      ]),
      secretOrKey: config.get<string>('AT_SECRET') || '',
    });
  }

  validate(payload: JwtPayload) {
    try {
      return this.database.user.findUnique({
        where: {
          id: payload.sub,
        },
      });
    } catch (error) {
      console.log('Validate Error', error);
      throw new UnauthorizedException();
    }
  }
}
