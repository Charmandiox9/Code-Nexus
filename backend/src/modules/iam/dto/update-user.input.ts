import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class UpdateUserInput {
  @Field()
  id: string;

  @Field({ nullable: true })
  username?: string;

  @Field(() => String, { nullable: true })
  displayName?: string | null;

  @Field({ nullable: true })
  avatarUrl?: string;
}
