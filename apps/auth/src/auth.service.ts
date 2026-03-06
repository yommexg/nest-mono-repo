import * as argon2 from 'argon2';

import { ForbiddenException, Injectable } from '@nestjs/common';

import { Tokens } from './types';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { type Response } from 'express';

import { AuthDto } from './dto';
import { DatabaseService } from './database/database.service';

@Injectable()
export class AuthService {
  constructor(
    private database: DatabaseService,
    private jwt: JwtService,
    private config: ConfigService,
  ) {}

  async signupLocal(dto: AuthDto): Promise<Tokens> {
    const hashed: string = await this.hashData(dto.password);

    const newUser = await this.database.user.create({
      data: {
        email: dto.email,
        hash: hashed,
      },
    });

    const tokens = await this.generateTokens(newUser.id, newUser.email);
    await this.saveRefreshTokenDb(newUser.id, tokens.refresh_token);

    return tokens;
  }

  async signinLocal(dto: AuthDto, response: Response): Promise<Tokens> {
    const user = await this.database.user.findUnique({
      where: {
        email: dto.email,
      },
    });

    if (!user) {
      throw new ForbiddenException('Access Denied');
    }

    const passwordMatches = await argon2.verify(user.hash, dto.password);

    if (!passwordMatches) {
      throw new ForbiddenException('Access Denied');
    }

    const tokens = await this.generateTokens(user.id, user.email);

    await this.saveRefreshTokenDb(user.id, tokens.refresh_token);

    const expires = new Date();
    expires.setSeconds(expires.getSeconds() + 3600);

    response.cookie('Authentication', tokens.access_token, {
      httpOnly: true,
      expires,
    });

    return tokens;
  }

  async logout(userId: number) {
    await this.database.user.update({
      where: {
        id: userId,
        hashedRt: {
          not: null,
        },
      },
      data: {
        hashedRt: null,
      },
    });
  }

  async refreshTokens(userId: number, rt: string): Promise<Tokens> {
    const user = await this.database.user.findUnique({
      where: {
        id: userId,
      },
    });

    if (!user || !user.hashedRt) {
      throw new ForbiddenException('Access Denied');
    }

    const rtMatches = await argon2.verify(user.hashedRt, rt);

    if (!rtMatches) {
      throw new ForbiddenException('Access Denied');
    }

    const tokens = await this.generateTokens(user.id, user.email);

    await this.saveRefreshTokenDb(user.id, tokens.refresh_token);

    return tokens;
  }

  async generateTokens(userId: number, email: string): Promise<Tokens> {
    const payload = {
      sub: userId,
      email,
    };

    const [at, rt] = await Promise.all([
      this.jwt.signAsync(payload, {
        expiresIn: this.config.get('AT_EXPIRATION'),
        secret: this.config.get('AT_SECRET'),
      }),

      this.jwt.signAsync(payload, {
        expiresIn: this.config.get('RT_EXPIRATION'),
        secret: this.config.get('RT_SECRET'),
      }),
    ]);

    return {
      access_token: at,
      refresh_token: rt,
    };
  }

  async saveRefreshTokenDb(userId: number, rt: string) {
    const hashedRt = await this.hashData(rt);

    await this.database.user.update({
      where: {
        id: userId,
      },
      data: {
        hashedRt,
      },
    });
  }

  async hashData(data: string): Promise<string> {
    return await argon2.hash(data);
  }
}
