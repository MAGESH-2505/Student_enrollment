import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { Student, NewStudent } from '../models/models';

@Injectable({ providedIn: 'root' })
export class StudentService {
  private dataUrl = 'assets/data/db.json';
  private studentsSubject = new BehaviorSubject<Student[]>([]);
  students$ = this.studentsSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadStudents();
  }

  private loadStudents(): void {
    this.http.get<{ students: Student[] }>(this.dataUrl)
      .pipe(
        map(data => data.students),
        catchError(err => {
          console.error('Failed to load students:', err);
          return throwError(() => err);
        })
      )
      .subscribe(students => this.studentsSubject.next(students));
  }

  getStudents(): Observable<Student[]> {
    return this.students$;
  }

  getStudentById(id: number): Observable<Student | undefined> {
    return this.students$.pipe(
      map(students => students.find(s => s.id === id))
    );
  }

  getStudentsByDepartment(dept: string): Observable<Student[]> {
    return this.students$.pipe(
      map(students => dept ? students.filter(s => s.department === dept) : students)
    );
  }

  addStudent(data: NewStudent): Observable<Student> {
    const current = this.studentsSubject.value;
    const newStudent: Student = {
      id: Date.now(),
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: data.phone,
      department: data.department,
      year: data.year,
      gpa: data.gpa,
      status: 'Active',
      enrolledDate: new Date().toISOString().split('T')[0],
      avatar: `${data.firstName[0]}${data.lastName[0]}`.toUpperCase(),
      enrolledCourses: []
    };
    this.studentsSubject.next([...current, newStudent]);
    return new Observable(obs => { obs.next(newStudent); obs.complete(); });
  }

  updateStudent(id: number, updates: Partial<Student>): void {
    const updated = this.studentsSubject.value.map(s =>
      s.id === id ? { ...s, ...updates } : s
    );
    this.studentsSubject.next(updated);
  }

  deleteStudent(id: number): void {
    this.studentsSubject.next(this.studentsSubject.value.filter(s => s.id !== id));
  }

  enrollStudentInCourse(studentId: number, courseId: number): void {
    this.updateStudent(studentId, {
      enrolledCourses: [
        ...((this.studentsSubject.value.find(s => s.id === studentId)?.enrolledCourses) || []),
        courseId
      ]
    });
  }

  getDepartments(): string[] {
    const depts = new Set(this.studentsSubject.value.map(s => s.department));
    return Array.from(depts).sort();
  }

  getTotalCount(): number {
    return this.studentsSubject.value.length;
  }

  getActiveCount(): number {
    return this.studentsSubject.value.filter(s => s.status === 'Active').length;
  }

  getAverageGpa(): number {
    const all = this.studentsSubject.value;
    if (!all.length) return 0;
    return parseFloat((all.reduce((sum, s) => sum + s.gpa, 0) / all.length).toFixed(2));
  }
}
