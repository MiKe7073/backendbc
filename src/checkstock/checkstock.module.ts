import { Module } from '@nestjs/common';
import { CheckstockService } from './checkstock.service';
import { CheckstockController } from './checkstock.controller';

@Module({
  controllers: [CheckstockController],
  providers: [CheckstockService],
})
export class CheckstockModule {}
