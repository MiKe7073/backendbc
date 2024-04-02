import { Test, TestingModule } from '@nestjs/testing';
import { CheckstockService } from './checkstock.service';

describe('CheckstockService', () => {
  let service: CheckstockService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CheckstockService],
    }).compile();

    service = module.get<CheckstockService>(CheckstockService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
