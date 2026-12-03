import { InputType, Field, ID } from '@nestjs/graphql';

@InputType()
export class HttpProbeHeaderInput {
  @Field(() => String)
  name: string;

  @Field(() => String)
  value: string;
}

@InputType()
export class HttpProbeInput {
  @Field(() => String)
  method: string;

  @Field(() => String)
  path: string;

  @Field(() => [HttpProbeHeaderInput], { nullable: true })
  headers?: HttpProbeHeaderInput[];

  @Field(() => String, { nullable: true })
  body?: string;
}

@InputType()
export class SandboxFileInput {
  @Field(() => String)
  path: string;

  @Field(() => String)
  content: string;
}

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

  @Field(() => [SandboxFileInput], { nullable: true })
  files?: SandboxFileInput[];

  @Field(() => String, { nullable: true })
  entryFile?: string;

  @Field(() => String, { nullable: true })
  sqlScope?: string;

  @Field(() => String, { nullable: true })
  sandboxSessionId?: string;

  @Field(() => String, { nullable: true })
  previewHtml?: string;

  @Field(() => String, { nullable: true })
  flagSubmission?: string;

  @Field(() => HttpProbeInput, { nullable: true })
  httpProbe?: HttpProbeInput;
}
