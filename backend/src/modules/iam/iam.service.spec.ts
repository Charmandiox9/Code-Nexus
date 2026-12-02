import { Test, TestingModule } from '@nestjs/testing';
import { IamService } from './iam.service';
import { PrismaService } from '../../database/prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import { LoginTicket, OAuth2Client } from 'google-auth-library';

describe('IamService', () => {
  let service: IamService;
  const user = { id: 'account', email: 'learner@example.com', username: 'original-account-name', googleId: 'google-account', githubId: '42' };
  const prisma = {
    user: { findFirst: jest.fn(), findUnique: jest.fn(), update: jest.fn() },
    gamificationProfile: { upsert: jest.fn() },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        IamService,
        { provide: PrismaService, useValue: prisma },
        { provide: JwtService, useValue: { sign: jest.fn().mockReturnValue('session-token') } },
      ],
    }).compile();

    service = module.get<IamService>(IamService);
  });

  afterEach(() => jest.restoreAllMocks());

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('normalizes the visible name and rejects invalid names before updating the account', async () => {
    prisma.user.update.mockClear();
    await expect(service.updateUser({ id: user.id, displayName: '   ' })).rejects.toThrow('1 y 50');
    await expect(service.updateUser({ id: user.id, displayName: 'a'.repeat(51) })).rejects.toThrow('1 y 50');
    await expect(service.updateUser({ id: user.id, displayName: 'Ada\nLovelace' })).rejects.toThrow('1 y 50');
    expect(prisma.user.update).not.toHaveBeenCalled();

    await service.updateUser({ id: user.id, displayName: '  Ada Lovelace  ' });
    expect(prisma.user.update).toHaveBeenLastCalledWith({ where: { id: user.id }, data: { displayName: 'Ada Lovelace' } });
  });

  it('stores and clears the independent display name without changing the canonical username', async () => {
    prisma.user.update.mockImplementation(async ({ data }) => ({ ...user, ...data }));

    await service.updateUser({ id: user.id, displayName: 'Visible Name' });
    expect(prisma.user.update).toHaveBeenLastCalledWith({
      where: { id: user.id },
      data: { displayName: 'Visible Name' },
    });
    await service.updateUser({ id: user.id, displayName: null });
    expect(prisma.user.update).toHaveBeenLastCalledWith({
      where: { id: user.id },
      data: { displayName: null },
    });
  });

  it('returns the signed-in provider name and avatar for the same CodeNexus account', async () => {
    jest.replaceProperty(process, 'env', {
      ...process.env,
      GOOGLE_CLIENT_ID: 'google-test',
      GITHUB_CLIENT_ID: 'github-test',
      GITHUB_CLIENT_SECRET: 'test-secret',
      GITHUB_OAUTH_REDIRECT_URI: 'http://localhost/api/auth/github/callback',
    });
    const ticket = new LoginTicket(undefined, {
      iss: 'https://accounts.google.com', aud: 'google-test', sub: user.googleId,
      email: user.email, email_verified: true, iat: 0, exp: 60,
      name: 'Nombre Google', picture: 'https://example.com/google.png',
    });
    jest.spyOn(OAuth2Client.prototype, 'verifyIdToken').mockImplementation(async () => ticket);
    prisma.user.findFirst.mockResolvedValue(user);
    prisma.user.findUnique.mockResolvedValue(user);
    prisma.user.update.mockImplementation(async ({ data }) => ({ ...user, ...data }));
    jest.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(Response.json({ access_token: 'provider-token' }))
      .mockResolvedValueOnce(Response.json({ id: 42, login: 'github-handle', name: 'Nombre GitHub', avatar_url: 'https://example.com/github.png' }))
      .mockResolvedValueOnce(Response.json([{ email: user.email, primary: true, verified: true }]));

    const google = await service.loginWithGoogle({ idToken: 'test-token' });
    const github = await service.loginWithGitHub({ code: 'test-code', redirectUri: process.env.GITHUB_OAUTH_REDIRECT_URI! });

    expect(google.user.id).toBe(github.user.id);
    expect(google.user.username).toBe(user.username);
    expect(github.user.username).toBe(user.username);
    expect(google.signInProfile).toEqual({ displayName: 'Nombre Google', avatarUrl: 'https://example.com/google.png' });
    expect(github.signInProfile).toEqual({ displayName: 'Nombre GitHub', avatarUrl: 'https://example.com/github.png' });
  });
});
