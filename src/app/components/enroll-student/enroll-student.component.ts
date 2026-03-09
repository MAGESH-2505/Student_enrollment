import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatChipsModule } from '@angular/material/chips';
import { combineLatest } from 'rxjs';
import { Student, Course, EnrollmentDetail } from '../../models/models';
import { StudentService } from '../../services/student.service';
import { CourseService } from '../../services/course.service';
import { EnrollmentService } from '../../services/enrollment.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-enroll-student',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, ReactiveFormsModule,
    MatCardModule, MatButtonModule, MatIconModule, MatFormFieldModule,
    MatInputModule, MatSelectModule, MatTableModule, MatDividerModule,
    MatProgressBarModule, MatDialogModule, MatChipsModule],
  templateUrl: './enroll-student.component.html',
  styleUrls: ['./enroll-student.component.scss']
})
export class EnrollStudentComponent implements OnInit {
  // Reactive form for new enrollment
  enrollForm!: FormGroup;
  // Template-driven form model for quick search
  quickSearch = '';

  students: Student[] = [];
  courses: Course[] = [];
  allEnrollments: EnrollmentDetail[] = [];
  filteredEnrollments: EnrollmentDetail[] = [];

  selectedStudent: Student | null = null;
  selectedCourse: Course | null = null;
  isSubmitting = false;

  enrollColumns = ['student', 'course', 'date', 'status', 'action'];

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private courseService: CourseService,
    private enrollmentService: EnrollmentService,
    private notify: NotificationService
  ) {}

  ngOnInit(): void {
    this.enrollForm = this.fb.group({
      studentId: [null, Validators.required],
      courseId:  [null, Validators.required],
      notes:     ['', Validators.maxLength(200)]
    });

    combineLatest([
      this.studentService.getStudents(),
      this.courseService.getCourses()
    ]).subscribe(([students, courses]) => {
      this.students = students.filter(s => s.status === 'Active');
      this.courses = courses;
    });

    this.enrollmentService.getEnrollmentDetails().subscribe(details => {
      this.allEnrollments = details;
      this.filteredEnrollments = [...details].reverse().slice(0, 10);
    });

    // Auto-populate previews
    this.enrollForm.get('studentId')?.valueChanges.subscribe(id => {
      this.selectedStudent = this.students.find(s => s.id === id) || null;
    });
    this.enrollForm.get('courseId')?.valueChanges.subscribe(id => {
      this.selectedCourse = this.courses.find(c => c.id === id) || null;
    });
  }

  filterEnrollments(): void {
    const q = this.quickSearch.toLowerCase();
    this.filteredEnrollments = this.allEnrollments.filter(e =>
      e.student?.firstName?.toLowerCase().includes(q) ||
      e.student?.lastName?.toLowerCase().includes(q) ||
      e.course?.title?.toLowerCase().includes(q) ||
      e.course?.code?.toLowerCase().includes(q)
    ).slice(0, 15);
  }

  isAlreadyEnrolled(): boolean {
    const sId = this.enrollForm.value.studentId;
    const cId = this.enrollForm.value.courseId;
    return sId && cId ? this.enrollmentService.isAlreadyEnrolled(sId, cId) : false;
  }

  isFull(): boolean {
    return this.selectedCourse?.status === 'Full';
  }

  getAvailableSeats(): number {
    return this.selectedCourse ? this.selectedCourse.totalSeats - this.selectedCourse.enrolledCount : 0;
  }

  getSeatPct(): number {
    return this.selectedCourse ? Math.round((this.selectedCourse.enrolledCount / this.selectedCourse.totalSeats) * 100) : 0;
  }

  onEnroll(): void {
    if (this.enrollForm.invalid) { this.enrollForm.markAllAsTouched(); return; }
    if (this.isAlreadyEnrolled()) { this.notify.error('This student is already enrolled in that course.'); return; }
    if (this.isFull()) { this.notify.error('This course is full. Cannot enroll.'); return; }

    this.isSubmitting = true;
    const { studentId, courseId } = this.enrollForm.value;

    this.enrollmentService.enroll(studentId, courseId).subscribe(() => {
      const sName = this.selectedStudent ? `${this.selectedStudent.firstName} ${this.selectedStudent.lastName}` : '';
      const cName = this.selectedCourse?.title ?? '';
      this.notify.success(`✅ ${sName} enrolled in ${cName} successfully!`);
      this.enrollForm.reset();
      this.selectedStudent = null;
      this.selectedCourse = null;
      this.isSubmitting = false;
    });
  }

  dropEnrollment(id: number): void {
    if (confirm('Drop this enrollment?')) {
      this.enrollmentService.dropEnrollment(id);
      this.notify.info('Enrollment dropped.');
    }
  }

  getStatusColor(status: string): string {
    const map: Record<string, string> = { Active: '#3b82f6', Dropped: '#ef4444', Completed: '#22c55e', Pending: '#f59e0b' };
    return map[status] ?? '#94a3b8';
  }
}
