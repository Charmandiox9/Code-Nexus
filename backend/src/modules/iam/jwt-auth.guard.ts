import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';
import { JwtService } from '@nestjs/jwt';

export type AuthenticatedUser = { sub: string; username?: string };
type GraphqlRequest = { headers?: Record<string, string | undefined>; user?: AuthenticatedUser };

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(protected readonly jwtService: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const gql = GqlExecutionContext.create(context);
    const request = gql.getContext<{ req?: GraphqlRequest }>().req;
    const authorization = request?.headers?.authorization;
    const token = authorization?.startsWith('Bearer ') ? authorization.slice(7) : '';
    if (!token) throw new UnauthorizedException('Inicia sesión para continuar');

    let user: AuthenticatedUser;
    try {
      user = await this.jwtService.verifyAsync<AuthenticatedUser>(token);
    } catch {
      throw new UnauthorizedException('La sesión venció o no es válida');
    }
    if (typeof user.sub !== 'string' || !user.sub) throw new UnauthorizedException('La sesión no contiene un usuario válido');

    const args = gql.getArgs<Record<string, unknown>>();
    const requestedUserId = args.userId ?? (args.input as Record<string, unknown> | undefined)?.userId;
    const configuredAdmins = (process.env.ADMIN_USER_IDS ?? '').split(',').map((id) => id.trim()).filter(Boolean);
    if (typeof requestedUserId === 'string' && requestedUserId !== user.sub && !configuredAdmins.includes(user.sub)) {
      throw new ForbiddenException('No puedes acceder a los datos de otra cuenta');
    }
    if (request) request.user = user;
    return true;
  }
}

@Injectable()
export class AdminGraphqlGuard extends JwtAuthGuard {
  constructor(jwtService: JwtService) {
    super(jwtService);
  }

  override async canActivate(context: ExecutionContext): Promise<boolean> {
    await super.canActivate(context);
    const request = GqlExecutionContext.create(context).getContext<{ req?: GraphqlRequest }>().req;
    const configuredAdmins = (process.env.ADMIN_USER_IDS ?? '').split(',').map((id) => id.trim()).filter(Boolean);
    if (!request?.user || !configuredAdmins.includes(request.user.sub)) {
      throw new ForbiddenException('Esta acción requiere permisos de administración');
    }
    return true;
  }
}
