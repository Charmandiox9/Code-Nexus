import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class LoginWithGitHubInput {
  @Field()
  code: string;

  @Field()
  redirectUri: string;
}
