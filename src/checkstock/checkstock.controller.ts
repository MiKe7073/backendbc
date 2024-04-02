import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { CheckstockService } from './checkstock.service';
import { CreateCheckstockDto } from './dto/create-checkstock.dto';
import { UpdateCheckstockDto } from './dto/update-checkstock.dto';

@Controller('checkstock')
export class CheckstockController {
  constructor(private readonly checkstockService: CheckstockService) {}

  @Post()
  create(@Body() createCheckstockDto: CreateCheckstockDto) {
    return this.checkstockService.create(createCheckstockDto);
  }

  @Get()
  findAll() {
    return this.checkstockService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.checkstockService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateCheckstockDto: UpdateCheckstockDto,
  ) {
    return this.checkstockService.update(+id, updateCheckstockDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.checkstockService.remove(+id);
  }
}
