/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Attendance } from './entities/attendance.entity';
import { CreateAttendanceDto } from './dto/create-attendance.dto';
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
    try {
      return this.attendanceRepository.find({ relations: ['employee'] });
    } catch (error) {
      console.log(error);
    }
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
    try {
      const employee = await this.employeeRepository.findOne({
        where: { id: +createAttendanceDto.employeeId },
      });
      if (!employee) {
        throw new Error('Employee not found');
      }
      console.log(employee.name);
      const attendance = new Attendance();
      attendance.employeeId = employee.id;
      attendance.name = employee.name;
      attendance.date = new Date();
      console.log(attendance.date);

      attendance.clockIn = new Date().toLocaleTimeString();
      if (attendance.clockIn > '09:00:00') {
        attendance.status = 'Late';
      } else {
        attendance.status = 'On Time';
      }
      attendance.clockOut = '00:00:00';
      attendance.workedTime = 0;

      const today = new Date().toLocaleDateString();
      if (new Date(attendance.date).toLocaleDateString() === today) {
        throw new Error('You can only clock in once a day');
      }

      return this.attendanceRepository.save(attendance);
    } catch (error) {
      console.log(error);
    }
  }
  async updateAttendance(id: number) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async updateAttendance(id: number, updateAttendanceDto: UpdateAttendanceDto) {
      const attendance = await this.attendanceRepository.findOne({
        where: { id },
      });

      if (!attendance) {
        throw new Error('Attendance not found');
      }

      // const today = new Date().toLocaleDateString();
      // if (new Date(attendance.date).toLocaleDateString() !== today) {
      //   throw new Error('You can only clock out once a day');
      // }

      attendance.clockOut = new Date().toLocaleTimeString();
      // console.log(new Date().toLocaleTimeString().split(':')[0]);
      // console.log(
      //   new Date('2024-04-02T' + attendance.clockIn + '.150Z')
      //     .toLocaleTimeString()
      //     .split(':')[0],
      // );
      // const dateStart = Number(
      //   new Date('2024-04-02T' + attendance.clockIn + '.150Z')
      //     .toLocaleTimeString()
      //     .split(':')[0],
      // );

      // const endDate = Number(
      //   new Date('2024-04-02T' + attendance.clockOut + '.150Z')
      //     .toLocaleTimeString()
      //     .split(':')[0],
      // );
      // console.log(endDate);
      // console.log(dateStart);
      // console.log(endDate - dateStart);
      // attendance.workedTime = endDate - dateStart;
      // console.log('Id:', attendance.id);
      // console.log('Clock In:', attendance.clockIn);
      // console.log('Clock Out:', attendance.clockOut);
      // const clockIn = new Date(attendance.clockIn);
      // console.log(clockIn);
      // console.log(workerData);
      const startTime = new Date('2024-04-02T' + attendance.clockIn + '.150Z');
      const endTime = new Date('2024-04-02T' + attendance.clockOut + '.150Z');

      // ตรวจสอบว่าเวลา Clock out เกินเที่ยงคืนหรือไม่
      if (endTime < startTime) {
        // ถ้าเกินเที่ยงคืน ให้เพิ่มหนึ่งวันในการคำนวณ
        endTime.setDate(endTime.getDate() + 1);
      }

      // คำนวณระยะเวลาที่ทำงาน (worked time) จากการ Clock in และ Clock out
      const workedTimeInMilliseconds = endTime.getTime() - startTime.getTime();
      const workedTimeInHours = workedTimeInMilliseconds / (1000 * 60 * 60);
      attendance.workedTime = workedTimeInHours;

      // เวลาที่ทำงานในรูปแบบของหน่วยชั่วโมง
      console.log(endTime);
      console.log(startTime);
      console.log(workedTimeInMilliseconds);
      console.log('Id:', attendance.id);
      console.log('Clock In:', attendance.clockIn);
      console.log('Clock Out:', attendance.clockOut);
      console.log(workerData);
      console.log('Worked Time:', workedTimeInHours);

      return await this.attendanceRepository.save(attendance);
    }

  async findAttendanceByEmployeeId(employeeId: number) {
      try {
        const employee = await this.employeeRepository.findOneOrFail({
          where: { id: +employeeId },
        });
        console.log(employee);

        if (!employee) {
          throw new Error('Employee not found');
        }
        return await this.attendanceRepository.find({
          where: { employee: { id: employee.id } },
        });
      } catch (error) {
        console.log(error);
      }
    }
  }
