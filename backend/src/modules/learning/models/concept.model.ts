import { ObjectType, Field, ID, Int } from '@nestjs/graphql';
import { Lesson } from './lesson.model';
import { UnitExam } from './unit-exam.model';

@ObjectType()
export class Concept {
  @Field(() => ID)
  id: string;

  @Field(() => String)
  slug: string;

  @Field(() => String)
  title: string;

  @Field(() => String)
  description: string;

  @Field(() => Int)
  orderIndex: number;

  @Field(() => [Lesson], { nullable: true })
  lessons?: Lesson[];

  @Field(() => UnitExam, { nullable: true })
  exam?: UnitExam | null;
}
