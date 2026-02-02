import { Student, IStudent } from "../models/student.model";

class StudentRepository {
  create(data: Partial<IStudent>) {
    return Student.create(data);
  }

  findAll() {
    return Student.find();
  }

  findById(id: string) {
    return Student.findById(id);
  }

  update(id: string, data: Partial<IStudent>) {
    return Student.findByIdAndUpdate(id, data, { new: true });
  }

  delete(id: string) {
    return Student.findByIdAndDelete(id);
  }
}

export default new StudentRepository();
