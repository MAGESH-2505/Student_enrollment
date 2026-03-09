# 🎓 EduEnroll — Student Course Enrollment & Management System

A complete Angular 17 + TypeScript + Angular Material application for managing student enrollments, built as Project 2.

---

## 🚀 Quick Start

### Prerequisites
- Node.js >= 18
- Angular CLI >= 17 (`npm install -g @angular/cli`)

### Install & Run

```bash
cd student-enrollment-system
npm install
ng serve
```

Open → [http://localhost:4200](http://localhost:4200)

### Optional: JSON Server (Mock REST API)

```bash
npm install -g json-server
npm run mock-api
```

API runs at `http://localhost:3000`

---

## 📁 Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── navbar/              # Sticky navigation bar with live counters
│   │   ├── dashboard/           # Overview with stats, recent data
│   │   ├── student-list/        # Table + Grid view, search, filter, paginate
│   │   ├── student-detail/      # Student profile + enrollment tabs
│   │   ├── add-student/         # Multi-step reactive form for new student
│   │   ├── course-list/         # Course browser with status highlighting
│   │   └── enroll-student/      # Enrollment form + history table
│   ├── services/
│   │   ├── student.service.ts   # Student CRUD + BehaviorSubject
│   │   ├── course.service.ts    # Course data + seat management
│   │   ├── enrollment.service.ts # Enrollment logic + joins
│   │   └── notification.service.ts # MatSnackBar wrapper
│   ├── models/
│   │   └── models.ts            # Student, Course, Enrollment interfaces/classes
│   ├── guards/
│   │   └── auth.guard.ts        # Simulated auth guard for /enroll
│   ├── interceptors/
│   │   └── error.interceptor.ts # HTTP error handling
│   ├── pipes/
│   │   └── filters.pipe.ts      # StudentFilter, CourseFilter, YearOrdinal, GpaColor
│   ├── directives/
│   │   └── highlight.directive.ts # CourseStatus, HighlightRow directives
│   ├── app.routes.ts            # Lazy-loaded routes
│   ├── app.config.ts            # Providers config
│   └── app.component.ts         # Root component
├── assets/data/db.json          # Mock data (8 students, 8 courses, 19 enrollments)
├── index.html
├── main.ts
└── styles.scss
```

---

## 🗺 Routes

| Path | Component | Guard |
|------|-----------|-------|
| `/` | → `/dashboard` | — |
| `/dashboard` | DashboardComponent | — |
| `/students` | StudentListComponent | — |
| `/students/add` | AddStudentComponent | — |
| `/students/:id` | StudentDetailComponent | — |
| `/courses` | CourseListComponent | — |
| `/enroll` | EnrollStudentComponent | AuthGuard ✅ |

---

## ✅ Features Checklist

### TypeScript Models
- `Student` interface (id, name, email, department, year, gpa, status, enrolledCourses)
- `Course` interface (id, code, title, credits, seats, fee, status, schedule)
- `Enrollment` interface (studentId, courseId, grade, status)
- `NewStudent` class | `EnrollRequest` class
- Enums/types: `StudentStatus`, `CourseStatus`, `EnrollmentStatus`

### Components
- ✅ `NavbarComponent` — sticky nav, live student & enrollment count badges
- ✅ `DashboardComponent` — 4 stat cards, recent enrollment table, popular courses
- ✅ `StudentListComponent` — MatTable with MatSort + MatPaginator, grid/table toggle, search + dept filter
- ✅ `StudentDetailComponent` — profile card, enrollment history tab, details tab
- ✅ `AddStudentComponent` — 3-step MatStepper reactive form with full validation
- ✅ `CourseListComponent` — grid/table view, filters, seat progress bars, status highlighting
- ✅ `EnrollStudentComponent` — reactive enrollment form + template-driven quick search, enrollment history table with drop action

### Services
- ✅ `StudentService` — BehaviorSubject, CRUD, search/filter helpers
- ✅ `CourseService` — BehaviorSubject, seat management, status auto-update
- ✅ `EnrollmentService` — enroll/drop, combineLatest joins with students/courses
- ✅ `NotificationService` — success/error/info/warning snackbars

### Forms & Validation
- ✅ **Reactive Form**: Add Student (multi-step stepper) — required, email, minLength, maxLength, pattern, min/max validators
- ✅ **Reactive Form**: Enroll Student — required, maxLength, with dynamic validators
- ✅ **Template-driven Form**: Quick search on enrollment history
- ✅ Real-time validation messages with `mat-error`
- ✅ `markAllAsTouched()` on submit for full error display

### Routing
- ✅ `RouterLink` / `RouterLinkActive` in Navbar
- ✅ Route parameters (`/students/:id`)
- ✅ `AuthGuard` on `/enroll`
- ✅ Lazy loading (`loadComponent`) for all routes

### Custom Pipes
- ✅ `StudentFilterPipe` — full-text search on students
- ✅ `CourseFilterPipe` — filter by search term + department
- ✅ `DepartmentFilterPipe` — strict department filter
- ✅ `YearOrdinalPipe` — 1 → "1st Year", 2 → "2nd Year", etc.
- ✅ `GpaColorPipe` — returns color based on GPA range

### Custom Directives
- ✅ `CourseStatusDirective` (`[appCourseStatus]`) — adds `border-left` color based on Open/Limited/Full/Closed
- ✅ `HighlightRowDirective` (`[appHighlightRow]`) — highlights active rows with background + bold

### Angular Material Components
- `MatToolbar`, `MatButton`, `MatIconButton`, `MatIcon`, `MatBadge`
- `MatCard`, `MatDivider`
- `MatTable`, `MatSort`, `MatPaginator`
- `MatFormField`, `MatInput`, `MatSelect`, `MatCheckbox`
- `MatStepper` (multi-step form)
- `MatTabGroup` (student detail)
- `MatSnackBar` (notifications)
- `MatProgressBar` (seat fill indicator)
- `MatProgressSpinner` (loading states)
- `MatMenu` (profile dropdown)
- `MatTooltip`, `MatChips`

### Data & Observables
- ✅ `HttpClient` loads initial data from `assets/data/db.json`
- ✅ `BehaviorSubject` for reactive state across all services
- ✅ `combineLatest` in `EnrollmentService` to join student + course data
- ✅ HTTP `ErrorInterceptor` with retry logic and snackbar feedback

---

## 🎨 Design

- Color palette: Deep navy (`#0d1b2a`) + Blue (`#3b82f6`) + Indigo (`#6366f1`)
- Font: **Inter** (Google Fonts)
- Responsive: grid collapses to single column on mobile/tablet
- Supports both table and card/grid display modes for Students and Courses
