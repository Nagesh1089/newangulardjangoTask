// import { Component, OnInit } from '@angular/core';
// import { StudentService } from './student.service';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';

// @Component({
//   selector: 'app-student',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './student.component.html',
// })
// export class StudentComponent implements OnInit {
//   students: any[] = [];
//   editingStudentId: number | null = null;
//   editStudentData: any = {};
//   newStudent = { name: 'test', city: 'pune', address: 'maha', birth_date: '', is_active: true };

//   constructor(private studentService: StudentService) {}
//   formatDate(event: any) {
//     if (!event) return;
//     const date = new Date(event);
//     const yyyy = date.getFullYear();
//     const mm = String(date.getMonth() + 1).padStart(2, '0');
//     const dd = String(date.getDate()).padStart(2, '0');

//     this.newStudent.birth_date = `${yyyy}-${mm}-${dd}`;
//   }
//   ngOnInit(): void {
//     this.loadStudents();
//   }

//   loadStudents() {
//     this.studentService.getStudents().subscribe((data) => {
//       this.students = data;
//     });
//   }

//   addStudent() {
//     this.studentService.createStudent(this.newStudent).subscribe(() => {
//       this.loadStudents();
//     });
//   }

//   deleteStudent(id: number) {
//     this.studentService.deleteStudent(id).subscribe(() => {
//       this.loadStudents();
//     });
//   }

//   startEdit(student: any) {
//     this.editingStudentId = student.id;
//     this.editStudentData = { ...student };
//   }

//   cancelEdit() {
//     this.editingStudentId = null;
//     this.editStudentData = {};
//   }

//   saveEdit() {
//     if (!this.editingStudentId) return;

//     this.studentService.updateStudent(this.editingStudentId, this.editStudentData).subscribe(() => {
//       this.loadStudents();
//       this.cancelEdit();
//     });
//   }
// }
// import { Component, OnInit } from '@angular/core';
// import { StudentService } from './student.service';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';

// @Component({
//   selector: 'app-student',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './student.component.html',
// })
// export class StudentComponent implements OnInit {
//   students: any[] = [];
//   editingStudentId: number | null = null;
//   editStudentData: any = {};
//   newStudent = { name: 'test', city: 'pune', address: 'maha', birth_date: '', is_active: true };

//   // ---------------- Pagination Variables ----------------
//   pageSize: number = 5;         // number of students per page
//   currentPage: number = 1;

//   constructor(private studentService: StudentService) {}

//   ngOnInit(): void {
//     this.loadStudents();
//   }

//   // ---------------- CRUD & Helper Functions ----------------
//   formatDate(event: any) {
//     if (!event) return;
//     const date = new Date(event);
//     const yyyy = date.getFullYear();
//     const mm = String(date.getMonth() + 1).padStart(2, '0');
//     const dd = String(date.getDate()).padStart(2, '0');
//     this.newStudent.birth_date = `${yyyy}-${mm}-${dd}`;
//   }

//   loadStudents() {
//     this.studentService.getStudents().subscribe((data) => {
//       this.students = data;
//       // reset page if current page exceeds total pages
//       if (this.currentPage > this.totalPages) {
//         this.currentPage = this.totalPages || 1;
//       }
//     });
//   }

//   addStudent() {
//     this.studentService.createStudent(this.newStudent).subscribe(() => {
//       this.newStudent = { name: '', city: '', address: '', birth_date: '', is_active: true };
//       this.loadStudents();
//     });
//   }

//   deleteStudent(id: number) {
//     this.studentService.deleteStudent(id).subscribe(() => {
//       this.loadStudents();
//     });
//   }

//   startEdit(student: any) {
//     this.editingStudentId = student.id;
//     this.editStudentData = { ...student };
//   }

//   cancelEdit() {
//     this.editingStudentId = null;
//     this.editStudentData = {};
//   }

//   saveEdit() {
//     if (!this.editingStudentId) return;
//     this.studentService.updateStudent(this.editingStudentId, this.editStudentData).subscribe(() => {
//       this.loadStudents();
//       this.cancelEdit();
//     });
//   }

//   // ---------------- Pagination Methods ----------------
//   get totalPages(): number {
//     return Math.ceil(this.students.length / this.pageSize);
//   }

//   get totalPagesArray(): number[] {
//     return Array(this.totalPages).fill(0).map((_, i) => i + 1);
//   }

//   get paginatedStudents() {
//     const start = (this.currentPage - 1) * this.pageSize;
//     const end = start + this.pageSize;
//     return this.students.slice(start, end);
//   }

//   nextPage() {
//     if (this.currentPage < this.totalPages) {
//       this.currentPage++;
//     }
//   }

//   prevPage() {
//     if (this.currentPage > 1) {
//       this.currentPage--;
//     }
//   }

//   goToPage(page: number) {
//     this.currentPage = page;
//   }
// }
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

  // ---------------- Pagination Variables ----------------
  pageSize: number = 5;         
  currentPage: number = 1;

  // ---------------- Toast Variables ----------------
  toastMessage: string = '';
  showToast: boolean = false;

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  // ---------------- CRUD & Helper Functions ----------------
  formatDate(event: any) {
    if (!event) return;
    const date = new Date(event);
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    this.newStudent.birth_date = `${yyyy}-${mm}-${dd}`;
  }

  loadStudents() {
    this.studentService.getStudents().subscribe((data) => {
      this.students = data;
      if (this.currentPage > this.totalPages) {
        this.currentPage = this.totalPages || 1;
      }
    });
  }

  addStudent() {
    this.studentService.createStudent(this.newStudent).subscribe(() => {
      this.newStudent = { name: '', city: '', address: '', birth_date: '', is_active: true };
      this.loadStudents();
      this.displayToast('✅ Student added successfully!');
    });
  }

  deleteStudent(id: number) {
    this.studentService.deleteStudent(id).subscribe(() => {
      this.loadStudents();
      this.displayToast('🗑️ Student deleted successfully!');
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
      this.displayToast('✏️ Student updated successfully!');
    });
  }

  // ---------------- Pagination Methods ----------------
  get totalPages(): number {
    return Math.ceil(this.students.length / this.pageSize);
  }

  get totalPagesArray(): number[] {
    return Array(this.totalPages).fill(0).map((_, i) => i + 1);
  }

  get paginatedStudents() {
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    return this.students.slice(start, end);
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  goToPage(page: number) {
    this.currentPage = page;
  }

  // ---------------- Toast Method ----------------
  displayToast(message: string) {
    this.toastMessage = message;
    this.showToast = true;
    setTimeout(() => {
      this.showToast = false;
    }, 3000);
  }
}
