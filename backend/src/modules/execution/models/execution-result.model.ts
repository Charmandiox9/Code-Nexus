import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class ExecutionArtifact {
  @Field(() => String)
  filename: string;

  @Field(() => String)
  mimeType: string;

  @Field(() => String)
  dataBase64: string;
}

@ObjectType()
export class ExecutionResult {
  @Field(() => String)
  stdout: string;

  @Field(() => String)
  stderr: string;

  @Field(() => String)
  status: string; // SUCCESS, ERROR, TIMEOUT

  @Field(() => Int)
  executionTimeMs: number;

  @Field(() => String, { nullable: true })
  memoryDump?: string; // Serialized memory state for the visual debugger

  @Field(() => Boolean, { nullable: true })
  correct?: boolean | null;

  @Field(() => Boolean, { nullable: true })
  flagValidated?: boolean;

  @Field(() => String, { nullable: true })
  feedback?: string;

  @Field(() => [ExecutionArtifact], { nullable: true })
  artifacts?: ExecutionArtifact[];

  @Field(() => String, { nullable: true })
  exerciseId?: string;

  @Field(() => [String], { nullable: true })
  passedExercises?: string[];

  @Field(() => Int, { nullable: true })
  totalExercises?: number;

  @Field(() => Boolean, { nullable: true })
  lessonCompleted?: boolean;

  @Field(() => Boolean, { nullable: true })
  examPassed?: boolean;

  @Field(() => [String], { nullable: true })
  passedPracticals?: string[];

  @Field(() => Int, { nullable: true })
  totalPracticals?: number;
}
