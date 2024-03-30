import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Attendance } from './entities/attendance.entity';
import { CreateAttendanceDto } from './dto/create-attendance.dto';
import { UpdateAttendanceDto } from './dto/update-attendance.dto';
import { Employee } from 'src/employees/entities/employee.entity';

@Injectable()
export class AttendanceService {
  // // Define the coordinates of the allowed location (Faculty of Informatics, Burapha University)
  // allowedLocation = { latitude: 12.7192, longitude: 101.2091 };

  // // Method to check if the provided location is within an acceptable range of the allowed location
  // isLocationWithinRange(latitude: number, longitude: number): boolean {
  //   const allowedLatitude = this.allowedLocation.latitude;
  //   const allowedLongitude = this.allowedLocation.longitude;

  //   // Use Haversine formula to calculate the distance between two coordinates
  //   const earthRadius = 6371; // Earth's radius in kilometers
  //   const dLat = this.deg2rad(latitude - allowedLatitude);
  //   const dLon = this.deg2rad(longitude - allowedLongitude);
  //   const a =
  //     Math.sin(dLat / 2) * Math.sin(dLat / 2) +
  //     Math.cos(this.deg2rad(allowedLatitude)) *
  //       Math.cos(this.deg2rad(latitude)) *
  //       Math.sin(dLon / 2) *
  //       Math.sin(dLon / 2);
  //   const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  //   const distance = earthRadius * c; // Distance in kilometers

  //   // Define the acceptable range (e.g., 1 kilometer)
  //   const acceptableRange = 1; // in kilometers

  //   // Check if the distance is within the acceptable range
  //   return distance <= acceptableRange;
  // }

  // Helper method to convert degrees to radians
  deg2rad(deg: number): number {
    return deg * (Math.PI / 180);
  }
  constructor(
    @InjectRepository(Attendance)
    private readonly attendanceRepository: Repository<Attendance>,
    @InjectRepository(Employee)
    private readonly employeeRepository: Repository<Employee>,
  ) {}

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

    // Parse clockIn time if provided
    if (createAttendanceDto.clockIn) {
      attendance.clockIn = new Date(createAttendanceDto.clockIn);
    } else {
      attendance.clockIn = new Date(); // Default to current time
    }

    // Ensure clockIn is set to UTC if requested
    if (createAttendanceDto.clockIn === 'UTC') {
      attendance.clockIn.setUTCHours(attendance.clockIn.getUTCHours());
    }

    // Save attendance
    return await this.attendanceRepository.save(attendance);
  }

  async updateAttendance(id: number, updateAttendanceDto: UpdateAttendanceDto) {
    const attendance = await this.attendanceRepository.findOne({
      where: { id: +id },
    });

    if (!attendance) {
      throw new Error('Attendance not found');
    }

    if (!attendance.clockIn && updateAttendanceDto.clockOut) {
      throw new Error('Cannot set clock out without a corresponding clock in');
    }

    if (updateAttendanceDto.clockIn) {
      attendance.clockIn = new Date(updateAttendanceDto.clockIn);
    }

    if (updateAttendanceDto.clockOut) {
      attendance.clockOut = new Date(updateAttendanceDto.clockOut);
    }

    if (attendance.clockIn && attendance.clockOut) {
      console.log('Clock In:', attendance.clockIn);
      console.log('Clock Out:', attendance.clockOut);

      const timeDifference =
        attendance.clockOut.getTime() - attendance.clockIn.getTime();
      console.log('Time Difference:', timeDifference);

      const workedTimeHours = timeDifference / (1000 * 60 * 60); // Calculate worked time in hours
      console.log('Worked Time Hours:', workedTimeHours);

      if (!isNaN(workedTimeHours)) {
        attendance.workedTime = workedTimeHours;
      } else {
        console.error('Invalid worked time');
        throw new Error('Invalid worked time');
      }
    }

    // Save the updated attendance record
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
