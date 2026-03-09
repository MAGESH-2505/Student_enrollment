import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { Student, EnrollmentDetail } from '../../models/models';
import { StudentService } from '../../services/student.service';
import { EnrollmentService } from '../../services/enrollment.service';
import { YearOrdinalPipe, GpaColorPipe } from '../../pipes/filters.pipe';

@Component({
  selector: 'app-student-detail',
  standalone: true,
  imports: [CommonModule, RouterLink,
    MatCardModule, MatButtonModule, MatIconModule, MatTabsModule,
    MatTableModule, MatChipsModule, MatDividerModule, MatProgressSpinnerModule,
    YearOrdinalPipe, GpaColorPipe],
  templateUrl: './student-detail.component.html',
  styleUrls: ['./student-detail.component.scss']
})
export class StudentDetailComponent implements OnInit {
  student: Student | undefined;
  enrollments: EnrollmentDetail[] = [];
  isLoading = true;
  enrollColumns = ['course', 'instructor', 'schedule', 'grade', 'status'];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private studentService: StudentService,
    private enrollmentService: EnrollmentService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.pipe(
      switchMap(params => {
        const id = Number(params.get('id'));
        return id ? this.studentService.getStudentById(id) : of(undefined);
      })
    ).subscribe(student => {
      this.student = student;
      this.isLoading = false;
      if (!student) { this.router.navigate(['/students']); return; }
      this.enrollmentService.getEnrollmentsForStudent(student.id).subscribe(e => this.enrollments = e);
    });
  }

  getStatusColor(status: string): string {
    const map: Record<string, string> = { Active: '#22c55e', Inactive: '#94a3b8', Probation: '#f59e0b' };
    return map[status] ?? '#94a3b8';
  }
  getEnrollStatusColor(status: string): string {
    const map: Record<string, string> = { Active: '#3b82f6', Dropped: '#ef4444', Completed: '#22c55e', Pending: '#f59e0b' };
    return map[status] ?? '#94a3b8';
  }
}
