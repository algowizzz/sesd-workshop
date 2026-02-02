import studentRepo from "../repositories/student.repository";
import { IStudent } from "../models/student.model";

class StudentService {
  createStudent(data: Partial<IStudent>) {
    return studentRepo.create(data);
  }

  getStudents() {
    return studentRepo.findAll();
  }

  getStudentById(id: string) {
    return studentRepo.findById(id);
  }

  updateStudent(id: string, data: Partial<IStudent>) {
    return studentRepo.update(id, data);
  }

  deleteStudent(id: string) {
    return studentRepo.delete(id);
  }
}

export default new StudentService();
