import { Module } from '@nestjs/common';
import { MentorService } from './mentor.service';
import { MentorResolver } from './mentor.resolver';
import { IamModule } from '../iam/iam.module';

@Module({
  imports: [IamModule],
  providers: [MentorService, MentorResolver],
  exports: [MentorService],
})
export class MentorModule {}
