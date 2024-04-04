import { Module } from '@nestjs/common';
import { ExpensesreportService } from './expensesreport.service';

@Module({
  providers: [ExpensesreportService],
})
export class ExpensesreportModule {}
