import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class LessonExerciseProgress {
  @Field(() => String)
  lessonId: string;

  @Field(() => String)
  status: string;

  @Field(() => [String])
  completedExercises: string[];

  @Field(() => Date)
  updatedAt: Date;
}

@ObjectType()
export class UnitExamProgress {
  @Field(() => String)
  examId: string;

  @Field(() => Boolean)
  passed: boolean;

  @Field(() => Int)
  theoryScore: number;

  @Field(() => Boolean)
  theoryPassed: boolean;

  @Field(() => [String])
  passedPracticals: string[];

  @Field(() => Int)
  attemptsCount: number;
}

@ObjectType()
export class LearningProgress {
  @Field(() => [String])
  completedLessons: string[];

  @Field(() => [LessonExerciseProgress])
  lessonProgress: LessonExerciseProgress[];

  @Field(() => [UnitExamProgress])
  examProgress: UnitExamProgress[];
}
