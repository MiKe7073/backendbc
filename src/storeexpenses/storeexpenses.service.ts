import { Injectable } from '@nestjs/common';
import { CreateStoreexpenseDto } from './dto/create-storeexpense.dto';
import { UpdateStoreexpenseDto } from './dto/update-storeexpense.dto';
import { StoreExpenses } from './entities/storeexpense.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class StoreexpensesService {
  constructor(
    @InjectRepository(StoreExpenses)
    private storeexpensesRepository: Repository<StoreExpenses>,
  ) {}
  create(createStoreexpenseDto: CreateStoreexpenseDto) {
    const storeexpenses = new StoreExpenses();
    storeexpenses.type = createStoreexpenseDto.type;
    storeexpenses.status = createStoreexpenseDto.status;
    storeexpenses.total = createStoreexpenseDto.total;
    storeexpenses.due_date = createStoreexpenseDto.due_date;
    storeexpenses.branch =
      typeof createStoreexpenseDto.branch === 'string'
        ? JSON.parse(createStoreexpenseDto.branch)
        : createStoreexpenseDto.branch;
    return this.storeexpensesRepository.save(storeexpenses);
  }

  findAll() {
    return this.storeexpensesRepository.find({
      relations: { branch: true },
    });
  }

  findOne(id: number) {
    return this.storeexpensesRepository.findOne({
      where: { id },
      relations: { branch: true },
    });
  }

  async update(id: number, updateStoreexpenseDto: UpdateStoreexpenseDto) {
    const storeexpenses = await this.storeexpensesRepository.findOneOrFail({
      where: { id },
      relations: { branch: true },
    });

    storeexpenses.type = updateStoreexpenseDto.type;
    storeexpenses.status = updateStoreexpenseDto.status;
    storeexpenses.total = updateStoreexpenseDto.total;
    storeexpenses.due_date = updateStoreexpenseDto.due_date;
    storeexpenses.branch =
      typeof updateStoreexpenseDto.branch === 'string'
        ? JSON.parse(updateStoreexpenseDto.branch)
        : updateStoreexpenseDto.branch;
    await this.storeexpensesRepository.save(storeexpenses);
    const updateStoreexpense = await this.storeexpensesRepository.findOne({
      where: { id },
      relations: { branch: true },
    });

    return updateStoreexpense;
  }

  async remove(id: number) {
    const deleteStoreExpenses =
      await this.storeexpensesRepository.findOneOrFail({
        where: { id },
      });
    await this.storeexpensesRepository.remove(deleteStoreExpenses);

    return deleteStoreExpenses;
  }
}
