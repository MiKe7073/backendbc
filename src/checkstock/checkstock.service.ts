import { Injectable } from '@nestjs/common';
import { CreateCheckstockDto } from './dto/create-checkstock.dto';
import { UpdateCheckstockDto } from './dto/update-checkstock.dto';

@Injectable()
export class CheckstockService {
  create(createCheckstockDto: CreateCheckstockDto) {
    return 'This action adds a new checkstock';
  }

  findAll() {
    return `This action returns all checkstock`;
  }

  findOne(id: number) {
    return `This action returns a #${id} checkstock`;
  }

  update(id: number, updateCheckstockDto: UpdateCheckstockDto) {
    return `This action updates a #${id} checkstock`;
  }

  remove(id: number) {
    return `This action removes a #${id} checkstock`;
  }
}
