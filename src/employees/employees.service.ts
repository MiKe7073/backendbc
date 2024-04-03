import { Injectable } from '@nestjs/common';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { Employee } from './entities/employee.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UpdateEmployeeDto } from './dto/update-employee.dto';

@Injectable()
export class EmployeesService {
  constructor(
    @InjectRepository(Employee)
    private employeeRepository: Repository<Employee>,
  ) {}

  create(createEmployeeDto: CreateEmployeeDto) {
    const employee = new Employee();
    employee.name = createEmployeeDto.name;
    employee.tel = createEmployeeDto.tel;
    employee.salary = parseInt(createEmployeeDto.salary);
    employee.dateIn = createEmployeeDto.dateIn;
    employee.status = JSON.parse(createEmployeeDto.status);
    if (createEmployeeDto.image && createEmployeeDto.image !== '') {
      employee.image = createEmployeeDto.image;
    }
    return this.employeeRepository.save(employee);
  }

  findAll() {
    return this.employeeRepository.find({
      relations: { status: true, branch: true },
    });
  }

  findOne(id: number) {
    return this.employeeRepository.findOne({
      where: { id },
      relations: { status: true, branch: true },
    });
  }

  async update(id: number, updateEmployeeDto: UpdateEmployeeDto) {
    const employee = await this.employeeRepository.findOneOrFail({
      where: { id },
    });
    employee.name = updateEmployeeDto.name;
    employee.tel = updateEmployeeDto.tel;
    employee.salary = parseInt(updateEmployeeDto.salary);
    employee.dateIn = updateEmployeeDto.dateIn;
    employee.status = JSON.parse(updateEmployeeDto.status);
    if (updateEmployeeDto.image && updateEmployeeDto.image !== '') {
      employee.image = updateEmployeeDto.image;
    }
    this.employeeRepository.save(employee);
    const result = await this.employeeRepository.findOne({
      where: { id },
      relations: { status: true },
    });
    return result;
  }
  async remove(id: number) {
    const deleteEmployee = await this.employeeRepository.findOneOrFail({
      where: { id },
    });
    await this.employeeRepository.remove(deleteEmployee);

    return deleteEmployee;
  }
}
