/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Attendance } from './entities/attendance.entity';
import { CreateAttendanceDto } from './dto/create-attendance.dto';
import { UpdateAttendanceDto } from './dto/update-attendance.dto';
import { Employee } from 'src/employees/entities/employee.entity';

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
    attendance.clockIn = new Date();
    console.log(attendance.clockIn);

    attendance.clockOut = null;

    // Save attendance
    return await this.attendanceRepository.save(attendance);
  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async updateAttendance(id: number, updateAttendanceDto: UpdateAttendanceDto) {
    const attendance = await this.attendanceRepository.findOne({
      where: { id },
    });

    if (!attendance) {
      throw new Error('Attendance not found');
    }

    const updateAttendance = new Attendance();
    updateAttendance.clockOut = new Date();
    updateAttendance.id = attendance.id;
    // Clock In time

    console.log('Clock In:', attendance.clockIn);
    console.log('Clock Out:', attendance.clockOut);
    attendance.clockOut = new Date();

    // Calculate the time difference in milliseconds
    const timeDiffMs =
      attendance.clockOut.getTime() - attendance.clockIn.getTime();

    // Convert milliseconds to hours
    const hours = timeDiffMs / (1000 * 60 * 60);
    updateAttendance.workedTime = hours;
    const updateAttendance_ = {
      ...attendance,
      ...updateAttendance,
    };
    console.log(updateAttendance.workedTime);

    return await this.attendanceRepository.save(updateAttendance_);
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
