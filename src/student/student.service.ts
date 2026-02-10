import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class StudentService {
  private students = [
    {id: 1, name: "Shakib Khan", age: 35},
    {id: 2, name: "Salman Khan", age: 36},
    {id: 3, name: "Aamir Khan", age: 38},
  ]

  getAllStudents() {
    return this.students;
  }

  getStudentById(id: number) {
    const student = this.students.find((student) => student.id === id);
    if(!student) throw new NotFoundException("Student not found");

    return student;
  }

  createStudent(data: {name: string, age: number}) {
    const newStudent = {
      id: Date.now(),
      ...data
    }

    this.students.push((newStudent))

    return newStudent;
  }

  updateStudent(id: number, data: {name?: string, age?: number}) {
    const index = this.students.findIndex((student) => student.id === id);

    if(index === -1) throw new NotFoundException("Student not found");

    this.students[index] = {
      ...this.students[index],
      ...data
    }
  }

  deleteStudent(id: number) {
    const index = this.students.findIndex((student) => student.id === id);

    if(index === -1) throw new NotFoundException("Student not found");

    const deleted = this.students.splice(index, 1);

    return {
      message: "Student deleted successfully",
      student: deleted[0]
    }
  }
}
