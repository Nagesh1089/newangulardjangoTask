
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  public baseUrl = 'http://127.0.0.1:8000/students';

  constructor(private http: HttpClient) {}

  getStudents(): Observable<any> {
    return this.http.get(`${this.baseUrl}`);
  }

  createStudent(studentData: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/create`, studentData);
  }
  updateStudent(id: number, student: any) {
    return this.http.put(`${this.baseUrl}/update?id=${id}`, student);
  }

  deleteStudent(studentId: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/delete?id=${studentId}`);
  }
}
