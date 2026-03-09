import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { Course } from '../../models/models';
import { CourseService } from '../../services/course.service';
import { CourseFilterPipe } from '../../pipes/filters.pipe';
import { CourseStatusDirective } from '../../directives/highlight.directive';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule,
    MatTableModule, MatPaginatorModule, MatSortModule, MatFormFieldModule,
    MatInputModule, MatButtonModule, MatIconModule, MatSelectModule,
    MatChipsModule, MatTooltipModule, MatProgressBarModule,
    CourseFilterPipe, CourseStatusDirective],
  templateUrl: './course-list.component.html',
  styleUrls: ['./course-list.component.scss']
})
export class CourseListComponent implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  displayedColumns = ['code', 'title', 'instructor', 'department', 'credits', 'seats', 'fee', 'status', 'actions'];
  dataSource = new MatTableDataSource<Course>([]);
  allCourses: Course[] = [];
  searchTerm = '';
  selectedDept = '';
  selectedStatus = '';
  departments: string[] = [];
  viewMode: 'table' | 'grid' = 'grid';

  constructor(private courseService: CourseService) {}

  ngOnInit(): void {
    this.courseService.getCourses().subscribe(courses => {
      this.allCourses = courses;
      this.departments = [...new Set(courses.map(c => c.department))].sort();
      this.applyFilters();
    });
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  applyFilters(): void {
    let filtered = this.allCourses;
    if (this.selectedDept) filtered = filtered.filter(c => c.department === this.selectedDept);
    if (this.selectedStatus) filtered = filtered.filter(c => c.status === this.selectedStatus);
    if (this.searchTerm.trim()) {
      const q = this.searchTerm.toLowerCase();
      filtered = filtered.filter(c =>
        c.title.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.instructor.toLowerCase().includes(q)
      );
    }
    this.dataSource.data = filtered;
  }

  clearFilters(): void {
    this.searchTerm = ''; this.selectedDept = ''; this.selectedStatus = '';
    this.applyFilters();
  }

  getStatusColor(status: string): string {
    const map: Record<string, string> = { Open: '#22c55e', Limited: '#f59e0b', Full: '#ef4444', Closed: '#94a3b8' };
    return map[status] ?? '#94a3b8';
  }

  getSeatPct(c: Course): number {
    return Math.round((c.enrolledCount / c.totalSeats) * 100);
  }

  getAvailable(c: Course): number {
    return c.totalSeats - c.enrolledCount;
  }
}
