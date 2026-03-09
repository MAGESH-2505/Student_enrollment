import { Directive, ElementRef, Input, OnChanges, Renderer2 } from '@angular/core';
import { CourseStatus } from '../models/models';

// ─── Highlight courses with limited/full seats ────────────────────────────────
@Directive({ selector: '[appCourseStatus]', standalone: true })
export class CourseStatusDirective implements OnChanges {
  @Input() appCourseStatus: CourseStatus = 'Open';

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnChanges(): void {
    // Remove old classes
    ['status-open', 'status-limited', 'status-full', 'status-closed'].forEach(c =>
      this.renderer.removeClass(this.el.nativeElement, c)
    );
    switch (this.appCourseStatus) {
      case 'Limited':
        this.renderer.addClass(this.el.nativeElement, 'status-limited');
        this.renderer.setStyle(this.el.nativeElement, 'border-left', '4px solid #ff9800');
        break;
      case 'Full':
        this.renderer.addClass(this.el.nativeElement, 'status-full');
        this.renderer.setStyle(this.el.nativeElement, 'border-left', '4px solid #f44336');
        break;
      case 'Closed':
        this.renderer.addClass(this.el.nativeElement, 'status-closed');
        this.renderer.setStyle(this.el.nativeElement, 'border-left', '4px solid #9e9e9e');
        break;
      default:
        this.renderer.addClass(this.el.nativeElement, 'status-open');
        this.renderer.setStyle(this.el.nativeElement, 'border-left', '4px solid #4caf50');
    }
  }
}

// ─── Highlight active enrollment rows ─────────────────────────────────────────
@Directive({ selector: '[appHighlightRow]', standalone: true })
export class HighlightRowDirective implements OnChanges {
  @Input() appHighlightRow: boolean = false;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnChanges(): void {
    if (this.appHighlightRow) {
      this.renderer.setStyle(this.el.nativeElement, 'background', 'rgba(33,150,243,0.06)');
      this.renderer.setStyle(this.el.nativeElement, 'font-weight', '500');
    } else {
      this.renderer.removeStyle(this.el.nativeElement, 'background');
      this.renderer.removeStyle(this.el.nativeElement, 'font-weight');
    }
  }
}
