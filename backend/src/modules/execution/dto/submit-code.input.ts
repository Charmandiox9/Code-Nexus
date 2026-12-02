import { InputType, Field, ID } from '@nestjs/graphql';

@InputType()
export class SubmitCodeInput {
  @Field(() => String)
  code: string;

  @Field(() => String)
  language: string; // "python", "java", etc.

  @Field(() => String, { nullable: true })
  lessonId?: string; // Para validar si pasó el ejercicio

  @Field(() => String, { nullable: true })
  exerciseId?: string;

  @Field(() => String, { nullable: true })
  examId?: string;

  @Field(() => String, { nullable: true })
  taskId?: string;

  @Field(() => String, { nullable: true })
  timeZone?: string;

  @Field(() => ID, { nullable: true })
  userId?: string;
}
