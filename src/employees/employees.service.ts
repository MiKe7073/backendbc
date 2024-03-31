import { Injectable } from '@nestjs/common';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { Employee } from './entities/employee.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Status } from 'src/status/entities/status.entity';
import { UpdateEmployeeDto } from './dto/update-employee.dto';

@Injectable()
export class EmployeesService {
  constructor(
    @InjectRepository(Employee)
    private employeeRepository: Repository<Employee>,
    @InjectRepository(Status) private statusRepository: Repository<Status>,
  ) {}

  create(createEmployeeDto: CreateEmployeeDto) {
    const employee = new Employee();
    employee.name = createEmployeeDto.name;
    employee.tel = createEmployeeDto.tel;
    employee.salary = createEmployeeDto.salary;
    employee.dateIn = createEmployeeDto.dateIn;
    employee.status = JSON.parse(createEmployeeDto.status);
    if (createEmployeeDto.image && createEmployeeDto.image !== '') {
      employee.image = createEmployeeDto.image;
    }
    return this.employeeRepository.save(employee);
  }

  findAll() {
    return this.employeeRepository.find({ relations: { status: true } });
  }

  findOne(id: number) {
    return this.employeeRepository.findOne({
      where: { id },
      relations: { status: true },
    });
  }

  // async update(id: number, updateEmployeeDto: UpdateEmployeeDto) {
  //   const employee = new Employee();
  //   employee.name = updateEmployeeDto.name;
  //   employee.tel = updateEmployeeDto.tel;
  //   employee.salary = updateEmployeeDto.salary;
  //   employee.dateIn = updateEmployeeDto.dateIn;
  //   employee.status = JSON.parse(updateEmployeeDto.status);
  //   if (updateEmployeeDto.image && updateEmployeeDto.image !== '') {
  //     employee.image = updateEmployeeDto.image;
  //   }

  //   const updateEmployee = await this.employeeRepository.findOneOrFail({
  //     where: { id },
  //     relations: { status: true },
  //   });

  //   updateEmployee.name = employee.name;
  //   updateEmployee.tel = employee.tel;
  //   updateEmployee.name = employee.name;
  //   updateEmployee.salary = employee.salary;
  //   updateEmployee.dateIn = employee.dateIn;
  //   updateEmployee.image = employee.image;

  //   for (const r of employee.status) {
  //     const searchStatus = updateEmployee.status.find((status) => status.id === r.id);
  //     if (!searchStatus) {
  //       const newStatus = await this.statusRepository.findOneBy({ id: r.id });
  //       updateEmployee.status.push(newStatus);
  //     }
  //   }

  //   for (let i = 0; i < updateEmployee.status.length; i++) {
  //     const index = employee.status.findIndex(
  //       (status) => status.id === updateEmployee.status[i].id,
  //     );
  //     if (index < 0) {
  //       updateEmployee.status.splice(i, 1);
  //     }
  //   }
  //   await this.employeeRepository.save(updateEmployee);
  //   const result = await this.employeeRepository.findOne({
  //     where: { id },
  //     relations: { status: true },
  //   });
  //   return result;
  // }

  async update(id: number, updateEmployeeDto: UpdateEmployeeDto) {
    const employee = await this.employeeRepository.findOneOrFail({
      where: { id },
    });

    employee.name = updateEmployeeDto.name;
    employee.tel = updateEmployeeDto.tel;
    employee.salary = updateEmployeeDto.salary;
    employee.dateIn = updateEmployeeDto.dateIn;
    employee.status = JSON.parse(updateEmployeeDto.status);
    if (updateEmployeeDto.image && updateEmployeeDto.image !== '') {
      employee.image = updateEmployeeDto.image;
    }
    this.employeeRepository.save(employee);
    const updateEmployee = await this.employeeRepository.findOne({
      where: { id },
      relations: { status: true },
    });

    return updateEmployee;
  }

  async remove(id: number) {
    const deleteEmployee = await this.employeeRepository.findOneOrFail({
      where: { id },
    });
    await this.employeeRepository.remove(deleteEmployee);

    return deleteEmployee;
  }
}
