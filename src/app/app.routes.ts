import { Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'dashboard',
    loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'students',
    loadComponent: () => import('./components/student-list/student-list.component').then(m => m.StudentListComponent)
  },
  {
    path: 'students/add',
    loadComponent: () => import('./components/add-student/add-student.component').then(m => m.AddStudentComponent)
  },
  {
    path: 'students/:id',
    loadComponent: () => import('./components/student-detail/student-detail.component').then(m => m.StudentDetailComponent)
  },
  {
    path: 'courses',
    loadComponent: () => import('./components/course-list/course-list.component').then(m => m.CourseListComponent)
  },
  {
    path: 'enroll',
    loadComponent: () => import('./components/enroll-student/enroll-student.component').then(m => m.EnrollStudentComponent),
    canActivate: [AuthGuard]
  },
  { path: '**', redirectTo: 'dashboard' }
];
