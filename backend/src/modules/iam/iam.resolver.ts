import { Query, Resolver, Mutation, Args, Context } from '@nestjs/graphql';
import { ForbiddenException, UseGuards } from '@nestjs/common';
import { IamService } from './iam.service';
import { User } from './models/user.model';
import { CreateUserInput } from './dto/create-user.input';
import { AuthResponse } from './models/auth-response.model';
import { LoginInput } from './dto/login.input';
import { LoginWithGoogleInput } from './dto/login-google.input';
import { UpdateUserInput } from './dto/update-user.input';
import { LoginWithGitHubInput } from './dto/login-github.input';
import { AdminGraphqlGuard, JwtAuthGuard, type AuthenticatedUser } from './jwt-auth.guard';

@Resolver(() => User)
export class IamResolver {
  constructor(private readonly iamService: IamService) {}

  @Query(() => Boolean, { name: 'validateWebSession' })
  async validateWebSession(
    @Args('userId') userId: string,
    @Context() context: { req?: { headers?: Record<string, string | undefined> } },
  ): Promise<boolean> {
    const authorization = context.req?.headers?.authorization;
    const token = authorization?.startsWith('Bearer ') ? authorization.slice(7) : '';
    return this.iamService.validateWebSession(userId, token);
  }

  @Mutation(() => AuthResponse, {
    name: 'login',
    description: 'Inicia sesión y devuelve un JWT',
  })
  async login(@Args('input') input: LoginInput): Promise<AuthResponse> {
    return this.iamService.login(input);
  }

  @Mutation(() => AuthResponse, {
    name: 'loginWithGoogle',
    description: 'Inicia sesión o registra usuario con Google',
  })
  async loginWithGoogle(@Args('input') input: LoginWithGoogleInput): Promise<AuthResponse> {
    return this.iamService.loginWithGoogle(input);
  }

  @Mutation(() => AuthResponse, {
    name: 'loginWithGitHub',
    description: 'Inicia sesión o registra usuario con GitHub',
  })
  async loginWithGitHub(@Args('input') input: LoginWithGitHubInput): Promise<AuthResponse> {
    return this.iamService.loginWithGitHub(input);
  }

  @Query(() => [User], {
    name: 'users',
    description: 'Obtiene la lista de todos los usuarios',
  })
  @UseGuards(AdminGraphqlGuard)
  async getUsers(): Promise<User[]> {
    return this.iamService.findAll();
  }

  @Mutation(() => User, {
    name: 'createUser',
    description: 'Registra un nuevo usuario en la plataforma',
  })
  async createUser(@Args('input') input: CreateUserInput): Promise<User> {
    return this.iamService.createUser(input);
  }

  @Mutation(() => User, {
    name: 'updateUser',
    description: 'Actualiza el perfil del usuario',
  })
  @UseGuards(JwtAuthGuard)
  async updateUser(
    @Args('input') input: UpdateUserInput,
    @Context() context: { req?: { user?: AuthenticatedUser } },
  ): Promise<User> {
    if (input.id !== context.req?.user?.sub) throw new ForbiddenException('No puedes modificar otra cuenta');
    return this.iamService.updateUser(input);
  }

  @Mutation(() => User, {
    name: 'upgradeToPremium',
    description: 'Simula el flujo de compra y actualiza el plan a PREMIUM',
  })
  @UseGuards(AdminGraphqlGuard)
  async upgradeToPremium(@Args('userId') userId: string): Promise<User> {
    return this.iamService.upgradeToPremium(userId);
  }
}
