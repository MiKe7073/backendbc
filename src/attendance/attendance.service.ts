/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Attendance } from './entities/attendance.entity';
import { CreateAttendanceDto } from './dto/create-attendance.dto';
import { UpdateAttendanceDto } from './dto/update-attendance.dto';
import { Employee } from 'src/employees/entities/employee.entity';
import { workerData } from 'worker_threads';

@Injectable()
export class AttendanceService {
  constructor(
    @InjectRepository(Attendance)
    private readonly attendanceRepository: Repository<Attendance>,
    @InjectRepository(Employee)
    private readonly employeeRepository: Repository<Employee>,
  ) { }

  findAll() {
    return this.attendanceRepository.find();
  }
  findOne(id: number) {
    return this.attendanceRepository.findOne({
      where: { id },
      relations: { employee: true },
    });
  }

  remove(id: number) {
    return `This action removes a #${id} attendance`;
  }

  async createAttendance(createAttendanceDto: CreateAttendanceDto) {
    const employee = await this.employeeRepository.findOne({
      where: { id: +createAttendanceDto.employeeId },
    });
    if (!employee) {
      throw new Error('Employee not found');
    }
    const attendance = new Attendance();
    attendance.employee = employee;
    attendance.date = new Date();
    console.log(attendance.date);

    attendance.clockIn = new Date().toLocaleTimeString();

    // if (createAttendanceDto.clockOut) {
    //   attendance.clockOut = new Date(
    //     createAttendanceDto.clockOut,
    //   ).toLocaleTimeString();
    // } else {
    //   // If clockOut is not provided, set it to '00:00:00'
    //   const defaultClockOutTime = new Date();
    //   defaultClockOutTime.setHours(0, 0, 0, 0);
    //   attendance.clockOut = defaultClockOutTime.toLocaleTimeString();
    // }
    attendance.clockOut = '00:00:00'
    attendance.workedTime = +createAttendanceDto.workedTime || 0;

    return this.attendanceRepository.save(attendance);
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async updateAttendance(id: number, updateAttendanceDto: UpdateAttendanceDto) {
    const attendance = await this.attendanceRepository.findOne({
      where: { id },
    });

    if (!attendance) {
      throw new Error('Attendance not found');
    }
    attendance.clockOut = new Date().toLocaleTimeString();
    // console.log(new Date().toLocaleTimeString().split(':')[0]);
    // console.log(
    //   new Date('2024-04-02T' + attendance.clockIn + '.150Z')
    //     .toLocaleTimeString()
    //     .split(':')[0],
    // );
    const dateStart = Number(
      new Date('2024-04-02T' + attendance.clockIn + '.150Z')
        .toLocaleTimeString()
        .split(':')[0],
    );

    const endDate = Number(
      new Date('2024-04-02T' + attendance.clockOut + '.150Z')
        .toLocaleTimeString()
        .split(':')[0],
    );
    console.log(endDate);
    console.log(dateStart);
    console.log(endDate - dateStart);
    attendance.workedTime = endDate - dateStart;
    console.log('Id:', attendance.id);
    console.log('Clock In:', attendance.clockIn);
    console.log('Clock Out:', attendance.clockOut);
    const clockIn = new Date(attendance.clockIn);
    console.log(clockIn);
    console.log(workerData);

    return await this.attendanceRepository.save(attendance);
  }

  async findAttendanceByEmployeeId(employeeId: number) {
    const employee = await this.employeeRepository.findOne({
      where: { id: +employeeId },
    });
    if (!employee) {
      throw new Error('Employee not found');
    }
    return await this.attendanceRepository.find({
      where: { employee: employee },
    });
  }
}
