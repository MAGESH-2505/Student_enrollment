import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { combineLatest } from 'rxjs';
import { Student, Course, EnrollmentDetail } from '../../models/models';
import { StudentService } from '../../services/student.service';
import { CourseService } from '../../services/course.service';
import { EnrollmentService } from '../../services/enrollment.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink,
    MatCardModule, MatButtonModule, MatIconModule, MatTableModule, MatChipsModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  totalStudents = 0;
  activeStudents = 0;
  totalCourses = 0;
  openCourses = 0;
  totalEnrollments = 0;
  activeEnrollments = 0;
  avgGpa = 0;

  recentStudents: Student[] = [];
  popularCourses: Course[] = [];
  recentEnrollments: EnrollmentDetail[] = [];

  displayedColumns = ['student', 'course', 'date', 'status'];

  constructor(
    private studentService: StudentService,
    private courseService: CourseService,
    private enrollmentService: EnrollmentService
  ) {}

  ngOnInit(): void {
    this.studentService.getStudents().subscribe(students => {
      this.totalStudents = students.length;
      this.activeStudents = students.filter(s => s.status === 'Active').length;
      this.avgGpa = parseFloat((students.reduce((s, x) => s + x.gpa, 0) / (students.length || 1)).toFixed(2));
      this.recentStudents = [...students].reverse().slice(0, 5);
    });

    this.courseService.getCourses().subscribe(courses => {
      this.totalCourses = courses.length;
      this.openCourses = courses.filter(c => c.status === 'Open').length;
      this.popularCourses = [...courses].sort((a, b) => b.enrolledCount - a.enrolledCount).slice(0, 4);
    });

    this.enrollmentService.getEnrollmentDetails().subscribe(details => {
      this.totalEnrollments = details.length;
      this.activeEnrollments = details.filter(e => e.status === 'Active').length;
      this.recentEnrollments = [...details].reverse().slice(0, 6);
    });
  }

  getStatusColor(status: string): string {
    const map: Record<string, string> = { Active: '#4caf50', Dropped: '#f44336', Completed: '#2196f3', Pending: '#ff9800' };
    return map[status] ?? '#9e9e9e';
  }

  getCourseStatusColor(status: string): string {
    const map: Record<string, string> = { Open: '#4caf50', Limited: '#ff9800', Full: '#f44336', Closed: '#9e9e9e' };
    return map[status] ?? '#9e9e9e';
  }

  getSeatPercentage(course: Course): number {
    return Math.round((course.enrolledCount / course.totalSeats) * 100);
  }
}
