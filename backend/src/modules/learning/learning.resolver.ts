import { UnauthorizedException, UseGuards } from '@nestjs/common';
import { Args, Context, Mutation, Query, Resolver } from '@nestjs/graphql';
import { AuthenticatedUser, JwtAuthGuard } from '../iam/jwt-auth.guard';
import { SubmitUnitExamTheoryInput } from './dto/submit-unit-exam-theory.input';
import { LearningService } from './learning.service';
import { Concept } from './models/concept.model';
import { LearningProgress } from './models/learning-progress.model';
import { UnitExamTheoryResult } from './models/unit-exam.model';

@Resolver()
export class LearningResolver {
  constructor(private readonly learningService: LearningService) {}

  @Query(() => [Concept])
  async concepts(
    @Args('languageSlug', { type: () => String, nullable: true }) languageSlug?: string,
    @Args('locale', { type: () => String, nullable: true, defaultValue: 'es' }) locale = 'es',
  ): Promise<Concept[]> {
    return this.learningService.getConcepts(languageSlug, locale === 'en' ? 'en' : 'es');
  }

  @Query(() => LearningProgress, { name: 'learningProgress' })
  @UseGuards(JwtAuthGuard)
  async learningProgress(@Args('userId') userId: string): Promise<LearningProgress> {
    return this.learningService.getLearningProgress(userId);
  }

  @Mutation(() => UnitExamTheoryResult, { name: 'submitUnitExamTheory' })
  @UseGuards(JwtAuthGuard)
  async submitUnitExamTheory(
    @Args('input') input: SubmitUnitExamTheoryInput,
    @Context() context: { req?: { user?: AuthenticatedUser } },
  ): Promise<UnitExamTheoryResult> {
    const userId = context.req?.user?.sub;
    if (!userId) {
      throw new UnauthorizedException('Inicia sesión para continuar');
    }
    return this.learningService.submitUnitExamTheory(userId, input);
  }
}
