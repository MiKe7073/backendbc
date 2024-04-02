import { Test, TestingModule } from '@nestjs/testing';
import { CheckstockController } from './checkstock.controller';
import { CheckstockService } from './checkstock.service';

describe('CheckstockController', () => {
  let controller: CheckstockController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CheckstockController],
      providers: [CheckstockService],
    }).compile();

    controller = module.get<CheckstockController>(CheckstockController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
