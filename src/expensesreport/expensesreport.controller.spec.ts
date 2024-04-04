import { Test, TestingModule } from '@nestjs/testing';
import { ExpensesreportController } from './expensesreport.controller';

describe('ExpensesreportController', () => {
  let controller: ExpensesreportController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ExpensesreportController],
    }).compile();

    controller = module.get<ExpensesreportController>(ExpensesreportController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
