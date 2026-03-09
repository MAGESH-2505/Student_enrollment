import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, combineLatest } from 'rxjs';
import { map } from 'rxjs/operators';
import { Enrollment, EnrollmentDetail } from '../models/models';
import { StudentService } from './student.service';
import { CourseService } from './course.service';

@Injectable({ providedIn: 'root' })
export class EnrollmentService {
  private dataUrl = 'assets/data/db.json';
  private enrollmentsSubject = new BehaviorSubject<Enrollment[]>([]);
  enrollments$ = this.enrollmentsSubject.asObservable();

  constructor(
    private http: HttpClient,
    private studentService: StudentService,
    private courseService: CourseService
  ) {
    this.loadEnrollments();
  }

  private loadEnrollments(): void {
    this.http.get<{ enrollments: Enrollment[] }>(this.dataUrl)
      .pipe(map(data => data.enrollments))
      .subscribe(e => this.enrollmentsSubject.next(e));
  }

  getEnrollments(): Observable<Enrollment[]> {
    return this.enrollments$;
  }

  getEnrollmentDetails(): Observable<EnrollmentDetail[]> {
    return combineLatest([
      this.enrollments$,
      this.studentService.getStudents(),
      this.courseService.getCourses()
    ]).pipe(
      map(([enrollments, students, courses]) =>
        enrollments.map(e => ({
          ...e,
          student: students.find(s => s.id === e.studentId),
          course: courses.find(c => c.id === e.courseId)
        }))
      )
    );
  }

  getEnrollmentsForStudent(studentId: number): Observable<EnrollmentDetail[]> {
    return this.getEnrollmentDetails().pipe(
      map(details => details.filter(d => d.studentId === studentId))
    );
  }

  getEnrollmentsForCourse(courseId: number): Observable<EnrollmentDetail[]> {
    return this.getEnrollmentDetails().pipe(
      map(details => details.filter(d => d.courseId === courseId))
    );
  }

  isAlreadyEnrolled(studentId: number, courseId: number): boolean {
    return this.enrollmentsSubject.value.some(
      e => e.studentId === studentId && e.courseId === courseId && e.status === 'Active'
    );
  }

  enroll(studentId: number, courseId: number): Observable<Enrollment> {
    const newEnrollment: Enrollment = {
      id: Date.now(),
      studentId,
      courseId,
      enrolledDate: new Date().toISOString().split('T')[0],
      grade: null,
      status: 'Active'
    };
    this.enrollmentsSubject.next([...this.enrollmentsSubject.value, newEnrollment]);
    this.studentService.enrollStudentInCourse(studentId, courseId);
    this.courseService.incrementEnrollment(courseId);
    return new Observable(obs => { obs.next(newEnrollment); obs.complete(); });
  }

  dropEnrollment(id: number): void {
    const updated = this.enrollmentsSubject.value.map(e =>
      e.id === id ? { ...e, status: 'Dropped' as const } : e
    );
    this.enrollmentsSubject.next(updated);
  }

  getTotalCount(): number {
    return this.enrollmentsSubject.value.length;
  }

  getActiveCount(): number {
    return this.enrollmentsSubject.value.filter(e => e.status === 'Active').length;
  }
}
