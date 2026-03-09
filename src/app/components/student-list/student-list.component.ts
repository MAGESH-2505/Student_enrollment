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
import { MatChipsModule } from '@angular/material/chips';
import { MatSelectModule } from '@angular/material/select';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Student } from '../../models/models';
import { StudentService } from '../../services/student.service';
import { NotificationService } from '../../services/notification.service';
import { StudentFilterPipe, YearOrdinalPipe, GpaColorPipe } from '../../pipes/filters.pipe';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule,
    MatTableModule, MatPaginatorModule, MatSortModule, MatFormFieldModule,
    MatInputModule, MatButtonModule, MatIconModule, MatChipsModule,
    MatSelectModule, MatDialogModule, MatTooltipModule,
    StudentFilterPipe, YearOrdinalPipe, GpaColorPipe],
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss']
})
export class StudentListComponent implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  displayedColumns = ['avatar', 'name', 'department', 'year', 'gpa', 'status', 'enrolled', 'actions'];
  dataSource = new MatTableDataSource<Student>([]);
  allStudents: Student[] = [];
  searchTerm = '';
  selectedDept = '';
  departments: string[] = [];
  viewMode: 'table' | 'grid' = 'table';

  constructor(
    private studentService: StudentService,
    private notify: NotificationService
  ) {}

  ngOnInit(): void {
    this.studentService.getStudents().subscribe(students => {
      this.allStudents = students;
      this.departments = [...new Set(students.map(s => s.department))].sort();
      this.applyFilters();
    });
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  applyFilters(): void {
    let filtered = this.allStudents;
    if (this.selectedDept) filtered = filtered.filter(s => s.department === this.selectedDept);
    if (this.searchTerm.trim()) {
      const q = this.searchTerm.toLowerCase();
      filtered = filtered.filter(s =>
        s.firstName.toLowerCase().includes(q) ||
        s.lastName.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q)
      );
    }
    this.dataSource.data = filtered;
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.selectedDept = '';
    this.applyFilters();
  }

  deleteStudent(id: number, name: string): void {
    if (confirm(`Delete ${name}? This action cannot be undone.`)) {
      this.studentService.deleteStudent(id);
      this.notify.success(`${name} has been removed.`);
    }
  }

  getStatusColor(status: string): string {
    const map: Record<string, string> = { Active: '#22c55e', Inactive: '#94a3b8', Probation: '#f59e0b' };
    return map[status] ?? '#94a3b8';
  }
}
