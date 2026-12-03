import { Test } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ExecutionGateway } from '../src/modules/execution/execution.gateway';
import { ExecutionService } from '../src/modules/execution/execution.service';

type PollingSession = { baseUrl: string; sid: string };

// Use Engine.IO's polling transport directly so this E2E spec needs no extra client dependency.
async function openPollingSession(baseUrl: string): Promise<PollingSession> {
  const response = await fetch(`${baseUrl}/socket.io/?EIO=4&transport=polling&t=${Date.now()}`);
  if (!response.ok) throw new Error(`Socket.IO handshake failed: ${response.status}`);
  const packet = await response.text();
  const handshake = JSON.parse(packet.slice(1)) as { sid: string };
  return { baseUrl, sid: handshake.sid };
}

async function postPacket(session: PollingSession, packet: string): Promise<Response> {
  return fetch(`${session.baseUrl}/socket.io/?EIO=4&transport=polling&sid=${session.sid}`, {
    method: 'POST',
    headers: { 'content-type': 'text/plain;charset=UTF-8' },
    body: packet,
  });
}

async function connect(session: PollingSession, token?: string): Promise<void> {
  const auth = token ? { token } : {};
  const response = await postPacket(session, `40${JSON.stringify({ auth })}`);
  if (!response.ok) throw new Error(`Socket.IO connect failed: ${response.status}`);
  await response.text();
  await pollPackets(session); // consume the namespace connect acknowledgement
}

async function pollPackets(session: PollingSession): Promise<string[]> {
  const response = await fetch(
    `${session.baseUrl}/socket.io/?EIO=4&transport=polling&sid=${session.sid}&t=${Date.now()}`,
  );
  if (!response.ok) throw new Error(`Socket.IO poll failed: ${response.status}`);
  const body = await response.text();
  return body.split('\x1e').filter(Boolean);
}

async function emit(session: PollingSession, event: string, value: unknown): Promise<Response> {
  return postPacket(session, `42${JSON.stringify([event, value])}`);
}

function socketEvent(packets: string[], event: string): unknown[] | undefined {
  const packet = packets.find((item) => item.startsWith('42') && JSON.parse(item.slice(2))[0] === event);
  return packet ? JSON.parse(packet.slice(2)) as unknown[] : undefined;
}

describe('ExecutionGateway (e2e)', () => {
  let app: INestApplication;
  const executeCode = jest.fn();
  const verifyAsync = jest.fn();
  let baseUrl: string;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        ExecutionGateway,
        { provide: ExecutionService, useValue: { executeCode, resetSandboxSql: jest.fn() } },
        { provide: JwtService, useValue: { verifyAsync } },
      ],
    }).compile();
    app = moduleRef.createNestApplication();
    await app.listen(0, '127.0.0.1');
    const address = app.getHttpServer().address();
    baseUrl = `http://127.0.0.1:${address.port}`;
  });

  afterAll(async () => {
    await app?.close();
  });

  beforeEach(() => {
    executeCode.mockReset();
    verifyAsync.mockReset();
  });

  it('rejects a spoofed userId when no token is present', async () => {
    const session = await openPollingSession(baseUrl);
    await connect(session);
    const post = await emit(session, 'executeCode', {
      code: 'print(1)', language: 'python', userId: 'victim-user',
    });
    expect(post.ok).toBe(true);
    const packets = await pollPackets(session);
    expect(socketEvent(packets, 'executionError')?.[1]).toEqual({
      message: expect.stringContaining('Inicia sesión'),
    });
    expect(executeCode).not.toHaveBeenCalled();
  });

  it('executes guest code without a userId and returns the service result', async () => {
    const expected = { status: 'SUCCESS', stdout: 'hello', stderr: '', executionTimeMs: 3 };
    executeCode.mockResolvedValue(expected);
    const session = await openPollingSession(baseUrl);
    await connect(session);
    const post = await emit(session, 'executeCode', { code: 'print("hello")', language: 'python' });
    expect(post.ok).toBe(true);
    const packets = await pollPackets(session);
    expect(socketEvent(packets, 'executionResult')).toEqual(['executionResult', expected]);
    expect(executeCode).toHaveBeenCalledWith(expect.objectContaining({
      code: 'print("hello")', language: 'python', userId: undefined,
    }));
    expect(verifyAsync).not.toHaveBeenCalled();
  });

  it('rejects a Socket.IO payload above the gateway buffer limit', async () => {
    const session = await openPollingSession(baseUrl);
    await connect(session);
    const post = await emit(session, 'executeCode', {
      code: 'x'.repeat(193 * 1024), language: 'python',
    });
    expect(post.status).toBeGreaterThanOrEqual(400);
    expect(executeCode).not.toHaveBeenCalled();
  });
});
