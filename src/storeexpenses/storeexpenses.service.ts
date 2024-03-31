import { Injectable } from '@nestjs/common';
import { CreateStoreexpenseDto } from './dto/create-storeexpense.dto';
import { UpdateStoreexpenseDto } from './dto/update-storeexpense.dto';

@Injectable()
export class StoreexpensesService {
  create(createStoreexpenseDto: CreateStoreexpenseDto) {
    return 'This action adds a new storeexpense';
  }

  findAll() {
    return `This action returns all storeexpenses`;
  }

  findOne(id: number) {
    return `This action returns a #${id} storeexpense`;
  }

  update(id: number, updateStoreexpenseDto: UpdateStoreexpenseDto) {
    return `This action updates a #${id} storeexpense`;
  }

  remove(id: number) {
    return `This action removes a #${id} storeexpense`;
  }
}
