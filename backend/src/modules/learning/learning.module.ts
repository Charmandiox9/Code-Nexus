import { Module } from '@nestjs/common';
import { GamificationModule } from '../gamification/gamification.module';
import { IamModule } from '../iam/iam.module';
import { LearningResolver } from './learning.resolver';
import { LearningService } from './learning.service';

@Module({
  imports: [IamModule, GamificationModule],
  providers: [LearningService, LearningResolver],
  exports: [LearningService],
})
export class LearningModule {}
