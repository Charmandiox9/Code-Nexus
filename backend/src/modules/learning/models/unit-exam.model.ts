import { ObjectType, Field, ID, Int } from '@nestjs/graphql';
import { LessonLabFileModel } from './lesson.model';

@ObjectType()
export class UnitExamQuestionModel {
  @Field(() => String)
  id: string;

  @Field(() => String)
  prompt: string;

  @Field(() => String, { nullable: true })
  codeSnippet?: string | null;

  @Field(() => [String])
  options: string[];
}

@ObjectType()
export class UnitExamPracticalTaskModel {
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
export class UnitExam {
  @Field(() => ID)
  id: string;

  @Field(() => String)
  conceptId: string;

  @Field(() => String)
  title: string;

  @Field(() => String)
  description: string;

  @Field(() => Int)
  passingScore: number;

  @Field(() => Int)
  xpReward: number;

  @Field(() => [UnitExamQuestionModel])
  theoryQuestions: UnitExamQuestionModel[];

  @Field(() => [UnitExamPracticalTaskModel])
  practicalTasks: UnitExamPracticalTaskModel[];
}

@ObjectType()
export class UnitExamQuestionFeedback {
  @Field(() => String)
  questionId: string;

  @Field(() => Boolean)
  correct: boolean;

  @Field(() => Int)
  selectedIndex: number;

  @Field(() => Int)
  correctIndex: number;

  @Field(() => String)
  explanation: string;
}

@ObjectType()
export class UnitExamTheoryResult {
  @Field(() => String)
  examId: string;

  @Field(() => Int)
  theoryScore: number;

  @Field(() => Int)
  passingScore: number;

  @Field(() => Boolean)
  theoryPassed: boolean;

  @Field(() => Boolean)
  examPassed: boolean;

  @Field(() => Int)
  xpAwarded: number;

  @Field(() => [UnitExamQuestionFeedback])
  questionResults: UnitExamQuestionFeedback[];
}
