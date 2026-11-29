import { Test, TestingModule } from '@nestjs/testing';
import { IamResolver } from './iam.resolver';
import { IamService } from './iam.service';
import { JwtService } from '@nestjs/jwt';

describe('IamResolver', () => {
  let resolver: IamResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        IamResolver,
        { provide: IamService, useValue: {} },
        { provide: JwtService, useValue: { verifyAsync: jest.fn() } },
      ],
    }).compile();

    resolver = module.get<IamResolver>(IamResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
