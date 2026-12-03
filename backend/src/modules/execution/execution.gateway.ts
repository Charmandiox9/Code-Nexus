import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { JwtService } from '@nestjs/jwt';
import { ExecutionService } from './execution.service';
import { SubmitCodeInput } from './dto/submit-code.input';
import type { AuthenticatedUser } from '../iam/jwt-auth.guard';

@WebSocketGateway({
  cors: {
    origin: (process.env.CORS_ORIGIN ?? 'http://localhost,http://localhost:3001,http://localhost:5000,http://localhost:8080')
      .split(',').map((origin) => origin.trim()).filter(Boolean),
  },
  maxHttpBufferSize: 192 * 1024,
})
export class ExecutionGateway {
  @WebSocketServer()
  server: Server;

  constructor(private readonly executionService: ExecutionService, private readonly jwtService: JwtService) {}

  private async resolveSocketUserId(
    client: Socket,
    requestedUserId?: string,
  ): Promise<{ ok: true; userId?: string } | { ok: false; message: string }> {
    const rawToken = client.handshake.auth?.token;
    if (typeof rawToken === 'string' && rawToken.length > 0) {
      const user = await this.jwtService.verifyAsync<AuthenticatedUser>(rawToken);
      if (!user.sub || (requestedUserId && requestedUserId !== user.sub)) {
        return { ok: false, message: 'La sesión no coincide con el usuario solicitado.' };
      }
      return { ok: true, userId: user.sub };
    }
    if (requestedUserId) {
      return { ok: false, message: 'Inicia sesión para asociar el avance a tu cuenta.' };
    }
    return { ok: true, userId: undefined };
  }

  @SubscribeMessage('executeCode')
  async handleExecuteCode(
    @MessageBody() input: SubmitCodeInput,
    @ConnectedSocket() client: Socket,
  ) {
    client.emit('executionUpdate', { status: 'RUNNING', output: 'Ejecutando...' });

    try {
      const auth = await this.resolveSocketUserId(client, input?.userId);
      if (!auth.ok) {
        client.emit('executionError', { message: auth.message });
        return;
      }
      const result = await this.executionService.executeCode({ ...input, userId: auth.userId });

      client.emit('executionResult', result);
    } catch (error) {
      client.emit('executionError', { message: error.message });
    }
  }

  @SubscribeMessage('resetSandboxSql')
  async handleResetSandboxSql(
    @MessageBody() body: { sandboxSessionId?: string; userId?: string },
    @ConnectedSocket() client: Socket,
  ) {
    try {
      const payload = body ?? {};
      const auth = await this.resolveSocketUserId(client, payload.userId);
      if (!auth.ok) {
        client.emit('sandboxResetError', { message: auth.message });
        return;
      }

      const result = await this.executionService.resetSandboxSql({
        userId: auth.userId,
        sandboxSessionId: payload.sandboxSessionId,
      });
      client.emit('sandboxResetResult', result);
    } catch (error) {
      client.emit('sandboxResetError', { message: error.message });
    }
  }
}
