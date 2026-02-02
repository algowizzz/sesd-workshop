import { Request, Response, NextFunction } from "express";
import studentService from "../services/student.service";

class StudentController {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const student = await studentService.createStudent(req.body);
      res.status(201).json(student);
    } catch (err) {
      next(err);
    }
  }

  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const students = await studentService.getStudents();
      res.json(students);
    } catch (err) {
      next(err);
    }
  }

  async getOne(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      const student = await studentService.getStudentById(id);
      res.json(student);
    } catch (err) {
      next(err);
    }
  }

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      const student = await studentService.updateStudent(id, req.body);
      res.json(student);
    } catch (err) {
      next(err);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;
      await studentService.deleteStudent(id);
      res.json({ message: "Student deleted successfully" });
    } catch (err) {
      next(err);
    }
  }
}

export default new StudentController();
