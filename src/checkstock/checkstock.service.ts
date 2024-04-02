import { Injectable } from '@nestjs/common';
import { CreateCheckstockDto } from './dto/create-checkstock.dto';
import { UpdateCheckstockDto } from './dto/update-checkstock.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Checkstock } from './entities/checkstock.entity';
import { Repository } from 'typeorm';
import { Checkstockitem } from './entities/checkstockitem';
import { Stock } from 'src/stocks/entities/stock.entity';

@Injectable()
export class CheckstockService {
  constructor(
    @InjectRepository(Checkstock)
    private checkstocksRepository: Repository<Checkstock>,
    @InjectRepository(Checkstockitem)
    private checkstockItemsRepository: Repository<Checkstockitem>,
    @InjectRepository(Stock)
    private buystocksRepository: Repository<Stock>,
  ) {}
  async create(createCheckstockDto: CreateCheckstockDto) {
    const checkstock = new Checkstock();
    console.log(createCheckstockDto);
    checkstock.checkstockitems = [];
    for (const oi of createCheckstockDto.Checkstockitem) {
      const checkstockItem = new Checkstockitem();
      checkstockItem.stock = await this.buystocksRepository.findOneBy({
        id: oi.stockId,
      });
      checkstockItem.name = checkstockItem.stock.name;
      checkstockItem.min = checkstockItem.stock.min;
      checkstockItem.balance = checkstockItem.stock.balance;
      checkstockItem.unit = checkstockItem.stock.unit;
      checkstockItem.status = checkstockItem.stock.status;
      await this.checkstockItemsRepository.save(checkstockItem);
    }
    return this.checkstocksRepository.save(checkstock);
  }

  findAll() {
    return this.checkstocksRepository.find({
      relations: {
        checkstockitems: true,
      },
    });
  }

  findOne(id: number) {
    return this.checkstocksRepository.findOneOrFail({
      where: { id },
      relations: { checkstockitems: true },
    });
  }

  async update(id: number, updateCheckstockDto: UpdateCheckstockDto) {
    // for (const ri of updateCheckstockDto.Checkstockitem) {
    //   let checkstockItem = new Checkstockitem();
    //   checkstockItem = ri;
    //   await this.checkstockItemsRepository.save(checkstockItem);
    // }

    // this.checkstocksRepository.save(updateCheckstockDto);
    return `This action updates a #${id} order`;
  }

  async remove(id: number) {
    const deleteCheckstock = await this.checkstocksRepository.findOneOrFail({
      where: { id },
    });
    await this.checkstocksRepository.remove(deleteCheckstock);

    return deleteCheckstock;
  }
}
