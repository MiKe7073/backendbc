import { Module } from '@nestjs/common';
import { StoreexpensesService } from './storeexpenses.service';
import { StoreexpensesController } from './storeexpenses.controller';

@Module({
  controllers: [StoreexpensesController],
  providers: [StoreexpensesService],
})
export class StoreexpensesModule {}
