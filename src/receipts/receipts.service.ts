import { Injectable } from '@nestjs/common';
import { CreateReceiptDto } from './dto/create-receipt.dto';
import { UpdateReceiptDto } from './dto/update-receipt.dto';
import { InjectConnection, InjectRepository } from '@nestjs/typeorm';
import { Receipt } from './entities/receipt.entity';
import { Connection, Repository } from 'typeorm';
import { ReceiptItem } from './entities/receiptItem.entity';

@Injectable()
export class ReceiptsService {
  constructor(
    @InjectRepository(Receipt)
    private receiptsRepository: Repository<Receipt>,
    @InjectRepository(ReceiptItem)
    private receiptItemsRepository: Repository<ReceiptItem>,
    @InjectConnection() private readonly connection: Connection,
  ) {}

  async create(createReceiptDto: CreateReceiptDto) {
    console.log(createReceiptDto);
    for (const ri of createReceiptDto.receiptItems) {
      let receiptItem = new ReceiptItem();
      receiptItem = ri;
      await this.receiptItemsRepository.save(receiptItem);
    }

    return this.receiptsRepository.save(createReceiptDto);
  }

  findAll() {
    return this.receiptsRepository.find({
      relations: {
        receiptItems: true,
        user: true,
        member: true,
        promotions: true,
        branch: true,
      },
    });
  }

  findOne(id: number) {
    return this.receiptsRepository.findOneOrFail({
      where: { id },
      relations: { receiptItems: true, user: true, member: true },
    });
  }

  async update(id: number, updateReceiptDto: UpdateReceiptDto) {
    for (const ri of updateReceiptDto.receiptItems) {
      let receiptItem = new ReceiptItem();
      receiptItem = ri;
      await this.receiptItemsRepository.save(receiptItem);
    }

    return this.receiptsRepository.save(updateReceiptDto);
  }

  async remove(id: number) {
    const deleteReceipt = await this.receiptsRepository.findOneOrFail({
      where: { id },
    });
    await this.receiptsRepository.remove(deleteReceipt);

    return deleteReceipt;
  }

  async findViewOrderAvg() {
    const results = await this.receiptsRepository.query(
      'SELECT * FROM `viewOrderAvg`',
    );
    return results;
  }
}
