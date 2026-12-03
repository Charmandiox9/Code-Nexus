import { InputType, Field, Int } from '@nestjs/graphql';

@InputType()
export class ExamTheoryAnswerInput {
  @Field(() => String)
  questionId: string;

  @Field(() => Int)
  selectedIndex: number;
}

@InputType()
export class SubmitUnitExamTheoryInput {
  @Field(() => String)
  examId: string;

  @Field(() => [ExamTheoryAnswerInput])
  answers: ExamTheoryAnswerInput[];

  @Field(() => String, { nullable: true, defaultValue: 'es' })
  locale?: string;
}
