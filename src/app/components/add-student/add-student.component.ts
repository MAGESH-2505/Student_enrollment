import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatStepperModule } from '@angular/material/stepper';
import { MatDividerModule } from '@angular/material/divider';
import { DEPARTMENTS } from '../../models/models';
import { StudentService } from '../../services/student.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-add-student',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule,
    MatCardModule, MatButtonModule, MatIconModule, MatFormFieldModule,
    MatInputModule, MatSelectModule, MatStepperModule, MatDividerModule],
  templateUrl: './add-student.component.html',
  styleUrls: ['./add-student.component.scss']
})
export class AddStudentComponent {
  personalForm!: FormGroup;
  academicForm!: FormGroup;
  departments = DEPARTMENTS;
  years = [1, 2, 3, 4];
  isSubmitting = false;

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private notify: NotificationService,
    private router: Router
  ) {
    this.personalForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(40)]],
      lastName:  ['', [Validators.required, Validators.minLength(2), Validators.maxLength(40)]],
      email:     ['', [Validators.required, Validators.email]],
      phone:     ['', [Validators.required, Validators.pattern(/^\+?[\d\s\-\(\)]{10,15}$/)]]
    });

    this.academicForm = this.fb.group({
      department: ['', Validators.required],
      year:       [1,  Validators.required],
      gpa:        [0,  [Validators.required, Validators.min(0), Validators.max(4)]]
    });
  }

  getError(form: FormGroup, field: string): string {
    const c = form.get(field);
    if (c?.hasError('required')) return 'This field is required';
    if (c?.hasError('email')) return 'Enter a valid email address';
    if (c?.hasError('minlength')) return `Minimum ${c.errors?.['minlength'].requiredLength} characters`;
    if (c?.hasError('maxlength')) return `Maximum ${c.errors?.['maxlength'].requiredLength} characters`;
    if (c?.hasError('pattern')) return 'Invalid format';
    if (c?.hasError('min') || c?.hasError('max')) return 'GPA must be between 0.0 and 4.0';
    return '';
  }

  onSubmit(): void {
    if (this.personalForm.invalid || this.academicForm.invalid) {
      this.personalForm.markAllAsTouched();
      this.academicForm.markAllAsTouched();
      this.notify.error('Please fill in all required fields correctly.');
      return;
    }
    this.isSubmitting = true;
    const data = { ...this.personalForm.value, ...this.academicForm.value };
    this.studentService.addStudent(data).subscribe(student => {
      this.notify.success(`${student.firstName} ${student.lastName} has been registered!`);
      setTimeout(() => this.router.navigate(['/students', student.id]), 600);
    });
  }
}
