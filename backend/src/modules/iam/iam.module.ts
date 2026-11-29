import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { IamService } from './iam.service';
import { IamResolver } from './iam.resolver';
import { AdminGraphqlGuard, JwtAuthGuard } from './jwt-auth.guard';

@Module({
  imports: [
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        secret: (() => {
          const secret = configService.get<string>('JWT_SECRET');
          if (!secret || secret.length < 32 || secret.startsWith('replace-with-') || secret.startsWith('change-me')) {
            throw new Error('JWT_SECRET must be configured with at least 32 non-placeholder characters');
          }
          return secret;
        })(),
        signOptions: { expiresIn: '7d' },
      }),
    }),
  ],
  providers: [IamResolver, IamService, JwtAuthGuard, AdminGraphqlGuard],
  exports: [IamService, JwtModule, JwtAuthGuard, AdminGraphqlGuard],
})
export class IamModule {}
