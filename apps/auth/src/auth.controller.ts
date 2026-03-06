import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  Res,
  UseGuards,
  ValidationPipe,
} from '@nestjs/common';
import { AuthDto } from './dto';
import { Tokens } from './types';
import { AtGuard, RtGuard } from './common/guards';
import {
  GetCurrentUser,
  GetCurrentUserId,
  GetCurrentUserRefreshToken,
} from './common/decorator';
import { AuthService } from './auth.service';
import { type Response } from 'express';
import { MessagePattern } from '@nestjs/microservices';
import { type User } from './generated/prisma/client';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('local/signup')
  @HttpCode(HttpStatus.CREATED)
  async signupLocal(@Body(ValidationPipe) dto: AuthDto): Promise<Tokens> {
    return await this.authService.signupLocal(dto);
  }

  @Post('local/signin')
  @HttpCode(HttpStatus.OK)
  signinLocal(
    @Body(ValidationPipe) dto: AuthDto,
    @Res({ passthrough: true }) response: Response,
  ): Promise<Tokens> {
    return this.authService.signinLocal(dto, response);
  }

  @UseGuards(AtGuard)
  @Post('logout')
  @HttpCode(HttpStatus.OK)
  logout(@GetCurrentUserId() userId: number) {
    return this.authService.logout(userId);
  }

  @UseGuards(RtGuard)
  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  refreshTokens(
    @GetCurrentUserId() userId: number,
    @GetCurrentUserRefreshToken() rt: string,
  ) {
    return this.authService.refreshTokens(userId, rt);
  }

  @UseGuards(AtGuard)
  @MessagePattern('validate_user')
  validateUser(@GetCurrentUser() user: User) {
    return {
      id: user.id,
      email: user.email,
    };
  }
}
