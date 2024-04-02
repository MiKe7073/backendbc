import { Module } from '@nestjs/common';
import { CheckstockService } from './checkstock.service';
import { CheckstockController } from './checkstock.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Checkstock } from './entities/checkstock.entity';
import { Checkstockitem } from './entities/checkstockitem';
import { Stock } from 'src/stocks/entities/stock.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Checkstock, Checkstockitem, Stock])],
  controllers: [CheckstockController],
  providers: [CheckstockService],
})
export class CheckstockModule {}
