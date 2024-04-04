import { Test, TestingModule } from '@nestjs/testing';
import { ExpensesreportService } from './expensesreport.service';

describe('ExpensesreportService', () => {
  let service: ExpensesreportService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ExpensesreportService],
    }).compile();

    service = module.get<ExpensesreportService>(ExpensesreportService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
