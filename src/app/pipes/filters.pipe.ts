import { Pipe, PipeTransform } from '@angular/core';
import { Student, Course } from '../models/models';

// ─── Filter students by name, email, or department ────────────────────────────
@Pipe({ name: 'studentFilter', standalone: true })
export class StudentFilterPipe implements PipeTransform {
  transform(students: Student[], term: string): Student[] {
    if (!students || !term?.trim()) return students;
    const q = term.toLowerCase();
    return students.filter(s =>
      s.firstName.toLowerCase().includes(q) ||
      s.lastName.toLowerCase().includes(q) ||
      s.email.toLowerCase().includes(q) ||
      s.department.toLowerCase().includes(q) ||
      `${s.firstName} ${s.lastName}`.toLowerCase().includes(q)
    );
  }
}

// ─── Filter courses by title, code, instructor, or department ─────────────────
@Pipe({ name: 'courseFilter', standalone: true })
export class CourseFilterPipe implements PipeTransform {
  transform(courses: Course[], term: string, department?: string): Course[] {
    if (!courses) return [];
    let result = courses;
    if (department) result = result.filter(c => c.department === department);
    if (term?.trim()) {
      const q = term.toLowerCase();
      result = result.filter(c =>
        c.title.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.instructor.toLowerCase().includes(q)
      );
    }
    return result;
  }
}

// ─── Filter students by department ───────────────────────────────────────────
@Pipe({ name: 'departmentFilter', standalone: true })
export class DepartmentFilterPipe implements PipeTransform {
  transform(students: Student[], department: string): Student[] {
    if (!students || !department) return students;
    return students.filter(s => s.department === department);
  }
}

// ─── Year ordinal pipe ────────────────────────────────────────────────────────
@Pipe({ name: 'yearOrdinal', standalone: true })
export class YearOrdinalPipe implements PipeTransform {
  transform(year: number): string {
    const labels: Record<number, string> = { 1: '1st Year', 2: '2nd Year', 3: '3rd Year', 4: '4th Year' };
    return labels[year] ?? `Year ${year}`;
  }
}

// ─── GPA color pipe ───────────────────────────────────────────────────────────
@Pipe({ name: 'gpaColor', standalone: true })
export class GpaColorPipe implements PipeTransform {
  transform(gpa: number): string {
    if (gpa >= 3.7) return '#4caf50';
    if (gpa >= 3.0) return '#2196f3';
    if (gpa >= 2.0) return '#ff9800';
    return '#f44336';
  }
}
