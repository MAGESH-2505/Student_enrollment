import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Course } from '../models/models';

@Injectable({ providedIn: 'root' })
export class CourseService {
  private dataUrl = 'assets/data/db.json';
  private coursesSubject = new BehaviorSubject<Course[]>([]);
  courses$ = this.coursesSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadCourses();
  }

  private loadCourses(): void {
    this.http.get<{ courses: Course[] }>(this.dataUrl)
      .pipe(
        map(data => data.courses),
        catchError(err => {
          console.error('Failed to load courses:', err);
          return throwError(() => err);
        })
      )
      .subscribe(courses => this.coursesSubject.next(courses));
  }

  getCourses(): Observable<Course[]> {
    return this.courses$;
  }

  getCourseById(id: number): Observable<Course | undefined> {
    return this.courses$.pipe(
      map(courses => courses.find(c => c.id === id))
    );
  }

  getCoursesByDepartment(dept: string): Observable<Course[]> {
    return this.courses$.pipe(
      map(courses => dept ? courses.filter(c => c.department === dept) : courses)
    );
  }

  getOpenCourses(): Observable<Course[]> {
    return this.courses$.pipe(
      map(courses => courses.filter(c => c.status !== 'Full' && c.status !== 'Closed'))
    );
  }

  incrementEnrollment(courseId: number): void {
    const updated = this.coursesSubject.value.map(c => {
      if (c.id === courseId) {
        const newCount = c.enrolledCount + 1;
        const newStatus = newCount >= c.totalSeats ? 'Full'
          : newCount >= c.totalSeats * 0.85 ? 'Limited' : 'Open';
        return { ...c, enrolledCount: newCount, status: newStatus as Course['status'] };
      }
      return c;
    });
    this.coursesSubject.next(updated);
  }

  getAvailableSeats(courseId: number): number {
    const course = this.coursesSubject.value.find(c => c.id === courseId);
    return course ? course.totalSeats - course.enrolledCount : 0;
  }

  getDepartments(): string[] {
    const depts = new Set(this.coursesSubject.value.map(c => c.department));
    return Array.from(depts).sort();
  }

  getTotalCount(): number {
    return this.coursesSubject.value.length;
  }

  getOpenCount(): number {
    return this.coursesSubject.value.filter(c => c.status === 'Open').length;
  }
}
