import { ObjectType, Field, ID, Int } from '@nestjs/graphql';

@ObjectType()
export class LessonExampleModel {
  @Field(() => String)
  id: string;

  @Field(() => String)
  title: string;

  @Field(() => String)
  explanation: string;

  @Field(() => String)
  code: string;

  @Field(() => String)
  expectedOutput: string;

  @Field(() => String, { nullable: true })
  previewHtml?: string;
}

@ObjectType()
export class LessonExerciseModel {
  @Field(() => String)
  id: string;

  @Field(() => String)
  title: string;

  @Field(() => String)
  prompt: string;

  @Field(() => String)
  hint: string;

  @Field(() => String)
  initialCode: string;

  @Field(() => String)
  expectedOutput: string;

  @Field(() => String, { nullable: true })
  previewHtml?: string;

  @Field(() => [LessonLabFileModel], { nullable: true })
  labFiles?: LessonLabFileModel[];
}

@ObjectType()
export class LessonLabFileModel {
  @Field(() => String)
  path: string;

  @Field(() => String)
  content: string;
}

@ObjectType()
export class LessonContent {
  @Field(() => String, { nullable: true })
  instructions?: string;

  @Field(() => String, { nullable: true })
  initialCode?: string;

  @Field(() => String, { nullable: true })
  expectedOutput?: string;

  @Field(() => String, { nullable: true })
  previewHtml?: string;

  @Field(() => String, { nullable: true })
  theory?: string;

  @Field(() => String, { nullable: true })
  context?: string;

  @Field(() => String, { nullable: true })
  comparison?: string;

  @Field(() => [LessonExampleModel], { nullable: true })
  examples?: LessonExampleModel[];

  @Field(() => [LessonExerciseModel], { nullable: true })
  exercises?: LessonExerciseModel[];

  @Field(() => [LessonLabFileModel], { nullable: true })
  labFiles?: LessonLabFileModel[];
}

@ObjectType()
export class Language {
  @Field(() => ID)
  id: string;

  @Field(() => String)
  slug: string;

  @Field(() => String)
  name: string;
}

@ObjectType()
export class Lesson {
  @Field(() => ID)
  id: string;

  @Field(() => String)
  title: string;

  @Field(() => String)
  type: string;

  @Field(() => Int)
  xpReward: number;

  @Field(() => Int)
  orderIndex: number;

  @Field(() => LessonContent, { nullable: true })
  content?: LessonContent;

  @Field(() => Language, { nullable: true })
  language?: Language;
}
