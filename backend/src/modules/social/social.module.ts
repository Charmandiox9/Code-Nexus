import { Module } from '@nestjs/common';
import { SocialService } from './social.service';
import { SocialResolver } from './social.resolver';
import { IamModule } from '../iam/iam.module';

@Module({
  imports: [IamModule],
  providers: [SocialResolver, SocialService],
  exports: [SocialService],
})
export class SocialModule {}
