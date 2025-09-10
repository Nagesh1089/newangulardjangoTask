import { Component, OnInit } from '@angular/core';
import { StudentService } from './student.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student.component.html',
})
export class StudentComponent implements OnInit {
  students: any[] = [];
  editingStudentId: number | null = null;
  editStudentData: any = {};
  newStudent = { name: 'test', city: 'pune', address: 'maha', birth_date: '', is_active: true };

  constructor(private studentService: StudentService) {}
  formatDate(event: any) {
    if (!event) return;
    const date = new Date(event);
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0'); 
    const dd = String(date.getDate()).padStart(2, '0');

    this.newStudent.birth_date = `${yyyy}-${mm}-${dd}`;
  }
  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents() {
    this.studentService.getStudents().subscribe((data) => {
      this.students = data;
    });
  }

  addStudent() {
    this.studentService.createStudent(this.newStudent).subscribe(() => {
      this.loadStudents();
    });
  }

  deleteStudent(id: number) {
    this.studentService.deleteStudent(id).subscribe(() => {
      this.loadStudents();
    });
  }

  startEdit(student: any) {
    this.editingStudentId = student.id;
    this.editStudentData = { ...student };
  }

  cancelEdit() {
    this.editingStudentId = null;
    this.editStudentData = {};
  }

  saveEdit() {
    if (!this.editingStudentId) return;

    this.studentService.updateStudent(this.editingStudentId, this.editStudentData).subscribe(() => {
      this.loadStudents();
      this.cancelEdit(); 
    });
  }
}
