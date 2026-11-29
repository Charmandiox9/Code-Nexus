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
  maxHttpBufferSize: 64 * 1024,
})
export class ExecutionGateway {
  @WebSocketServer()
  server: Server;

  constructor(private readonly executionService: ExecutionService, private readonly jwtService: JwtService) {}

  @SubscribeMessage('executeCode')
  async handleExecuteCode(
    @MessageBody() input: SubmitCodeInput,
    @ConnectedSocket() client: Socket,
  ) {
    client.emit('executionUpdate', { status: 'RUNNING', output: 'Ejecutando...' });

    try {
      const rawToken = client.handshake.auth?.token;
      let userId: string | undefined;
      if (typeof rawToken === 'string' && rawToken.length > 0) {
        const user = await this.jwtService.verifyAsync<AuthenticatedUser>(rawToken);
        if (!user.sub || (input.userId && input.userId !== user.sub)) {
          client.emit('executionError', { message: 'La sesión no coincide con el usuario solicitado.' });
          return;
        }
        userId = user.sub;
      } else if (input.userId) {
        client.emit('executionError', { message: 'Inicia sesión para asociar el avance a tu cuenta.' });
        return;
      }
      const result = await this.executionService.executeCode({ ...input, userId });
      
      client.emit('executionResult', result);
    } catch (error) {
      client.emit('executionError', { message: error.message });
    }
  }
}
