import {
  CanActivate,
  ExecutionContext,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { AUTH_SERVICE } from './services';
import { ClientProxy } from '@nestjs/microservices';
import { catchError, Observable, tap, map, throwError } from 'rxjs';

interface AuthenticatedUser {
  id: number;
  email: string;
}

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(@Inject(AUTH_SERVICE) private readonly authClient: ClientProxy) {}

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const authentication = this.getAuthentication(context);

    return this.authClient
      .send<any>('validate_user', {
        Authentication: authentication,
      })
      .pipe(
        tap((res: AuthenticatedUser) => {
          this.addUser(res, context);
        }),
        map(() => true),
        catchError(() => {
          return throwError(() => new UnauthorizedException());
        }),
      );
  }

  private getAuthentication(context: ExecutionContext): string {
    let authentication: string | undefined;

    if (context.getType() === 'rpc') {
      const data = context.switchToRpc().getData<{ Authentication?: string }>();
      authentication = data?.Authentication;
    } else if (context.getType() === 'http') {
      const request = context
        .switchToHttp()
        .getRequest<{ cookies?: { Authentication: string } }>();
      authentication = request.cookies?.Authentication;
    }

    if (!authentication) {
      throw new UnauthorizedException(
        'No value was provided for authentication',
      );
    }

    return authentication;
  }

  private addUser(user: AuthenticatedUser, context: ExecutionContext): void {
    if (context.getType() === 'rpc') {
      const data = context
        .switchToRpc()
        .getData<{ user?: AuthenticatedUser }>();
      data.user = user;
    } else if (context.getType() === 'http') {
      const request = context
        .switchToHttp()
        .getRequest<{ user?: AuthenticatedUser }>();
      request.user = user;
    }
  }
}
