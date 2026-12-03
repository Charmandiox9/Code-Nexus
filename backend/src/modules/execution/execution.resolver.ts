import { Resolver, Mutation, Args, Context } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { ExecutionService } from './execution.service';
import { ExecutionResult } from './models/execution-result.model';
import { SubmitCodeInput } from './dto/submit-code.input';
import { JwtAuthGuard, type AuthenticatedUser } from '../iam/jwt-auth.guard';

@Resolver(() => ExecutionResult)
export class ExecutionResolver {
  constructor(private readonly executionService: ExecutionService) {}

  @Mutation(() => ExecutionResult, {
    name: 'submitCode',
    description: 'Envía un fragmento de código al motor de ejecución aislado',
  })
  @UseGuards(JwtAuthGuard)
  async submitCode(
    @Args('input') input: SubmitCodeInput,
    @Context() context: { req?: { user?: AuthenticatedUser } },
  ): Promise<ExecutionResult> {
    return this.executionService.executeCode({ ...input, userId: context.req!.user!.sub });
  }

  @Mutation(() => ExecutionResult, {
    name: 'resetSandboxSql',
    description: 'Reinicia la base de datos aislada del sandbox SQL para el usuario autenticado',
  })
  @UseGuards(JwtAuthGuard)
  async resetSandboxSql(
    @Context() context: { req?: { user?: AuthenticatedUser } },
  ): Promise<ExecutionResult> {
    return this.executionService.resetSandboxSql({ userId: context.req!.user!.sub });
  }
}
