import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma/prisma.service';
import { User } from './models/user.model';
import * as bcrypt from 'bcrypt';
import { CreateUserInput } from './dto/create-user.input';
import { JwtService } from '@nestjs/jwt';
import { LoginInput } from './dto/login.input';
import { LoginWithGoogleInput } from './dto/login-google.input';
import { UpdateUserInput } from './dto/update-user.input';
import { OAuth2Client } from 'google-auth-library';
import { LoginWithGitHubInput } from './dto/login-github.input';

@Injectable()
export class IamService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async login(input: LoginInput) {
    const { email, password } = input;

    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    if (!user.passwordHash) {
      throw new UnauthorizedException(
        'Este usuario fue registrado con una red social. Por favor, utiliza Google/GitHub para ingresar.',
      );
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const payload = { sub: user.id, username: user.username };
    const accessToken = this.jwtService.sign(payload);

    return {
      accessToken,
      user,
    };
  }

  async validateWebSession(userId: string, token: string): Promise<boolean> {
    try {
      const payload = await this.jwtService.verifyAsync<{ sub?: string }>(token);
      return payload.sub === userId;
    } catch {
      return false;
    }
  }

  async findAll(): Promise<User[]> {
    return this.prisma.user.findMany();
  }

  async createUser(input: CreateUserInput) {
    const { username, email, password } = input;

    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    return this.prisma.user.create({
      data: {
        username,
        email,
        passwordHash,
      },
    });
  }

  async loginWithGoogle(input: LoginWithGoogleInput) {
    const { idToken } = input;
    const clientIds = [
      process.env.GOOGLE_CLIENT_ID,
      process.env.GOOGLE_MOBILE_CLIENT_ID,
    ].filter((clientId): clientId is string => Boolean(clientId));
    if (clientIds.length === 0) {
      throw new UnauthorizedException('Google OAuth no está configurado en el servidor');
    }
    const client = new OAuth2Client(clientIds[0]);

    let payloadGoogle;
    try {
      const ticket = await client.verifyIdToken({
        idToken,
        audience: clientIds,
      });
      payloadGoogle = ticket.getPayload();
    } catch (error) {
      throw new UnauthorizedException('Token de Google inválido o expirado');
    }

    if (!payloadGoogle?.sub || !payloadGoogle.email || payloadGoogle.email_verified !== true) {
      throw new UnauthorizedException('Google debe devolver un correo verificado para iniciar sesión');
    }

    const googleId = payloadGoogle.sub;
    const email = payloadGoogle.email;
    const displayName = payloadGoogle.name?.trim();
    const photoUrl = payloadGoogle.picture;

    // Buscar si existe por googleId o email
    let user = await this.prisma.user.findFirst({
      where: {
        OR: [{ googleId }, { email }],
      },
    });

    if (!user) {
      // Si no existe, crear usuario
      let uniqueUsername = (displayName || 'Usuario').replace(/\s+/g, '').toLowerCase();
      // Asegurar que el username sea unico (simplificado)
      const exists = await this.prisma.user.findUnique({ where: { username: uniqueUsername } });
      if (exists) uniqueUsername += Math.floor(Math.random() * 1000).toString();

      user = await this.prisma.user.create({
        data: {
          email,
          username: uniqueUsername,
          googleId,
          avatarUrl: photoUrl,
        },
      });

      // Inicializar perfil de gamificación
      await this.prisma.gamificationProfile.create({
        data: {
          userId: user.id,
          credits: 100, // Bono de bienvenida
        },
      });
    } else {
      // Actualizar googleId o avatarUrl si faltan
      if (!user.googleId || (photoUrl && user.avatarUrl !== photoUrl)) {
        user = await this.prisma.user.update({
          where: { id: user.id },
          data: {
            googleId: user.googleId || googleId,
            avatarUrl: photoUrl || user.avatarUrl,
          },
        });
      }
    }

    const payload = { sub: user.id, username: user.username };
    const accessToken = this.jwtService.sign(payload);

    return {
      accessToken,
      user,
      signInProfile: { displayName: displayName || user.username, avatarUrl: photoUrl ?? null },
    };
  }

  async loginWithGitHub(input: LoginWithGitHubInput) {
    const clientId = process.env.GITHUB_CLIENT_ID;
    const clientSecret = process.env.GITHUB_CLIENT_SECRET;
    const registeredRedirectUri = process.env.GITHUB_OAUTH_REDIRECT_URI;
    if (!clientId || !clientSecret || !registeredRedirectUri) {
      throw new UnauthorizedException('El inicio de sesión con GitHub todavía no está configurado');
    }
    if (input.redirectUri !== registeredRedirectUri) {
      throw new UnauthorizedException('La URL de retorno de GitHub no coincide con la configuración del servidor');
    }

    let accessToken: string;
    try {
      const tokenResponse = await fetch('https://github.com/login/oauth/access_token', {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          client_id: clientId,
          client_secret: clientSecret,
          code: input.code,
          redirect_uri: registeredRedirectUri,
        }),
      });
      const tokenData = await tokenResponse.json();
      if (!tokenResponse.ok || typeof tokenData.access_token !== 'string') {
        throw new Error('GitHub rejected the OAuth code');
      }
      accessToken = tokenData.access_token;
    } catch {
      throw new UnauthorizedException('GitHub no pudo validar el inicio de sesión');
    }

    let githubUser: { id: number; login: string; name?: string | null; avatar_url?: string };
    let email: string | null = null;
    try {
      const headers = { Authorization: `Bearer ${accessToken}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' };
      const profileResponse = await fetch('https://api.github.com/user', { headers });
      if (!profileResponse.ok) throw new Error('GitHub profile unavailable');
      githubUser = await profileResponse.json();
      if (!githubUser.id || !githubUser.login) throw new Error('GitHub profile incomplete');

      const emailResponse = await fetch('https://api.github.com/user/emails', { headers });
      if (emailResponse.ok) {
        const emails: Array<{ email: string; primary: boolean; verified: boolean }> = await emailResponse.json();
        email = emails.find((item) => item.primary && item.verified)?.email
          ?? emails.find((item) => item.verified)?.email
          ?? null;
      }
    } catch {
      throw new UnauthorizedException('No se pudo leer tu perfil de GitHub');
    }
    if (!email) {
      throw new UnauthorizedException('Tu cuenta de GitHub necesita un correo verificado para guardar el progreso');
    }

    const githubId = String(githubUser.id);
    let user = await this.prisma.user.findUnique({ where: { githubId } });
    if (!user) {
      user = await this.prisma.user.findUnique({ where: { email } });
    }
    if (user?.githubId && user.githubId !== githubId) {
      throw new UnauthorizedException('Este correo ya está vinculado a otra cuenta de GitHub');
    }
    const photoUrl = githubUser.avatar_url ?? null;
    if (!user) {
      const baseUsername = (githubUser.login || githubUser.name || 'developer')
        .toLowerCase()
        .replace(/[^a-z0-9_-]/g, '')
        .slice(0, 24) || 'developer';
      let username = baseUsername;
      for (let suffix = 2; await this.prisma.user.findUnique({ where: { username } }); suffix += 1) {
        username = `${baseUsername.slice(0, 27 - String(suffix).length)}${suffix}`;
      }
      user = await this.prisma.user.create({ data: { email, username, githubId, avatarUrl: photoUrl } });
      await this.prisma.gamificationProfile.create({ data: { userId: user.id, credits: 100 } });
    } else if (user.githubId !== githubId || (photoUrl && user.avatarUrl !== photoUrl)) {
      user = await this.prisma.user.update({
        where: { id: user.id },
        data: { githubId, avatarUrl: photoUrl || user.avatarUrl },
      });
      await this.prisma.gamificationProfile.upsert({
        where: { userId: user.id },
        create: { userId: user.id, credits: 100 },
        update: {},
      });
    }

    const jwt = this.jwtService.sign({ sub: user.id, username: user.username });
    return {
      accessToken: jwt,
      user,
      signInProfile: { displayName: githubUser.name?.trim() || githubUser.login, avatarUrl: photoUrl },
    };
  }

  async updateUser(input: UpdateUserInput) {
    const { id, username, displayName, avatarUrl } = input;
    const normalizedName = typeof displayName === 'string' ? displayName.trim() : displayName;
    if (typeof normalizedName === 'string' && (!normalizedName || normalizedName.length > 50 || /[\u0000-\u001f\u007f]/u.test(normalizedName))) {
      throw new BadRequestException('El nombre visible debe tener entre 1 y 50 caracteres de texto');
    }
    
    // Check if username is already taken
    if (username) {
      const exists = await this.prisma.user.findFirst({
        where: { username, NOT: { id } },
      });
      if (exists) {
        throw new Error('El nombre de usuario ya está en uso');
      }
    }

    return this.prisma.user.update({
      where: { id },
      data: {
        ...(username && { username }),
        ...(normalizedName !== undefined && { displayName: normalizedName }),
        ...(avatarUrl && { avatarUrl }),
      },
    });
  }

  async upgradeToPremium(userId: string) {
    return this.prisma.user.update({
      where: { id: userId },
      data: { plan: 'PREMIUM' },
    });
  }
}
